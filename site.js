var sh="1.3.32";function ch(n,e,t){return Math.max(n,Math.min(e,t))}function $p(n,e,t){return(1-t)*n+t*e}function Qp(n,e,t,i){return $p(n,e,1-Math.exp(-t*i))}function rh(n,e){return(n%e+e)%e}var jp=.05,em=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=ch(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Qp(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<jp&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:s,onStart:r,onUpdate:a}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function tm(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var nm=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){this.wrapper=n,this.content=e,t&&(this.debouncedResize=tm(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},uh=class{events={};emit(n,...e){let t=this.events[n]||[];for(let i=0,s=t.length;i<s;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},ah=40,im=.875,sm=new Set(["button","checkbox","image","reset","submit"]);function rm(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&sm.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function am({key:n,shiftKey:e},t,i,s){if(e&&n!==" ")return;let r=t*im;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:ah};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:ah,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-r};if(n==="PageDown")return{deltaX:0,deltaY:r};if(n===" ")return{deltaX:0,deltaY:e?-r:r};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:s-i}}var om=100/6,Hi={passive:!1};function oh(n,e){return n===1?om:n===2?e:1}var lm=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new uh;constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Hi),this.element.addEventListener("touchstart",this.onTouchStart,Hi),this.element.addEventListener("touchmove",this.onTouchMove,Hi),this.element.addEventListener("touchend",this.onTouchEnd,Hi)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Hi),this.element.removeEventListener("touchstart",this.onTouchStart,Hi),this.element.removeEventListener("touchmove",this.onTouchMove,Hi),this.element.removeEventListener("touchend",this.onTouchEnd,Hi)}onTouchStart=n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})};onTouchMove=n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})};onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})};onWheel=n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,s=oh(e,this.window.width),r=oh(e,this.window.height);t*=s,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},lh=n=>Math.min(1,1.001-2**(-10*n)),wr=new WeakMap,hh=class dh{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new em;emitter=new uh;dimensions;virtualScroll;static get(e){return wr.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:f=!1,orientation:h="vertical",gestureOrientation:d=h==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:x=1,autoResize:p=!0,prevent:y,virtualScroll:S,overscroll:A=!0,autoRaf:b=!1,anchors:v=!1,autoToggle:_=!1,allowNestedScroll:g=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:U=M,stopInertiaOnNavigate:k=!1,respectReducedMotion:B=!0,smoothKeyboard:E=!1}={}){window.lenisVersion=sh,window.lenis||(window.lenis={}),window.lenis.version=sh,h==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=lh:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:d,orientation:h,touchMultiplier:m,wheelMultiplier:x,autoResize:p,prevent:y,virtualScroll:S,overscroll:A,autoRaf:b,anchors:v,autoToggle:_,allowNestedScroll:g,naiveDimensions:U,stopInertiaOnNavigate:k,respectReducedMotion:B,smoothKeyboard:E},this.dimensions=new nm(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new lm(i,{touchMultiplier:m,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),wr.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),wr.get(this.rootElement)===this&&wr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>i.host===s.host&&i.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(rm(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=am(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?rh(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=o,c=Math.hypot(i.clientX-a.right,i.clientY-a.bottom)<=o;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&i===0,f=this.options.allowNestedScroll==="smooth";if(c||u&&!f)return;let h=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,x=_=>typeof m=="function"&&m?.(_)||_.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&_.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&_.hasAttribute?.("data-lenis-prevent-horizontal")||a&&_.hasAttribute?.("data-lenis-prevent-touch")||o&&_.hasAttribute?.("data-lenis-prevent-wheel")||l&&_.hasAttribute?.("data-lenis-prevent-keyboard"),p=d.find(_=>_ instanceof HTMLElement&&(x(_)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(_,{deltaX:i,deltaY:s})));if(p){f&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(_=>_ instanceof HTMLElement&&x(_))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;let y=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,S=!y&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!S){r.cancelable&&r.preventDefault();return}if(!y){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let A=s;this.options.gestureOrientation==="both"?A=Math.abs(s)>Math.abs(i)?s:i:this.options.gestureOrientation==="horizontal"&&(A=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?A:s)>0||this.animatedScroll===this.limit&&(this._adopter?A:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let b=a&&this.options.syncTouch,v=a&&r.type==="touchend";v&&(A=Math.sign(A)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+A,{programmatic:!1,...b?{lerp:v?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:f=!1,userData:h}={}){if(this.prefersReducedMotion&&(r?i=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let d=e,m=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let x=null;if(typeof d=="string"?(x=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),x||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(x=d),x){if(this.options.wrapper!==window){let v=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?v.left:v.top}let p=x.getBoundingClientRect(),y=getComputedStyle(x),S=this.isHorizontal?Number.parseFloat(y.scrollMarginLeft):Number.parseFloat(y.scrollMarginTop),A=getComputedStyle(this.rootElement),b=this.isHorizontal?Number.parseFloat(A.scrollPaddingLeft):Number.parseFloat(A.scrollPaddingTop);d=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(S)?0:S)-(Number.isNaN(b)?0:b)}}if(typeof d=="number"){if(d+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=d-this.animatedScroll;x>this.limit/2?d-=this.limit:x<-this.limit/2&&(d+=this.limit)}}else d=ch(0,d,this.limit);if(d===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=h??{},i){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof o=="number"&&typeof l!="function"?l=lh:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,d,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(wr.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),s=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new dh({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,a,o,l,c,u,f,h,d,m,x;if(s-(r.time??0)>2e3){r.time=Date.now();let g=window.getComputedStyle(e);if(r.computedStyle=g,a=["auto","overlay","scroll"].includes(g.overflowX),o=["auto","overlay","scroll"].includes(g.overflowY),u=["auto"].includes(g.overscrollBehaviorX),f=["auto"].includes(g.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;h=e.scrollWidth,d=e.scrollHeight,m=e.clientWidth,x=e.clientHeight,l=h>m,c=d>x,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=h,r.scrollHeight=d,r.clientWidth=m,r.clientHeight=x,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=f}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,h=r.scrollWidth,d=r.scrollHeight,m=r.clientWidth,x=r.clientHeight,u=r.hasOverscrollBehaviorX,f=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",y,S,A,b,v,_;if(p==="horizontal")y=Math.round(e.scrollLeft),S=h-m,A=t,b=a,v=l,_=u;else if(p==="vertical")y=Math.round(e.scrollTop),S=d-x,A=i,b=o,v=c,_=f;else return!1;return!_&&(y>=S||y<=0)?!0:(A>0?y<S:y>0)&&b&&v}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?rh(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var Pt={"/":{slug:"ana",nesne:"telefon",ekran:null,ekranDar:null,renk:["#E6F1EC","#C6DCD3","#0E2B26"],siradaki:null},"/#iletisim":{slug:"sizin-isiniz",nesne:"pano",ekran:null,ekranDar:null,renk:["#E9F3EF","#CFE3DA","#0E2B26"],siradaki:null},"/isler/":{slug:"isler",nesne:"bavul",ekran:null,ekranDar:null,renk:["#E1F5F8","#A2DCE3","#002E33"],siradaki:"/is/trend-airport/"},"/is/trend-airport/":{slug:"trend-airport",nesne:"bavul",ekran:"panel:trend-airport",ekranDar:"ekran:trend-airport",renk:["#E1F5F8","#A2DCE3","#002E33"],siradaki:"/is/filax/"},"/is/filax/":{slug:"filax",nesne:"vazo",ekran:"panel:filax",ekranDar:"ekran:filax",renk:["#E5E7FF","#C2C8FA","#14165C"],siradaki:"/is/event/"},"/is/event/":{slug:"event",nesne:"qr",ekran:"panel:event",ekranDar:"ekran:event",renk:["#F8F2D0","#E1D188","#2F2700"],siradaki:"/is/karavan/"},"/is/karavan/":{slug:"karavan",nesne:"karavan",ekran:"panel:karavan",ekranDar:"ekran:karavan",renk:["#E8F2FF","#B3D3FE","#0B274B"],siradaki:"/is/bifera/"},"/is/bifera/":{slug:"bifera",nesne:"sise",ekran:"ekran:bifera",ekranDar:"ekran:bifera",renk:["#FCECF0","#F0C2CD","#441425"],siradaki:"/is/portly/"},"/is/portly/":{slug:"portly",nesne:"telefon",ekran:"kod",ekranDar:"kod",renk:["#E6F1EC","#C6DCD3","#0E2B26"],siradaki:"/is/clubhali/"},"/is/clubhali/":{slug:"clubhali",nesne:"hali",ekran:"panel:clubhali",ekranDar:"ekran:clubhali",renk:["#FBEAE6","#EFC9C4","#4A1022"],siradaki:"/is/otobus/"},"/is/otobus/":{slug:"otobus",nesne:"otobus",ekran:"ekran:otobus",ekranDar:"ekran:otobus",renk:["#E0F5FF","#99DBF9","#012C3C"],siradaki:"/is/dogrutas/"},"/is/dogrutas/":{slug:"dogrutas",nesne:"mermer",ekran:"panel:dogrutas",ekranDar:"ekran:dogrutas",renk:["#FAEEE8","#ECC8B6","#441900"],siradaki:"/is/serifaga/"},"/is/serifaga/":{slug:"serifaga",nesne:"bilezik",ekran:"ekran:serifaga",ekranDar:"ekran:serifaga",renk:["#E3F7EB","#AADFC1","#01301D"],siradaki:"/is/sneakerlife/"},"/is/sneakerlife/":{slug:"sneakerlife",nesne:"cark",ekran:"ekran:sneakerlife",ekranDar:"ekran:sneakerlife",renk:["#FEECED","#F9BFC3","#45141C"],siradaki:"/is/aura/"},"/is/aura/":{slug:"aura",nesne:"kilit",ekran:"panel:aura",ekranDar:"ekran:aura",renk:["#F5EDFE","#DCC5F5","#311C44"],siradaki:"/is/akyar/"},"/is/akyar/":{slug:"akyar",nesne:"bidon",ekran:"ekran:akyar",ekranDar:"ekran:akyar",renk:["#FBF0D6","#E8CE8F","#332601"],siradaki:"/is/rovantis/"},"/is/rovantis/":{slug:"rovantis",nesne:"konteyner",ekran:"panel:rovantis",ekranDar:"ekran:rovantis",renk:["#E8F2FB","#B8D4ED","#012A46"],siradaki:"/is/proline/"},"/is/proline/":{slug:"proline",nesne:"ev",ekran:"ekran:proline",ekranDar:"ekran:proline",renk:["#F9EEED","#E7C8C7","#461518"],siradaki:"/is/freindorf/"},"/is/freindorf/":{slug:"freindorf",nesne:"direk",ekran:"ekran:freindorf",ekranDar:"ekran:freindorf",renk:["#EAF6DE","#C0DC9E","#1D2E01"],siradaki:"/is/larviya/"},"/is/larviya/":{slug:"larviya",nesne:"ampul",ekran:"ekran:larviya",ekranDar:"ekran:larviya",renk:["#E8E4F5","#A9A3D2","#1B1740"],siradaki:"/is/bursabuluyor/"},"/is/bursabuluyor/":{slug:"bursabuluyor",nesne:"buyutec",ekran:"panel:bursabuluyor",ekranDar:"ekran:bursabuluyor",renk:["#EAF1FF","#BAD1FE","#14254C"],siradaki:"/is/haviar/"},"/is/haviar/":{slug:"haviar",nesne:"mektup",ekran:"ekran:haviar",ekranDar:"ekran:haviar",renk:["#E3F7E7","#A9E0B7","#013115"],siradaki:"/is/trend-airport/"}};var On=Math.PI/180,N={paketSiniri:235e3,ad:{kisa:12,kelimeSiniri:11,bosluk:{FDKBPRLH:.08,\u0130:.07,C:.043,S\u015E:.037,A:.023}},liste:{kilavuz:[.17,.78],ilkSatir:96,darKilavuz:[.6,.82],darUst:.54,kenar:{ust:76,solma:.04,alt:.08},digerUst:64,digerSolma:.06,kunye:{pay:.06,boy:151,ara:20,enAlcak:480},menu:76,bekleme:60,kunyeCikis:160,kunyeGiris:240,nesne:{sure:900,darSure:800,bekle:90,enCok:600}},secki:{ilkIs:"trend-airport",dar:{alt:.03,boy:314},genis:{w:7.3,wOran:.82,h:5.8,xOran:.42,sol:0,ayak:.15,zemin:-2.75}},hizmet:{genis:{w:7.3,wOran:.8,h:6.3,xOran:.475,sol:0,y:.05,zemin:-3.1},renkler:{magaza:["#FFF3E2","#F6DABA","#3F1C0C"],tuslar:["#F0EDFF","#D3CBF8","#21134A"],balon:["#E9F8EE","#BDE7CD","#0B3320"],sunucu:["#EBF2F7","#C6D8E3","#13293A"]}},isSayfasi:{genis:{w:7.8,wOran:.94,h:6.6,xOran:.4,sol:-.02,y:.1,zemin:-3.2},darBoy:[[600,{h:2.6,y:2.4,zemin:.72}],[700,{h:3}]],kadrajBoy:480,kadraj:{filax:{tur:"arka",w:4.8,wOran:.9,h:8.2,xOran:.37,sol:.14,y:-.1,zemin:-4.25},bifera:{tur:"arka",w:4.5,wOran:.9,h:8.3,xOran:.42,sol:.2,y:-.1,zemin:-4.3},freindorf:{tur:"arka",w:3.5,wOran:.9,h:8.4,xOran:.465,sol:.31,y:-.1,zemin:-4.3},karavan:{tur:"yakin",w:12.8,wOran:1.26,h:9,xOran:.56,sol:-1,y:-.6,zemin:-4.2},sneakerlife:{tur:"yakin",w:13,wOran:1.28,h:13.6,xOran:.75,sol:-1,y:-2.7,zemin:-11},bursabuluyor:{tur:"sag",w:7.4,wOran:.86,h:6.4,xOran:.5,sol:-1,y:.1,zemin:-3.2},rovantis:{tur:"yakin",w:12.2,wOran:1.2,h:8,xOran:.566,sol:-1,y:-.6,zemin:-4.2}}},gecis:{egri:"cubic-bezier(.7,0,.2,1)",ad:800,adSatir:[.22,.55],zemin:800,cikis:180,takas:220,giris:420,metin:700,menu:300,nesne:1250,darNesne:1e3,kayma:900,acilis:1600,zamanAsimi:2500,onbellek:20,tikMesafe:6,tikSure:300,kayitAra:420},adet:2808,tohum:27122026,sahneler:["telefon","vazo","hali","pano"],darOran:.8,dunya:{fov:24,gorunenYukseklik:10,kameraSiniri:.6,kameraSure:.12,darGoz:.87,yakin:.1,uzak:120,pozlama:1,ortam:.55,ortamBulanikligi:.02,studyo:{oda:[.9,.55,.35],kenar:32,levhalar:[[[-9,5,7],6,9,9],[[8,3,6],.9,11,14],[[6,4,-9],1.2,10,8],[[0,11,0],10,6,4]]},ana:[-5,8,9],anaGuc:2.6,kenar:[7,3,-6],kenarGuc:1.6,kenarTon:.28,yarimkure:.35,anisotropy:8,golge:{harita:2048,mobilHarita:1024,yariAlan:13,uzak:42,pay:.35,bias:-12e-5,normalBias:.024,yayilma:1,disk:[.16,.9],opaklik:[.17,.07],derinlik:[3,-3.6],ornek:16},kavis:{y:-3.9,z:-3.6,r:2,x:34,on:14,ust:19,adim:24}},kalite:{min:1,bas:1.5,max:2,adim:.25,pencere:120,yuzdelik:.1,tabanMax:16.7,dusurOran:1.3,yukseltOran:1.08,dusurSure:.8,yukseltSure:2.5,bekleme:1.5,uzunKare:100,isinma:1,tavanSure:60,tavanSureMax:480,denemeBos:.5,denemePay:.92},parca:{pah:.003,ekranIsima:.9,ekranYayinik:.12,derz:[.35,1.35],mikro:.8*On},telefon:{sutun:36,satir:78,en:3.5,boy:7.58,kalinlik:.16,r:.52,pencere:72,konum:[0,-.1,0],mobil:[0,-.62,0,.56],mobilCek:[0,3.4,-1.5],mobilKucul:.58,mobilCekAralik:[.1,.7],darYer:{ust:[3.82,.1],alt:[2.84,1.13]},yaw:-16*On,sonYaw:6*On,pitch:5*On,roll:-2.5*On,yan:"#12A77B",on:"#DCEEE5",arka:"#1B3D36",roughness:.16,serit:["#10A374","#0B3F35"],mikro:0,bindirme:.015,dokuKeskinlik:.7,cam:.09,nefesSure:6,nefesEn:.15,nefesCik:.05,nefesEgim:2*On,nefesBuyu:.045,yaricap:.95,icPay:.22,kalkis:.25,acilma:.14,tutma:1.1,kapanma:.33,siraCapraz:.8,kodDalga:[1.75,.75,.42],goster:[1.4,9,1.9,6]},vazo:{sutun:54,satir:52,boy:6.8,taban:-3.85,x:3.4,kalinlik:.12,pencere:54,mobil:[0,-.55,0,.52],mobilCek:[1.3,-.9,-1.4],mobilCekAralik:[.1,.7],tabanR:1.05,sis:.75,sisAkim:.82,sisBas:.06,sisUs:1.2,agiz:.35,agizBas:.86,oluk:.09,olukAdet:7,olukDonus:1.7,katBosluk:0,katBombe:.95,renk:["#1B2BD6","#4B4DFF","#8B6CFF","#FF9CCB"],durak:[0,.45,.75,1],renkFarki:.03,arkaCarpan:.58,yanCarpan:.8,roughness:.36,seritBeyaz:.55,donus:.12,derz:[.45,0,1,0],bur:{r:1.7,enHiz:9,yay:6,gerilim:1500,geri:7,sonum:1.5,tut:.05,en:1.3,adim:.006,hizEsik:.4},uc:{darOlcek:.7,pay:.28,giris:.16,cikis:.15,kaybolma:7,seritEn:.3,isinY:-60,golgePay:[.4,1.6],govde:"#222733",pirinc:"#AF8142",dilim:24,govdeProfil:[[.105,.29],[.25,.29],[.31,.38],[.31,1.11],[.22,1.23],[0,1.23]],pirincProfil:[[.028,0],[.072,0],[.115,.075],[.21,.25],[.21,.31],[.07,.31]],metal:.78,roughness:.32}},hali:{sutun:44,satir:60,puskul:84,en:5.6,boy:7.64,kalinlik:.1,pencere:88,konum:[-3.25,-.15,0],mobil:[-.08,.95,0,.5],pitch:-56*On,roll:26*On,cek:[-.8,.6,-1.5],bombe:[.2,.35],on:"#A85643",arka:"#E9DFC8",yan:"#7A1518",ip:"#EFE3C4",roughness:1,serit:["#A01F24","#F0E2C6"],puskulEn:.026,puskulBoy:.28,puskulKal:.034,puskulSark:.15,puskulFark:.24,dalga1:[.26,.12,.9,.9],dalga2:[.12,-.4,1.7,1.3],ucKalkis:.18,cukur:.32,yaricap:1.15,siraCapraz:.6},pano:{genis:[108,26],dar:[54,52],adim:.125,karo:1,kalinlik:.05,konum:[0,-.55,0],mobil:[0,.1,0],pay:[1.2,.36],olcek:[.3,1.12],pitch:-5*On,on:"#123A31",arka:"#C9F7DF",serit:["#17463B","#BFF3D8"],isima:.35,roughness:.38,derz:[.45,1,1,0],yaz:{harf:1,bosluk:3,satir:13,imlecAra:2,imlecPay:1,kirp:.53,donus:.34,gecikme:.35,fark:.06},iz:{yaricap:.26,ac:.16,tut:.5,kapat:.45},tamam:.97,ornekSure:3.4,ornekler:["\u0130\u015Finizi buraya yaz\u0131n","Kurumsal site","Online ma\u011Faza","\u0130\u015Finizi buraya yaz\u0131n","Mobil uygulama","WhatsApp botu","Randevu sistemi"]},isaretci:{surukleme:.005,sinir:.66,atalet:.19,geri:.86,birakma:.21,dokunmaEsik:7,halkaSure:1.5,halkaHiz:2.3,halkaEn:.42,halkaBoy:.19,halkaYenile:.92,basincAc:.1,basincSon:.23,vazoIsinOrnek:24,sahneDevri:.52,azHareket:.85,yat:[.1,-.06],denemeSure:1,dinlen:[.3,.9]},iplik:{tablo:400,pay:.22,kalk:.06,vazoKalk:.085,kon:.06,gecisPay:.6,kabar:.16,salinimFaz:.55,dinlenme:.07,salinim:.005,salinimHiz:.5,salinimBoy:[.04,.14],darCarpan:.6,yolGecis:[.07,.22],boy:[.26,.07,.2,.04],bindir:1.8,burgu:1.5,acilisBurgu:1,bag:1.5,roughness:.32,renkGecis:[.3,.7],yan:.7,bombe:.5,yerPay:.18,tavanPay:.88,darTavanPay:.82,yollar:{telefon:{basPay:[.15,-.45,.45],sonPay:[0,.28,0],dinlenme:[["b",.55,-.35,.8],["b",1.7,-.45,1.5],["b",3.1,-.4,1.4],["b",3.9,-.13,1.35],["b",3.2,.02,.32],["b",2.5,-.38,.7],["b",3.2,-.45,1.2],["b",4.9,-.35,1.3],["b",6.4,.25,.9],["b",9.5,2.5,0],["b",8.5,8.5,-.5],["s",0,4.5,0]],gecis:[["b",.5,-.35,.7],["b",1.2,-.2,1.4],["k",.4,-.1,2.4,1.6],["k",.45,0,4.6,1.2],["k",.55,0,5.6,.9],["k",.7,0,6.2,.6],["k",.85,0,6.3,.3],["s",1.1,5.4,0],["s",1,4.4,0],["s",.6,3.5,0],["s",.2,2.7,0],["s",0,1.9,0]],dar:{dinlenme:[["b",.25,-.75,.6],["b",.6,-1.55,1.1],["b",1.45,-1.55,1.2],["b",1.85,-.75,.9],["b",1.6,.05,.5],["b",.95,-.2,.7],["b",1.4,-1.05,1.2],["b",1.75,-.85,2.5],["b",2.05,-.4,2.3],["b",2,1,2],["b",1.7,7.4,.8],["s",0,4.5,0]],gecis:[["b",.6,-.45,1.1],["b",1.45,-.1,1.8],["k",.28,2.05,.9,2.1],["k",.36,2.3,2.1,1.6],["k",.5,2.35,3.1,1],["k",.65,2.1,3.8,.8],["k",.78,1.7,4,.5],["s",1,3.8,.95],["s",.6,3.1,.85],["s",.35,2.4,.65],["s",.15,1.5,.55],["s",0,1,.5]]}},vazo:{basPay:[0,.55,0],sonPay:[0,-.43,.65],dinlenme:[["b",-.35,.75,.5],["b",-1.5,1.1,.9],["b",-2.7,.4,1.1],["b",-3,-1.1,1],["b",-2.4,-2.4,.9],["b",-2.9,-3.6,1.1],["k",.6,0,-2.5,2.2],["s",1.2,-1.2,1.6],["s",.3,-.6,.7]],gecis:[["b",-.35,.9,.5],["b",-1.3,1.5,.9],["b",-2.9,1.3,1.4],["k",.55,0,.9,1.9],["k",.7,0,-.55,2.45],["k",.82,0,-1.4,2.5],["s",1.3,-1.55,2.05],["s",.5,-1.2,1.4],["s",0,-.7,.8]],dar:{dinlenme:[["b",-.15,.65,.4],["b",-.9,.95,.7],["b",-2.2,.55,1.1],["b",-2.5,-.65,1],["b",-1.9,-2.2,.9],["b",-1.5,-3.5,1.1],["k",.6,0,-2.5,2.2],["s",.9,-1.4,1.6],["s",.3,-.7,.9]],gecis:[["b",-.35,.85,.5],["b",-1.4,1.35,1.1],["b",-2.65,.75,1.65],["k",.5,-2.7,-.55,2.3],["k",.6,-2.55,-2.1,2.6],["k",.75,-1.8,-2.7,2.5],["s",-.8,-2.4,2.1],["s",-.35,-1.5,1.55],["s",-.1,-.8,.9]]}},hali:{basPay:[.1,-.35,.4],sonPay:[0,.15,.45],dinlenme:[["b",.1,-.4,.5],["b",.6,-.75,1],["b",1.9,-.75,1.6],["b",3.3,-.8,1.5],["b",4.2,-.2,1],["b",3.6,.45,.6],["b",3,-.2,.9],["b",4.2,-.8,1.3],["k",.8,0,-1.5,1.5],["s",.8,-.6,1.2],["s",.4,0,.7]],gecis:[["b",.1,-.4,.5],["b",.7,-.75,1.2],["b",1.8,-.8,2],["k",.4,0,-1.4,2.6],["k",.55,0,-1,3.2],["k",.68,0,.1,3.3],["k",.8,0,1.1,3],["s",-.4,2,2.8],["s",0,1.8,2.2],["s",.2,1,1.5],["s",.1,.6,.9]],dar:{dinlenme:[["b",.1,-.55,.5],["b",.7,-.95,.85],["b",1.7,-1,1.3],["b",2.6,-.85,1.25],["b",3,-.15,1],["b",2.5,.35,.7],["b",1.9,-.45,.9],["b",2.5,-1.4,1.3],["k",.8,0,-1.5,1.5],["s",.8,-.6,1.2],["s",.4,0,.7]]}},acilis:{basPay:[0,0,0],sonPay:[0,.05,.38],pay:.3,kenar:[1.25,.42,2.2],darKenar:[1.72,.24,1.2],dinlenme:[["b",-2.6,.05,0],["b",-4.3,-.25,-.4],["s",1.35,2.25,1.4],["s",.45,1.55,.8],["s",.05,.7,.25]],dar:{dinlenme:[["b",-.35,-.3,.15],["k",.35,0,-.7,.6],["s",2,-.5,1.4],["s",1.05,-.45,.95],["s",.37,-.25,.45]]}}}},sayfa:{renkler:[["#E6F1EC","#C6DCD3","#0E2B26"],["#E5E7FF","#C2C8FA","#14165C"],["#FBEAE6","#EFC9C4","#4A1022"],["#E9F3EF","#CFE3DA","#0E2B26"]],renkAdim:512,araIsik:1.5,araTavan:.985,once:.25,sonra:.05,dinlenmeBas:.04,dinlenmeSon:.05,sonTolerans:1,yay:.16,lenis:.11,acilis:2.2,acilisBas:.35,dokuBekle:1.5,yenileme:.8,acilisHiz:6,yenilemeEsigi:2,enUzunAdim:.1,hataSiniri:5,listeBolum:3,hizmetBolum:4,sonBolum:5,metin:{giris:.12,cikis:.13,tampon:.015,satirAra:55,baglar:260,ipucu:340},zamanli:{once:-.55,giris:.5,cikis:.42,oturBas:.35,bekle:380},otur:{bekleme:420,bas:.13,son:.97,esik:.45,sure:[.7,1.6],hiz:1500}},dokular:["/doku/portly.webp","/doku/kod.webp","/doku/hali.webp","/doku/etiketler.webp","/doku/hizmet.webp"],bosZamanSiniri:1e3,doku:{sure:.25,ornek:256,yuvaAdedi:7,yenidenDene:[2,8,30],ekranKlasoru:"/doku/ekran/",panelKlasoru:"/doku/panel/"},nesne:{metalCarpan:1.25,derz:{cam:0,boya:.1,metal:.16,mat:.22},camPuruz:.09,boyaPuruz:.36,camYansima:{aralik:.17,gok:.05,serit:.3},sakli:.002,sira:{taban:4,bant:.35,agirlik:[100,4,.5]},ayakta:["bavul","sise","karavan","otobus","ev","konteyner","bidon","mermer","qr","vazo"],kat:{qr:.86,bilezik:.92,sise:.95,mektup:.92,cark:.98,direk:.98,telefon:.97,kod:.97,ekran:.97},panel:{sutun:66,satir:42,en:8.2,boy:5.22,r:.28,kalinlik:.16,yaw:18*On,pitch:-6*On,roll:0},genis:{w:7.3,wOran:.92,h:5.6,xOran:.37,sol:-.05,ayak:.22,zemin:-2.6},dar:{kenar:.7,h:3.75,x:0,y:2.15,zemin:.12,metinPay:.1},hareket:{yat:[.14,-.07],salinim:3*On,salinimHiz:.7,yakin:.15,uzak:.75,kalkis:.16,kalkSure:.1,inSure:.55,yonSure:.12,ampulAski:5.9},cark:{bos:.15,enHiz:11,sonum:.8,tik:7,surukleme:1.5},direk:.9,bilezik:.2,bavul:[.9,.6],mektup:[1,.8],ampul:{esik:[.1,.18,.3],salinim:.05,hiz:1.8,merkez:[0,-.35,0],hale:4.6,guc:.85,darX:-.4},kilit:{tur:5.4,ac:[1.5,1.72],don:[1.7,2.2],geri:[3.5,3.95],kapa:[3.95,4.08],kalk:.36,aci:.62,mil:.84},igne:{tur:2.8,vuruslar:[[.5,.5,.36],[1,.3,.1]]},ev:.5,arac:[.05,.7],sise:[.2,.45],tus:{bas:.35,sonAra:1.5,ara:.62,sure:.42,derin:.13,sira:[2,6,4,5,3,7]},imlec:{tur:4.2,yol:[.62,-.42],git:[.5,1.3],tik:[1.5,.32,.2],don:[2.7,3.7]},nokta:{tur:1.5,ara:.16,sure:.5,boy:.2},anahtar:1.5,ibre:{deger:[74,12,5],hiz:[.8,2.1],kalk:1.3,mil:[.56,1.12],aci:[135,2.7]},isik:{hiz:2.4,sinif:5,ara:.4,faz:1.7,esik:-.35,sonuk:.3}},donusum:{pay:.42,kesikPay:.72,ucus:.22,boy:[.2,.12,.04],yol:[1.5,.55,1.5],tur:1.25,dar:.55,renk:[.3,.7],puruz:.32,hiz:14,hizSure:.22,sure:1.15,anaSure:1.25,kayma:.9,ikili:[.12,.88],isik:[[0,.16],[.8,1]],kodDalgaPay:.38,hareketBas:.92,ucSure:.2,zeminSure:.16,siraHiz:1.9,siraIvme:6,siraAra:.08}};var Wh=0,zc=1,Xh=2;var ms=1,qh=2,ir=3,di=0,zt=1,fi=2,gs=0,sr=1,Oc=2,Bc=3,Vc=4,Yh=5;var ys=100,Kh=101,Zh=102,Jh=103,$h=104,Qh=200,jh=201,ed=202,td=203,Hc=204,Gc=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,ud=214,ao=0,oo=1,lo=2,Gs=3,co=4,uo=5,ho=6,fo=7,Wc=0,hd=1,dd=2,pi=0,Xc=1,qc=2,Yc=3,Kc=4,Zc=5,Jc=6,jr=7;var $c=300,Pi=301,es=302,ea=303,ta=304,po=1e3,li=1001,mo=1002,Nt=1003,No=1004;var Qc=1005;var En=1006,fd=1007;var Li=1008;var kn=1009,jc=1010,eu=1011,rr=1012,Uo=1013,jn=1014,Un=1015,ei=1016,zo=1017,Oo=1018,xs=1020,tu=35902,nu=35899,iu=1021,su=1022,ti=1023,ui=1026,mi=1027,Bo=1028,Vo=1029,ts=1030,Ho=1031;var Go=1033,na=33776,ia=33777,sa=33778,ra=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Ko=36196,Zo=37492,Jo=37496,$o=37488,Qo=37489,aa=37490,jo=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,ul=37818,hl=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,yl=36283,xl=36284,oa=36285,_l=36286;var Ir=2300,go=2301,io=2302,kc=2303,Ic=2400,Pc=2401,Lc=2402;var pd=3200,ru=3201;var vl=0,md=1,Di="",gn="srgb",Pr="srgb-linear",Lr="linear",St="srgb";var so=7680;var gd=519,yd=512,xd=513,_d=514,au=515,vd=516,Sd=517,ou=518,lu=519,Md=35044,Sl=35048;var cu="300 es",Vn=2e3,Ws=2001;function um(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hm.Float16Array=Float16Array);function dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bd(){let n=Xs("canvas");return n.style.display="block",n}var fh={},qs=null;function uu(...n){let e="THREE."+n.shift();qs?qs("log",e,...n):console.log(e,...n)}function wd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=wd(n);let e="THREE."+n.shift();if(qs)qs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=wd(n);let e="THREE."+n.shift();if(qs)qs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ci(...n){let e=n.join(" ");e in fh||(fh[e]=!0,nt(...n))}function Ad(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ed={[ao]:ao,[lo]:ho,[co]:co,[Gs]:uo,[oo]:oo,[ho]:lo,[fo]:fo,[uo]:Gs},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,yo=180/Math.PI;function la(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function fm(n,e){return(n%e+e)%e}function oc(n,e,t){return(1-t)*n+t*e}function Ml(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function mm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==m){let p=l*h+c*d+u*m+f*x;p<0&&(h=-h,d=-d,m=-m,x=-x,p=-p);let y=1-o;if(p<.9995){let S=Math.acos(p),A=Math.sin(S);y=Math.sin(y*S)/A,o=Math.sin(o*S)/A,l=l*y+h*o,c=c*y+d*o,u=u*y+m*o,f=f*y+x*o}else{l=l*y+h*o,c=c*y+d*o,u=u*y+m*o,f=f*y+x*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-o*d,e[t+2]=c*m+u*d+o*h-l*f,e[t+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new ne,ph=new _t,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],x=s[0],p=s[3],y=s[6],S=s[1],A=s[4],b=s[7],v=s[2],_=s[5],g=s[8];return r[0]=a*x+o*S+l*v,r[3]=a*p+o*A+l*_,r[6]=a*y+o*b+l*g,r[1]=c*x+u*S+f*v,r[4]=c*p+u*A+f*_,r[7]=c*y+u*b+f*g,r[2]=h*x+d*S+m*v,r[5]=h*p+d*A+m*_,r[8]=h*y+d*b+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=t*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new st,mh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:e,whitePoint:i,transfer:Lr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var pt=gm();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=la(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var xm=0,hc=new ne,ln=class n extends hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=li,s=li,r=En,a=Li,o=ti,l=kn,c=n.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=la(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=$c;ln.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],p=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(d+1)/2,v=(y+1)/2,_=(u+h)/4,g=(f+x)/4,M=(m+p)/4;return A>b&&A>v?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=_/i,r=g/i):b>v?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=_/s,r=M/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=g/r,s=M/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(f-x)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_o=class extends hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends _o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Dr=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,f,h,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,h,d,m,x,p)}set(e,t,i,s,r,a,o,l,c,u,f,h,d,m,x,p){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=u,y[10]=f,y[14]=h,y[3]=d,y[7]=m,y[11]=x,y[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,m=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,x=c*f;t[0]=h+x*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,m=o*u,x=o*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,vm)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Gi.crossVectors(i,Ln),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Gi.crossVectors(i,Ln)),Gi.normalize(),Ia.crossVectors(Ln,Gi),s[0]=Gi.x,s[4]=Ia.x,s[8]=Ln.x,s[1]=Gi.y,s[5]=Ia.y,s[9]=Ln.y,s[2]=Gi.z,s[6]=Ia.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],x=i[6],p=i[10],y=i[14],S=i[3],A=i[7],b=i[11],v=i[15],_=s[0],g=s[4],M=s[8],U=s[12],k=s[1],B=s[5],E=s[9],H=s[13],O=s[2],z=s[6],X=s[10],F=s[14],R=s[3],D=s[7],I=s[11],L=s[15];return r[0]=a*_+o*k+l*O+c*R,r[4]=a*g+o*B+l*z+c*D,r[8]=a*M+o*E+l*X+c*I,r[12]=a*U+o*H+l*F+c*L,r[1]=u*_+f*k+h*O+d*R,r[5]=u*g+f*B+h*z+d*D,r[9]=u*M+f*E+h*X+d*I,r[13]=u*U+f*H+h*F+d*L,r[2]=m*_+x*k+p*O+y*R,r[6]=m*g+x*B+p*z+y*D,r[10]=m*M+x*E+p*X+y*I,r[14]=m*U+x*H+p*F+y*L,r[3]=S*_+A*k+b*O+v*R,r[7]=S*g+A*B+b*z+v*D,r[11]=S*M+A*E+b*X+v*I,r[15]=S*U+A*H+b*F+v*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],x=e[7],p=e[11],y=e[15],S=l*d-c*h,A=o*d-c*f,b=o*h-l*f,v=a*d-c*u,_=a*h-l*u,g=a*f-o*u;return t*(x*S-p*A+y*b)-i*(m*S-p*v+y*_)+s*(m*A-x*v+y*g)-r*(m*b-x*_+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],x=e[13],p=e[14],y=e[15],S=t*o-i*a,A=t*l-s*a,b=t*c-r*a,v=i*l-s*o,_=i*c-r*o,g=s*c-r*l,M=u*x-f*m,U=u*p-h*m,k=u*y-d*m,B=f*p-h*x,E=f*y-d*x,H=h*y-d*p,O=S*H-A*E+b*B+v*k-_*U+g*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*H-l*E+c*B)*z,e[1]=(s*E-i*H-r*B)*z,e[2]=(x*g-p*_+y*v)*z,e[3]=(h*_-f*g-d*v)*z,e[4]=(l*k-a*H-c*U)*z,e[5]=(t*H-s*k+r*U)*z,e[6]=(p*b-m*g-y*A)*z,e[7]=(u*g-h*b+d*A)*z,e[8]=(a*E-o*k+c*M)*z,e[9]=(i*k-t*E-r*M)*z,e[10]=(m*_-x*b+y*S)*z,e[11]=(f*b-u*_-d*S)*z,e[12]=(o*U-a*B-l*M)*z,e[13]=(t*B-i*U+s*M)*z,e[14]=(x*A-m*v-p*S)*z,e[15]=(u*v-f*A+h*S)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,x=a*u,p=a*f,y=o*f,S=l*c,A=l*u,b=l*f,v=i.x,_=i.y,g=i.z;return s[0]=(1-(x+y))*v,s[1]=(d+b)*v,s[2]=(m-A)*v,s[3]=0,s[4]=(d-b)*_,s[5]=(1-(h+y))*_,s[6]=(p+S)*_,s[7]=0,s[8]=(m+A)*g,s[9]=(p-S)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,u=1/o,f=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,t.setFromRotationMatrix(Kn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Vn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ws)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Vn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Vn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ws)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Cs=new ne,Kn=new ht,_m=new ne(0,0,0),vm=new ne(1,1,1),Gi=new ne,Ia=new ne,Ln=new ne,yh=new ht,xh=new _t,tn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,_h=new ne,Rs=new _t,bi=new ht,Pa=new ne,Ar=new ne,Mm=new ne,bm=new _t,vh=new ne(1,0,0),Sh=new ne(0,1,0),Mh=new ne(0,0,1),bh={type:"added"},wm={type:"removed"},ks={type:"childadded",child:null},dc={type:"childremoved",child:null},fc=!0,pc=!0,Rn=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ne,t=new tn,i=new _t,s=new ne(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new st}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=fc,this.matrixWorldAutoUpdate=pc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pa.copy(e):Pa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ar,Pa,this.up):bi.lookAt(Pa,Ar,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(bi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),ks.child=e,this.dispatchEvent(ks),ks.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc=e}};Rn.DEFAULT_UP=new ne(0,1,0);var Ci=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),y=this._getHandJoint(c,x);p!==null&&(y.matrix.fromArray(p.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=p.radius),y.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=fm(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mc(a,r,e+1/3),this.g=mc(a,r,e),this.b=mc(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=Td[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return pt.workingToColorSpace(mn.copy(this),e),Math.round(ut(mn.r*255,0,255))*65536+Math.round(ut(mn.g*255,0,255))*256+Math.round(ut(mn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=gn){pt.workingToColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(cs),Zn.s===0&&(Zn.h=cs.h),cs.s===0&&(cs.h=Zn.h);let i=oc(Zn.h,cs.h,t),s=oc(Zn.s,cs.s,t),r=oc(Zn.l,cs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new at;at.NAMES=Td;var Js=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new ne,wi=new ne,gc=new ne,Ai=new ne,Is=new ne,Ps=new ne,wh=new ne,yc=new ne,xc=new ne,_c=new ne,vc=new bt,Sc=new bt,Mc=new bt,Fr=class n{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),wi.subVectors(i,t),gc.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(wi),l=Jn.dot(gc),c=wi.dot(wi),u=wi.dot(gc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return vc.setScalar(0),Sc.setScalar(0),Mc.setScalar(0),vc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),wi.subVectors(e,t),Jn.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,i),Ps.subVectors(r,i),yc.subVectors(e,i);let l=Is.dot(yc),c=Ps.dot(yc);if(l<=0&&c<=0)return t.copy(i);xc.subVectors(e,s);let u=Is.dot(xc),f=Ps.dot(xc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Is,a);_c.subVectors(e,r);let d=Is.dot(_c),m=Ps.dot(_c);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ps,o);let p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return wh.subVectors(r,s),o=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(wh,o);let y=1/(p+x+h);return a=x*y,o=h*y,t.copy(i).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Da.subVectors(this.max,Er),Ls.subVectors(e.a,Er),Ds.subVectors(e.b,Er),Fs.subVectors(e.c,Er),!bc(Em,Ls,Ds,Fs,Da)))return!1;Wi.subVectors(Ds,Ls),Xi.subVectors(Fs,Ds),us.subVectors(Ls,Fs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return bc(t,Ls,Ds,Fs,Da)?(Fa.crossVectors(Wi,Xi),t=[Fa.x,Fa.y,Fa.z],bc(t,Ls,Ds,Fs,Da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],$n=new ne,La=new Hn,Ls=new ne,Ds=new ne,Fs=new ne,Wi=new ne,Xi=new ne,us=new ne,Er=new ne,Da=new ne,Fa=new ne,hs=new ne,Em=[1,0,0,0,1,0,0,0,1];function bc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Xt=new ne,Na=new Qe,Tm=0,yn=class extends hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Md,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mm(e,this.array)}};var Nr=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ur=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var An=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cm=new Hn,Tr=new ne,wc=new ne,Yi=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(wc)),this.expandByPoint(Tr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rm=0,Bn=new ht,Ac=new Rn,Ns=new ne,Dn=new Hn,Cr=new Hn,ai=new ne,Ua=new ne,za=new ne,Gn=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(um(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new An(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,Dn.min),za.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(Dn.min,Cr.min),za.addVectors(Dn.max,Cr.max),Dn.expandByPoint(Ua),Dn.expandByPoint(za)):(Dn.expandByPoint(Cr.min),Dn.expandByPoint(Cr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ai.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ai.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(e,c),ai.add(Ns)),s=Math.max(s,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new ne,l[U]=new ne;let u=new ne,f=new ne,h=new ne,d=new Qe,m=new Qe,x=new Qe,p=new ne,y=new ne;function S(U,k,B){c[U]=c[k]=c[B]=1,u.fromBufferAttribute(i,U),f.fromBufferAttribute(i,k),h.fromBufferAttribute(i,B),d.fromBufferAttribute(r,U),m.fromBufferAttribute(r,k),x.fromBufferAttribute(r,B),f.sub(u),h.sub(u),m.sub(d),x.sub(d);let E=1/(m.x*x.y-x.x*m.y);isFinite(E)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(E),y.copy(h).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(E),o[U].add(p),o[k].add(p),o[B].add(p),l[U].add(y),l[k].add(y),l[B].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let U=0,k=A.length;U<k;++U){let B=A[U],E=B.start,H=B.count;for(let O=E,z=Math.min(e.count,E+H);O<z;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new ne,v=new ne,_=new ne,g=new ne;function M(U){_.fromBufferAttribute(s,U),g.copy(_);let k=o[U];b.copy(k),b.sub(_.multiplyScalar(_.dot(k))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),v.crossVectors(g,k);let E=v.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,E)}for(let U=0,k=i.count;U<k;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new ne,r=new ne,a=new ne,o=new ne,l=new ne,c=new ne,u=new ne,f=new ne;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let y=0;y<u;y++)h[m++]=c[d++]}return new yn(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=new ne,km=new ne,Im=new st,Qn=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ec.subVectors(i,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Im.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pm=0,ki=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=la(),this.name="",this.type="Material",this.blending=sr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new ne,Tc=new ne,Oa=new ne,Ba=new ne,zr=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tc.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Ba.dot(this.direction),l=-Ba.dot(Oa),c=Ba.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tc).addScaledVector(Oa,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,y=i.x-a.x,S=i.y-a.y,A=i.z-a.z,b=Math.abs(l),v=Math.abs(c),_=Math.abs(u),g,M,U,k,B,E,H,O,z,X,F,R;if(b>=v&&b>=_?(U=l,E=f,z=m,R=y,l>=0?(g=c,M=u,k=h,B=d,H=x,O=p,X=S,F=A):(g=u,M=c,k=d,B=h,H=p,O=x,X=A,F=S)):v>=_?(U=c,E=h,z=x,R=S,c>=0?(g=u,M=l,k=d,B=f,H=p,O=m,X=A,F=y):(g=l,M=u,k=f,B=d,H=m,O=p,X=y,F=A)):(U=u,E=d,z=p,R=A,u>=0?(g=l,M=c,k=f,B=h,H=m,O=x,X=y,F=S):(g=c,M=l,k=h,B=f,H=x,O=m,X=S,F=y)),U===0)return null;let D=g/U,I=M/U,L=1/U,V=k-D*E,J=B-I*E,W=H-D*z,Y=O-I*z,se=X-D*R,le=F-I*R,ie=se*Y-le*W,ge=V*le-J*se,be=W*J-Y*V;if(s){if(ie<0||ge<0||be<0)return null}else if((ie<0||ge<0||be<0)&&(ie>0||ge>0||be>0))return null;let ue=ie+ge+be;if(ue===0)return null;let Te=L*(ie*E+ge*z+be*R);return(ue>0?Te<0:Te>0)?null:this.at(Te/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$s=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ah=new ht,ds=new zr,Va=new Yi,Eh=new ne,Ha=new ne,Ga=new ne,Wa=new ne,Th=new ne,Ch=new ne,Rh=new ne,Xa=new Qe,qa=new Qe,Ya=new Qe,Cc=new bt,Ka=new bt,kh=new ne,Za=new ne,nn=class extends Rn{constructor(e=new Gn,t=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ka.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Cc.fromBufferAttribute(a[c],t),o?Ka.addScaledVector(Cc,f):Ka.addScaledVector(Cc.sub(i),f))}i.add(Ka)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Va.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Va,Eh)===null||ds.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Ah),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],y=a[p.materialIndex],S=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=S,v=A;b<v;b+=3){let _=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=Ja(this,y,e,i,c,u,f,_,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,y=x;p<y;p+=3){let S=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);s=Ja(this,a,e,i,c,u,f,S,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],y=a[p.materialIndex],S=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=S,v=A;b<v;b+=3){let _=b,g=b+1,M=b+2;s=Ja(this,y,e,i,c,u,f,_,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,y=x;p<y;p+=3){let S=p,A=p+1,b=p+2;s=Ja(this,a,e,i,c,u,f,S,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Lm(n,e,t,i,s,r,a,o){let l;if(e.side===zt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===di,o),l===null)return null;Za.copy(o),Za.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:n}}function Ja(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ha),n.getVertexAttribute("position",l,Ga),n.getVertexAttribute("position",c,Wa);let u=Lm(n,e,t,i,Ha,Ga,Wa,kh);if(u){let f=new ne;Fr.getBarycoord(kh,Ha,Ga,Wa,f),s&&(n.getVertexAttribute("uv",o,Xa),n.getVertexAttribute("uv",l,qa),n.getVertexAttribute("uv",c,Ya),u.uv=new Qe().addScaledVector(Xa,f.x).addScaledVector(qa,f.y).addScaledVector(Ya,f.z)),r&&(n.getVertexAttribute("uv1",o,Xa),n.getVertexAttribute("uv1",l,qa),n.getVertexAttribute("uv1",c,Ya),u.uv1=new Qe().addScaledVector(Xa,f.x).addScaledVector(qa,f.y).addScaledVector(Ya,f.z)),a&&(n.getVertexAttribute("normal",o,Th),n.getVertexAttribute("normal",l,Ch),n.getVertexAttribute("normal",c,Rh),u.normal=new ne().addScaledVector(Th,f.x).addScaledVector(Ch,f.y).addScaledVector(Rh,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new ne,materialIndex:0};Fr.getNormal(Ha,Ga,Wa,h.normal),u.face=h,u.barycoord=f}return u}var Or=class extends ln{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Nt,u=Nt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new ht,Ih=new ht,$a=[],Ph=new Hn,Dm=new ht,Rr=new nn,kr=new Yi,Br=class extends nn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),Ph.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),kr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Ih.multiplyMatrices(i,Us),Rr.matrixWorld=Ih,Rr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Bo,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Yi,Fm=new Qe(.5,.5),Qa=new ne,Ki=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],x=r[9],p=r[10],y=r[11],S=r[12],A=r[13],b=r[14],v=r[15];if(s[0].setComponents(c-a,d-u,y-m,v-S).normalize(),s[1].setComponents(c+a,d+u,y+m,v+S).normalize(),s[2].setComponents(c+o,d+f,y+x,v+A).normalize(),s[3].setComponents(c-o,d-f,y-x,v-A).normalize(),i)s[4].setComponents(l,h,p,b).normalize(),s[5].setComponents(c-l,d-h,y-p,v-b).normalize();else if(s[4].setComponents(c-l,d-h,y-p,v-b).normalize(),t===Vn)s[5].setComponents(c+l,d+h,y+p,v+b).normalize();else if(t===Ws)s[5].setComponents(l,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Fm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new ht,So=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ki),i[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ki),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Vr=class extends ln{constructor(e=[],t=Pi,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ii=class extends ln{constructor(e,t,i=jn,s,r,a,o=Nt,l=Nt,c,u=ui,f=1){if(u!==ui&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hr=class extends Ii{constructor(e,t=jn,i=Pi,s,r,a=Nt,o=Nt,l,c=ui){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class n extends Gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(f,2));function m(x,p,y,S,A,b,v,_,g,M,U){let k=b/g,B=v/M,E=b/2,H=v/2,O=_/2,z=g+1,X=M+1,F=0,R=0,D=new ne;for(let I=0;I<X;I++){let L=I*B-H;for(let V=0;V<z;V++){let J=V*k-E;D[x]=J*S,D[p]=L*A,D[y]=O,c.push(D.x,D.y,D.z),D[x]=0,D[p]=0,D[y]=_>0?1:-1,u.push(D.x,D.y,D.z),f.push(V/g),f.push(1-I/M),F+=1}}for(let I=0;I<M;I++)for(let L=0;L<g;L++){let V=h+L+z*I,J=h+L+z*(I+1),W=h+(L+1)+z*(I+1),Y=h+(L+1)+z*I;l.push(V,J,Y),l.push(J,W,Y),R+=6}o.addGroup(d,R,U),d+=R,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wr=class n extends Gn{constructor(e=[new Qe(0,-.5),new Qe(.5,0),new Qe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new ne,h=new Qe,d=new ne,m=new ne,x=new ne,p=0,y=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,d.x=y*1,d.y=-p,d.z=y*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,d.x=y*1,d.y=-p,d.z=y*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let S=0;S<=t;S++){let A=i+S*u*s,b=Math.sin(A),v=Math.cos(A);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*b,f.y=e[_].y,f.z=e[_].x*v,a.push(f.x,f.y,f.z),h.x=S/t,h.y=_/(e.length-1),o.push(h.x,h.y);let g=l[3*_+0]*b,M=l[3*_+1],U=l[3*_+0]*v;c.push(g,M,U)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){let b=A+S*e.length,v=b,_=b+e.length,g=b+e.length+1,M=b+1;r.push(v,_,M),r.push(g,M,_)}this.setIndex(r),this.setAttribute("position",new An(a,3)),this.setAttribute("uv",new An(o,2)),this.setAttribute("normal",new An(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ji=class n extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],m=[],x=[],p=[];for(let y=0;y<u;y++){let S=y*h-a;for(let A=0;A<c;A++){let b=A*f-r;m.push(b,-S,0),x.push(0,0,1),p.push(A/o),p.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<o;S++){let A=S+c*y,b=S+c*(y+1),v=S+1+c*(y+1),_=S+1+c*y;d.push(A,b,_),d.push(b,v,_)}this.setIndex(d),this.setAttribute("position",new An(m,3)),this.setAttribute("normal",new An(x,3)),this.setAttribute("uv",new An(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xr=class extends ki{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new at(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function _s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Dh(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function xn(n){let e={};for(let t=0;t<n.length;t++){let i=_s(n[t]);for(let s in i)e[s]=i[s]}return e}function Dh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Cd={clone:_s,merge:xn},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qs=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var js=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bo=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends $i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,o=2*t-i;break;case Lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,l=2*i-t;break;case Lc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,p=x*m,y=-h*p+2*h*x-h*m,S=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,A=(-1-d)*p+(1.5+d)*x+.5*m,b=d*p-d*x;for(let v=0;v!==o;++v)r[v]=y*a[u+v]+S*a[c+v]+A*a[l+v]+b*a[f+v];return r}},Ao=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Eo=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},To=class extends $i{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(s-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],y=d*h+m*2,S=f[y],A=f[y+1],b=e*h+m*2,v=u[b],_=u[b+1],g=Bm(i,t,S,v,s);r[m]=Rd(g,x,A,_,p)}return r}};function Rd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Om(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Bm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Rd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Om(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ja(e.settings)&&(i.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new To(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ja(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ja(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let x=t[f+m];if(x!==t[h+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Nh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=go;var Qi=class extends Nn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ir;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Co.prototype.ValueTypeName="color";var Ro=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="number";var ko=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)_t.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Nn{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ir;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Io.prototype.ValueTypeName="vector";var ro={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Uh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Uh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Uh(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Po=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new Po,er=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,Lo=class extends er{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ro.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Os.get(a);f===void 0&&(f=[],Os.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Xs("img");function l(){u(),t&&t(this);let f=Os.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),ro.remove(`image:${e}`);let h=Os.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(f)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ro.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Yr=class extends er{constructor(e){super(e)}load(e,t,i,s){let r=new ln,a=new Lo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Kr=class extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zr=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rc=new ht,zh=new ne,Oh=new ne,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eo=new ne,to=new _t,oi=new ne,Jr=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eo,to,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(eo,to,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new ne,Bh=new Qe,Vh=new Qe,wn=class extends Jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,Vh),t.subVectors(Vh,Bh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ac*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $r=class extends Jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dc=class extends Do{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bs=-90,Vs=1,nr=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Bs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new wn(Bs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new wn(Bs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new wn(Bs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new wn(Bs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new wn(Bs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fo=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",Vm=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",Hm="[^"+fu.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",pu),Wm=/(WCOD+)?/.source.replace("WCOD",Hm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Ym=new RegExp("^"+Gm+Wm+Xm+qm+"$"),Km=["material","materials","bones","map"],no=["__proto__","constructor","prototype"],Fc=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(e){let t=Ym.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(no.includes(i)||no.includes(t.objectIndex)||no.includes(s)||no.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Fc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uS=new Float32Array(1);var Hh=new ht,Qr=class{constructor(e,t,i=0,s=1/0){this.ray=new zr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(e,t=!0,i=[]){return Nc(e,this,i,t),i.sort(Gh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nc(e[s],this,i,t);return i.sort(Gh),i}};function Gh(n,e){return n.distance-e.distance}function Nc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Nc(r[a],e,t,!0)}}var Uc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function mu(n,e,t,i){let s=Zm(i);switch(t){case iu:return n*e;case Bo:return n*e/s.components*s.byteLength;case Vo:return n*e/s.components*s.byteLength;case ts:return n*e*2/s.components*s.byteLength;case Ho:return n*e*2/s.components*s.byteLength;case su:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case Go:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(n,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case Zo:case $o:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case aa:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oa:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zm(n){switch(n){case kn:case jc:return{byteLength:1,components:1};case rr:case eu:case ei:return{byteLength:2,components:1};case zo:case Oo:return{byteLength:2,components:4};case jn:case Uo:case Un:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $m(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let x=h[d],p=h[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,h[d]=p)}h.length=d+1;for(let m=0,x=h.length;m<x;m++){let p=h[m];n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,J0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,sy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,ay=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,_y=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,My=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,by=`#define TOON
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
}`,wy=`#define TOON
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
}`,Ay=`uniform float size;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Cy=`uniform vec3 color;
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
}`,Ry=`uniform float rotation;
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
}`,ky=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Qm,alphahash_pars_fragment:jm,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:u0,iridescence_fragment:h0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:y0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:S0,defaultnormal_vertex:M0,displacementmap_pars_vertex:b0,displacementmap_vertex:w0,emissivemap_fragment:A0,emissivemap_pars_fragment:E0,colorspace_fragment:T0,colorspace_pars_fragment:C0,envmap_fragment:R0,envmap_common_pars_fragment:k0,envmap_pars_fragment:I0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:G0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:F0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:K0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:$0,lights_fragment_end:Q0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:ug,morphcolor_vertex:hg,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:yg,normal_pars_vertex:xg,normal_vertex:_g,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:wg,opaque_fragment:Ag,packing:Eg,premultiplied_alpha_fragment:Tg,project_vertex:Cg,dithering_fragment:Rg,dithering_pars_fragment:kg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Fg,shadowmask_pars_fragment:Ng,skinbase_vertex:Ug,skinning_pars_vertex:zg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:Vg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:Kg,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:$g,background_frag:Qg,backgroundCube_vert:jg,backgroundCube_frag:ey,cube_vert:ty,cube_frag:ny,depth_vert:iy,depth_frag:sy,distance_vert:ry,distance_frag:ay,equirect_vert:oy,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:uy,meshbasic_vert:hy,meshbasic_frag:dy,meshlambert_vert:fy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:yy,meshnormal_frag:xy,meshphong_vert:_y,meshphong_frag:vy,meshphysical_vert:Sy,meshphysical_frag:My,meshtoon_vert:by,meshtoon_frag:wy,points_vert:Ay,points_frag:Ey,shadow_vert:Ty,shadow_frag:Cy,sprite_vert:Ry,sprite_frag:ky},ha=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zt,blending:gs});r.uniforms.tEquirect.value=t;let a=new nn(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=En),new nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nr(1,10,null),this._boxMesh=new nn(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Pi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(n,e,t){return new ha(n,{minFilter:Li,generateMipmaps:e,type:ei,colorSpace:Pr,depthBuffer:t})}function lr(n,e,t){return new Wn({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:zt,blending:gs,depthTest:!1,depthWrite:!1})}function Id(n){return lr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pd(n){return lr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Iy=256,Ld=256,Py=512,xu=class{constructor(e){this._cubeMapGenerator=new Al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ml(6/r),16),Iy),o=Math.min(2*a,Ld),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=El(a,!1,!1),i.texture.minFilter=En);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ly());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Pi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ml(s),Ld),Py);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ly(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ze={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},yi={basic:{uniforms:xn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:xn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:xn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:xn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:xn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new at(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:xn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:xn([ze.points,ze.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:xn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:xn([ze.common,ze.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:xn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:xn([ze.sprite,ze.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:xn([ze.common,ze.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:xn([ze.lights,ze.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};yi.physical={uniforms:xn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var bl={r:0,b:0,g:0},Dy=new ht,jd=new st;jd.set(-1,0,0,0,1,0,0,0,1);function Fy(n,e,t,i,s,r){let a=new at(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,m=null;function x(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Pi||g===es||g===ea||g===ta)&&v.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(v):_=e.get(_)}return _}function p(v){let _=v.background,g=d.get(v);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(v,g));let M=v.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==M){let U=_.image;if(!(U&&(_.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;m===null&&(m=new xu(n)),g.renderTarget=m.fromTexture(_,M,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function y(v){let _=!1,g=x(v);g===null?A(a,o):g&&g.isColor&&(A(g,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,_){let g=x(_);g&&g.isCubeTexture?(c===void 0&&(c=new nn(new Zi(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:_s(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,U,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=pt.getTransfer(g.colorSpace)!==St,(u!==g||f!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new nn(new Ji(2,2),new Wn({name:"BackgroundMaterial",uniforms:_s(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=pt.getTransfer(g.colorSpace)!==St,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,_){v.getRGB(bl,du(n)),t.buffers.color.setClear(bl.r,bl.g,bl.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,A(a,o)},render:y,addToRenderList:S,dispose:b}}function Ny(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(B,E,H,O,z){let X=!1,F=f(B,O,H,E);r!==F&&(r=F,c(r.object)),X=d(B,O,H,z),X&&m(B,O,H,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(B,E,H,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function f(B,E,H,O){let z=O.wireframe===!0,X=i[E.id];X===void 0&&(X={},i[E.id]=X);let F=B.isInstancedMesh===!0?B.id:0,R=X[F];R===void 0&&(R={},X[F]=R);let D=R[H.id];D===void 0&&(D={},R[H.id]=D);let I=D[z];return I===void 0&&(I=h(l()),D[z]=I),I}function h(B){let E=[],H=[],O=[];for(let z=0;z<t;z++)E[z]=0,H[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:H,attributeDivisors:O,object:B,attributes:{},index:null}}function d(B,E,H,O){let z=r.attributes,X=E.attributes,F=0,R=H.getAttributes();for(let D in R)if(R[D].location>=0){let L=z[D],V=X[D];if(V===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(V=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(V=B.instanceColor)),L===void 0||L.attribute!==V||V&&L.data!==V.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function m(B,E,H,O){let z={},X=E.attributes,F=0,R=H.getAttributes();for(let D in R)if(R[D].location>=0){let L=X[D];L===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(L=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(L=B.instanceColor));let V={};V.attribute=L,L&&L.data&&(V.data=L.data),z[D]=V,F++}r.attributes=z,r.attributesNum=F,r.index=O}function x(){let B=r.newAttributes;for(let E=0,H=B.length;E<H;E++)B[E]=0}function p(B){y(B,0)}function y(B,E){let H=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;H[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),z[B]!==E&&(n.vertexAttribDivisor(B,E),z[B]=E)}function S(){let B=r.newAttributes,E=r.enabledAttributes;for(let H=0,O=E.length;H<O;H++)E[H]!==B[H]&&(n.disableVertexAttribArray(H),E[H]=0)}function A(B,E,H,O,z,X,F){F===!0?n.vertexAttribIPointer(B,E,H,z,X):n.vertexAttribPointer(B,E,H,O,z,X)}function b(B,E,H,O){x();let z=O.attributes,X=H.getAttributes(),F=E.defaultAttributeValues;for(let R in X){let D=X[R];if(D.location>=0){let I=z[R];if(I===void 0&&(R==="instanceMatrix"&&B.instanceMatrix&&(I=B.instanceMatrix),R==="instanceColor"&&B.instanceColor&&(I=B.instanceColor)),I!==void 0){let L=I.normalized,V=I.itemSize,J=e.get(I);if(J===void 0)continue;let W=J.buffer,Y=J.type,se=J.bytesPerElement,le=Y===n.INT||Y===n.UNSIGNED_INT||I.gpuType===Uo;if(I.isInterleavedBufferAttribute){let ie=I.data,ge=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,be=I.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)y(D.location+ue,ie.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ue=0;ue<D.locationSize;ue++)p(D.location+ue);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ue=0;ue<D.locationSize;ue++)A(D.location+ue,V/D.locationSize,Y,L,ge*se,(be+V/D.locationSize*ue)*se,le)}else{if(I.isInstancedBufferAttribute){for(let ie=0;ie<D.locationSize;ie++)y(D.location+ie,I.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ie=0;ie<D.locationSize;ie++)p(D.location+ie);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ie=0;ie<D.locationSize;ie++)A(D.location+ie,V/D.locationSize,Y,L,V*se,V/D.locationSize*ie*se,le)}}else if(F!==void 0){let L=F[R];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(D.location,L);break;case 3:n.vertexAttrib3fv(D.location,L);break;case 4:n.vertexAttrib4fv(D.location,L);break;default:n.vertexAttrib1fv(D.location,L)}}}}S()}function v(){U();for(let B in i){let E=i[B];for(let H in E){let O=E[H];for(let z in O){let X=O[z];for(let F in X)u(X[F].object),delete X[F];delete O[z]}}delete i[B]}}function _(B){if(i[B.id]===void 0)return;let E=i[B.id];for(let H in E){let O=E[H];for(let z in O){let X=O[z];for(let F in X)u(X[F].object),delete X[F];delete O[z]}}delete i[B.id]}function g(B){for(let E in i){let H=i[E];for(let O in H){let z=H[O];if(z[B.id]===void 0)continue;let X=z[B.id];for(let F in X)u(X[F].object),delete X[F];delete z[B.id]}}}function M(B){for(let E in i){let H=i[E],O=B.isInstancedMesh===!0?B.id:0,z=H[O];if(z!==void 0){for(let X in z){let F=z[X];for(let R in F)u(F[R].object),delete F[R];delete z[X]}delete H[O],Object.keys(H).length===0&&delete i[E]}}}function U(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:k,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function Uy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ti&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==kn&&g!==Un&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:v,samples:_}}function Oy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Qn,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,y=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let S=r?0:i,A=S*4,b=y.clippingState||null;l.value=b,b=u(m,h,A,d);for(let v=0;v!==A;++v)b[v]=t[v];y.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let y=d+x*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<y)&&(p=new Float32Array(y));for(let A=0,b=d;A!==x;++A,b+=4)a.copy(f[A]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Dd=256,By=3,Vy=20,ef=256,tf=16,Hy=3,Gy=new ne,Wy=new at,or=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Gy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Wy));let p=new nr(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dd,Ml(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===es?this._setSize(e.image.length===0?Dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=El(e,!1,!1),i=Math.log2(e)-By;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=El(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=qy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Hy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Xy(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qy(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yy(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ky(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ea||d===ta)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new ha(m.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===ea||d===ta,x=d===Pi||d===es;if(m||x){let p=t.get(h),y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new or(n)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let S=h.image;return m&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new or(n)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,d){return d===ea?h.mapping=Pi:d===ta&&(h.mapping=es),h}function l(h){let d=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Zy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ci("WebGLRenderer: "+i+" extension not supported."),s}}}function Jy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,y=0;if(p===void 0)return;let S=x!==null?x.count:p.count-1,A=p.count>=65535?Ur:Nr,b=new A(Math.ceil(S/3)*6,1),v=b.array;if(x!==null){let g=x.array;y=x.version;for(let M=0,U=0;M<S;M+=3){let k=g[M+0],B=g[M+1],E=g[M+2];v[U++]=k,v[U++]=B,v[U++]=B,v[U++]=E,v[U++]=E,v[U++]=k}}else{y=p.version;for(let g=0,M=0;g<S;g+=3){let U=g+0,k=g+1,B=g+2;v[M++]=U,v[M++]=k,v[M++]=k,v[M++]=B,v[M++]=B,v[M++]=U}}b.version=y;let _=r.get(m);_&&e.remove(_),r.set(m,b)}function h(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function $y(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Qy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jy(n,e,t){let i=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let U=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let b=o.attributes.position.count*A,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*v*4*f),g=new Dr(_,b,v,f);g.type=Un,g.needsUpdate=!0;let M=A*4;for(let k=0;k<f;k++){let B=p[k],E=y[k],H=S[k],O=b*v*4*k;for(let z=0;z<B.count;z++){let X=z*M;d===!0&&(s.fromBufferAttribute(B,z),_[O+X+0]=s.x,_[O+X+1]=s.y,_[O+X+2]=s.z,_[O+X+3]=0),m===!0&&(s.fromBufferAttribute(E,z),_[O+X+4]=s.x,_[O+X+5]=s.y,_[O+X+6]=s.z,_[O+X+7]=0),x===!0&&(s.fromBufferAttribute(H,z),_[O+X+8]=s.x,_[O+X+9]=s.y,_[O+X+10]=s.z,_[O+X+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new Qe(b,v)},i.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ex(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var tx={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[jr]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function nx(n,e,t,i,s,r){let a=new Fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gn;u.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new An([0,2,0,0,2,0],2));let f=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new nn(u,f),d=new $r(-1,1,1,-1,0,1),m=null,x=null,p=!1,y,S=null,A=[],b=!1,v=performance.now();this.setSize=function(_,g){a.setSize(_,g),o!==null&&o.setSize(_,g),l!==null&&l.setSize(_,g);for(let M=0;M<A.length;M++){let U=A[M];U.setSize&&U.setSize(_,g)}},this.setEffects=function(_){A=_,b=A.length>0&&A[0].isRenderPass===!0;let g=a.width,M=a.height;A.length>0&&o===null&&(o=new Fn(g,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(g,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&A.some(k=>k.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Ii(g,M),r===!0&&(c.format=mi,c.type=xs)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let k=0;k<A.length;k++){let B=A[k];B.setSize&&B.setSize(g,M),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(_,g){if(p||_.toneMapping===pi&&A.length===0)return!1;if(S=g,g!==null){let M=g.width,U=g.height;(a.width!==M||a.height!==U)&&this.setSize(M,U)}return b===!1&&_.setRenderTarget(a),y=_.toneMapping,_.toneMapping=pi,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=y,p=!0;let g=performance.now(),M=(g-v)/1e3;v=g;let U=a,k=o;for(let B=0;B<A.length;B++){let E=A[B];E.enabled!==!1&&(E.render(_,k,U,M),E.needsSwap!==!1&&(U=k,k=k===o?l:o))}if(m!==_.outputColorSpace||x!==_.toneMapping){m=_.outputColorSpace,x=_.toneMapping,f.defines={},pt.getTransfer(m)===St&&(f.defines.SRGB_TRANSFER="");let B=tx[x];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,_.setRenderTarget(S),_.render(h,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var nf=new ln,sf=new Ii(1,1),rf=new Hr(1),af=new Dr,of=new vo,lf=new Vr,Fd=[],Nd=[],Ud=new Float32Array(16),zd=new Float32Array(9),Od=new Float32Array(4);function cr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cl(n,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Od.set(i),n.uniformMatrix2fv(this.addr,!1,Od),$t(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;zd.set(i),n.uniformMatrix3fv(this.addr,!1,zd),$t(t,i)}}function cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Ud.set(i),n.uniformMatrix4fv(this.addr,!1,Ud),$t(t,i)}}function ux(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Rl(n){return n.version===0&&(n.compareFunction=lu,n.needsUpdate=!0),n}function xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rl(sf):r=nf,t.setTexture2D(e||r,s)}function _x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||of,s)}function vx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rl(rf):r=lf,t.setTextureCube(e||r,s)}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||af,s)}function Mx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Sx}}function bx(n,e){n.uniform1fv(this.addr,e)}function wx(n,e){let t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ax(n,e){let t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ex(n,e){let t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function Tx(n,e){let t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cx(n,e){let t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rx(n,e){let t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kx(n,e){n.uniform1iv(this.addr,e)}function Ix(n,e){n.uniform2iv(this.addr,e)}function Px(n,e){n.uniform3iv(this.addr,e)}function Lx(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Ux(n,e){n.uniform4uiv(this.addr,e)}function zx(n,e,t){let i=this.cache,s=e.length,r=Cl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rl(sf):a=nf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ox(n,e,t){let i=this.cache,s=e.length,r=Cl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||of,r[a])}function Bx(n,e,t){let i=this.cache,s=e.length,r=Cl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rl(rf):a=lf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Vx(n,e,t){let i=this.cache,s=e.length,r=Cl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||af,r[a])}function Hx(n){switch(n){case 5126:return bx;case 35664:return wx;case 35665:return Ax;case 35666:return Ex;case 35674:return Tx;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return kx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Fx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Vx}}var _u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Bd(n,e){n.seq.push(e),n.map[e.id]=e}function Gx(n,e,t){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),a=gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bd(t,c===void 0?new _u(o,n,e):new vu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Su(o),Bd(t,f)),t=f}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Gx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Vd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Wx=37297,Xx=0;function qx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Hd=new st;function Yx(n){pt._getMatrix(Hd,pt.workingColorSpace,n);let e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Lr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qx(n.getShaderSource(e),o)}else return r}function Kx(n,e){let t=Yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zx={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[Kc]:"ACESFilmic",[Jc]:"AgX",[jr]:"Neutral",[Zc]:"Custom"};function Jx(n,e){let t=Zx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new ne;function $x(){pt.getLuminanceCoefficients(wl);let n=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function jx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ua(n){return n!==""}function Wd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(t_,n_)}function n_(n,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(i_,s_)}function s_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r_={[ms]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function a_(n){return r_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o_={[es]:"ENVMAP_MODE_REFRACTION"};function l_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":o_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c_={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function u_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":c_[n.combine]||"ENVMAP_BLENDING_NONE"}function h_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=a_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l_(t),f=u_(t),h=Qx(t),d=jx(r),m=s.createProgram(),x,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ua).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(x=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?lt.tonemapping_pars_fragment:"",t.toneMapping!==pi?Jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),$x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Mu(a),a=Wd(a,t),a=Xd(a,t),o=Mu(o),o=Wd(o,t),o=Xd(o,t),a=qd(a),o=qd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=y+x+a,A=y+p+o,b=Vd(s,s.VERTEX_SHADER,S),v=Vd(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,v),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(k){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",E=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(v)||"",O=B.trim(),z=E.trim(),X=H.trim(),F=!0,R=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,v);else{let D=Gd(s,b,"vertex"),I=Gd(s,v,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+O+`
`+D+`
`+I)}else O!==""?nt("WebGLProgram: Program Info Log:",O):(z===""||X==="")&&(R=!1);R&&(k.diagnostics={runnable:F,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(b),s.deleteShader(v),g=new ar(s,m),M=e_(s,m)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,Wx)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=v,this}var d_=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}};function f_(n){return n===ts||n===aa||n===oa}function p_(n,e,t,i,s,r){let a=new Ks,o=new bu,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,M,U,k,B,E){let H=k.fog,O=B.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?k.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||z,X),R=h[g.type],D=i.precision;g.precision!==null&&(D=i.getMaxPrecision(g.precision),D!==g.precision&&nt("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let I=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,L=I!==void 0?I.length:0,V=0;O.morphAttributes.position!==void 0&&(V=1),O.morphAttributes.normal!==void 0&&(V=2),O.morphAttributes.color!==void 0&&(V=3);let J,W,Y,se;if(R){let _e=yi[R];J=_e.vertexShader,W=_e.fragmentShader}else{J=g.vertexShader,W=g.fragmentShader;let _e=o.getVertexShaderStage(g),Fe=o.getFragmentShaderStage(g);o.update(g,_e,Fe),Y=_e.id,se=Fe.id}let le=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,be=B.isBatchedMesh===!0,ue=!!g.map,Te=!!g.matcap,Ee=!!F,Ie=Ee&&F.isPMREMTexture===!0,je=!!g.aoMap,ve=!!g.lightMap,Pe=!!g.bumpMap&&g.wireframe===!1,Oe=!!g.normalMap,Ye=!!g.displacementMap,Ze=!!g.emissiveMap,xt=!!g.metalnessMap,Mt=!!g.roughnessMap,kt=g.anisotropy>0,j=g.clearcoat>0,Ve=g.diffuseRoughness>0,rt=g.dispersion>0,et=g.retroreflectivity>0,Ae=g.iridescence>0,Xe=g.sheen>0,oe=g.transmission>0,Se=kt&&!!g.anisotropyMap,C=j&&!!g.clearcoatMap,w=j&&!!g.clearcoatNormalMap,Z=j&&!!g.clearcoatRoughnessMap,pe=Ve&&!!g.diffuseRoughnessMap,ye=Ae&&!!g.iridescenceMap,we=Ae&&!!g.iridescenceThicknessMap,Re=Xe&&!!g.sheenColorMap,fe=Xe&&!!g.sheenRoughnessMap,$=!!g.specularMap,G=!!g.specularColorMap,te=!!g.specularIntensityMap,P=oe&&!!g.transmissionMap,K=oe&&!!g.thicknessMap,ee=!!g.gradientMap,re=!!g.alphaMap,de=g.alphaTest>0,xe=!!g.alphaHash,ke=!!g.extensions,ae=pi;g.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ce=Ie?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Me={shaderID:R,shaderType:g.type,shaderName:g.name,vertexShader:J,fragmentShader:W,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:be,batchingColor:be&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ue,matcap:Te,envMap:Ee,envMapMode:Ee&&F.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Ce.length-1:null,envMapSize:Ie?Ce[0].width:null,aoMap:je,lightMap:ve,bumpMap:Pe,normalMap:Oe,displacementMap:Ye,emissiveMap:Ze,normalMapObjectSpace:Oe&&g.normalMapType===md,normalMapTangentSpace:Oe&&g.normalMapType===vl,packedNormalMap:Oe&&g.normalMapType===vl&&f_(g.normalMap.format),metalnessMap:xt,roughnessMap:Mt,anisotropy:kt,anisotropyMap:Se,clearcoat:j,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Ve,diffuseRoughnessMap:pe,dispersion:rt,retroreflection:et,iridescence:Ae,iridescenceMap:ye,iridescenceThicknessMap:we,sheen:Xe,sheenColorMap:Re,sheenRoughnessMap:fe,specularMap:$,specularColorMap:G,specularIntensityMap:te,transmission:oe,transmissionMap:P,thicknessMap:K,gradientMap:ee,opaque:g.transparent===!1&&g.blending===sr&&g.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:xe,combine:g.combine,mapUv:ue&&d(g.map.channel),aoMapUv:je&&d(g.aoMap.channel),lightMapUv:ve&&d(g.lightMap.channel),bumpMapUv:Pe&&d(g.bumpMap.channel),normalMapUv:Oe&&d(g.normalMap.channel),displacementMapUv:Ye&&d(g.displacementMap.channel),emissiveMapUv:Ze&&d(g.emissiveMap.channel),metalnessMapUv:xt&&d(g.metalnessMap.channel),roughnessMapUv:Mt&&d(g.roughnessMap.channel),anisotropyMapUv:Se&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:fe&&d(g.sheenRoughnessMap.channel),specularMapUv:$&&d(g.specularMap.channel),specularColorMapUv:G&&d(g.specularColorMap.channel),specularIntensityMapUv:te&&d(g.specularIntensityMap.channel),transmissionMapUv:P&&d(g.transmissionMap.channel),thicknessMapUv:K&&d(g.thicknessMap.channel),alphaMapUv:re&&d(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Oe||kt),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(ue||re),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&Oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:V,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:ue&&g.map.isVideoTexture===!0&&pt.getTransfer(g.map.colorSpace)===St,decodeVideoTextureEmissive:Ze&&g.emissiveMap.isVideoTexture===!0&&pt.getTransfer(g.emissiveMap.colorSpace)===St,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===fi,flipSided:g.side===zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ke&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&g.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)M.push(U),M.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(M,g),y(M,g)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function y(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let M=h[g.type],U;if(M){let k=yi[M];U=Cd.clone(k.uniforms)}else U=g.uniforms;return U}function A(g,M){let U=u.get(M);return U!==void 0?++U.usedTimes:(U=new h_(n,M,g,s),c.push(U),u.set(M,U)),U}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function v(g){o.remove(g)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:v,programs:c,dispose:_}}function m_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function g_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,x,p,y){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:y},n[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=m,S.materialVariant=a(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=p,S.group=y),e++,S}function l(h,d,m,x,p,y,S){S.reversedDepth===!0&&(p=-p);let A=o(h,d,m,x,p,y);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(h,d,m,x,p,y){let S=o(h,d,m,x,p,y);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||g_),i.length>1&&i.sort(d||Kd),s.length>1&&s.sort(d||Kd)}function f(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function y_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Zd,n.set(i,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function x_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new at};break;case"SpotLight":t={position:new ne,direction:new ne,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function __(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var v_=0;function S_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M_(n){let e=new x_,t=__(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ne,r=new ht,a=new ht;function o(c){let u=0,f=0,h=0,d=0,m=0,x=0,p=0,y=0,S=0,A=0,b=0,v=0,_=0,g=0,M=0,U=0;c.sort(S_);for(let B=0,E=c.length;B<E;B++){let H=c[B],O=H.color,z=H.intensity,X=H.distance,F=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ts?F=H.shadow.map.texture:F=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)u+=O.r*z,f+=O.g*z,h+=O.b*z;else if(H.isSunLight){let R=e.get(H);if(R.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let D=H.shadow,I=t.get(H);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[m]=I,i.sunShadowMap[m]=F;let L=D.getViewportCount();for(let V=0;V<L;V++)i.sunShadowMatrix[x+V]=D.getMatrix(V),i.sunShadowCascade[x+V]=D._cascadeData[V];x+=L,m++}i.sun[d]=R,d++}else if(H.isDirectionalLight){let R=e.get(H);if(R.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let D=H.shadow,I=t.get(H);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=H.shadow.matrix,v++}i.directional[p]=R,p++}else if(H.isSpotLight){let R=e.get(H);R.position.setFromMatrixPosition(H.matrixWorld),R.color.copy(O).multiplyScalar(z),R.distance=X,R.coneCos=Math.cos(H.angle),R.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),R.decay=H.decay,i.spot[S]=R;let D=H.shadow;if(H.map&&(i.spotLightMap[M]=H.map,M++,D.updateMatrices(H),H.castShadow&&U++),i.spotLightMatrix[S]=D.matrix,H.castShadow){let I=t.get(H);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,i.spotShadow[S]=I,i.spotShadowMap[S]=F,g++}S++}else if(H.isRectAreaLight){let R=e.get(H);R.color.copy(O).multiplyScalar(z),R.halfWidth.set(H.width*.5,0,0),R.halfHeight.set(0,H.height*.5,0),i.rectArea[A]=R,A++}else if(H.isPointLight){let R=e.get(H);if(R.color.copy(H.color).multiplyScalar(H.intensity),R.distance=H.distance,R.decay=H.decay,H.castShadow){let D=H.shadow,I=t.get(H);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,I.shadowCameraNear=D.camera.near,I.shadowCameraFar=D.camera.far,i.pointShadow[y]=I,i.pointShadowMap[y]=F,i.pointShadowMatrix[y]=H.shadow.matrix,_++}i.point[y]=R,y++}else if(H.isHemisphereLight){let R=e.get(H);R.skyColor.copy(H.color).multiplyScalar(z),R.groundColor.copy(H.groundColor).multiplyScalar(z),i.hemi[b]=R,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let k=i.hash;(k.sunLength!==d||k.directionalLength!==p||k.pointLength!==y||k.spotLength!==S||k.rectAreaLength!==A||k.hemiLength!==b||k.numSunShadows!==m||k.numDirectionalShadows!==v||k.numPointShadows!==_||k.numSpotShadows!==g||k.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=p,i.spot.length=S,i.rectArea.length=A,i.point.length=y,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-U,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=U,k.sunLength=d,k.directionalLength=p,k.pointLength=y,k.spotLength=S,k.rectAreaLength=A,k.hemiLength=b,k.numSunShadows=m,k.numDirectionalShadows=v,k.numPointShadows=_,k.numSpotShadows=g,k.numSpotMaps=M,i.version=v_++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,p=0,y=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let b=c[S];if(b.isSunLight){let v=i.sun[f];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(y),f++}else if(b.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),h++}else if(b.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),m++}else if(b.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(y),a.identity(),r.copy(b.matrixWorld),r.premultiply(y),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(y),d++}else if(b.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(y),p++}}}return{setup:o,setupView:l,state:i}}function Jd(n){let e=new M_(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jd(n),e.set(s,[o])):r>=a.length?(o=new Jd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,E_=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],T_=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],$d=new ht,ca=new ne,yu=new ne;function C_(n,e,t){let i=new Ki,s=new Qe,r=new Qe,a=new bt,o=new js,l=new bo,c={},u=t.maxTextureSize,f={[di]:zt,[zt]:di,[fi]:fi},h=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:w_,fragmentShader:A_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Gn;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let y=this.type;this.render=function(_,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===qh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let U=n.getRenderTarget(),k=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),E=n.state;E.setBlending(gs),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let H=y!==this.type;H&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=_.length;O<z;O++){let X=_[O],F=X.shadow;if(F===void 0){nt("WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let R=F.getFrameExtents();s.multiply(R),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/R.x),s.x=r.x*R.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/R.y),s.y=r.y*R.y,F.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=D,F.map===null||H===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ir){if(X.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Fn(s.x,s.y,{format:ts,type:ei,minFilter:En,magFilter:En,generateMipmaps:!1}),F.map.texture.name=X.name+".shadowMap",F.map.depthTexture=new Ii(s.x,s.y,Un),F.map.depthTexture.name=X.name+".shadowMapDepth",F.map.depthTexture.format=ui,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt}else X.isPointLight?(F.map=new ha(s.x),F.map.depthTexture=new Hr(s.x,jn)):(F.map=new Fn(s.x,s.y),F.map.depthTexture=new Ii(s.x,s.y,jn)),F.map.depthTexture.name=X.name+".shadowMap",F.map.depthTexture.format=ui,this.type===ms?(F.map.depthTexture.compareFunction=D?ou:au,F.map.depthTexture.minFilter=En,F.map.depthTexture.magFilter=En):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let I=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();X.isPointLight!==!0&&F.updateMatrices(X,M);let L=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let V=0;V<I;V++){let J=F.getCamera(V);if(X.isPointLight){let W=F.camera,Y=F.matrix,se=X.distance||W.far;se!==W.far&&(W.far=se,W.updateProjectionMatrix()),ca.setFromMatrixPosition(X.matrixWorld),W.position.copy(ca),yu.copy(W.position),yu.add(E_[V]),W.up.copy(T_[V]),W.lookAt(yu),W.updateMatrixWorld(),Y.makeTranslation(-ca.x,-ca.y,-ca.z),$d.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix($d,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,V),n.clear();else{V===0&&(n.setRenderTarget(F.map),n.clear());let W=F.getViewport(V);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),E.viewport(a)}i=F.getFrustum(V),b(g,M,J,X,L,this.type)}F.isPointLightShadow!==!0&&this.type===ir&&S(F,M),F.needsUpdate=!1}y=this.type,p.needsUpdate=!1,n.setRenderTarget(U,k,B)};function S(_,g){let M=e.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Fn(s.x,s.y,{format:ts,type:ei}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,M,h,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,M,d,x,null)}function A(_,g,M,U){let k=null,B=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(B!==void 0)k=B;else if(k=M.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let E=k.uuid,H=g.uuid,O=c[E];O===void 0&&(O={},c[E]=O);let z=O[H];z===void 0&&(z=k.clone(),O[H]=z,g.addEventListener("dispose",v)),k=z}if(k.visible=g.visible,k.wireframe=g.wireframe,U===ir?k.side=g.shadowSide!==null?g.shadowSide:g.side:k.side=g.shadowSide!==null?g.shadowSide:f[g.side],k.alphaMap=g.alphaMap,k.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,k.map=g.map,k.clipShadows=g.clipShadows,k.clippingPlanes=g.clippingPlanes,k.clipIntersection=g.clipIntersection,k.displacementMap=g.displacementMap,k.displacementScale=g.displacementScale,k.displacementBias=g.displacementBias,k.wireframeLinewidth=g.wireframeLinewidth,k.linewidth=g.linewidth,M.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let E=n.properties.get(k);E.light=M}return k}function b(_,g,M,U,k,B){if(_.visible===!1)return;if(_.layers.test(k)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&B===ir)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let O=e.update(_),z=_.material;if(Array.isArray(z)){let X=O.groups;for(let F=0,R=X.length;F<R;F++){let D=X[F],I=z[D.materialIndex];if(I&&I.visible){let L=A(_,I,U,B);_.onBeforeShadow(n,_,g,M,O,L,D),n.renderBufferDirect(M,null,O,L,_,D),_.onAfterShadow(n,_,g,M,O,L,D)}}}else if(z.visible){let X=A(_,z,U,B);_.onBeforeShadow(n,_,g,M,O,X,null),n.renderBufferDirect(M,null,O,X,_,null),_.onAfterShadow(n,_,g,M,O,X,null)}}let H=_.children;for(let O=0,z=H.length;O<z;O++)b(H[O],g,M,U,k,B)}function v(_){_.target.removeEventListener("dispose",v);for(let M in c){let U=c[M],k=_.target.uuid;k in U&&(U[k].dispose(),delete U[k])}}}function R_(n,e){function t(){let P=!1,K=new bt,ee=null,re=new bt(0,0,0,0);return{setMask:function(de){ee!==de&&!P&&(n.colorMask(de,de,de,de),ee=de)},setLocked:function(de){P=de},setClear:function(de,xe,ke,ae,Ce){Ce===!0&&(de*=ae,xe*=ae,ke*=ae),K.set(de,xe,ke,ae),re.equals(K)===!1&&(n.clearColor(de,xe,ke,ae),re.copy(K))},reset:function(){P=!1,ee=null,re.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,ee=null,re=null,de=null;return{setReversed:function(xe){if(K!==xe){let ke=e.get("EXT_clip_control");xe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),K=xe;let ae=de;de=null,this.setClear(ae)}},getReversed:function(){return K},setTest:function(xe){xe?ie(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!P&&(n.depthMask(xe),ee=xe)},setFunc:function(xe){if(K&&(xe=Ed[xe]),re!==xe){switch(xe){case ao:n.depthFunc(n.NEVER);break;case oo:n.depthFunc(n.ALWAYS);break;case lo:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case co:n.depthFunc(n.EQUAL);break;case uo:n.depthFunc(n.GEQUAL);break;case ho:n.depthFunc(n.GREATER);break;case fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=xe}},setLocked:function(xe){P=xe},setClear:function(xe){de!==xe&&(de=xe,K&&(xe=1-xe),n.clearDepth(xe))},reset:function(){P=!1,ee=null,re=null,de=null,K=!1}}}function s(){let P=!1,K=null,ee=null,re=null,de=null,xe=null,ke=null,ae=null,Ce=null;return{setTest:function(Me){P||(Me?ie(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Me){K!==Me&&!P&&(n.stencilMask(Me),K=Me)},setFunc:function(Me,_e,Fe){(ee!==Me||re!==_e||de!==Fe)&&(n.stencilFunc(Me,_e,Fe),ee=Me,re=_e,de=Fe)},setOp:function(Me,_e,Fe){(xe!==Me||ke!==_e||ae!==Fe)&&(n.stencilOp(Me,_e,Fe),xe=Me,ke=_e,ae=Fe)},setLocked:function(Me){P=Me},setClear:function(Me){Ce!==Me&&(n.clearStencil(Me),Ce=Me)},reset:function(){P=!1,K=null,ee=null,re=null,de=null,xe=null,ke=null,ae=null,Ce=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,y=null,S=null,A=null,b=null,v=null,_=null,g=null,M=new at(0,0,0),U=0,k=!1,B=null,E=null,H=null,O=null,z=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,R=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=R>=1):D.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=R>=2);let I=null,L={},V=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),W=new bt().fromArray(V),Y=new bt().fromArray(J);function se(P,K,ee,re){let de=new Uint8Array(4),xe=n.createTexture();n.bindTexture(P,xe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ee;ke++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(K+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return xe}let le={};le[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(Gs),Oe(!1),Ye(zc),ie(n.CULL_FACE),ve(gs);function ie(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function ge(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function be(P,K){return P===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===K&&h[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),h[n.DRAW_FRAMEBUFFER]=K,h[n.READ_FRAMEBUFFER]=K,!0):h[P]===K?!1:(n.bindFramebuffer(P,K),h[P]=K,!0)}function ue(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),h[P]||null}function Te(P,K){let ee=m,re=!1;if(P){ee=d.get(K),ee===void 0&&(ee=[],d.set(K,ee));let de=P.textures;if(ee.length!==de.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,ke=de.length;xe<ke;xe++)ee[xe]=n.COLOR_ATTACHMENT0+xe;ee.length=de.length,re=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,re=!0);re&&n.drawBuffers(ee)}function Ee(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let Ie={[ys]:n.FUNC_ADD,[Kh]:n.FUNC_SUBTRACT,[Zh]:n.FUNC_REVERSE_SUBTRACT};Ie[Jh]=n.MIN,Ie[$h]=n.MAX;let je={[Qh]:n.ZERO,[jh]:n.ONE,[ed]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[nd]:n.DST_ALPHA,[td]:n.ONE_MINUS_SRC_COLOR,[Gc]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[id]:n.ONE_MINUS_DST_ALPHA,[od]:n.CONSTANT_COLOR,[ld]:n.ONE_MINUS_CONSTANT_COLOR,[cd]:n.CONSTANT_ALPHA,[ud]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(P,K,ee,re,de,xe,ke,ae,Ce,Me){if(P===gs){p===!0&&(ge(n.BLEND),p=!1);return}if(p===!1&&(ie(n.BLEND),p=!0),P!==Yh){if(P!==y||Me!==k){if((S!==ys||v!==ys)&&(n.blendEquation(n.FUNC_ADD),S=ys,v=ys),Me)switch(P){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFunc(n.ONE,n.ONE);break;case Bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",P);break}else switch(P){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",P);break}A=null,b=null,_=null,g=null,M.set(0,0,0),U=0,y=P,k=Me}return}de=de||K,xe=xe||ee,ke=ke||re,(K!==S||de!==v)&&(n.blendEquationSeparate(Ie[K],Ie[de]),S=K,v=de),(ee!==A||re!==b||xe!==_||ke!==g)&&(n.blendFuncSeparate(je[ee],je[re],je[xe],je[ke]),A=ee,b=re,_=xe,g=ke),(ae.equals(M)===!1||Ce!==U)&&(n.blendColor(ae.r,ae.g,ae.b,Ce),M.copy(ae),U=Ce),y=P,k=!1}function Pe(P,K){P.side===fi?ge(n.CULL_FACE):ie(n.CULL_FACE);let ee=P.side===zt;K&&(ee=!ee),Oe(ee),P.blending===sr&&P.transparent===!1?ve(gs):ve(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(P){B!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),B=P)}function Ye(P){P!==Wh?(ie(n.CULL_FACE),P!==E&&(P===zc?n.cullFace(n.BACK):P===Xh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),E=P}function Ze(P){P!==H&&(F&&n.lineWidth(P),H=P)}function xt(P,K,ee){P?(ie(n.POLYGON_OFFSET_FILL),(O!==K||z!==ee)&&(O=K,z=ee,a.getReversed()&&(K=-K,ee=-ee),n.polygonOffset(K,ee))):ge(n.POLYGON_OFFSET_FILL)}function Mt(P){P?ie(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function kt(P){P===void 0&&(P=n.TEXTURE0+X-1),I!==P&&(n.activeTexture(P),I=P)}function j(P,K,ee){ee===void 0&&(I===null?ee=n.TEXTURE0+X-1:ee=I);let re=L[ee];re===void 0&&(re={type:void 0,texture:void 0},L[ee]=re),(re.type!==P||re.texture!==K)&&(I!==ee&&(n.activeTexture(ee),I=ee),n.bindTexture(P,K||le[P]),re.type=P,re.texture=K)}function Ve(){let P=L[I];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function Xe(){try{n.texSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function C(){try{n.texStorage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function w(){try{n.texStorage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Z(){try{n.texImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function pe(){try{n.texImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function ye(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function we(P,K){f[P]!==K&&(n.pixelStorei(P,K),f[P]=K)}function Re(P){W.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),W.copy(P))}function fe(P){Y.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function $(P,K){let ee=c.get(K);ee===void 0&&(ee=new WeakMap,c.set(K,ee));let re=ee.get(P);re===void 0&&(re=n.getUniformBlockIndex(K,P.name),n.uniformBlockBinding(K,re,re),ee.set(P,re))}function G(P,K,ee){let de=c.get(K).get(P);l[de]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ee),l[de]=ee)}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},I=null,L={},h={},l={},d=new WeakMap,m=[],x=null,p=!1,y=null,S=null,A=null,b=null,v=null,_=null,g=null,M=new at(0,0,0),U=0,k=!1,B=null,E=null,H=null,O=null,z=null,W.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:ge,bindFramebuffer:be,getBoundFramebuffer:ue,drawBuffers:Te,useProgram:Ee,setBlending:ve,setMaterial:Pe,setFlipSided:Oe,setCullFace:Ye,setLineWidth:Ze,setPolygonOffset:xt,setScissorTest:Mt,activeTexture:kt,bindTexture:j,unbindTexture:Ve,compressedTexImage2D:rt,compressedTexImage3D:et,texImage2D:Z,texImage3D:pe,pixelStorei:we,getParameter:ye,updateUBOMapping:$,uniformBlockBinding:G,texStorage2D:C,texStorage3D:w,texSubImage2D:Ae,texSubImage3D:Xe,compressedTexSubImage2D:oe,compressedTexSubImage3D:Se,scissor:Re,viewport:fe,reset:te}}function k_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,w){return p?new OffscreenCanvas(C,w):Xs("canvas")}function S(C,w,Z){let pe=1,ye=Se(C);if((ye.width>Z||ye.height>Z)&&(pe=Z/Math.max(ye.width,ye.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let we=Math.floor(pe*ye.width),Re=Math.floor(pe*ye.height);h===void 0&&(h=y(we,Re));let fe=w?y(we,Re):h;return fe.width=we,fe.height=Re,fe.getContext("2d").drawImage(C,0,0,we,Re),nt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+we+"x"+Re+")."),fe}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),C;return C}function A(C){return C.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,w,Z,pe,ye,we=!1){if(C!==null){if(n[C]!==void 0)return n[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Re;pe&&(Re=e.get("EXT_texture_norm16"),Re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=w;if(w===n.RED&&(Z===n.FLOAT&&(fe=n.R32F),Z===n.HALF_FLOAT&&(fe=n.R16F),Z===n.UNSIGNED_BYTE&&(fe=n.R8),Z===n.UNSIGNED_SHORT&&Re&&(fe=Re.R16_EXT),Z===n.SHORT&&Re&&(fe=Re.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(fe=n.R8UI),Z===n.UNSIGNED_SHORT&&(fe=n.R16UI),Z===n.UNSIGNED_INT&&(fe=n.R32UI),Z===n.BYTE&&(fe=n.R8I),Z===n.SHORT&&(fe=n.R16I),Z===n.INT&&(fe=n.R32I)),w===n.RG&&(Z===n.FLOAT&&(fe=n.RG32F),Z===n.HALF_FLOAT&&(fe=n.RG16F),Z===n.UNSIGNED_BYTE&&(fe=n.RG8),Z===n.UNSIGNED_SHORT&&Re&&(fe=Re.RG16_EXT),Z===n.SHORT&&Re&&(fe=Re.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(fe=n.RG8UI),Z===n.UNSIGNED_SHORT&&(fe=n.RG16UI),Z===n.UNSIGNED_INT&&(fe=n.RG32UI),Z===n.BYTE&&(fe=n.RG8I),Z===n.SHORT&&(fe=n.RG16I),Z===n.INT&&(fe=n.RG32I)),w===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),Z===n.UNSIGNED_INT&&(fe=n.RGB32UI),Z===n.BYTE&&(fe=n.RGB8I),Z===n.SHORT&&(fe=n.RGB16I),Z===n.INT&&(fe=n.RGB32I)),w===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),Z===n.UNSIGNED_INT&&(fe=n.RGBA32UI),Z===n.BYTE&&(fe=n.RGBA8I),Z===n.SHORT&&(fe=n.RGBA16I),Z===n.INT&&(fe=n.RGBA32I)),w===n.RGB&&(Z===n.UNSIGNED_SHORT&&Re&&(fe=Re.RGB16_EXT),Z===n.SHORT&&Re&&(fe=Re.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),w===n.RGBA){let $=we?Lr:pt.getTransfer(ye);Z===n.FLOAT&&(fe=n.RGBA32F),Z===n.HALF_FLOAT&&(fe=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(fe=$===St?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Re&&(fe=Re.RGBA16_EXT),Z===n.SHORT&&Re&&(fe=Re.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function g(C,w){let Z;return C?w===null||w===jn||w===xs?Z=n.DEPTH24_STENCIL8:w===Un?Z=n.DEPTH32F_STENCIL8:w===rr&&(Z=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===jn||w===xs?Z=n.DEPTH_COMPONENT24:w===Un?Z=n.DEPTH_COMPONENT32F:w===rr&&(Z=n.DEPTH_COMPONENT16),Z}function M(C,w){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function U(C){let w=new WeakRef(C);i.get(C).__ref=w,m.add(w),x.register(C,w,w)}function k(C){let w=i.get(C).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function B(C){H(C.target)}function E(C){O(C.target)}function H(C){C.removeEventListener("dispose",B),k(C),X(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",E),k(C),R(C)}function z(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):H(w))}m.clear(),f.clear()}function X(C){let w=i.get(C);if(w.__webglInit===void 0)return;let Z=C.source,pe=d.get(Z);if(pe){let ye=pe[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&F(C),Object.keys(pe).length===0&&d.delete(Z)}i.remove(C)}function F(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let Z=C.source,pe=d.get(Z);delete pe[w.__cacheKey],a.memory.textures--}function R(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&H(Z),C.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(w.__webglFramebuffer[ye]))for(let we=0;we<w.__webglFramebuffer[ye].length;we++)n.deleteFramebuffer(w.__webglFramebuffer[ye][we]);else n.deleteFramebuffer(w.__webglFramebuffer[ye]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ye])}else{if(Array.isArray(w.__webglFramebuffer))for(let ye=0;ye<w.__webglFramebuffer.length;ye++)n.deleteFramebuffer(w.__webglFramebuffer[ye]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ye=0;ye<w.__webglColorRenderbuffer.length;ye++)w.__webglColorRenderbuffer[ye]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ye]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pe=C.textures;for(let ye=0,we=pe.length;ye<we;ye++){let Re=i.get(pe[ye]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),a.memory.textures--),i.remove(pe[ye])}i.remove(C)}let D=0;function I(){D=0}function L(){return D}function V(C){D=C}function J(){let C=D;return C>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function W(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Y(C,w){let Z=i.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let pe=C.image;if(pe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Z,C,w);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+w)}function se(C,w){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){ve(Z,C,w);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+w)}function le(C,w){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){ve(Z,C,w);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+w)}function ie(C,w){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){Pe(Z,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+w)}let ge={[po]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[mo]:n.MIRRORED_REPEAT},be={[Nt]:n.NEAREST,[No]:n.NEAREST_MIPMAP_NEAREST,[Qc]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[fd]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},ue={[yd]:n.NEVER,[lu]:n.ALWAYS,[xd]:n.LESS,[au]:n.LEQUAL,[_d]:n.EQUAL,[ou]:n.GEQUAL,[vd]:n.GREATER,[Sd]:n.NOTEQUAL};function Te(C,w){let Z=w.magFilter,pe=w.minFilter;if(w.type===Un&&w.format!==ui&&w.format!==mi&&e.has("OES_texture_float_linear")===!1&&((Z!==Nt||pe!==Nt&&pe!==No)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Nt,pe=pe!==Nt&&pe!==En&&w.mipmaps.length>0?No:Nt),n.texParameteri(C,n.TEXTURE_WRAP_S,ge[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ge[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ge[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,be[Z]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,be[pe]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nt||w.minFilter!==Qc&&w.minFilter!==Li||w.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ee(C,w){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",B),U(w));let pe=w.source,ye=d.get(pe);ye===void 0&&(ye={},d.set(pe,ye));let we=W(w);if(we!==C.__cacheKey){ye[we]===void 0&&(ye[we]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ye[we].usedTimes++;let Re=ye[C.__cacheKey];Re!==void 0&&(ye[C.__cacheKey].usedTimes--,Re.usedTimes===0&&F(w)),C.__cacheKey=we,C.__webglTexture=ye[we].texture}return Z}function Ie(C,w,Z){return Math.floor(Math.floor(C/Z)/w)}function je(C,w,Z,pe){let we=C.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Z,pe,w.data);else{we.sort((te,P)=>te.start-P.start);let Re=0;for(let te=1;te<we.length;te++){let P=we[Re],K=we[te],ee=P.start+P.count,re=Ie(K.start,w.width,4),de=Ie(P.start,w.width,4);K.start<=ee+1&&re===de&&Ie(K.start+K.count-1,w.width,4)===re?P.count=Math.max(P.count,K.start+K.count-P.start):(++Re,we[Re]=K)}we.length=Re+1;let fe=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),G=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let te=0,P=we.length;te<P;te++){let K=we[te],ee=Math.floor(K.start/4),re=Math.ceil(K.count/4),de=ee%w.width,xe=Math.floor(ee/w.width),ke=re,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,de,xe,ke,ae,Z,pe,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function ve(C,w,Z){let pe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=n.TEXTURE_3D);let ye=Ee(C,w),we=w.source;t.bindTexture(pe,C.__webglTexture,n.TEXTURE0+Z);let Re=i.get(we);if(we.version!==Re.__version||ye===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ae=pt.getPrimaries(pt.workingColorSpace),Ce=w.colorSpace===Di?null:pt.getPrimaries(w.colorSpace),Me=w.colorSpace===Di||ae===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let $=S(w.image,!1,s.maxTextureSize);$=oe(w,$);let G=r.convert(w.format,w.colorSpace),te=r.convert(w.type),P=_(w.internalFormat,G,te,w.normalized,w.colorSpace,w.isVideoTexture);Te(pe,w);let K,ee=w.mipmaps,re=w.isVideoTexture!==!0,de=Re.__version===void 0||ye===!0,xe=we.dataReady,ke=M(w,$);if(w.isDepthTexture)P=g(w.format===mi,w.type),de&&(re?t.texStorage2D(n.TEXTURE_2D,1,P,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,G,te,null));else if(w.isDataTexture)if(ee.length>0){re&&de&&t.texStorage2D(n.TEXTURE_2D,ke,P,ee[0].width,ee[0].height);for(let ae=0,Ce=ee.length;ae<Ce;ae++)K=ee[ae],re?xe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,G,te,K.data):t.texImage2D(n.TEXTURE_2D,ae,P,K.width,K.height,0,G,te,K.data);w.generateMipmaps=!1}else re?(de&&t.texStorage2D(n.TEXTURE_2D,ke,P,$.width,$.height),xe&&je(w,$,G,te)):t.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,G,te,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,P,ee[0].width,ee[0].height,$.depth);for(let ae=0,Ce=ee.length;ae<Ce;ae++)if(K=ee[ae],w.format!==ti)if(G!==null)if(re){if(xe)if(w.layerUpdates.size>0){let Me=mu(K.width,K.height,w.format,w.type);for(let _e of w.layerUpdates){let Fe=K.data.subarray(_e*Me/K.data.BYTES_PER_ELEMENT,(_e+1)*Me/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,K.width,K.height,1,G,Fe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,$.depth,G,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,P,K.width,K.height,$.depth,0,K.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,$.depth,G,te,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,P,K.width,K.height,$.depth,0,G,te,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{re&&de&&t.texStorage2D(n.TEXTURE_2D,ke,P,ee[0].width,ee[0].height);for(let ae=0,Ce=ee.length;ae<Ce;ae++)K=ee[ae],w.format!==ti?G!==null?re?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,G,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,P,K.width,K.height,0,K.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?xe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,G,te,K.data):t.texImage2D(n.TEXTURE_2D,ae,P,K.width,K.height,0,G,te,K.data)}else if(w.isDataArrayTexture)if(re){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,P,$.width,$.height,$.depth),xe)if(w.layerUpdates.size>0){let ae=mu($.width,$.height,w.format,w.type);for(let Ce of w.layerUpdates){let Me=$.data.subarray(Ce*ae/$.data.BYTES_PER_ELEMENT,(Ce+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,$.width,$.height,1,G,te,Me)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,G,te,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,G,te,$.data);else if(w.isData3DTexture)re?(de&&t.texStorage3D(n.TEXTURE_3D,ke,P,$.width,$.height,$.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,G,te,$.data)):t.texImage3D(n.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,G,te,$.data);else if(w.isFramebufferTexture){if(de)if(re)t.texStorage2D(n.TEXTURE_2D,ke,P,$.width,$.height);else{let ae=$.width,Ce=$.height;for(let Me=0;Me<ke;Me++)t.texImage2D(n.TEXTURE_2D,Me,P,ae,Ce,0,G,te,null),ae>>=1,Ce>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ae){ae.appendChild($),f.add(w),ae.onpaint=Fe=>{let it=Fe.changedElements;for(let At of f)it.includes(At.image)&&(At.needsUpdate=!0)},ae.requestPaint();return}let Ce;try{Ce=ae.getElementImageDefaultSize($)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;ae.requestPaint();return}let Me=Math.ceil(Ce.width),_e=Math.ceil(Ce.height);if(Me===0||_e===0)return;(de||C.__width!==Me||C.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Me,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Me,C.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Me,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(re&&de){let ae=Se(ee[0]);t.texStorage2D(n.TEXTURE_2D,ke,P,ae.width,ae.height)}for(let ae=0,Ce=ee.length;ae<Ce;ae++)K=ee[ae],re?xe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,G,te,K):t.texImage2D(n.TEXTURE_2D,ae,P,G,te,K);w.generateMipmaps=!1}else if(re){if(de){let ae=Se($);t.texStorage2D(n.TEXTURE_2D,ke,P,ae.width,ae.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G,te,$)}else t.texImage2D(n.TEXTURE_2D,0,P,G,te,$);A(w)&&w.mipmapsAutoUpdate===!0&&b(pe),Re.__version=we.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pe(C,w,Z){if(w.image.length!==6)return;let pe=Ee(C,w),ye=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Z);let we=i.get(ye);if(ye.version!==we.__version||pe===!0){t.activeTexture(n.TEXTURE0+Z);let Re=pt.getPrimaries(pt.workingColorSpace),fe=w.colorSpace===Di?null:pt.getPrimaries(w.colorSpace),$=w.colorSpace===Di||Re===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let G=w.isCompressedTexture||w.image[0].isCompressedTexture,te=w.image[0]&&w.image[0].isDataTexture,P=[];for(let _e=0;_e<6;_e++)!G&&!te?P[_e]=S(w.image[_e],!0,s.maxCubemapSize):P[_e]=te?w.image[_e].image:w.image[_e],P[_e]=oe(w,P[_e]);let K=P[0],ee=r.convert(w.format,w.colorSpace),re=r.convert(w.type),de=_(w.internalFormat,ee,re,w.normalized,w.colorSpace),xe=w.isVideoTexture!==!0,ke=we.__version===void 0||pe===!0,ae=ye.dataReady,Ce=M(w,K);Te(n.TEXTURE_CUBE_MAP,w);let Me;if(w.isDepthTexture){if(de=g(w.format===mi,w.type),ke)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,K.width,K.height,0,ee,re,null)}else if(G){xe&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,de,K.width,K.height);for(let _e=0;_e<6;_e++){Me=P[_e].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){let it=Me[Fe];w.format!==ti?ee!==null?xe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,it.width,it.height,ee,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,de,it.width,it.height,0,it.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,it.width,it.height,ee,re,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,de,it.width,it.height,0,ee,re,it.data)}}}else{if(Me=w.mipmaps,xe&&ke){Me.length>0&&Ce++;let _e=Se(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,de,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(te){xe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,P[_e].width,P[_e].height,ee,re,P[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,P[_e].width,P[_e].height,0,ee,re,P[_e].data);for(let Fe=0;Fe<Me.length;Fe++){let At=Me[Fe].image[_e].image;xe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,At.width,At.height,ee,re,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,de,At.width,At.height,0,ee,re,At.data)}}else{xe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ee,re,P[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,ee,re,P[_e]);for(let Fe=0;Fe<Me.length;Fe++){let it=Me[Fe];xe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,ee,re,it.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,de,ee,re,it.image[_e])}}}A(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),we.__version=ye.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Oe(C,w,Z,pe,ye,we){let Re=r.convert(Z.format,Z.colorSpace),fe=r.convert(Z.type),$=_(Z.internalFormat,Re,fe,Z.normalized,Z.colorSpace),G=i.get(w),te=i.get(Z);if(te.__renderTarget=w,!G.__hasExternalTextures){let P=Math.max(1,w.width>>we),K=Math.max(1,w.height>>we);ye===n.TEXTURE_3D||ye===n.TEXTURE_2D_ARRAY?t.texImage3D(ye,we,$,P,K,w.depth,0,Re,fe,null):t.texImage2D(ye,we,$,P,K,0,Re,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ye,te.__webglTexture,0,et(w)):(ye===n.TEXTURE_2D||ye>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,ye,te.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(C,w,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let pe=w.depthTexture,ye=pe&&pe.isDepthTexture?pe.type:null,we=g(w.stencilBuffer,ye),Re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(w),we,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(w),we,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,we,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,C)}else{let pe=w.textures;for(let ye=0;ye<pe.length;ye++){let we=pe[ye],Re=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),$=_(we.internalFormat,Re,fe,we.normalized,we.colorSpace);Ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(w),$,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(w),$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ze(C,w,Z){let pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=i.get(w.depthTexture);ye.__renderTarget=w;let we=pe?w.depthTexture.image[0]:w.depthTexture.image;(!ye.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),pe?ie(w.depthTexture,0):Y(w.depthTexture,0);let Re=ye.__webglTexture,fe=et(w),$=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,G=w.depthTexture.format===mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ui)Ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,$,Re,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,G,$,Re,0);else if(w.depthTexture.format===mi)Ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,$,Re,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,G,$,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(C){let w=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let pe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){let ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",ye)};pe.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=pe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let pe=0;pe<6;pe++)Ze(w.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?Ze(w.__webglFramebuffer[0],C,0):Ze(w.__webglFramebuffer,C,0);else if(Z){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=n.createRenderbuffer(),Ye(w.__webglDepthbuffer[pe],C,!1);else{let ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,we)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ye(w.__webglDepthbuffer,C,!1);else{let ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(C,w,Z){let pe=i.get(C);w!==void 0&&Oe(pe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&xt(C)}function kt(C){let w=C.texture,Z=i.get(C),pe=i.get(w);C.addEventListener("dispose",E),U(C);let ye=C.textures,we=C.isWebGLCubeRenderTarget===!0,Re=ye.length>1;if(Re||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=w.version,a.memory.textures++),we){Z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps.length>0){Z.__webglFramebuffer[fe]=[];for(let $=0;$<w.mipmaps.length;$++)Z.__webglFramebuffer[fe][$]=n.createFramebuffer()}else Z.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)Z.__webglFramebuffer[fe]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Re)for(let fe=0,$=ye.length;fe<$;fe++){let G=i.get(ye[fe]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Ae(C)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let fe=0;fe<ye.length;fe++){let $=ye[fe];Z.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[fe]);let G=r.convert($.format,$.colorSpace),te=r.convert($.type),P=_($.internalFormat,G,te,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=et(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,P,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Z.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Te(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Oe(Z.__webglFramebuffer[fe][$],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$);else Oe(Z.__webglFramebuffer[fe],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);A(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let fe=0,$=ye.length;fe<$;fe++){let G=ye[fe],te=i.get(G),P=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,te.__webglTexture),Te(P,G),Oe(Z.__webglFramebuffer,C,G,n.COLOR_ATTACHMENT0+fe,P,0),A(G)&&b(P)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,pe.__webglTexture),Te(fe,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Oe(Z.__webglFramebuffer[$],C,w,n.COLOR_ATTACHMENT0,fe,$);else Oe(Z.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,fe,0);A(w)?b(fe):w.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&xt(C)}function j(C){let w=C.textures;for(let Z=0,pe=w.length;Z<pe;Z++){let ye=w[Z];if(A(ye)&&ye.mipmapsAutoUpdate===!0){let we=v(C),Re=i.get(ye).__webglTexture;t.bindTexture(we,Re),b(we),t.unbindTexture()}}}let Ve=[];function rt(C){if(C.samples>0){if(Ae(C)===!1){let w=C.textures,Z=C.width,pe=C.height,ye=n.COLOR_BUFFER_BIT,we=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(C),fe=w.length>1;if(fe)for(let G=0;G<w.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let G=0;G<w.length;G++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ye|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ye|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[G]);let te=i.get(w[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,ye,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+G),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ve.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let G=0;G<w.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,Re.__webglColorRenderbuffer[G]);let te=i.get(w[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function Ae(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function oe(C,w){let Z=C.colorSpace,pe=C.format,ye=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==Pr&&Z!==Di&&(pt.getTransfer(Z)===St?(pe!==ti||ye!==kn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",Z)),w}function Se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=I,this.getTextureUnits=L,this.setTextureUnits=V,this.setTexture2D=Y,this.setTexture2DArray=se,this.setTexture3D=le,this.setTextureCube=ie,this.rebindTextures=Mt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ae,this.dispose=z}function I_(n,e){function t(i,s=Di){let r,a=pt.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jc)return n.BYTE;if(i===eu)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Uo)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===iu)return n.ALPHA;if(i===su)return n.RGB;if(i===ti)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===mi)return n.DEPTH_STENCIL;if(i===Bo)return n.RED;if(i===Vo)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Ho)return n.RG_INTEGER;if(i===Go)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wo||i===Xo||i===qo||i===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Zo||i===Jo||i===$o||i===Qo||i===aa||i===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Zo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$o)return r.COMPRESSED_R11_EAC;if(i===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===ul||i===hl||i===dl||i===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===ml||i===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===pl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===xl||i===oa||i===_l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wn({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Au,y={},S=t.getContextAttributes(),A=null,b=null,v=[],_=[],g=new Qe,M=null,U=null,k=new wn;k.viewport=new bt;let B=new wn;B.viewport=new bt;let E=[k,B],H=new Fo,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=v[W];return Y===void 0&&(Y=new Zs,v[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=v[W];return Y===void 0&&(Y=new Zs,v[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=v[W];return Y===void 0&&(Y=new Zs,v[W]=Y),Y.getHandSpace()};function X(W){let Y=_.indexOf(W.inputSource);if(Y===-1)return;let se=v[Y];se!==void 0&&(se.update(W.inputSource,W.frame,c||a),se.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",R);for(let W=0;W<v.length;W++){let Y=_[W];Y!==null&&(_[W]=null,v[W].disconnect(Y))}O=null,z=null,p.reset();for(let W in y)delete y[W];if(e.setRenderTarget(A),d=null,h=null,f=null,s=null,b=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),U!==null){let W=U.camera;W.fov=U.fov,W.zoom=U.zoom,W.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",F),s.addEventListener("inputsourceschange",R),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,le=null,ie=null;S.depth&&(ie=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?mi:ui,le=S.stencil?xs:jn);let ge={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Fn(h.textureWidth,h.textureHeight,{format:ti,type:kn,depthTexture:new Ii(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Fn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function R(W){for(let Y=0;Y<W.removed.length;Y++){let se=W.removed[Y],le=_.indexOf(se);le>=0&&(_[le]=null,v[le].disconnect(se))}for(let Y=0;Y<W.added.length;Y++){let se=W.added[Y],le=_.indexOf(se);if(le===-1){for(let ge=0;ge<v.length;ge++)if(ge>=_.length){_.push(se),le=ge;break}else if(_[ge]===null){_[ge]=se,le=ge;break}if(le===-1)break}let ie=v[le];ie&&ie.connect(se)}}function D(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Y=W.near,se=W.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(se=p.depthFar)),H.near=B.near=k.near=Y,H.far=B.far=k.far=se,(O!==H.near||z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,z=H.far),H.layers.mask=W.layers.mask|6,k.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let le=W.parent,ie=H.cameras;D(H,le);for(let ge=0;ge<ie.length;ge++)D(ie[ge],le);H.projectionMatrix.copy(k.projectionMatrix),H.projectionMatrixInverse.copy(k.projectionMatrixInverse),U===null&&W.isPerspectiveCamera&&(U={camera:W,fov:W.fov,zoom:W.zoom}),I(W,H,le)};function I(W,Y,se){se===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=yo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(W){return y[W]};let L=null;function V(W,Y){if(u=Y.getViewerPose(c||a),m=Y,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let le=!1;se.length!==H.cameras.length&&(H.cameras.length=0,le=!0);for(let ue=0;ue<se.length;ue++){let Te=se[ue],Ee=null;if(d!==null)Ee=d.getViewport(Te);else{let je=f.getViewSubImage(h,Te);Ee=je.viewport,ue===0&&(e.setRenderTargetTextures(b,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(b))}let Ie=E[ue];Ie===void 0&&(Ie=new wn,Ie.layers.enable(ue),Ie.viewport=new bt,E[ue]=Ie),Ie.matrix.fromArray(Te.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Te.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),ue===0&&(H.matrix.copy(Ie.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),le===!0&&H.cameras.push(Ie)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let ue=f.getDepthInformation(se[0]);ue&&ue.isValid&&ue.texture&&p.init(ue,s.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let ue=0;ue<se.length;ue++){let Te=se[ue].camera;if(Te){let Ee=y[Te];Ee||(Ee=new Gr,y[Te]=Ee);let Ie=f.getCameraImage(Te);Ee.sourceTexture=Ie}}}}for(let se=0;se<v.length;se++){let le=_[se],ie=v[se];le!==null&&ie!==void 0&&ie.update(le,Y,c||a)}L&&L(W,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),m=null}let J=new Qd;J.setAnimationLoop(V),this.setAnimationLoop=function(W){L=W},this.dispose=function(){}}},D_=new ht,cf=new st;cf.set(-1,0,0,0,1,0,0,0,1);function F_(n,e){function t(p,y){p.matrixAutoUpdate===!0&&p.updateMatrix(),y.value.copy(p.matrix)}function i(p,y){y.color.getRGB(p.fogColor.value,du(n)),y.isFog?(p.fogNear.value=y.near,p.fogFar.value=y.far):y.isFogExp2&&(p.fogDensity.value=y.density)}function s(p,y,S,A,b){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(p,y):y.isMeshLambertMaterial?(r(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(p,y),f(p,y)):y.isMeshPhongMaterial?(r(p,y),u(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(p,y),h(p,y),y.isMeshPhysicalMaterial&&d(p,y,b)):y.isMeshMatcapMaterial?(r(p,y),m(p,y)):y.isMeshDepthMaterial?r(p,y):y.isMeshDistanceMaterial?(r(p,y),x(p,y)):y.isMeshNormalMaterial?r(p,y):y.isLineBasicMaterial?(a(p,y),y.isLineDashedMaterial&&o(p,y)):y.isPointsMaterial?l(p,y,S,A):y.isSpriteMaterial?c(p,y):y.isShadowMaterial?(p.color.value.copy(y.color),p.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(p,y){p.opacity.value=y.opacity,y.color&&p.diffuse.value.copy(y.color),y.emissive&&p.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(p.map.value=y.map,t(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.bumpMap&&(p.bumpMap.value=y.bumpMap,t(y.bumpMap,p.bumpMapTransform),p.bumpScale.value=y.bumpScale,y.side===zt&&(p.bumpScale.value*=-1)),y.normalMap&&(p.normalMap.value=y.normalMap,t(y.normalMap,p.normalMapTransform),p.normalScale.value.copy(y.normalScale),y.side===zt&&p.normalScale.value.negate()),y.displacementMap&&(p.displacementMap.value=y.displacementMap,t(y.displacementMap,p.displacementMapTransform),p.displacementScale.value=y.displacementScale,p.displacementBias.value=y.displacementBias),y.emissiveMap&&(p.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,p.emissiveMapTransform)),y.specularMap&&(p.specularMap.value=y.specularMap,t(y.specularMap,p.specularMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest);let S=e.get(y),A=S.envMap,b=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cf),p.reflectivity.value=y.reflectivity,p.ior.value=y.ior,p.refractionRatio.value=y.refractionRatio),y.lightMap&&(p.lightMap.value=y.lightMap,p.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,p.lightMapTransform)),y.aoMap&&(p.aoMap.value=y.aoMap,p.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,p.aoMapTransform))}function a(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,y.map&&(p.map.value=y.map,t(y.map,p.mapTransform))}function o(p,y){p.dashSize.value=y.dashSize,p.totalSize.value=y.dashSize+y.gapSize,p.scale.value=y.scale}function l(p,y,S,A){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.size.value=y.size*S,p.scale.value=A*.5,y.map&&(p.map.value=y.map,t(y.map,p.uvTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function c(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.rotation.value=y.rotation,y.map&&(p.map.value=y.map,t(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function u(p,y){p.specular.value.copy(y.specular),p.shininess.value=Math.max(y.shininess,1e-4)}function f(p,y){y.gradientMap&&(p.gradientMap.value=y.gradientMap)}function h(p,y){p.metalness.value=y.metalness,y.metalnessMap&&(p.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,p.metalnessMapTransform)),p.roughness.value=y.roughness,y.roughnessMap&&(p.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,p.roughnessMapTransform)),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)}function d(p,y,S){p.ior.value=y.ior,y.diffuseRoughness>0&&(p.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),y.sheen>0&&(p.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),p.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(p.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,p.sheenColorMapTransform)),y.sheenRoughnessMap&&(p.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,p.sheenRoughnessMapTransform))),y.clearcoat>0&&(p.clearcoat.value=y.clearcoat,p.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(p.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,p.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(p.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===zt&&p.clearcoatNormalScale.value.negate())),y.dispersion>0&&(p.dispersion.value=y.dispersion),y.retroreflectivity>0&&(p.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(p.iridescence.value=y.iridescence,p.iridescenceIOR.value=y.iridescenceIOR,p.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(p.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,p.iridescenceMapTransform)),y.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),y.transmission>0&&(p.transmission.value=y.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(p.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,p.transmissionMapTransform)),p.thickness.value=y.thickness,y.thicknessMap&&(p.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=y.attenuationDistance,p.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(p.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(p.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=y.specularIntensity,p.specularColor.value.copy(y.specularColor),y.specularColorMap&&(p.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,p.specularColorMapTransform)),y.specularIntensityMap&&(p.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,y){y.matcap&&(p.matcap.value=y.matcap)}function x(p,y){let S=e.get(y).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,e,t,i){let s={},r={};function a(S,A){let b=A.program;i.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(m(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",p));let v=A.program;i.updateUBOMapping(S,v);let _=e.render.frame;r[S.id]!==_&&(c(S),r[S.id]=_)}function l(S){let A=n.createBuffer(),b=S.__size,v=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,v),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],b=S.uniforms,v=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,g=b.length;_<g;_++){let M=b[_];if(Array.isArray(M))for(let U=0,k=M.length;U<k;U++)u(M[U],_,U,v);else u(M,_,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,b,v){if(h(S,A,b,v)===!0){let _=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let U=0;U<g.length;U++){let k=g[U],B=x(k,!0);f(k,S.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function f(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function h(S,A,b,v){let _=S.value,g=A+"_"+b;if(Array.isArray(_)){v[g]===void 0&&(v[g]=[]);let M=v[g],U=!1;for(let k=0;k<_.length;k++)d(_[k],M,k)===!0&&(U=!0);return U}return d(_,v,g)}function d(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let v=A[b];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function m(S){let A=S.uniforms,b=0,v=16;for(let g=0,M=A.length;g<M;g++){let U=Array.isArray(A[g])?A[g]:[A[g]];for(let k=0,B=U.length;k<B;k++){let E=U[k],H=Array.isArray(E.value)?E.value:[E.value],O=Array.isArray(A[g])||Array.isArray(E.value),z=b;for(let F=0,R=H.length;F<R;F++){let D=H[F],I=x(D,O),L=b%v,V=L%I.boundary,J=L+V;b+=V,J!==0&&v-J<I.storage&&(b+=v-J),F===0&&(z=b),b+=I.storage}let X=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new X((b-z)/Float32Array.BYTES_PER_ELEMENT),E.__offset=z}}let _=b%v;return _>0&&(b+=v-_),S.__size=b,S.__cache={},this}function x(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let A=S.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function y(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:y}}var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function z_(){return gi===null&&(gi=new Or(U_,16,16,ts,ei),gi.name="DFG_LUT",gi.minFilter=En,gi.magFilter=En,gi.wrapS=li,gi.wrapT=li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Tl=class{constructor(e={}){let{canvas:t=bd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,p=new Set([Go,Ho,Vo]),y=new Set([kn,jn,rr,xs,zo,Oo]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,_=null,g=[],M=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,B=!1,E=null,H=null,O=null,z=null;this._outputColorSpace=gn;let X=0,F=0,R=null,D=-1,I=null,L=new bt,V=new bt,J=null,W=new at(0),Y=0,se=t.width,le=t.height,ie=1,ge=null,be=null,ue=new bt(0,0,se,le),Te=new bt(0,0,se,le),Ee=!1,Ie=new Ki,je=new So,ve=!1,Pe=!1,Oe=new ht,Ye=new ne,Ze=new bt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function kt(){return R===null?ie:1}let j=i;function Ve(T,Q){return t.getContext(T,Q)}let rt,et,Ae,Xe,oe,Se,C,w,Z,pe,ye,we,Re,fe,$,G,te,P,K,ee,re,de,xe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),j===null){let Q="webgl2";if(j=Ve(Q,T),j===null)throw Ve(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(T){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Je("WebGLRenderer: "+T.message),T}function ke(){rt=new Zy(j),rt.init(),re=new I_(j,rt),et=new zy(j,rt,e,re),Ae=new R_(j,rt),et.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),H=j.createFramebuffer(),O=j.createFramebuffer(),z=j.createFramebuffer(),Xe=new Qy(j),oe=new m_,Se=new k_(j,rt,Ae,oe,et,re,Xe),C=new Ky(k),w=new $m(j),de=new Ny(j,w),Z=new Jy(j,w,Xe,de),pe=new ex(j,Z,w,de,Xe),P=new jy(j,et,Se),$=new Oy(oe),ye=new p_(k,C,rt,et,de,$),we=new F_(k,oe),Re=new y_,fe=new b_(rt),te=new Fy(k,C,Ae,pe,m,l),G=new C_(k,pe,et),xe=new N_(j,Xe,et,Ae),K=new Uy(j,rt,Xe),ee=new $y(j,rt,Xe),Xe.programs=ye.programs,k.capabilities=et,k.extensions=rt,k.properties=oe,k.renderLists=Re,k.shadowMap=G,k.state=Ae,k.info=Xe}x!==kn&&(U=new nx(x,t.width,t.height,o,s,r));let ae=new Eu(k,j);this.xr=ae,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(T){T===void 0||T===ie||(ie=T,this.setSize(se,le,!1))},this.getSize=function(T){return T.set(se,le)},this.setSize=function(T,Q,me=!0){if(ae.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}se=T,le=Q,t.width=Math.floor(T*ie),t.height=Math.floor(Q*ie),me===!0&&(t.style.width=T+"px",t.style.height=Q+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,Q)},this.getDrawingBufferSize=function(T){return T.set(se*ie,le*ie).floor()},this.setDrawingBufferSize=function(T,Q,me){se=T,le=Q,ie=me,t.width=Math.floor(T*me),t.height=Math.floor(Q*me),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,Q)},this.setEffects=function(T){if(x===kn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Q=0;Q<T.length;Q++)if(T[Q].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,Q,me,ce){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,Q,me,ce),Ae.viewport(L.copy(ue).multiplyScalar(kt()).round())},this.getScissor=function(T){return T.copy(Te)},this.setScissor=function(T,Q,me,ce){T.isVector4?Te.set(T.x,T.y,T.z,T.w):Te.set(T,Q,me,ce),Ae.scissor(V.copy(Te).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){Ae.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){ge=T},this.setTransparentSort=function(T){be=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,Q=!0,me=!0){let ce=0;if(T){let he=!1;if(R!==null){let Le=R.texture.format;he=p.has(Le)}if(he){let Le=R.texture.type,He=y.has(Le),De=te.getClearColor(),Be=te.getClearAlpha(),Ke=De.r,tt=De.g,ft=De.b;He?(S[0]=Ke,S[1]=tt,S[2]=ft,S[3]=Be,j.clearBufferuiv(j.COLOR,0,S)):(A[0]=Ke,A[1]=tt,A[2]=ft,A[3]=Be,j.clearBufferiv(j.COLOR,0,A))}else ce|=j.COLOR_BUFFER_BIT}Q&&(ce|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(ce|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&j.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),E=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),U!==null&&U.dispose(),te.dispose(),Re.dispose(),fe.dispose(),Se.dispose(),oe.dispose(),C.dispose(),pe.dispose(),Z.dispose(),de.dispose(),xe.dispose(),ye.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",qe),ae.removeEventListener("sessionend",ot),Tt.stop()};function Ce(T){T.preventDefault(),uu("WebGLRenderer: Context Lost."),B=!0}function Me(){uu("WebGLRenderer: Context Restored."),B=!1;let T=Xe.autoReset,Q=G.enabled,me=G.autoUpdate,ce=G.needsUpdate,he=G.type;ke(),Xe.autoReset=T,G.enabled=Q,G.autoUpdate=me,G.needsUpdate=ce,G.type=he}function _e(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Fe(T){let Q=T.target;Q.removeEventListener("dispose",Fe),it(Q)}function it(T){At(T),oe.remove(T)}function At(T){let Q=oe.get(T).programs;Q!==void 0&&(Q.forEach(function(me){ye.releaseProgram(me)}),(T.isShaderMaterial||T.isNodeMaterial)&&ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,Q,me,ce,he,Le){Q===null&&(Q=xt);let He=he.isMesh&&he.matrixWorld.determinantAffine()<0,De=Kp(T,Q,me,ce,he);Ae.setMaterial(ce,He);let Be=me.index,Ke=1;if(ce.wireframe===!0){if(Be=Z.getWireframeAttribute(me),Be===void 0)return;Ke=2}let tt=me.drawRange,ft=me.attributes.position,We=tt.start*Ke,ct=(tt.start+tt.count)*Ke;Le!==null&&(We=Math.max(We,Le.start*Ke),ct=Math.min(ct,(Le.start+Le.count)*Ke)),Be!==null?(We=Math.max(We,0),ct=Math.min(ct,Be.count)):ft!=null&&(We=Math.max(We,0),ct=Math.min(ct,ft.count));let Ut=ct-We;if(Ut<0||Ut===1/0)return;de.setup(he,ce,De,me,Be);let It,Ct=K;if(Be!==null&&(It=w.get(Be),Ct=ee,Ct.setIndex(It)),he.isMesh)ce.wireframe===!0?(Ae.setLineWidth(ce.wireframeLinewidth*kt()),Ct.setMode(j.LINES)):Ct.setMode(j.TRIANGLES);else if(he.isLine){let dn=ce.linewidth;dn===void 0&&(dn=1),Ae.setLineWidth(dn*kt()),he.isLineSegments?Ct.setMode(j.LINES):he.isLineLoop?Ct.setMode(j.LINE_LOOP):Ct.setMode(j.LINE_STRIP)}else he.isPoints?Ct.setMode(j.POINTS):he.isSprite&&Ct.setMode(j.TRIANGLES);if(he.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let dn=he._multiDrawStarts,Ge=he._multiDrawCounts,bn=he._multiDrawCount,vt=Be?w.get(Be).bytesPerElement:1,os=oe.get(ce).currentProgram.getUniforms();for(let fn=0;fn<bn;fn++)os.setValue(j,"_gl_DrawID",fn),Ct.render(dn[fn]/vt,Ge[fn])}else if(he.isInstancedMesh)Ct.renderInstances(We,Ut,he.count);else if(me.isInstancedBufferGeometry){let dn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ge=Math.min(me.instanceCount,dn);Ct.renderInstances(We,Ut,Ge)}else Ct.render(We,Ut)};function Vt(T,Q,me,ce){E!==null&&T.isNodeMaterial&&E.setObject(ce,T),ve===!0&&$.setState(T,me,!1),T.transparent===!0&&T.side===fi&&T.forceSinglePass===!1?(T.side=zt,T.needsUpdate=!0,Mn(T,Q,ce),T.side=di,T.needsUpdate=!0,Mn(T,Q,ce),T.side=fi):Mn(T,Q,ce)}this.compile=function(T,Q,me=null){me===null&&(me=T),E!==null&&E.renderStart(T,Q,me),_=fe.get(me),_.init(Q),M.push(_),me.traverseVisible(function(he){he.isLight&&he.layers.test(Q.layers)&&(_.pushLight(he),he.castShadow&&_.pushShadow(he))}),T!==me&&T.traverseVisible(function(he){he.isLight&&he.layers.test(Q.layers)&&(_.pushLight(he),he.castShadow&&_.pushShadow(he))}),_.setupLights(),E!==null&&E.updateLights(_.state.lightsArray),Pe=this.localClippingEnabled,ve=$.init(this.clippingPlanes,Pe),ve===!0&&$.setGlobalState(this.clippingPlanes,Q),E!==null&&G.render(_.state.shadowsArray,me,Q);let ce=new Set;return T.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Le=he.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let De=Le[He];Vt(De,me,Q,he),ce.add(De)}else Vt(Le,me,Q,he),ce.add(Le)}),_=M.pop(),E!==null&&E.renderEnd(),ce},this.compileAsync=function(T,Q,me=null){let ce=this.compile(T,Q,me);return new Promise(he=>{function Le(){if(ce.forEach(function(He){let Be=oe.get(He).currentProgram;(Be===void 0||Be.isReady())&&ce.delete(He)}),ce.size===0){he(T);return}setTimeout(Le,10)}rt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let gt=null;function Et(T){gt&&gt(T)}function qe(){Tt.stop()}function ot(){Tt.start()}let Tt=new Qd;Tt.setAnimationLoop(Et),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(T){gt=T,ae.setAnimationLoop(T),T===null?Tt.stop():Tt.start()},ae.addEventListener("sessionstart",qe),ae.addEventListener("sessionend",ot),this.render=function(T,Q){if(Q!==void 0&&Q.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;E!==null&&E.renderStart(T,Q);let me=ae.enabled===!0&&ae.isPresenting===!0,ce=U!==null&&(R===null||me)&&U.begin(k,R);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(Q),Q=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(k,T,Q,R),_=fe.get(T,M.length),_.init(Q),_.state.textureUnits=Se.getTextureUnits(),M.push(_),Oe.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?je.setFromArrayCamera(Q):Ie.setFromProjectionMatrix(Oe,Vn,Q.reversedDepth),Pe=this.localClippingEnabled,ve=$.init(this.clippingPlanes,Pe),v=Re.get(T,g.length),v.init(),g.push(v),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let He=k.xr.getDepthSensingMesh();He!==null&&Ht(He,Q,-1/0,k.sortObjects)}Ht(T,Q,0,k.sortObjects),v.finish(),E!==null&&E.updateLights(_.state.lightsArray),k.sortObjects===!0&&v.sort(ge,be),Mt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Mt&&te.addToRenderList(v,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&$.beginShadows();let he=_.state.shadowsArray;if(G.render(he,T,Q),ve===!0&&$.endShadows(),(ce&&U.hasRenderPass())===!1){let He=v.opaque,De=v.transmissive;if(_.setupLights(),Q.isArrayCamera){let Be=Q.cameras;if(De.length>0)for(let Ke=0,tt=Be.length;Ke<tt;Ke++){let ft=Be[Ke];Gt(He,De,T,ft)}Mt&&te.render(T);for(let Ke=0,tt=Be.length;Ke<tt;Ke++){let ft=Be[Ke];zn(v,T,ft,ft.viewport)}}else De.length>0&&Gt(He,De,T,Q),Mt&&te.render(T),zn(v,T,Q)}R!==null&&F===0&&(Se.updateMultisampleRenderTarget(R),Se.updateRenderTargetMipmap(R)),ce&&U.end(k),T.isScene===!0&&T.onAfterRender(k,T,Q),de.resetDefaultState(),D=-1,I=null,M.pop(),M.length>0?(_=M[M.length-1],Se.setTextureUnits(_.state.textureUnits),ve===!0&&$.setGlobalState(k.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?v=g[g.length-1]:v=null,E!==null&&E.renderEnd()};function Ht(T,Q,me,ce){if(T.visible===!1)return;if(T.layers.test(Q.layers)){if(T.isGroup)me=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Q);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let He=Q.isArrayCamera?je:Ie;if(!T.frustumCulled||T.intersectsFrustum(He)){ce&&Ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Oe);let De=pe.update(T),Be=T.material;Be.visible&&v.push(T,De,Be,me,Ze.z,null,Q)}}else if(T.isMesh||T.isLine||T.isPoints){let He=Q.isArrayCamera?je:Ie;if(!T.frustumCulled||T.intersectsFrustum(He)){let De=pe.update(T),Be=T.material;if(ce&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ze.copy(T.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ze.copy(De.boundingSphere.center)),Ze.applyMatrix4(T.matrixWorld).applyMatrix4(Oe)),Array.isArray(Be)){let Ke=De.groups;for(let tt=0,ft=Ke.length;tt<ft;tt++){let We=Ke[tt],ct=Be[We.materialIndex];ct&&ct.visible&&v.push(T,De,ct,me,Ze.z,We,Q)}}else Be.visible&&v.push(T,De,Be,me,Ze.z,null,Q)}}}let Le=T.children;for(let He=0,De=Le.length;He<De;He++)Ht(Le[He],Q,me,ce)}function zn(T,Q,me,ce){let{opaque:he,transmissive:Le,transparent:He}=T;_.setupLightsView(me),ve===!0&&$.setGlobalState(k.clippingPlanes,me),ce&&Ae.viewport(L.copy(ce)),he.length>0&&Lt(he,Q,me),Le.length>0&&Lt(Le,Q,me),He.length>0&&Lt(He,Q,me),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Gt(T,Q,me,ce){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ce.id]===void 0){let We=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ce.id]=new Fn(1,1,{generateMipmaps:!0,type:We?ei:kn,minFilter:Li,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Le=_.state.transmissionRenderTarget[ce.id],He=ce.viewport||L;Le.setSize(He.z*k.transmissionResolutionScale,He.w*k.transmissionResolutionScale);let De=k.getRenderTarget(),Be=k.getActiveCubeFace(),Ke=k.getActiveMipmapLevel();k.setRenderTarget(Le),k.getClearColor(W),Y=k.getClearAlpha(),Y<1&&k.setClearColor(16777215,.5),k.clear(),Mt&&te.render(me);let tt=k.toneMapping;k.toneMapping=pi;let ft=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),_.setupLightsView(ce),ve===!0&&$.setGlobalState(k.clippingPlanes,ce),Lt(T,me,ce),Se.updateMultisampleRenderTarget(Le),Se.updateRenderTargetMipmap(Le),rt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ct=0,Ut=Q.length;ct<Ut;ct++){let It=Q[ct],{object:Ct,geometry:dn,material:Ge,group:bn}=It;if(Ge.side===fi&&Ct.layers.test(ce.layers)){let vt=Ge.side;Ge.side=zt,Ge.needsUpdate=!0,jt(Ct,me,ce,dn,Ge,bn),Ge.side=vt,Ge.needsUpdate=!0,We=!0}}We===!0&&(Se.updateMultisampleRenderTarget(Le),Se.updateRenderTargetMipmap(Le))}k.setRenderTarget(De,Be,Ke),k.setClearColor(W,Y),ft!==void 0&&(ce.viewport=ft),k.toneMapping=tt}function Lt(T,Q,me){let ce=Q.isScene===!0?Q.overrideMaterial:null;for(let he=0,Le=T.length;he<Le;he++){let He=T[he],{object:De,geometry:Be,group:Ke}=He,tt=He.material;tt.allowOverride===!0&&ce!==null&&(tt=ce),De.layers.test(me.layers)&&jt(De,Q,me,Be,tt,Ke)}}function jt(T,Q,me,ce,he,Le){E!==null&&he.isNodeMaterial&&E.setObject(T,he),T.onBeforeRender(k,Q,me,ce,he,Le),T.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),he.onBeforeRender(k,Q,me,ce,T,Le),he.transparent===!0&&he.side===fi&&he.forceSinglePass===!1?(he.side=zt,he.needsUpdate=!0,k.renderBufferDirect(me,Q,ce,he,T,Le),he.side=di,he.needsUpdate=!0,k.renderBufferDirect(me,Q,ce,he,T,Le),he.side=fi):k.renderBufferDirect(me,Q,ce,he,T,Le),T.onAfterRender(k,Q,me,ce,he,Le)}function Wt(T){let Q=0;for(let me of T)me.texture!==null&&Q++;return Q}function Mn(T,Q,me){Q.isScene!==!0&&(Q=xt);let ce=oe.get(T),he=_.state.lights,Le=_.state.shadowsArray,He=he.state.version,De=ye.getParameters(T,he.state,Le,Q,me,_.state.lightProbeGridArray),Be=ye.getProgramCacheKey(De),Ke=ce.programs;ce.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Q.environment:null,ce.fog=Q.fog;let tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ce.envMap=C.get(T.envMap||ce.environment,tt),ce.envMapRotation=ce.environment!==null&&T.envMap===null?Q.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",Fe),Ke=new Map,ce.programs=Ke,ce.programVariants=new Map);let ft=Ke.get(Be);if(ft!==void 0){if(ce.currentProgram===ft&&ce.lightsStateVersion===He)return br(T,De),ft}else De.uniforms=ye.getUniforms(T),E!==null&&T.isNodeMaterial&&E.build(T,me,De),T.onBeforeCompile(De,k),ft=ye.acquireProgram(De,Be),Ke.set(Be,ft),ce.uniforms=De.uniforms;let We=ce.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=$.uniform),br(T,De),ce.needsLights=Jp(T),ce.lightsStateVersion=He,ce.needsLights&&(We.ambientLightColor.value=he.state.ambient,We.sunLights.value=he.state.sun,We.sunLightShadows.value=he.state.sunShadow,We.directionalLights.value=he.state.directional,We.directionalLightShadows.value=he.state.directionalShadow,We.spotLights.value=he.state.spot,We.spotLightShadows.value=he.state.spotShadow,We.rectAreaLights.value=he.state.rectArea,We.ltc_1.value=he.state.rectAreaLTC1,We.ltc_2.value=he.state.rectAreaLTC2,We.pointLights.value=he.state.point,We.pointLightShadows.value=he.state.pointShadow,We.hemisphereLights.value=he.state.hemi,We.sunShadowMatrix.value=he.state.sunShadowMatrix,We.sunShadowCascade.value=he.state.sunShadowCascade,We.directionalShadowMatrix.value=he.state.directionalShadowMatrix,We.spotLightMatrix.value=he.state.spotLightMatrix,We.spotLightMap.value=he.state.spotLightMap,We.pointShadowMatrix.value=he.state.pointShadowMatrix),ce.numLightProbeGrids=Wt(_.state.lightProbeGridArray),ce.currentProgram=ft,ce.uniformsList=null,ft}function on(T,Q,me,ce,he){let Le=oe.get(T),He=Le.currentProgram.id+","+ce+","+he,De=Le.programVariants.get(He);return De===void 0?(De=Mn(T,Q,me),Le.programVariants.set(He,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=ce,Le.toneMapping=he),De}function Ra(T){if(T.uniformsList===null){let Q=T.currentProgram.getUniforms();T.uniformsList=ar.seqWithValue(Q.seq,T.uniforms)}return T.uniformsList}function br(T,Q){let me=oe.get(T);me.outputColorSpace=Q.outputColorSpace,me.batching=Q.batching,me.batchingColor=Q.batchingColor,me.instancing=Q.instancing,me.instancingColor=Q.instancingColor,me.instancingMorph=Q.instancingMorph,me.skinning=Q.skinning,me.morphTargets=Q.morphTargets,me.morphNormals=Q.morphNormals,me.morphColors=Q.morphColors,me.morphTargetsCount=Q.morphTargetsCount,me.numClippingPlanes=Q.numClippingPlanes,me.numIntersection=Q.numClipIntersection,me.vertexAlphas=Q.vertexAlphas,me.vertexTangents=Q.vertexTangents,me.toneMapping=Q.toneMapping}function Kp(T,Q,me,ce,he){Q.isScene!==!0&&(Q=xt),Se.resetTextureUnits();let Le=Q.fog,He=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?Q.environment:null,De=R===null?k.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:pt.workingColorSpace,Be=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Ke=C.get(ce.envMap||He,Be),tt=ce.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,ft=!!me.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),We=!!me.morphAttributes.position,ct=!!me.morphAttributes.normal,Ut=!!me.morphAttributes.color,It=pi;ce.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=k.toneMapping);let Ct=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,dn=Ct!==void 0?Ct.length:0,Ge=oe.get(ce),bn=_.state.lights;if(ve===!0&&(Pe===!0||T!==I)){let Dt=T===I&&ce.id===D;$.setState(ce,T,Dt)}let vt=!1,os=!1;ce.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==bn.state.version||he.isBatchedMesh&&Ge.batching===!1||!he.isBatchedMesh&&Ge.batching===!0||he.isBatchedMesh&&Ge.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&Ge.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&Ge.instancing===!1||!he.isInstancedMesh&&Ge.instancing===!0||he.isSkinnedMesh&&Ge.skinning===!1||!he.isSkinnedMesh&&Ge.skinning===!0||he.isInstancedMesh&&Ge.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Ge.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Ge.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Ge.instancingMorph===!1&&he.morphTexture!==null||Ge.envMap!==Ke||ce.fog===!0&&Ge.fog!==Le||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==$.numPlanes||Ge.numIntersection!==$.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==ft||Ge.morphTargets!==We||Ge.morphNormals!==ct||Ge.morphColors!==Ut||Ge.morphTargetsCount!==dn||Ge.numLightProbeGrids!==Wt(_.state.lightProbeGridArray)?vt=!0:(Ge.outputColorSpace!==De||Ge.toneMapping!==It)&&(os=!0):(vt=!0,Ge.__version=ce.version);let fn=Ge.currentProgram;(vt===!0||os===!0)&&(fn=os===!0?on(ce,Q,he,De,It):Mn(ce,Q,he),E&&ce.isNodeMaterial&&E.onUpdateProgram(ce,fn,Ge));let ka=!1,Vi=!1,ls=!1,yt=fn.getUniforms(),en=Ge.uniforms;if(Ae.useProgram(fn.program)&&(ka=!0,Vi=!0,ls=!0),ce.id!==D&&(D=ce.id,Vi=!0),ka||I!==T){Ae.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(j,"projectionMatrix",T.projectionMatrix),yt.setValue(j,"viewMatrix",T.matrixWorldInverse);let Zt=yt.map.cameraPosition;Zt!==void 0&&Zt.setValue(j,Ye.setFromMatrixPosition(T.matrixWorld)),et.logarithmicDepthBuffer&&yt.setValue(j,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&yt.setValue(j,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Vi=!0,ls=!0)}if(Ge.needsLights&&(bn.state.sunShadowMap.length>0&&yt.setValue(j,"sunShadowMap",bn.state.sunShadowMap,Se),bn.state.directionalShadowMap.length>0&&yt.setValue(j,"directionalShadowMap",bn.state.directionalShadowMap,Se),bn.state.spotShadowMap.length>0&&yt.setValue(j,"spotShadowMap",bn.state.spotShadowMap,Se),bn.state.pointShadowMap.length>0&&yt.setValue(j,"pointShadowMap",bn.state.pointShadowMap,Se)),he.isSkinnedMesh){yt.setOptional(j,he,"bindMatrix"),yt.setOptional(j,he,"bindMatrixInverse");let Dt=he.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),yt.setValue(j,"boneTexture",Dt.boneTexture,Se))}he.isBatchedMesh&&(yt.setOptional(j,he,"batchingTexture"),yt.setValue(j,"batchingTexture",he._matricesTexture,Se),yt.setOptional(j,he,"batchingIdTexture"),yt.setValue(j,"batchingIdTexture",he._indirectTexture,Se),yt.setOptional(j,he,"batchingColorTexture"),he._colorsTexture!==null&&yt.setValue(j,"batchingColorTexture",he._colorsTexture,Se));let Yn=me.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&P.update(he,me,fn),(Vi||Ge.receiveShadow!==he.receiveShadow)&&(Ge.receiveShadow=he.receiveShadow,yt.setValue(j,"receiveShadow",he.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&Q.environment!==null&&(en.envMapIntensity.value=Q.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=z_()),Vi){if(yt.setValue(j,"toneMappingExposure",k.toneMappingExposure),Ge.needsLights&&Zp(en,ls),Le&&ce.fog===!0&&we.refreshFogUniforms(en,Le),we.refreshMaterialUniforms(en,ce,ie,le,_.state.transmissionRenderTarget[T.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Dt=b,Zt=0;for(let ri of _.state.lightProbeGridArray)ri.texture!==null&&(Dt.textures[Zt]=ri.texture,Dt.min[Zt]=ri.boundingBox.min,Dt.max[Zt]=ri.boundingBox.max,Dt.resolution[Zt]=ri.resolution,Dt.intensity[Zt]=ri.intensity,Zt++);for(let ri in Dt)Dt[ri].length=Zt;en.probesSH.value=Dt.textures,en.probesMin.value=Dt.min,en.probesMax.value=Dt.max,en.probesResolution.value=Dt.resolution,en.probesIntensity.value=Dt.intensity}ar.upload(j,Ra(Ge),en,Se)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(ar.upload(j,Ra(Ge),en,Se),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&yt.setValue(j,"center",he.center),yt.setValue(j,"modelViewMatrix",he.modelViewMatrix),yt.setValue(j,"normalMatrix",he.normalMatrix),yt.setValue(j,"modelMatrix",he.matrixWorld),ce.uniformsGroups!==void 0){let Dt=ce.uniformsGroups;for(let Zt=0,ri=Dt.length;Zt<ri;Zt++){let ih=Dt[Zt];xe.update(ih,fn),xe.bind(ih,fn)}}return fn}function Zp(T,Q){T.ambientLightColor.needsUpdate=Q,T.sunLights.needsUpdate=Q,T.sunLightShadows.needsUpdate=Q,T.directionalLights.needsUpdate=Q,T.directionalLightShadows.needsUpdate=Q,T.pointLights.needsUpdate=Q,T.pointLightShadows.needsUpdate=Q,T.spotLights.needsUpdate=Q,T.spotLightShadows.needsUpdate=Q,T.rectAreaLights.needsUpdate=Q,T.hemisphereLights.needsUpdate=Q}function Jp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,Q,me){let ce=oe.get(T);ce.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),oe.get(T.texture).__webglTexture=Q,oe.get(T.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:me,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Q){let me=oe.get(T);me.__webglFramebuffer=Q,me.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(T,Q=0,me=0){R=T,X=Q,F=me;let ce=null,he=!1,Le=!1;if(T){let De=oe.get(T);if(De.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(j.FRAMEBUFFER,De.__webglFramebuffer),L.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest,Ae.viewport(L),Ae.scissor(V),Ae.setScissorTest(J),D=-1;return}else if(De.__webglFramebuffer===void 0)Se.setupRenderTarget(T);else if(De.__hasExternalTextures)Se.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let tt=T.depthTexture;if(De.__boundDepthTexture!==tt){if(tt!==null&&oe.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(T)}}let Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Le=!0);let Ke=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[Q])?ce=Ke[Q][me]:ce=Ke[Q],he=!0):T.samples>0&&Se.useMultisampledRTT(T)===!1?ce=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?ce=Ke[me]:ce=Ke,L.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest}else L.copy(ue).multiplyScalar(ie).round(),V.copy(Te).multiplyScalar(ie).round(),J=Ee;if(me!==0&&(ce=H),Ae.bindFramebuffer(j.FRAMEBUFFER,ce)&&Ae.drawBuffers(T,ce),Ae.viewport(L),Ae.scissor(V),Ae.setScissorTest(J),he){let De=oe.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Q,De.__webglTexture,me)}else if(Le){let De=Q;for(let Be=0;Be<T.textures.length;Be++){let Ke=oe.get(T.textures[Be]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,me,De)}}else if(T!==null&&me!==0){let De=oe.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,De.__webglTexture,me)}D=-1};function nh(T){let Q=oe.get(T);return(Q.__readFormat!==T.format||Q.__readType!==T.type)&&(Q.__readFormat=T.format,Q.__readType=T.type,Q.__formatReadable=et.textureFormatReadable(T.format),Q.__typeReadable=et.textureTypeReadable(T.type)),Q}this.readRenderTargetPixels=function(T,Q,me,ce,he,Le,He,De=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ke=Ae.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,Be);try{let tt=T.textures[De],ft=tt.format,We=tt.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+De);let ct=nh(tt);if(ct.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=T.width-ce&&me>=0&&me<=T.height-he&&j.readPixels(Q,me,ce,he,re.convert(ft),re.convert(We),Le)}finally{Ae.bindFramebuffer(j.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,Q,me,ce,he,Le,He,De=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(Q>=0&&Q<=T.width-ce&&me>=0&&me<=T.height-he){let Ke=Ae.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,Be);let tt=T.textures[De],ft=tt.format,We=tt.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+De);let ct=nh(tt);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ut),j.bufferData(j.PIXEL_PACK_BUFFER,Le.byteLength,j.STREAM_READ),j.readPixels(Q,me,ce,he,re.convert(ft),re.convert(We),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(j.READ_FRAMEBUFFER,Ke);let It=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Ad(j,It,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ut),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Le),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Ut),j.deleteSync(It),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Q=null,me=0){let ce=Math.pow(2,-me),he=Math.floor(T.image.width*ce),Le=Math.floor(T.image.height*ce),He=Q!==null?Q.x:0,De=Q!==null?Q.y:0;Se.setTexture2D(T,0),Ae.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,me,0,0,He,De,he,Le),Ae.unbindTexture()},this.copyTextureToTexture=function(T,Q,me=null,ce=null,he=0,Le=0){let He,De,Be,Ke,tt,ft,We,ct,Ut,It=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(me!==null)He=me.max.x-me.min.x,De=me.max.y-me.min.y,Be=me.isBox3?me.max.z-me.min.z:1,Ke=me.min.x,tt=me.min.y,ft=me.isBox3?me.min.z:0;else{let yt=Math.pow(2,-he);He=Math.floor(T.width*yt),De=Math.floor(T.height*yt),T.isDataArrayTexture?Be=It.depth:T.isData3DTexture?Be=Math.floor(It.depth*yt):Be=1,Ke=0,tt=0,ft=0}ce!==null?(We=ce.x,ct=ce.y,Ut=ce.z):(We=0,ct=0,Ut=0);let Ct=re.convert(Q.format),dn=re.convert(Q.type),Ge;Q.isData3DTexture?(Se.setTexture3D(Q,0),Ge=j.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Se.setTexture2DArray(Q,0),Ge=j.TEXTURE_2D_ARRAY):(Se.setTexture2D(Q,0),Ge=j.TEXTURE_2D),Ae.activeTexture(j.TEXTURE0),Ae.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Q.flipY),Ae.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Ae.pixelStorei(j.UNPACK_ALIGNMENT,Q.unpackAlignment);let bn=Ae.getParameter(j.UNPACK_ROW_LENGTH),vt=Ae.getParameter(j.UNPACK_IMAGE_HEIGHT),os=Ae.getParameter(j.UNPACK_SKIP_PIXELS),fn=Ae.getParameter(j.UNPACK_SKIP_ROWS),ka=Ae.getParameter(j.UNPACK_SKIP_IMAGES);Ae.pixelStorei(j.UNPACK_ROW_LENGTH,It.width),Ae.pixelStorei(j.UNPACK_IMAGE_HEIGHT,It.height),Ae.pixelStorei(j.UNPACK_SKIP_PIXELS,Ke),Ae.pixelStorei(j.UNPACK_SKIP_ROWS,tt),Ae.pixelStorei(j.UNPACK_SKIP_IMAGES,ft);let Vi=T.isDataArrayTexture||T.isData3DTexture,ls=Q.isDataArrayTexture||Q.isData3DTexture;if(T.isDepthTexture){let yt=oe.get(T),en=oe.get(Q),Yn=oe.get(yt.__renderTarget),Dt=oe.get(en.__renderTarget);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Zt=0;Zt<Be;Zt++)Vi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,he,ft+Zt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,oe.get(Q).__webglTexture,Le,Ut+Zt)),j.blitFramebuffer(Ke,tt,Ke+He,tt+De,We,ct,We+He,ct+De,j.DEPTH_BUFFER_BIT,j.NEAREST);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(he!==0||T.isRenderTargetTexture||oe.has(T)){let yt=oe.get(T),en=oe.get(Q);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,O),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,z);for(let Yn=0;Yn<Be;Yn++)Vi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,yt.__webglTexture,he,ft+Yn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,yt.__webglTexture,he),ls?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,en.__webglTexture,Le,Ut+Yn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,en.__webglTexture,Le),he!==0?j.blitFramebuffer(Ke,tt,Ke+He,tt+De,We,ct,We+He,ct+De,j.COLOR_BUFFER_BIT,j.NEAREST):ls?j.copyTexSubImage3D(Ge,Le,We,ct,Ut+Yn,Ke,tt,He,De):j.copyTexSubImage2D(Ge,Le,We,ct,Ke,tt,He,De);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else ls?T.isDataTexture||T.isData3DTexture?j.texSubImage3D(Ge,Le,We,ct,Ut,He,De,Be,Ct,dn,It.data):Q.isCompressedArrayTexture?j.compressedTexSubImage3D(Ge,Le,We,ct,Ut,It.width,It.height,Be,Ct,It.data):j.texSubImage3D(Ge,Le,We,ct,Ut,He,De,Be,Ct,dn,It):T.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Le,We,ct,He,De,Ct,dn,It.data):T.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Le,We,ct,It.width,It.height,Ct,It.data):j.texSubImage2D(j.TEXTURE_2D,Le,We,ct,He,De,Ct,dn,It);Ae.pixelStorei(j.UNPACK_ROW_LENGTH,bn),Ae.pixelStorei(j.UNPACK_IMAGE_HEIGHT,vt),Ae.pixelStorei(j.UNPACK_SKIP_PIXELS,os),Ae.pixelStorei(j.UNPACK_SKIP_ROWS,fn),Ae.pixelStorei(j.UNPACK_SKIP_IMAGES,ka),Le===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&j.generateMipmap(Ge),Ae.unbindTexture()},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&Se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Se.setTextureCube(T,0):T.isData3DTexture?Se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Se.setTexture2DArray(T,0):Se.setTexture2D(T,0),Ae.unbindTexture()},this.resetState=function(){X=0,F=0,R=null,Ae.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var q={q:3,s:7,uv:10,k:14,on:22,arka:25,yan:28,d1:31,d2:32,b:33,r:34,e:35,kz:36,kx:40,ky:41,metal:42,adim:43},sn=2*Math.PI,Ne=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Ue=(n,e,t)=>n+(e-n)*t,pa=(n,e)=>Math.sqrt(n*n+e*e),kl=(n,e,t)=>Math.sqrt(n*n+e*e+t*t);function $e(n,e,t){let i=Ne((t-n)/(e-n));return i*i*(3-2*i)}function ma(n){return n*n*n*(n*(6*n-15)+10)}function ur(n){return()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var da=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,hf=n=>n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055;function cn(n){let e=Number.parseInt(n.slice(1),16);return[da((e>>16)/255),da((e>>8&255)/255),da((e&255)/255)]}function In(){return new Float32Array(N.adet*q.adim)}function Il(n){return{ad:n,ev:In(),cikis:new Uint16Array(N.adet),giris:new Uint16Array(N.adet)}}function fa(n,e,t,i,s,r,a,o,l,c,u,f,h=1){let d=e*q.adim;return n[d]=t,n[d+1]=i,n[d+2]=s,n[d+q.q+3]=1,n[d+q.s]=r,n[d+q.s+1]=a,n[d+q.s+2]=o,n.set(l,d+q.on),n.set(c,d+q.arka),n.set(u,d+q.yan),n[d+q.b]=h,n[d+q.r]=f,d}function df(n,e,t,i,s,r,a,o,l){n.set([t,i,s,r],e+q.uv),n[e+q.d1]=a,n[e+q.d2]=o,n[e+q.e]=l}function ff(n,e,t,i){let s=new Int16Array(i),r=new Float32Array(i);for(let a=0;a<i;a++)r[a]=e(a),s[a]=Math.floor(n(a)+t*r[a]);return Uint16Array.from(Array.from({length:i},(a,o)=>o).sort((a,o)=>s[a]-s[o]||(s[a]%2?r[o]-r[a]:r[a]-r[o])))}function Tu(n,e,t,i,s){return Math.hypot(Math.max(0,Math.abs(n)-t/2+s),Math.max(0,Math.abs(e)-i/2+s))-s}function Pl(n=N.telefon,e="telefon",t=1,i=2){let s=Il(e),{ev:r}=s,a=cn(n.on),o=cn(n.arka),l=cn(n.yan),c=n.en/n.sutun,u=n.boy/n.satir;for(let f=0;f<n.satir;f++)for(let h=0;h<n.sutun;h++){let d=(h+.5)*c-n.en/2,m=(f+.5)*u-n.boy/2,x=Math.max(0,Math.abs(d)-c/2),p=Math.max(0,Math.abs(m)-u/2),y=Tu(x,p,n.en,n.boy,n.r)<=0,S=fa(r,f*n.sutun+h,d,m,0,y?c:0,y?u:0,y?n.kalinlik:0,a,o,l,n.roughness);df(r,S,h/n.sutun,f/n.satir,1/n.sutun,1/n.satir,t,i,N.parca.ekranIsima);for(let A=0;A<4;A++){let b=d+(A&1?c/2:-c/2),v=m+(A&2?u/2:-u/2),_=Math.sign(b)*Math.min(Math.abs(b),n.en/2-n.r),g=Math.sign(v)*Math.min(Math.abs(v),n.boy/2-n.r),M=Math.hypot(b-_,v-g);M<=n.r||(r[S+q.k+A*2]=(_+(b-_)*n.r/M-b)/c,r[S+q.k+A*2+1]=(g+(v-g)*n.r/M-v)/u)}}if(e!=="telefon")return s;s.cikis=ff(f=>Math.floor(f/n.sutun),f=>n.sutun-1-f%n.sutun,n.siraCapraz,N.adet);for(let f=0;f<n.satir;f++)for(let h=0;h<n.sutun;h++)s.giris[f*n.sutun+h]=(n.satir-1-f)*n.sutun+(f%2?n.sutun-1-h:h);return s}function ns(n,e){let t=N.vazo;return(t.tabanR+t.sis*Math.sin(Math.PI*(t.sisAkim*n+t.sisBas))**t.sisUs+t.agiz*$e(t.agizBas,1,n))*(1+t.oluk*Math.cos(t.olukAdet*(e+t.olukDonus*n)))}function uf(n,e,t){let s=ns(e,t),r=(ns(e,t+1e-4)-ns(e,t-1e-4))/(2*1e-4),a=(ns(e+1e-4,t)-ns(e-1e-4,t))/(2*1e-4);return n.set(Math.sin(t)-r/s*Math.cos(t),-a/N.vazo.boy,Math.cos(t)+r/s*Math.sin(t)).normalize()}function pf(n){let e=N.vazo,t=Il("vazo"),{ev:i}=t,s=e.renk.map(cn),r=new _t,a=new tn(0,0,0,"YXZ"),o=new ne,l=new ne,c=new ne,u=sn/e.sutun;for(let f=0;f<e.satir;f++){let h=(f+.5)/e.satir,d=(f+e.katBosluk/2)/e.satir,m=(f+1-e.katBosluk/2)/e.satir,x=e.durak.findIndex(v=>v>=h)-1,p=(h-e.durak[x])/(e.durak[x+1]-e.durak[x]),y=1+(2*n()-1)*e.renkFarki,S=s[x].map((v,_)=>Ue(v,s[x+1][_],p)*y),A=S.map(v=>v*e.arkaCarpan),b=S.map(v=>v*e.yanCarpan);for(let v=0;v<e.sutun;v++){let _=v*u,g=_-u/2,M=_+u/2,U=[[d,g],[d,M],[m,g],[m,M]].map(([D,I])=>{let L=ns(D,I);return new ne(L*Math.sin(I),e.boy*D,L*Math.cos(I))}),k=U[0].clone().add(U[1]).add(U[2]).add(U[3]).multiplyScalar(.25),B=U[1].clone().sub(U[0]).add(U[3]).sub(U[2]).multiplyScalar(.5),E=U[2].clone().add(U[3]).sub(U[0]).sub(U[1]).multiplyScalar(.5),H=Math.atan2(-B.z,B.x),O=Math.atan2(E.x*Math.sin(H)+E.z*Math.cos(H),E.y);r.setFromEuler(a.set(O,H,0)),k.sub(o.set(0,0,e.kalinlik/2).applyQuaternion(r));let z=B.length(),X=E.length(),F=f*e.sutun+v,R=fa(i,F,k.x,k.y,k.z,z,X,e.kalinlik,S,A,b,e.roughness);i.set(e.derz,R+q.uv),r.toArray(i,R+q.q),r.invert(),i[R+q.kx]=uf(l,h,M).applyQuaternion(r).x-uf(c,h,g).applyQuaternion(r).x,i[R+q.ky]=e.katBombe;for(let D=0;D<4;D++)U[D].sub(k).applyQuaternion(r),i[R+q.k+D*2]=U[D].x/z-(D&1?.5:-.5),i[R+q.k+D*2+1]=U[D].y/X-(D&2?.5:-.5),i[R+q.kz+D]=U[D].z/e.kalinlik-.5;t.giris[F]=F,t.cikis[F]=(e.satir-1-f)*e.sutun+v}}return t}function mf(n){let e=N.hali,t=Il("hali"),{ev:i}=t,s=cn(e.on),r=cn(e.arka),a=cn(e.yan),o=cn(e.ip),l=e.satir*e.sutun;for(let f=0;f<e.satir;f++)for(let h=0;h<e.sutun;h++){let d=f*e.sutun+h,m=fa(i,d,e.en*((h+.5)/e.sutun-.5),e.boy*((f+.5)/e.satir-.5),0,e.en/e.sutun,e.boy/e.satir,e.kalinlik,s,r,a,e.roughness);df(i,m,h/e.sutun,f/e.satir,1/e.sutun,1/e.satir,3,0,0),i[m+q.kx]=e.bombe[0],i[m+q.ky]=e.bombe[1];let x=e.satir-1-f;t.giris[e.puskul+x*e.sutun+(x%2?h:e.sutun-1-h)]=d}for(let f=0;f<2;f++)for(let h=0;h<e.puskul;h++){let d=l+f*e.puskul+h,m=f?1:-1,x=e.puskulBoy*(1+(2*n()-1)*e.puskulFark);fa(i,d,e.en*((h+.5)/e.puskul-.5),m*(e.boy+x)/2,-e.puskulSark/2,e.puskulEn,x,e.puskulKal,o,o,o,e.roughness),t.giris[(f?0:e.puskul+l)+(f?h:e.puskul-1-h)]=d}let c=f=>f<l?Math.floor(f/e.sutun):f<l+e.puskul?-1:e.satir,u=f=>f<l?f%e.sutun:((f-l)%e.puskul+.5)*e.sutun/e.puskul-.5;return t.cikis=ff(c,u,e.siraCapraz,N.adet),t}function ga(n){return n?N.pano.dar:N.pano.genis}function gf(n){let e=N.pano,t=Il("pano"),{ev:i}=t,[s,r]=ga(n),a=cn(e.on),o=cn(e.arka),l=e.adim*e.karo;for(let c=0;c<r;c++)for(let u=0;u<s;u++){let f=c*s+u,h=s-1-u,d=fa(i,f,(u+.5-s/2)*e.adim,(c+.5-r/2)*e.adim,0,l,l,e.kalinlik,a,o,a,e.roughness);i.set(e.derz,d+q.uv),i[d+q.e]=e.isima,t.giris[n?c*s+(c%2?h:u):h*r+(h%2?c:r-1-c)]=f,t.cikis[f]=f}return t}function yf(n,e=!1){if(n==="telefon")return Pl();if(n==="pano")return gf(e);let t=ur(N.tohum);if(n==="vazo")return pf(t);for(let i=0;i<N.vazo.satir;i++)t();return mf(t)}function xf(n=!1){let e=ur(N.tohum);return{telefon:Pl(),vazo:pf(e),hali:mf(e),pano:gf(n)}}function _f(){return{konum:new ne,q:new _t,ters:new _t,s:1,euler:new tn(0,0,0,"YXZ")}}function vf(n,e,t,i,s,r,a,o=0){let l=t<N.darOran,c=N[e],u=n.konum,f=t*N.dunya.gorunenYukseklik/2,h=c.pitch??0,d=0,m=c.roll??0;if(n.s=1,u.set(0,0,0),c.konum&&u.fromArray(c.konum),e==="telefon"&&(d=Ue(c.yaw,c.sonYaw,s)),e==="vazo"&&(u.set(Math.min(c.x,f-c.tabanR),c.taban,0),d=i*c.donus),e==="hali"&&(u.x=Math.max(u.x,-f+c.en/2)),l&&(u.fromArray(c.mobil),n.s=c.mobil[3]??1,e==="telefon"||e==="vazo")){let x=$e(c.mobilCekAralik[0],c.mobilCekAralik[1],o),p=c.mobilCek;n.s*=Ue(1,c.mobilKucul??1,x),u.x+=p[0]*x,u.y+=p[1]*x,u.z+=p[2]*x}if(e==="hali"&&(u.x+=c.cek[0]*o,u.y+=c.cek[1]*o,u.z+=c.cek[2]*o),e==="pano"){let x=(l?c.dar[0]:c.genis[0])*c.adim,p=(2*f-c.pay[l?1:0])/x;n.s=l?Math.max(.05,p):Ne(p,c.olcek[0],c.olcek[1])}n.q.setFromEuler(n.euler.set(h+a,d+r,m)),n.ters.copy(n.q).invert()}function Sf(n,e,t,i,s,r=sn,a=sn){let o=e.dalga1,l=e.dalga2,c=(o[1]*t+o[2]*i)*r-o[3]*s,u=(l[1]*t+l[2]*i)*a-l[3]*s,f=o[0]*r*Math.cos(c),h=l[0]*a*Math.cos(u);n[0]=o[0]*Math.sin(c)+l[0]*Math.sin(u),n[1]=f*o[1]+h*l[1],n[2]=f*o[2]+h*l[2]}var Mf={cark:[0,.8023529411764706,1,.1976470588235294],mermer:[0,.37588235294117645,.75,.41705882352941176],sise:[.7578125,.4494117647058824,.2421875,.34352941176470586],mektup:[0,.1770588235294117,.546875,.18941176470588236],konteyner:[.5546875,.2664705882352941,.341796875,.1],bidon:[.5546875,.004117647058823559,.234375,.2529411764705882],otobus:[.796875,.18882352941176472,.1875,.06823529411764706],bavul:[.796875,.050000000000000044,.1611328125,.12941176470588237]};var bf={magaza:[0,.47058823529411764,1,.5294117647058824],tuslar:[0,.1705882352941176,.5859375,.29411764705882354],ekran:[0,.00588235294117645,.546875,.1588235294117647],kadran:[.59375,.1588235294117647,.40625,.3058823529411765]};var wf=["#######..#......#.#######","#.....#.##.##.##..#.....#","#.###.#..###..#.#.#.###.#","#.###.#.##.#.####.#.###.#","#.###.#...#.##..#.#.###.#","#.....#.#.#..####.#.....#","#######.#.#.#.#.#.#######","............#..##........","#####.#####.####.#.#.#.#.",".#.###...#....#.#..#...#.","#######..#.##.##.....#.##","#.###..#.###...#####....#","#...#.#..#.#.#...##.#.###","#...#...###.##..#..#.#.#.","#.######.#...####..###.##","#.#.##.####.#..#...##...#","#..####.###.#########.#..","........##.....##...##...","#######.#.####..#.#.#.###","#.....#...##..#.#...##..#","#.###.#.##.##########.#..","#.###.#.###.##.#.##.#####","#.###.#.#....##......##.#","#.....#.##....#.#..###..#","#######.##.####..########"];function Af({gizle:n,levha:e,govde:t,disk:i,boru:s,yastik:r,teker:a,arac:o,kes:l,birim:c,capraz:u,top3:f,cam:h,kar:d,yum:m}){let{sin:x,cos:p,abs:y,hypot:S,max:A,round:b,floor:v,PI:_,sqrt:g}=Math,M=2*_,U=[.3,0],k=[.16,1],B=[.2,1];return{qr:{don:[-.06,-.26,0],kur(){let E=[];return e(E,{yer:(O,z)=>({p:[O,z,0],x:[1,0,0],y:[0,1,0]}),w:52*.088,h:54*.088,a:.088,c:"#FFFCEF",ek:(O,z,X,F)=>X>=1&&X<51&&F>=2&&F<52&&wf[v((F-2)/2)][v((X-1)/2)]==="#"?{c:"#2A1C06",z:.06,kal:.2,m:[.42,0]}:{kal:.08,m:[.5,0]}}),n(E,[0,0,0])}},cark:{don:[-.1,-.46,0],kur(){let E=[],O=M/12;i(E,{R:2.36,adim:.0865,bol:12,ek:(F,R,D,I)=>{let L=v(F/O);if(D>=I-2)return{c:"#E3AE52",z:.12,kal:.22,m:[.24,.8],k:[0,D===I-1?.5:-.5]};if(R<.2)return{c:"#E3AE52",z:.24,kal:.2,m:[.24,.8]};if(R<.62)return{c:"#FBEBDA",z:.15,kal:.2,m:[.34,0]};let V=12*A(1,b(M*R/(2.36/I)/12)),J=M/V,W=2.36/I;return{c:L%2?"#8E1420":"#231719",z:L%2?.045:0,d:[(F-J/2)/M,(R-W/2-.62)/1.57,J/M,W/1.57]}}});for(let F=0;F<12;F++)for(let R=0;R<19;R++){let D=F*O,I=.66+(R+.5)*(1.53/19);E.push({p:[x(D)*I,p(D)*I,.11],x:[p(D),-x(D),0],y:[x(D),p(D),0],s:[.034,1.53/19*1.03,.06],c:"#FBEBDA",k:[0,0],m:U})}let z=E.length;for(let F=0;F<9;F++){let R=.42*(1-F/9.4),D=A(1,b(R/.07));for(let I=0;I<D;I++)E.push({p:[((I+.5)/D-.5)*R,2.36+.26-F*.052,.3],x:[1,0,0],y:[0,1,0],s:[R/D*1.02,.053,.16],c:"#FBEBDA",k:[0,0],m:[.3,0]})}let X=n(E,[0,0,.05]);return X.hareket=[0,z],X}},bavul:{don:[.1,-.6,0],kur(){let E=[],H="#F0742A",O="#0F3B40";t(E,{adim:.099,us:6,c:H,m:[.3,0],et:[.03,.98,.8,.533],us2:L=>L<.12?d(4,6,L/.12):6,prof:L=>{let J=[.37999999999999995,_/2*.2,2.8400000000000003,_/2*.2],W=J.reduce((le,ie)=>le+ie),Y=L*W;if(Y<J[0]){let le=Y;return[1.62,A(1e-4,(1.16-.2)*le/(.58-.2)),A(1e-4,le)]}if(Y-=J[0],Y<J[1]){let le=Y/.2;return[1.62-.2+p(le)*.2,1.16-.2+x(le)*.2,.58-.2+x(le)*.2]}if(Y-=J[1],Y<J[2])return[1.62-.2-Y,1.16,.58];Y-=J[2];let se=Y/.2;return[-1.62+.2-x(se)*.2,1.16-.2+p(se)*.2,.58-.2+p(se)*.2]},adet:L=>L>6?64:A(6,b(L/.099)),ek:({i:L,x:V,y:J,z:W,cev:Y})=>{let se=Y===64?m(1.6,1.32,J)*m(-1.6,-1.32,J):0,le=L%4;return y(J)<.052?{c:O,m:[.5,0],z:.035}:W>0&&V>.03&&V<.83&&J<.98&&J>.447?{z:.045,k:[0,0],m:[.4,0],c:"#FFFFFF"}:le===0?{z:-.055*se,k:[0,0]}:{z:(le===2?.035:.012)*se,k:[se&&(le===1||le===3)?.5:.1,0]}}});let I=E.length;for(let L of[-.42,.42])s(E,{egri:V=>[L,d(1.62-.02,1.62+.98,V),-.12],T:13,cev:5,r:.05,c:"#CDD5D8",m:k});s(E,{egri:L=>[d(-.56,.56,L),1.62+1,-.12],T:13,cev:7,r:.085,c:O,m:[.45,0]}),E.hareket=[I,E.length],e(E,{yer:(L,V)=>({p:[L,1.62+.09,.22],x:[1,0,0],y:[0,0,-1]}),w:.5,h:.1,a:.1,c:O,kal:.08});for(let[L,V]of[[-.78,.32],[.78,.32],[-.78,-.32],[.78,-.32]])i(E,{R:.16,adim:.08,kal:.13,c:O,m:[.5,0],yer:J=>({...J,p:[L+J.p[2],-1.62-.13+J.p[1],V+J.p[0]],x:[0,J.x[1],J.x[0]],y:[0,J.y[1],J.y[0]]})});return n(E,[0,0,0])}},sise:{don:[.08,-.5,0],kur(){let E=[],O="#1A1218";return t(E,{adim:.0945,us:5,c:O,m:[.1,0],prof:z=>{let D=[.62,_/2*.2*.8,2.45,.16],I=D.reduce((J,W)=>J+W),L=z*I;if(L<D[0]){let J=L/D[0];return[1.18-.2*J,d(.34,1.12-.2,J),d(.3,.56-.2*.8,J)]}if(L-=D[0],L<D[1]){let J=L/D[1]*_/2;return[.98-(1-p(J))*.2,1.12-.2+x(J)*.2,.56-.2*.8+x(J)*.2*.8]}if(L-=D[1],L<D[2])return[.78-L,1.12,.56];L-=D[2];let V=L/D[3];return[-1.67-V*.1,1.12-V*.09,.56-V*.09]},et:[-.93,.7,1.86,2.19]}),t(E,{adim:.085,c:"#D9D6D2",m:k,prof:z=>[1.42-.26*z,.31,.31]}),t(E,{adim:.0945,c:O,m:[.1,0],prof:z=>{let R=z*1.51;if(R<.42)return[2.46,A(1e-4,R),A(1e-4,R)];if(R-=.42,R<.09){let D=R/.09*_/2;return[2.46-(1-p(D))*.06,.42+x(D)*.06,.42+x(D)*.06]}return R-=.09,[2.4-R,.48,.48]}}),n(E,[0,-.4,0])}},bilezik:{don:[-1,.2,.12],kur(){let E=[];for(let O=0;O<3;O++)s(E,{egri:z=>{let X=z*M,F=X*13+O*M/3,R=.135;return[p(X)*(1.9+p(F)*R),x(X)*(1.9+p(F)*R),x(F)*R]},T:156,cev:6,r:.118,c:"#F6C667",m:B});return n(E,[0,0,0])}},karavan:{don:[.09,-.48,0],kur(){let E=[],X="#FFFDF6",F="#F4B62C",R="#173A6B",D="#13294A",I=W=>W<-.3?F:W<-.19?R:X;o(E,{W:2.1,H:1.12,D:.82,rk:.62,a:.1165,yuz:(W,Y)=>W>-1.56&&W<-.4&&Y>.1&&Y<.7?{c:D,m:h,z:-.05}:W>.44&&W<1.13&&Y>-1.02&&Y<.8?W>.58&&W<1&&Y>.2&&Y<.66?{c:D,m:h,z:0}:W<.56&&Y<-.02&&Y>-.14?{c:"#1A1C20",z:.09}:{c:"#E4EBF1",z:.035,m:U}:W>1.34&&W<1.84&&Y>.1&&Y<.66?{c:D,m:h,z:-.05}:{c:I(Y),m:U},bant:(W,Y,se)=>W>2.1-.12&&y(se)<.58&&Y>.02&&Y<.56?{c:D,m:h}:{c:I(Y)}}),E.hareket=[0,E.length],a(E,-.35,-1.12-.04,.82+.05,.47);let L=26,V=8;for(let W=0;W<V;W++)for(let Y=0;Y<L;Y++){let se=(W+.5)/V,le=2*.36*se;E.push({p:[-1.86+(Y+.5)*.084,1.02-.36*se*se,.82+.04+se*.95],x:[1,0,0],y:c([0,le,-.95]),s:[.0845,S(.95,le*.95)/V*1.05,.035],c:v(Y/2)%2?F:X,k:[0,.08],m:[.6,0]})}let J=E.length;return s(E,{egri:W=>[2.1+W*.55,-.93,0],T:6,cev:4,r:.05,c:"#2B2F36",m:[.4,.6]}),E.hareket.push(J,E.length),n(E,[0,0,0])}},otobus:{don:[.09,-.5,0],kur(){let E=[],X="#D9362B",F="#FFFDF8",R="#122238";return o(E,{W:2.42,H:.92,D:.66,rk:.24,a:.1075,yuz:(D,I)=>{let L=D>-.66&&D<.02||D>1.02&&D<1.7,V=y(D+.32)<.055||y(D-1.36)<.055;return L&&I>-.8&&I<.6?V?{c:"#C9D1D8",z:.02}:{c:R,m:h,z:-.03}:I>-.02&&I<.6&&[[-2.24,-1.5],[-1.4,-.76],[.14,.92],[1.8,2.26]].some(([J,W])=>D>J&&D<W)?{c:R,m:h,z:-.03}:I<-.34&&I>-.46?{c:F,m:U}:{c:X,m:U}},bant:(D,I,L)=>D>2.42-.12?I>-.1&&I<.5&&y(L)<.54?{c:R,m:h}:I>.5&&I<.8&&y(L)<.5?{c:"#16130F",e:.9,d:l([-.5,.8,1,.3],-L,I,2*.66/b(2*.66/.1075),.1075)}:I<-.42&&I>-.64&&y(y(L)-.44)<.12?{c:"#FFF3CF",e:.7}:{c:I<-.34&&I>-.46?F:X}:{c:I<-.34&&I>-.46?F:X}}),E.hareket=[0,E.length],a(E,-1.45,-.92-.02,.66+.05,.37),a(E,1.98,-.92-.02,.66+.05,.37),n(E,[0,0,0])}},ev:{don:[.17,-.6,0],kur(){let E=[],R="#23272B",D=["#B9824E","#A9723F","#C58F5A"],I="#FFD28A",L="#F3EFE8";e(E,{yer:(V,J)=>({p:[V,-.98+1.62/2+J,1.15],x:[1,0,0],y:[0,1,0]}),w:2*2.15,h:1.62,a:.1135,c:R,ek:(V,J,W,Y,se,le)=>{let ie=W/se;return W===0||W===se-1||Y===0?{z:.06}:ie<.36?{c:D[W*7%3],z:W%2?.03:0,k:[.6,0],m:[.55,0]}:ie<.385?{z:.06}:(W-v(se*.385))%8===0||Y===le-1?{c:R,z:.03}:{c:I,e:J<-.35?.55:.8,m:h,z:-.05}}}),e(E,{yer:(V,J)=>({p:[2.15,-.98+1.62/2+J,-V],x:[0,0,-1],y:[0,1,0]}),w:2*1.15,h:1.62,a:.1135,c:R,ek:(V,J,W,Y,se)=>W===0||W===se-1||Y===0?{z:.06}:{c:D[(W*5+1)%3],z:W%2?.03:0,k:[.6,0],m:[.55,0]}});for(let[V,J]of[[2.15,1.15],[2.15,-1.15],[-2.15,1.15]])for(let W=0;W<14;W++)E.push({p:[V,-.98+(W+.5)*1.62/14,J],x:[1,0,0],y:[0,1,0],s:[.17,1.62/14*1.01,.17],c:R,k:[0,0],m:[.45,0]});e(E,{yer:(V,J)=>({p:[V,-.98+1.62+.09,-J+.16],x:[1,0,0],y:[0,0,-1]}),w:2*2.15+.56,h:2*1.15+.72,a:.15,kal:.16,c:R,m:[.5,0]}),e(E,{yer:(V,J)=>({p:[V,-.98-.07,1.15+.62-J],x:[1,0,0],y:[0,0,-1]}),w:2*2.15+.3,h:1.15,a:.115,kal:.12,m:[.6,0],ek:(V,J,W,Y)=>({c:D[(Y*2+1)%3],z:Y%2?.012:0})}),e(E,{yer:(V,J)=>({p:[V+1.2,-.98-.2,1.15+1.32-J],x:[1,0,0],y:[0,0,-1]}),w:.92,h:.24,a:.115,kal:.12,c:D[0],m:[.6,0]});for(let V of[-1.95,-1.1,-.2,.7,1.6])e(E,{yer:(J,W)=>({p:[V+J,-.98-.24+W,1.15+1.12],x:[1,0,0],y:[0,1,0]}),w:.12,h:.24,a:.12,kal:.12,c:R});t(E,{adim:.09,c:L,m:[.6,0],prof:V=>[-.98+.42-.42*V,.19-.03*V,.19-.03*V],yer:V=>({...V,p:f(V.p,[-1.55,0,1.15+.5])})});for(let V=0;V<46;V++){let J=V*2.39996,W=.05+.26*g((V+.5)/46),Y=.62-W*.75+V%5*.045,se=[x(J),.35+Y*.6,p(J)],le=c(u([0,1,0],se));E.push({p:[-1.55+x(J)*W,-.98+Y,1.15+.5+p(J)*W],x:le,y:u(c(se),le),s:[.13,.13,.03],c:["#5E8F3F","#7BAA52","#4C7A35"][V%3],k:[.6,.6],m:[.6,0]})}return n(E,[0,-.2,0])}},direk:{don:[.06,-.3,-.1],kur(){let E=[],F=.62*M;for(let I=0;I<44;I++)for(let L=0;L<48;L++){let V=(L+.5)/48*M+(I+.5)/44*F,J=L%24,W=3/2-(I+.5)*3/44,Y=-F*.6/3,se=[p(V)*Y,1,-x(V)*Y],le=S(...se);E.push({p:[x(V)*.6,W,p(V)*.6],x:[p(V),0,-x(V)],y:c(se),s:[M*.6/48*1.02,3/44*le*1.02,.05],c:J<7?"#C9202B":J<12?"#FFFDF8":J<19?"#1D3F8F":"#FFFDF8",k:[M/48,0],m:[.14,0]})}let R=E.length;for(let I of[1,-1])t(E,{adim:.115,c:"#D6D9DC",m:k,prof:L=>{let V=L*(_/2*.72+.34);return V<_/2*.72?[I*(3/2+.3+p(V/.72)*.62),A(1e-4,x(V/.72)*.72),A(1e-4,x(V/.72)*.72)]:[I*(3/2+.3-(V-_/2*.72)),.74,.74]}});let D=n(E,[0,0,0]);return D.hareket=[0,R],D}},mektup:{don:[-.1,-.4,.05],kur(){let E=[],z="#0E4A33",X="#13603F",F="#FFF8E8";e(E,{yer:(I,L)=>({p:[I,L-.45,0],x:[1,0,0],y:[0,1,0]}),w:4.5,h:2.75,a:.0905,kal:.09,ek:(I,L)=>{let V=y(I)/2.25,J=-2.75/2+(1-V)*2.75*.62;return L<J?{c:X,z:.05,m:[.5,0]}:{c:z,m:[.55,0]}}});let D=E.length;return e(E,{yer:(I,L)=>({p:[I,1.52+L,-.09],x:[1,0,0],y:[0,1,0]}),w:4,h:1.15,a:.0975,kal:.05,c:F,m:[.6,0],et:[-2,.575,4,1.15]}),E.hareket=[D,E.length],i(E,{R:.46,adim:.077,z:.16,kal:.16,c:"#E2B04E",m:[.26,.9],ek:(I,L)=>L>.36?{z:.03}:L<.16?{z:.02}:{z:-.02},yer:I=>({...I,p:f(I.p,[0,-.12,0])})}),n(E,[0,-.4,0])}},konteyner:{don:[.16,-.58,0],kur(){let E=[];return[["#1F4E79",.1,-1.18,0],["#E9EDF1",-.22,-.03,.05],["#C2552D",.2,1.12,-.07]].forEach(([F,R,D,I])=>{let L=p(I),V=x(I),J=Y=>[Y[0]*L+Y[2]*V,Y[1],-Y[0]*V+Y[2]*L],W=(Y,se,le)=>({p:f(J(Y),[R,D,0]),x:J(se),y:J(le)});e(E,{yer:(Y,se)=>W([Y,se,1.1/2],[1,0,0],[0,1,0]),w:3.1,h:1.12,a:.104,c:F,m:[.42,0],et:F==="#1F4E79"?[-1.16,.285,2.32,.565]:null,ek:(Y,se,le,ie,ge,be)=>le===0||le===ge-1||ie===0||ie===be-1?{z:.02}:le%2?{z:-.045,k:[-.5,0]}:{z:0,k:[.5,0]}}),e(E,{yer:(Y,se)=>W([3.1/2,se,-Y],[0,0,-1],[0,1,0]),w:1.1,h:1.12,a:.104,c:F,m:[.42,0],ek:(Y,se,le,ie,ge)=>le===v(ge*.3)||le===v(ge*.7)?{c:"#D8DDE2",m:k,z:.05}:ie===0||ie===10||le===0||le===ge-1?{z:.02}:{z:-.02}}),e(E,{yer:(Y,se)=>W([Y,1.12/2,-se],[1,0,0],[0,0,-1]),w:3.1,h:1.1,a:.104*1.12,c:F,m:[.42,0]})}),n(E,[0,0,0])}},ampul:{don:[.05,-.2,0],kur(){let E=[];return t(E,{adim:.087,c:"#FFB547",m:[.12,0],ek:()=>({e:1.3}),prof:O=>{let z=2.42*(1-O),X=1.12;if(z<=2.05)return[-X*p(z)-.35,A(1e-4,X*x(z)),A(1e-4,X*x(z))];let F=(z-2.05)/.37,R=.62,D=X*x(2.05),I=.47,L=R*p(2.05)/x(2.05),V=D+L*F+(3*(I-D)-2*L)*F*F+(2*(D-I)+L)*F**3;return[-X*p(2.05)-.35+F*R,V,V]}}),t(E,{adim:.087,c:"#CFC6B8",m:k,prof:O=>[1.58-.78*O,.45+.035*p(O*M*3.5),.45+.035*p(O*M*3.5)]}),t(E,{adim:.087,c:"#2A2220",m:[.4,0],prof:O=>{let z=O*.62;return z<.34?[1.74,.06+z,.06+z]:[1.74-(z-.34)*.55,.42+(z-.34)*.12,.42+(z-.34)*.12]}}),E.kordon=E.length,s(E,{egri:O=>[0,1.7+O*4.2,0],T:34,cev:5,r:.045,c:"#2A2220",m:[.5,0]}),n(E,[0,0,0])}},bidon:{don:[.08,-.46,0],kur(){let E=[],O="#1B1C1F",z="#D9A93F";return t(E,{adim:.0985,us:4.5,c:O,m:[.26,0],prof:X=>{let I=[.75,_/2*.18,2.45,.15],L=I.reduce((J,W)=>J+W),V=X*L;if(V<I[0]){let J=V/I[0];return[1.28-.12*J*J,A(1e-4,(1.12-.18)*J),A(1e-4,(.52-.18)*J)]}if(V-=I[0],V<I[1]){let J=V/.18;return[1.16-(1-p(J))*.18,1.12-.18+x(J)*.18,.52-.18+x(J)*.18]}return V-=I[1],V<I[2]?[.98-V,1.12,.52]:(V-=I[2],[-1.47-V*.6,1.12-V*.6,.52-V*.6])},et:[-.8,.42,1.6,1.434],ek:({x:X,y:F,z:R})=>R>.25&&y(X)<.8&&F>-1.014&&F<.42?{c:z,m:[.34,.2],z:.02}:null}),t(E,{adim:.0985,c:z,m:[.34,.35],prof:X=>{let F=X*.74;return F<.27?[1.78,A(1e-4,F),A(1e-4,F)]:F<.32?[1.78-(F-.27)*.6,.27+(F-.27)*.8,.27+(F-.27)*.8]:[1.75-(F-.32),.31,.31]},yer:X=>({...X,p:f(X.p,[.55,0,0])})}),s(E,{egri:X=>{let F=_*(1-X);return[-.38+p(F)*.44,1.16+x(F)*.46,0]},T:17,cev:8,r:.13,c:O,m:[.26,0]}),n(E,[0,-.2,0])}},mermer:{don:[-.05,-.34,0],kur(){let E=[];return[[-1.36,.7,"#EFECE7"],[.04,0,"#2C2522"],[1.44,-.7,"#4D7F77"]].forEach(([O,z,X],F)=>e(E,{yer:(R,D)=>({p:[O+R*.95,D,z+R*.31],x:c([.95,0,.31]),y:[0,1,0]}),w:26*.0895,h:36*.0895,a:.0895,kal:.16,m:[.12,0],c:X,ek:(R,D)=>({d:[(F+(R-.0895/2)/(26*.0895)+.5)/3,(D-.0895/2)/(36*.0895)+.5,1/78,1/36]})})),n(E,[0,0,0])}},magaza:{don:[.1,.42,0],doku:4,kur(){let E=[],F=4.7/b(39.83050847457628),R=2*1.65/b(2*1.65/.118),D="#D8412F",I="#FFFBF3",L={x:[1,0,0],y:[0,1,0]};o(E,{W:2.35,H:1.65,D:.12,rk:.2,a:.118,yuz:(ve,Pe)=>({c:Pe>1.2?"#F1E7EA":"#FFFDF9",m:[.42,0],d:l([-2.35,1.65,2*2.35,2*1.65],ve,Pe,F,R)}),bant:(ve,Pe)=>({c:Pe>1.2?"#E3D3D9":"#F1E7E2"})});let V=44,J=8,W=2*2.35+.4,Y=1.2,se=.6,le=.74;for(let ve=0;ve<J;ve++)for(let Pe=0;Pe<V;Pe++){let Oe=(ve+.5)/J,Ye=2*se*Oe;E.push({p:[-W/2+(Pe+.5)*W/V,Y-se*Oe*Oe,.12+.03+Oe*le],x:[1,0,0],y:c([0,Ye,-le]),s:[W/V*1.01,S(le,Ye)/J*1.03,.045],c:v(Pe/4)%2?I:D,k:[0,.1],m:[.5,0]})}for(let ve=0;ve<V;ve++){let Pe=ve%4,Oe=Pe===0||Pe===3?2:3;for(let Ye=0;Ye<Oe;Ye++)E.push({p:[-W/2+(ve+.5)*W/V,Y-se-.02-(Ye+.5)*.095,.12+.03+le],...L,s:[W/V*1.01,.097,.045],c:v(ve/4)%2?I:D,k:[0,0],m:[.5,0]})}let ie=(ve,Pe,Oe)=>Ye=>({...Ye,p:f(Ye.p,[ve,Pe,Oe])}),ge=-1,be=.12+.34;t(E,{adim:.088,c:"#2F5FD0",m:[.2,0],prof:ve=>{let Pe=ve*.92;return Pe<.12?[.6,.18+Pe,.18+Pe]:[.6-(Pe-.12)*.75,.3,.3]},yer:ie(-1.52,ge,be)}),i(E,{R:.27,adim:.09,c:"#4A2A1C",m:[.2,0],kal:.04,yer:ve=>({...ve,p:[-1.52+ve.p[0],ge+.52,be+ve.p[1]],x:[ve.x[0],0,ve.x[1]],y:[ve.y[0],0,ve.y[1]]})}),s(E,{egri:ve=>{let Pe=_*(.5-ve);return[-1.52+.29+p(Pe)*.2,ge+.3+x(Pe)*.19,be]},T:8,cev:5,r:.055,c:"#2F5FD0",m:[.2,0]});let ue=.76,Te=.6;e(E,{yer:(ve,Pe)=>({p:[ve,ge+Te/2+Pe,be+ue/2],...L}),w:ue,h:Te,a:.109,c:"#E4B24A",m:[.4,0],ek:ve=>y(ve)<.06?{c:"#FFFBF3",z:.03}:{}});for(let ve of[-1,1])e(E,{yer:(Pe,Oe)=>({p:[ve*ue/2,ge+Te/2+Oe,be-ve*Pe],x:[0,0,-ve],y:[0,1,0]}),w:ue,h:Te,a:.15,c:"#D7A23A",m:[.4,0]});e(E,{yer:(ve,Pe)=>({p:[ve,ge+Te+.05,be-Pe],x:[1,0,0],y:[0,0,-1]}),w:ue+.08,h:ue+.08,a:.12,kal:.12,c:"#E9BC5B",m:[.4,0],ek:(ve,Pe)=>y(ve)<.06||y(Pe)<.06?{c:"#FFFBF3",z:.02}:{}});for(let ve of[-1,1])s(E,{egri:Pe=>{let Oe=_*2*Pe;return[ve*(.15-.15*p(Oe)),ge+Te+.13+.1*(1-p(Oe))+.05*x(Oe)*ve,be+.09*x(Oe)]},T:9,cev:4,r:.04,c:"#FFFBF3",m:[.4,0]});t(E,{adim:.09,c:"#D86F48",m:[.55,0],prof:ve=>[.4-.4*ve,.27-.07*ve,.27-.07*ve],yer:ie(1.5,ge,be)});for(let ve=0;ve<58;ve++){let Pe=ve*2.39996,Oe=.05+.36*g((ve+.5)/58),Ye=.86-Oe*.85+ve%5*.05,Ze=[x(Pe),.35+Ye*.6,p(Pe)],xt=c(u([0,1,0],Ze));E.push({p:[1.5+x(Pe)*Oe,ge+Ye,be+p(Pe)*Oe],x:xt,y:u(c(Ze),xt),s:[.17,.17,.03],c:["#5E8F3F","#7BAA52","#4C7A35"][ve%3],k:[.6,.6],m:[.6,0]})}let Ee=E.length,Ie=["#","##","###","####","#####","######","#######","########","#####","##.##","#..##","...##"],je=.082;return Ie.forEach((ve,Pe)=>[...ve].forEach((Oe,Ye)=>{Oe==="#"&&E.push({p:[2+(Ye+.5)*je,-1.2-(Pe+.5)*je,.12+.5],...L,s:[je*1.01,je*1.01,.14],c:"#201726",k:[0,0],m:[.3,0]})})),E.gruplar=[[Ee,E.length,2]],n(E,[0,0,0])}},tuslar:{don:[-.52,.3,.1],doku:4,kur(){let E=[],H=[],F="#EFE9DF";o(E,{W:2.28,H:2.34,D:.22,rk:.4,a:.205,yuz:()=>({c:F,m:[.46,0]}),bant:()=>({c:"#DCD4C7",m:[.46,0]})});let R=(be,ue,Te,Ee,Ie)=>{let je=[],ve=E.length;o(je,Ee);for(let Pe of je)E.push({...Pe,p:f(Pe.p,[be,ue,Te])});Ie&&H.push([ve,E.length,Ie])},D=[["#F0634A","#F4C043","#2F9E8A"],["#4C6FE8","#FFFDF7","#8A6BE0"]],I=[["#CB4B35","#D3A02B","#227A6A"],["#3654BE","#E0D9CB","#6B4EC0"]],L=.62,V=.1128,J=2*L/b(2*L/V);for(let be=0;be<2;be++)for(let ue=0;ue<3;ue++)R(-1.46+ue*1.46,.03-be*1.46,.22+.19,{W:L,H:L,D:.17,rk:.19,a:V,yuz:(Te,Ee)=>({c:D[be][ue],m:[.28,0],b:"tuslar",d:[(ue+(Te-J/2+L)/(2*L))/3,(1-be+(Ee-J/2+L)/(2*L))/2,J/(6*L),J/(4*L)]}),bant:()=>({c:I[be][ue],m:[.34,0]})},2+be*3+ue);let W=1.4,Y=.54,se=.112,le=2*W/b(2*W/se),ie=2*Y/b(2*Y/se);R(-.74,1.5,.22+.04,{W,H:Y,D:.05,rk:.14,a:se,yuz:(be,ue)=>({c:"#10231F",m:[.12,0],b:"ekran",d:l([-W,Y,2*W,2*Y],be,ue,le,ie)}),bant:()=>({c:"#10231F",m:[.3,0]})}),t(E,{adim:.1,c:"#F2763C",m:[.32,0],prof:be=>{let ue=be*1.02;return ue<.46?[.5,A(1e-4,ue),A(1e-4,ue)]:[.5-(ue-.46)*.9,.5,.5]},ek:({i:be,t:ue})=>ue>.5?{z:be%2?.018:-.01}:{},yer:((be,ue,Te)=>Ee=>({...Ee,p:[be+Ee.p[0],ue-Ee.p[2],Te+Ee.p[1]],x:[Ee.x[0],-Ee.x[2],Ee.x[1]],y:[Ee.y[0],-Ee.y[2],Ee.y[1]]}))(1.46,1.5,.22)});for(let be=0;be<5;be++)E.push({p:[1.46,1.5+.1+be*.075,.22+.52],x:[1,0,0],y:[0,1,0],s:[.075,.077,.05],c:"#FFFBF3",k:[0,0],m:[.3,0]});return E.gruplar=H,n(E,[0,0,0])}},kilit:{don:[.08,-.44,.03],kur(){let E=[],X=Array.from({length:720},(I,L)=>{let V=L/720*M;return[16*x(V)**3*.109375,(13*p(V)-5*p(2*V)-2*p(3*V)-p(4*V)+1.5)*.109375]});for(let I=0;I<260;I++)X=X.map((L,V)=>[0,1].map(J=>(X[(V+720-2)%720][J]+2*L[J]+X[(V+2)%720][J])/4));r(E,{cizgi:X,T:.66,us:2.7,adim:.112,c:"#D91E5A",m:[.13,0]});let F=E.length;s(E,{egri:I=>{let W=1.65+_*.84,Y=I*W;if(Y<.5)return[-.84,1.7-.5+Y,0];if(Y>W-1.15)return[.84,1.7-1.15+W-Y,0];let se=(Y-.5)/.84;return[-.84*p(se),1.7+x(se)*.84,0]},T:46,cev:8,r:.205,bindirme:1.3,c:"#E4E7EE",m:k});let R=E.length,D=I=>L=>({...L,p:[L.p[0],L.p[1]-.1,L.p[2]+I]});i(E,{R:.42,adim:.084,c:"#F6CF72",m:[.3,.3],kal:.1,yer:D(.66)}),s(E,{egri:I=>[x(I*M)*.42,p(I*M)*.42-.1,.7],T:34,cev:6,r:.062,c:"#F2C25B",m:B}),i(E,{R:.16,adim:.08,c:"#3A0A1B",m:[.5,0],kal:.05,z:.035,yer:D(.7)});for(let I=0;I<4;I++)E.push({p:[0,-.26-I*.06,.735],x:[1,0,0],y:[0,1,0],s:[.13+I*.026,.066,.05],c:"#3A0A1B",k:[0,0],m:[.5,0]});return E.gruplar=[[F,R,1]],n(E,[0,0,0])}},buyutec:{don:[.06,-.38,0],kur(){let E=[],F=Math.SQRT1_2,R=Y=>({...Y,p:[Y.p[0]+-.42,Y.p[1]+.62,Y.p[2]]});i(E,{R:1.62-.02,adim:.1,c:"#C9DEFA",m:h,kal:.06,z:-.02,yer:R}),s(E,{egri:Y=>[-.42+x(Y*M)*1.62,.62+p(Y*M)*1.62,0],T:92,cev:8,r:.17,bindirme:1.16,c:"#E2E7EF",m:k});let D=Y=>{let se=([ie,ge,be])=>[(ie-ge)*F,(ie+ge)*F,be],le=se([Y.p[0],Y.p[1]-1.62-.17,Y.p[2]]);return{...Y,p:[le[0]+-.42,le[1]+.62,le[2]],x:se(Y.x),y:se(Y.y)}};t(E,{adim:.1,c:"#F2C25B",m:B,prof:Y=>[.02-.36*Y,.19,.19],yer:D}),t(E,{adim:.1,c:"#143F9B",m:[.16,0],yer:D,prof:Y=>{let le=Y*2.39;if(le<.3)return[-.32,A(1e-4,le),A(1e-4,le)];if(le-=.3,le<1.62){let ge=.3+.05*x(le/1.62*_);return[-.32-le,ge,ge]}let ie=(le-1.62)/.47*_/2;return[-1.94-.3*x(ie),A(1e-4,.3*p(ie)),A(1e-4,.3*p(ie))]}});let I=E.length,L=.62,V=1.42,J=_/2+Math.asin(L/V),W=Y=>({...Y,p:[Y.p[0]+-.42,Y.p[1]+.62+.3,Y.p[2]+.72]});return t(E,{adim:.1,c:"#E8352B",m:[.16,0],yer:W,prof:Y=>{let se=L*J,le=g(V*V-L*L),ie=Y*(se+le);if(ie<se)return[L*p(ie/L),A(1e-4,L*x(ie/L)),A(1e-4,L*x(ie/L))];let ge=(ie-se)/le,be=A(1e-4,L*x(J)*(1-ge));return[d(L*p(J),-V,ge),be,be]}}),i(E,{R:.27,adim:.09,c:"#FFFFFF",m:[.3,0],kal:.12,yer:Y=>W({...Y,p:[Y.p[0],Y.p[1],Y.p[2]+.62]})}),E.gruplar=[[I,E.length,1]],n(E,[0,0,0])}},balon:{don:[.06,.36,0],kur(){let E=[],R="#22A866";t(E,{adim:.118,us:4.6,c:R,m:[.24,0],prof:ie=>{let ge=[1.13,_/2*.82,1.0800000000000003,_/2*.82,1.13],be=ge.reduce((Ee,Ie)=>Ee+Ie),ue=ie*be;if(ue<ge[0]){let Ee=ue/ge[0];return[1.36,A(1e-4,(1.95-.82)*Ee),A(1e-4,(.62-.4)*Ee)]}if(ue-=ge[0],ue<ge[1]){let Ee=ue/.82;return[1.36-.82+p(Ee)*.82,1.95-.82+x(Ee)*.82,.62-.4+x(Ee)*.4]}if(ue-=ge[1],ue<ge[2])return[1.36-.82-ue,1.95,.62];if(ue-=ge[2],ue<ge[3]){let Ee=ue/.82;return[-1.36+.82-x(Ee)*.82,1.95-.82+p(Ee)*.82,.62-.4+p(Ee)*.4]}let Te=1-(ue-ge[3])/ge[4];return[-1.36,A(1e-4,(1.95-.82)*Te),A(1e-4,(.62-.4)*Te)]}});let I=E.filter(ie=>u(ie.x,ie.y)[2]>-.55);E.length=0,E.push(...I);let L=p(-.5),V=x(-.5),J=ie=>[ie[0]*L-ie[1]*V,ie[0]*V+ie[1]*L,ie[2]];t(E,{adim:.105,us:2.4,c:R,m:[.24,0],prof:ie=>{let ge=.56*(1-ie)**.8+.004;return[.2-1.2*ie,ge,ge*.7]},yer:ie=>({...ie,p:f(J(ie.p),[-1,-1.12,0]),x:J(ie.x),y:J(ie.y)})});let W=[];for(let ie=0;ie<3;ie++){let ge=E.length;i(E,{R:.27,adim:.088,z:.62+.06,c:"#F6FFF9",m:[.26,0],kal:.2,yer:be=>({...be,p:f(be.p,[(ie-1)*.88,0,0])})}),W.push([ge,E.length,2+ie])}let Y=E.length,se="#D9A441",le=[.22,1];s(E,{egri:ie=>[1.95-.1+ie*.62,0,0],T:7,cev:8,r:.11,c:se,m:le});for(let ie of[-1,1])s(E,{egri:ge=>{let be=ge*M+_;return[1.95+.88+p(be)*.36,ie*(.4+.02)+x(be)*.36,0]},T:26,cev:7,r:.105,c:se,m:le});return W.push([Y,E.length,1]),E.gruplar=W,n(E,[0,0,0])}},sunucu:{don:[.12,.52,0],doku:4,kur(){let E=[],F="#2B313A",R="#3A424D",J=[.18,-.38,-.94,-1.5];e(E,{yer:(se,le)=>({p:[se,le,1.05],x:[1,0,0],y:[0,1,0]}),w:2*1.5,h:2*2.05,a:.1,c:R,m:[.42,0],ek:(se,le,ie,ge,be,ue)=>{if(ie===0||ie===be-1||ge===0||ge===ue-1)return{c:F,z:.03};if(le>.26)return S(se-.56,le-1.12)<.74-.12?null:se<-.4&&le>.42&&le<1.85&&ge%2&&se>-1.32?{c:"#171B21",z:-.04}:{};let Te=J.findIndex(Ie=>le<Ie+.06&&le>Ie-.5);if(Te<0)return{c:"#171B21",z:-.05};let Ee=le-J[Te];return Ee>-.04?{c:"#171B21",z:-.05}:se>.72?se>.88&&Ee<-.12&&Ee>-.42&&ie%2&&(ie+ge*3+Te*5)%7?{c:(ie*3+ge+Te)%5===1?"#FFC247":"#59F0A8",e:1.1,z:.02,m:[.3,0]}:{z:.01}:ie%4===2?{c:"#262C35",z:-.02}:{z:.02,k:[ie%4===1?-.25:ie%4===3?.25:0,0]}}});for(let[se,le]of[[-1,.15],[1,.21]])e(E,{yer:(ie,ge)=>({p:[se*1.5,ge,-se*ie],x:[0,0,-se],y:[0,1,0]}),w:2*1.05,h:2*2.05,a:le,c:F,m:[.42,0],ek:(ie,ge,be,ue,Te,Ee)=>se<0&&y(ge)<1.4&&y(ie)<.62&&ue%2?{c:"#171B21",z:-.03}:{}});e(E,{yer:(se,le)=>({p:[se,2.05,-le],x:[1,0,0],y:[0,0,-1]}),w:2*1.5,h:2*1.05,a:.19,c:"#343B46",m:[.42,0]});let W=2*.74/17;e(E,{yer:(se,le)=>({p:[.56+se,1.12+le,1.05+.09],x:[1,0,0],y:[0,1,0]}),w:2*.74,h:2*.74,a:W,kal:.1,c:"#FBF7EF",m:[.3,0],ek:(se,le)=>S(se,le)>.74?null:{b:"kadran",d:[(se-W/2+.74)/(2*.74),(le-W/2+.74)/(2*.74),1/17,1/17]}}),s(E,{egri:se=>[.56+x(se*M)*.74,1.12+p(se*M)*.74,1.05+.12],T:44,cev:6,r:.085,c:"#D4D9DE",m:k});let Y=E.length;for(let se=0;se<8;se++)E.push({p:[.56,1.12-.1+(se+.5)*.078,1.05+.24],x:[1,0,0],y:[0,1,0],s:[.085-se*.007,.08,.05],c:"#E4532F",k:[0,0],m:[.3,0]});i(E,{R:.12,adim:.06,z:1.05+.28,kal:.12,c:"#1F2430",m:[.3,0],yer:se=>({...se,p:f(se.p,[.56,1.12,0])})}),E.gruplar=[[Y,Y+8,2]];for(let se of[-1.2,1.2])for(let le of[-.75,.75])t(E,{adim:.12,c:"#171B21",m:[.6,0],prof:ie=>[-2.05-.16*ie,.16,.16],yer:ie=>({...ie,p:f(ie.p,[se,0,le])})});return n(E,[0,0,0])}}}}var Fi=N.nesne,Ll=(n,e)=>n>0&&n<e?Math.sin(Math.PI*n/e):0;function H_(n,{kay:e}){let{tur:t,yol:i,git:s,tik:r,don:a}=Fi.imlec,o=n%t,l=$e(...s,o)*(1-$e(...a,o));e.set(i[0]*(1-l),i[1]*(1-l),-r[2]*Ll(o-r[0],r[1]))}function G_(n,e){let{bas:t,ara:i,sonAra:s,sira:r,sure:a,derin:o}=Fi.tus,l=n-t-r.indexOf(e.no)*i,c=i*(r.length+s);e.kay.z=l<0?0:-o*Ll(l%c,a)}function W_(n,e){e.eksen.set(1,0,0),e.don=n*Fi.anahtar}function X_(n,e){let{tur:t,ara:i,sure:s,boy:r}=Fi.nokta;e.kay.y=r*Ll((n+t-(e.no-2)*i)%t,s)}function q_(n,e){let{deger:[t,i,s],hiz:r,kalk:a,mil:o,aci:l}=Fi.ibre,c=(t+i*Math.sin(n*r[0])+s*Math.sin(n*r[1]))*$e(0,a,n);e.eksen.set(0,0,1),e.mil.set(o[0],o[1],0),e.don=(l[0]-l[1]*c)*Math.PI/180}function Ef(n,e){let{hiz:t,sinif:i,ara:s,faz:r,esik:a,sonuk:o}=Fi.isik;return Math.sin(n*t*(1+e%i*s)+e*r)>a?1:o}function Y_(n,e){let t=Fi.kilit,i=n%t.tur;e.kay.y=t.kalk*($e(...t.ac,i)-$e(...t.kapa,i)),e.eksen.set(0,1,0),e.mil.set(t.mil,0,0),e.don=t.aci*($e(...t.don,i)-$e(...t.geri,i))}function K_(n,e){let t=n%Fi.igne.tur,i=0;for(let[s,r,a]of Fi.igne.vuruslar)i+=a*Ll(t-s,r);e.kay.y=i}var Z_={magaza:H_,tuslar:G_,sunucu:q_,kilit:Y_,buyutec:K_};function Tf(n,e){return n==="balon"?e===1?W_:X_:Z_[n]}function Rf(n,e=N.sahneler){let t={},i=e[0],s=new Uint16Array(N.adet);for(let r=0;r<N.adet;r++)s[r]=r;t[i]={ev:s,sira:new Uint16Array(N.adet)};for(let r=0;r<e.length;r++){let a=e[r],{ev:o,sira:l}=t[a],c=new Uint16Array(N.adet),u=e[r+1],f=u?new Uint16Array(N.adet):null;for(let h=0;h<N.adet;h++)c[o[h]]=h;for(let h=0;h<N.adet;h++){let d=c[n[a].cikis[h]];l[d]=h,f&&(f[d]=n[u].giris[h])}f&&(t[u]={ev:f,sira:new Uint16Array(N.adet)})}return t}function ya(){let n=N.iplik.tablo;return{noktalar:new Float64Array(48),ham:new Float64Array(n*3),uzunluklar:new Float64Array(n),tablo:new Float64Array(n*3),eksen:new Float64Array(n*3),bas:new Float64Array(3),son:new Float64Array(3),uzunluk:0,boy:0,pay:0,kalk:0,kon:0}}function J_(n,e){let{noktalar:t,ham:i,uzunluklar:s,tablo:r}=n,a=s.length,o=0;for(let m=0;m<a;m++){let x=m/(a-1)*(e-1),p=Math.min(Math.floor(x),e-2),y=x-p,S=p*3,A=S+3,b=1-y,v=y*y,_=b*b,g=_*b/6,M=(4-6*v+3*v*y)/6,U=(4-6*_+3*_*b)/6,k=v*y/6,B=m*3;for(let E=0;E<3;E++){let H=p?t[S-3+E]:2*t[S+E]-t[A+E],O=p+2<e?t[A+3+E]:2*t[A+E]-t[S+E];i[B+E]=g*H+M*t[S+E]+U*t[A+E]+k*O}m&&(o+=kl(i[B]-i[B-3],i[B+1]-i[B-2],i[B+2]-i[B-1])),s[m]=o}n.uzunluk=o;for(let m=0,x=0;m<a;m++){let p=m/(a-1)*o;for(;x<a-2&&s[x+1]<p;)x++;let y=s[x+1]-s[x],S=y>0?(p-s[x])/y:0;for(let A=0;A<3;A++)r[3*m+A]=Ue(i[3*x+A],i[3*x+3+A],S)}let l=0,c=0,u=1,f=0,h=0,d=0;for(let m=0;m<a;m++){let x=3*Math.max(0,m-1),p=3*Math.min(a-1,m+1),y=r[p]-r[x],S=r[p+1]-r[x+1],A=r[p+2]-r[x+2],b=kl(y,S,A)||1,v=y/b,_=S/b,g=A/b;if(m){let U=(l*v+c*_+u*g)/Math.max(1e-5,1+f*v+h*_+d*g);l-=U*(f+v),c-=U*(h+_),u-=U*(d+g)}else{Math.abs(g)>.98&&(u=0,c=1);let U=l*v+c*_+u*g;l-=U*v,c-=U*_,u-=U*g}let M=kl(l,c,u)||1;n.eksen[3*m]=l/=M,n.eksen[3*m+1]=c/=M,n.eksen[3*m+2]=u/=M,f=v,h=_,d=g}}function Cf(n,e,t,i,s){let r=Ne(i-(s-1)/2,0,N.adet-s),a=r+s;n.fill(0);for(let o=Math.floor(r);o<a;o++){let l=(Math.min(a,o+1)-Math.max(r,o))/s,c=t[o]*q.adim;for(let u=0;u<3;u++)n[u]+=l*e[c+u]}}function hr(n,e,t,i,s){let r=n[0],a=r==="k"?n[1]:r==="b"?0:1;return Ue(t[e],i[e],a)+n[e+(r==="k"?2:1)]*s}function Dl(n,e,t,i,s,r,a,o,l,c,u){let f=N.iplik,h=f.yollar[e],d=i<N.darOran,m=e==="acilis",{bas:x,son:p,noktalar:y}=n;n.pay=h.pay??f.pay,n.kalk=e==="vazo"?f.vazoKalk:f.kalk,n.kon=f.kon;let S=1-n.pay;if(m){let B=d?h.darKenar:h.kenar;x[0]=B[0]*i*N.dunya.gorunenYukseklik/2,x[1]=B[1]*N.dunya.gorunenYukseklik/2,x[2]=B[2]}else Cf(x,a,o,Ne(s/S)*(N.adet-1),N[e].pencere);let A=u??(t==="pano"?(d?N.pano.dar[0]:N.pano.genis[1])*2:N[t].pencere);Cf(p,l,c,Ne((s-n.pay)/S)*(N.adet-1),A);let b=d?f.darCarpan:1,v=d&&h.dar?h.dar:h,_=v.dinlenme,g=v.gecis??h.gecis??_,M=m?1:$e(f.yolGecis[0],f.yolGecis[1],s),U=N.dunya.kavis.y+f.yerPay,k=(_.length+1)*3;for(let B=0;B<3;B++)y[B]=x[B]+h.basPay[B]*b,y[k+B]=p[B]+h.sonPay[B]*b;y[1]=Math.max(U,y[1]),y[k+1]=Math.max(U,y[k+1]);for(let B=0;B<_.length;B++){let E=(1-M)*Ue(f.salinimBoy[0],f.salinimBoy[1],(B+1)/_.length),H=r*f.salinimHiz+B*f.salinimFaz,O=3*(B+1);if(y[O]=Ue(hr(_[B],0,x,p,b),hr(g[B],0,x,p,b),M),y[O+1]=Math.max(U,Ue(hr(_[B],1,x,p,b),hr(g[B],1,x,p,b),M)+Math.sin(H)*E),y[O+2]=Ue(hr(_[B],2,x,p,b),hr(g[B],2,x,p,b),M)+Math.cos(H)*E,M&&!m){let z=N.dunya.gorunenYukseklik/(2*Math.tan(Math.PI*N.dunya.fov/360)),X=(d?f.darTavanPay:f.tavanPay)*N.dunya.gorunenYukseklik/2*(1-y[O+2]/z);y[O+1]=Ue(y[O+1],Math.min(X,y[O+1]),M)}}J_(n,_.length+2),n.boy=Ne(f.bindir*n.uzunluk/(n.pay/S*N.adet),f.boy[1],f.boy[2])}function $_(n,e,t,i,s){let r=e.tablo,a=r.length/3-1,o=t*a,l=Math.min(a-1,Math.floor(o)),c=o-l,u=l*3,f=u+3,h=Math.max(0,u-3),d=Math.min(a*3,f+3);for(let m=0;m<3;m++)n[m]=Ue(r[u+m],r[f+m],c),i[m]=Ue(r[f+m]-r[h+m],r[d+m]-r[u+m],c),s[m]=Ue(e.eksen[u+m],e.eksen[f+m],c)}function Fl(n,e,t=N.iplik.pay){return Ne((n-e/(N.adet-1)*(1-t))/t)}function kf(){return{p:new Float64Array(3),teg:new Float64Array(3),yan:new Float64Array(3),q:new _t,normal:new ne,v:0}}function If(n,e,t,i,s,r,a){let{p:o,teg:l,yan:c,normal:u,q:f}=n,{kalk:h,kon:d,tablo:m}=e,x=N.iplik,p=Ne((t-x.gecisPay*h)/(1-x.gecisPay*(h+d)));n.v=p,$_(o,e,p,l,c);let y=Ne(t/h),S=Ne((t-1+d)/d),A=1-$e(0,1,y),b=$e(0,1,S),v=m.length-3;for(let _=0;_<3;_++)o[_]+=(i[s+_]-m[_])*A+(r[a+_]-m[v+_])*b;if(y>0&&y<1&&(u.set(0,0,1).applyQuaternion(f.fromArray(i,s+q.q)).multiplyScalar(x.kabar*Math.sin(Math.PI*y)),o[0]+=u.x,o[1]+=u.y,o[2]+=u.z),S>0&&S<1&&(u.set(0,0,1).applyQuaternion(f.fromArray(r,a+q.q)).multiplyScalar(x.kabar*Math.sin(Math.PI*S)),o[0]+=u.x,o[1]+=u.y,o[2]+=u.z),A+b<1){let _=Math.min(N.dunya.kavis.y+x.yerPay,i[s+1],r[a+1]);o[1]=Math.max(_,o[1])}}function Pf(n,e,t,i=()=>!1){return n.slice(0,-1).map((s,r)=>({bekleme:r?s+2*N.sayfa.sonra*t:s,bas:s+e[r]-(1+(i(r)?N.sayfa.zamanli:N.sayfa).once)*t,son:n[r+1]+N.sayfa.sonra*t}))}function Lf(n,e,t=1/0){if(n>=t-N.sayfa.sonTolerans)return e.length;let{dinlenmeBas:i,dinlenmeSon:s}=N.sayfa;for(let r=0;r<e.length;r++){let a=e[r];if(!(n>=a.son))return n<=a.bekleme&&r?r+i*Ne((n-e[r-1].son)/(a.bekleme-e[r-1].son)):n<=a.bas?r+Ue(i,s,Ne((n-a.bekleme)/(a.bas-a.bekleme))):r+Ue(s,1,Ne((n-a.bas)/(a.son-a.bas)))}return e.length}function Cu(n,e,t){let i=Math.floor(n),s=n-i,r=e[i];if(!r)return t;let{dinlenmeBas:a,dinlenmeSon:o}=N.sayfa;return s<a&&i?Ue(e[i-1].son,r.bekleme,s/a):s<=o?Ue(r.bekleme,r.bas,Ne((s-a)/(o-a))):Ue(r.bas,r.son,(s-o)/(1-o))}function Df(n,e){let t=Math.floor(n),i=n-t,s=N.iplik;if(t>=N.sahneler.length-1)return 0;let r=s.dinlenme+s.salinim*Math.sin(s.salinimHiz*e),{dinlenmeBas:a,dinlenmeSon:o}=N.sayfa;return i<a?r*$e(0,a,i):Ue(r,1,Ne((i-o)/(1-o)))}function xa(){return{deger:0,hiz:0}}function _a(n,e,t,i){let s=2/t,r=n.deger-e,a=n.hiz+s*r,o=Math.exp(-s*i);n.deger=e+(r+a*i)*o,n.hiz=(n.hiz-s*a*i)*o,Math.abs(n.deger-e)+Math.abs(n.hiz)<1e-5&&(n.deger=e,n.hiz=0)}function Q_(n){let[e,t,i]=cn(n),s=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*i),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*i),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*i);return[.2104542553*s+.793617785*r-.0040720468*a,1.9779984951*s-2.428592205*r+.4505937099*a,.0259040371*s+.7827717662*r-.808675766*a]}function j_([n,e,t]){let i=(n+.3963377774*e+.2158037573*t)**3,s=(n-.1055613458*e-.0638541728*t)**3,r=(n-.0894841775*e-1.291485548*t)**3;return[4.0767416621*i-3.3077115913*s+.2309699292*r,-1.2684380046*i+2.6097574011*s-.3413193965*r,-.0041960863*i-.7034186147*s+1.707614701*r]}function xi(n){return{css:n,lineer:n.map(cn),lab:n.map(Q_)}}function vs(n,e,t){if(t===0)return n;if(t===1)return e;let i=o=>Math.hypot(o[1],o[2]),s=n.lab.map((o,l)=>{let c=e.lab[l],u=o.map((f,h)=>Ue(f,c[h],t));return l<2&&(u[0]=Math.min(N.sayfa.araTavan,u[0]+N.sayfa.araIsik*(Ue(i(o),i(c),t)-i(u)))),u}),r=s.map(j_),a=r.map(o=>"rgb("+o.map(l=>Math.round(255*Ne(hf(l)))).join(" ")+")");return{lab:s,lineer:r,css:a}}function Ff(){let n=N.sayfa.renkler.map(xi),e=N.sayfa.renkAdim,t=[];for(let i=0;i<n.length-1;i++)for(let s=0;s<e;s++)t.push(vs(n[i],n[i+1],s/e));return t.push(n.at(-1)),t}function Ni(n,e,t,i){for(let s=0;s<q.adim;s++)n[e+s]=t[i+s]}var dr={ust:9,alt:2,harf:{A:[".....",".....",".###.","#...#","#...#","#####","#...#","#...#","#...#",".....","....."],B:[".....",".....","####.","#...#","#...#","####.","#...#","#...#","####.",".....","....."],C:[".....",".....",".###.","#...#","#....","#....","#....","#...#",".###.",".....","....."],D:[".....",".....","####.","#...#","#...#","#...#","#...#","#...#","####.",".....","....."],E:[".....",".....","#####","#....","#....","####.","#....","#....","#####",".....","....."],F:[".....",".....","#####","#....","#....","####.","#....","#....","#....",".....","....."],G:[".....",".....",".###.","#...#","#....","#.###","#...#","#...#",".###.",".....","....."],H:[".....",".....","#...#","#...#","#...#","#####","#...#","#...#","#...#",".....","....."],I:["...","...","###",".#.",".#.",".#.",".#.",".#.","###","...","..."],J:[".....",".....","..###","...#.","...#.","...#.","...#.","#..#.",".##..",".....","....."],K:[".....",".....","#...#","#..#.","#.#..","##...","#.#..","#..#.","#...#",".....","....."],L:[".....",".....","#....","#....","#....","#....","#....","#....","#####",".....","....."],M:[".....",".....","#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#",".....","....."],N:[".....",".....","#...#","##..#","##..#","#.#.#","#..##","#..##","#...#",".....","....."],O:[".....",".....",".###.","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],P:[".....",".....","####.","#...#","#...#","####.","#....","#....","#....",".....","....."],Q:[".....",".....",".###.","#...#","#...#","#...#","#...#","#...#",".###.","..#..","...#."],R:[".....",".....","####.","#...#","#...#","####.","#.#..","#..#.","#...#",".....","....."],S:[".....",".....",".####","#....","#....",".###.","....#","....#","####.",".....","....."],T:[".....",".....","#####","..#..","..#..","..#..","..#..","..#..","..#..",".....","....."],U:[".....",".....","#...#","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],V:[".....",".....","#...#","#...#","#...#","#...#","#...#",".#.#.","..#..",".....","....."],W:[".....",".....","#...#","#...#","#...#","#.#.#","#.#.#","##.##","#...#",".....","....."],X:[".....",".....","#...#","#...#",".#.#.","..#..",".#.#.","#...#","#...#",".....","....."],Y:[".....",".....","#...#","#...#",".#.#.","..#..","..#..","..#..","..#..",".....","....."],Z:[".....",".....","#####","....#","...#.","..#..",".#...","#....","#####",".....","....."],a:[".....",".....",".....",".....",".###.","....#",".####","#...#",".####",".....","....."],b:[".....",".....","#....","#....","####.","#...#","#...#","#...#","####.",".....","....."],c:[".....",".....",".....",".....",".###.","#...#","#....","#...#",".###.",".....","....."],d:[".....",".....","....#","....#",".####","#...#","#...#","#...#",".####",".....","....."],e:[".....",".....",".....",".....",".###.","#...#","#####","#....",".###.",".....","....."],f:["....","....","..##",".#..","####",".#..",".#..",".#..",".#..","....","...."],g:[".....",".....",".....",".....",".####","#...#","#...#","#...#",".####","....#",".###."],h:[".....",".....","#....","#....","####.","#...#","#...#","#...#","#...#",".....","....."],\u0131:[".",".",".",".","#","#","#","#","#",".","."],j:["...","...","..#","...","..#","..#","..#","..#","#.#",".#.","..."],k:["....","....","#...","#...","#..#","#.#.","##..","#.#.","#..#","....","...."],l:["..","..","#.","#.","#.","#.","#.","#.",".#","..",".."],m:[".....",".....",".....",".....","##.#.","#.#.#","#.#.#","#.#.#","#.#.#",".....","....."],n:[".....",".....",".....",".....","####.","#...#","#...#","#...#","#...#",".....","....."],o:[".....",".....",".....",".....",".###.","#...#","#...#","#...#",".###.",".....","....."],p:[".....",".....",".....",".....","####.","#...#","#...#","#...#","####.","#....","#...."],q:[".....",".....",".....",".....",".####","#...#","#...#","#...#",".####","....#","....#"],r:["....","....","....","....","#.##","##..","#...","#...","#...","....","...."],s:[".....",".....",".....",".....",".####","#....",".###.","....#","####.",".....","....."],t:["....","....",".#..",".#..","####",".#..",".#..",".#..","..##","....","...."],u:[".....",".....",".....",".....","#...#","#...#","#...#","#...#",".####",".....","....."],v:[".....",".....",".....",".....","#...#","#...#","#...#",".#.#.","..#..",".....","....."],w:[".....",".....",".....",".....","#...#","#...#","#.#.#","#.#.#",".#.#.",".....","....."],x:[".....",".....",".....",".....","#...#",".#.#.","..#..",".#.#.","#...#",".....","....."],y:[".....",".....",".....",".....","#...#","#...#","#...#","#...#",".####","....#",".###."],z:[".....",".....",".....",".....","#####","...#.","..#..",".#...","#####",".....","....."],"0":[".....",".....",".###.","#...#","#..##","#.#.#","##..#","#...#",".###.",".....","....."],"1":["...","...",".#.","##.",".#.",".#.",".#.",".#.","###","...","..."],"2":[".....",".....",".###.","#...#","....#","...#.","..#..",".#...","#####",".....","....."],"3":[".....",".....","#####","...#.","..#..","...#.","....#","#...#",".###.",".....","....."],"4":[".....",".....","...#.","..##.",".#.#.","#..#.","#####","...#.","...#.",".....","....."],"5":[".....",".....","#####","#....","####.","....#","....#","#...#",".###.",".....","....."],"6":[".....",".....","..##.",".#...","#....","####.","#...#","#...#",".###.",".....","....."],"7":[".....",".....","#####","....#","...#.","..#..",".#...",".#...",".#...",".....","....."],"8":[".....",".....",".###.","#...#","#...#",".###.","#...#","#...#",".###.",".....","....."],"9":[".....",".....",".###.","#...#","#...#",".####","....#","...#.",".##..",".....","....."],".":[".",".",".",".",".",".",".",".","#",".","."],",":["..","..","..","..","..","..","..","..",".#","#.",".."],":":[".",".",".",".",".","#",".",".","#",".","."],";":["..","..","..","..","..",".#","..","..",".#","#.",".."],"!":[".",".","#","#","#","#","#",".","#",".","."],"?":[".....",".....",".###.","#...#","....#","...#.","..#..",".....","..#..",".....","....."],"-":["...","...","...","...","...","...","###","...","...","...","..."],"+":[".....",".....",".....",".....","..#..","..#..","#####","..#..","..#..",".....","....."],"/":[".....",".....","....#","...#.","...#.","..#..",".#...",".#...","#....",".....","....."],"'":[".",".","#","#",".",".",".",".",".",".","."],'"':["...","...","#.#","#.#","...","...","...","...","...","...","..."],"(":["...","...","..#",".#.","#..","#..","#..",".#.","..#","...","..."],")":["...","...","#..",".#.","..#","..#","..#",".#.","#..","...","..."],"%":[".....",".....","##..#","##..#","...#.","..#..",".#...","#..##","#..##",".....","....."],"&":[".....",".....",".##..","#..#.","#.#..",".#...","#.#.#","#..#.",".##.#",".....","....."],"@":[".....",".....",".###.","#...#","#.###","#.#.#","#.###","#....",".###.",".....","....."],"#":[".....",".....",".#.#.",".#.#.","#####",".#.#.","#####",".#.#.",".#.#.",".....","....."],"=":[".....",".....",".....",".....",".....",".####",".####",".....",".....",".....","....."],_:["....","....","....","....","....","....","....","....","####","....","...."],"<":[".....","....#","...#.","..#..",".#...","#....",".#...","..#..","...#.","....#","....."],">":[".....","#....",".#...","..#..","...#.","....#","...#.","..#..",".#...","#....","....."],"*":["..","..","##","##","..","..","..","..","..","..",".."],"\u2019":[".",".","#","#",".",".",".",".",".",".","."],"\u20BA":[".....",".....",".#...",".##..","##...",".##.#","##..#",".#..#",".###.",".....","....."],i:[".",".","#",".","#","#","#","#","#",".","."],\u0130:[".#.","...","###",".#.",".#.",".#.",".#.",".#.","###","...","..."],\u00D6:[".#.#.",".....",".###.","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],\u00DC:[".#.#.",".....","#...#","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],\u011E:[".###.",".....",".###.","#...#","#....","#.###","#...#","#...#",".###.",".....","....."],\u00F6:[".....",".....",".#.#.",".....",".###.","#...#","#...#","#...#",".###.",".....","....."],\u00FC:[".....",".....",".#.#.",".....","#...#","#...#","#...#","#...#",".####",".....","....."],\u011F:[".....",".....",".###.",".....",".####","#...#","#...#","#...#",".####","....#",".###."],\u00E7:[".....",".....",".....",".....",".###.","#...#","#....","#...#",".###.","..#..",".#..."],\u015F:[".....",".....",".....",".....",".####","#....",".###.","....#","####.","..#..",".#..."],\u00C7:[".....",".....",".###.","#...#","#....","#....","#....","#...#",".###.","..#..",".#..."],\u015E:[".....",".....",".####","#....","#....",".###.","....#","....#","####.","..#..",".#..."]}};function tv(n){return dr.harf[n]??dr.harf[n.normalize("NFD").replace(/\p{M}/gu,"")]??dr.harf["?"]}function Nl(n,e,t,i=null){let{harf:s,bosluk:r,satir:a,imlecAra:o,imlecPay:l}=N.pano.yaz,c=dr.ust+dr.alt,u=new Uint8Array(e*t);if(i&&(i.x=i.y=-1),e<1||t<c)return u;let f=[],h=[],d=0,m=()=>{f.push({dizi:h,en:d}),h=[],d=0};for(let A of n.normalize("NFC").trim().split(/\s+/u)){if(!A)continue;let b=Array.from(A,tv),v=b.reduce((g,M)=>g+M[0].length+s,-s);d&&d+r+v>e&&m();let _=d?r:0;for(let g of b)d+_+g[0].length>e&&d&&(m(),_=0),h.push({x:d+_,g}),d+=g[0].length+_,_=s}i&&d&&(d+o+1>e?m():d+=o+1),m();let x=Math.max(0,Math.floor((t-c)/a)+1),p=Math.max(0,f.length-x),y=(f.length-p-1)*a+c,S=Math.floor((t-y)/2);for(let A=p;A<f.length;A++,S+=a){let b=f[A],v=Math.max(0,Math.floor((e-b.en)/2));for(let{x:_,g}of b.dizi)for(let M=0;M<c;M++)for(let U=0;U<g[M].length&&v+_+U<e;U++)g[M][U]==="#"&&(u[(t-1-S-M)*e+v+_+U]=1);if(i&&A===f.length-1){i.x=b.en?v+b.en-1:v;let _=b.dizi.at(-1)?.g,g=_?.findIndex(B=>B.includes("#"))??0,M=_?.findLastIndex(B=>B.includes("#"))??c-1,U=Math.max(0,S+g-l),k=Math.min(t-1,S+M+l);i.y=t-1-k,i.boy=k-U+1}}return u}function Nf(n,e){let t=n*e,i=N.pano.yaz,s=new Uint8Array(t),r=new Float64Array(t),a=new Float64Array(t),o=new Float32Array(t),l=ur(N.tohum);a.fill(-1/0);for(let f=0;f<t;f++)o[f]=i.gecikme*(f%n)/(n-1)+i.fark*l();function c(f,h){return Ue(r[f],s[f],$e(0,i.donus,h-a[f]))}function u(f,h,d=!1){for(let m=0;m<t;m++)!d&&f[m]===s[m]||(r[m]=d?f[m]:c(m,h),s[m]=f[m],a[m]=d?-1/0:h+o[m])}return{aci:c,yaz:u}}function Uf(){let n=N.vazo.satir,e=new Float64Array(n),t=new Float64Array(n),i=new Float64Array(n),s=new Float64Array(n),r=new Float64Array(n);function a(o,l,c){if(o<=0)return;let u=N.vazo.bur,f=Ne(c/u.r,-u.enHiz,u.enHiz),h=Math.ceil(o/u.adim),d=o/h,m=d/2,x=Math.min(1,Math.abs(f)/u.hizEsik)/u.tut,p=-m*m*u.gerilim,y=1+m*u.sonum+m*m*u.geri;for(let S=0;S<n;S++){i[S]=x?x*Math.exp(-(((S-l)/u.yay)**2)):0;let A=S<n-1?2:1;s[S]=1/(y+m*i[S]-p*A-(S?p*p*s[S-1]:0))}for(let S=0;S<h;S++){for(let A=0;A<n;A++){let b=A?e[A-1]:0,v=A<n-1?e[A+1]:e[A],_=u.gerilim*(b-2*e[A]+v)-u.geri*e[A]+i[A]*f;r[A]=(t[A]+m*_-(A?p*r[A-1]:0))*s[A]}for(let A=n-1;A>=0;A--){let b=r[A]-=A<n-1?p*s[A]*r[A+1]:0,v=e[A]+d*b;e[A]=Ne(v,-u.en,u.en),t[A]=e[A]===v?2*b-t[A]:0}}}return{aci:e,hiz:t,ilerle:a}}function nv(){return{grup:_f(),poz:In(),halka:new ne,halkaT:-1/0,temas:new ne,etkin:!1,nesnede:!1,basinc:0}}var _i={metin:"",odak:!1,surum:0};function Ul(){let n=Object.fromEntries(N.sahneler.map(G=>[G,nv()])),e=In(),t=In(),i=new Float32Array(N.adet),s=In(),r=e,a=new Uint16Array(N.adet),o=new Float32Array(N.adet*2),l={yol:ya(),acilis:ya()},c=new Float64Array(3),u=kf(),f=new ht,h=new ne,d=new ne,m=new ne,x=new ne,p=new ne(0,1,0),y=new _t,S=new _t,A=new _t,b=new tn(0,0,0,"YXZ"),v=new ne,_=new ne,g=new ne,M={},U=Uf(),k=NaN,B=new Float64Array(N.vazo.satir*4),E={x:0,y:0,boy:0},H,O,z,X,F,R,D,I,L,V=new Float64Array(N.adet).fill(-1/0),J=new Float64Array(N.adet).fill(-1/0),W=null,Y=null,se=-1,le="",ie=!1,ge=!1,be,ue=-1,Te=1,Ee=null,Ie="telefon",je=1,ve=1,Pe=-1/0,Oe=!1,Ye=!1;function Ze(G,te,P){R.yaz(G,te,P),be=G}function xt(G,te=!1){Te=G;let P=Te<N.darOran;if(z===P&&!te)return;z=P,H=xf(z),O=Rf(H),[F,X]=ga(z),R=Nf(F,X),D=new Uint8Array(N.adet),I=N.pano.ornekler.map(ee=>Nl(ee,F,X)),L=Nl(le,F,X,ie?E:null),ue=-1,Ze(D,0,!0);let K=ur(N.tohum^1169935027);for(let ee of N.sahneler)N[ee].serit&&(M[ee]=N[ee].serit.map(cn));M.acilis=M.telefon;for(let ee=0;ee<N.adet;ee++){a[H.telefon.giris[ee]]=ee;let re=sn*K(),de=Math.sqrt(K());o[2*ee]=de*Math.cos(re),o[2*ee+1]=de*Math.sin(re)}l.yol.tablo.length!==N.iplik.tablo*3&&(l.yol=ya(),l.acilis=ya())}function Mt(G,te){G===_i.metin&&te===_i.odak||(_i.metin=G,_i.odak=te,_i.surum++)}function kt(){se===_i.surum||!R||(se=_i.surum,!_i.metin&&le&&(ue=-1),le=_i.metin,ie=_i.odak,L=Nl(le,F,X,ie?E:null))}function j(G,te,P){let K=N.pano;if(kt(),te<K.tamam){ue>=0&&Ze(D,G,P),ue=-1,ge=!1;return}(ue<0||G<ue)&&(ue=G);let ee=le||ie?L:I[Math.floor((G-ue)/K.ornekSure)%I.length];(ee!==be||P)&&Ze(ee,G,P),ge=ie&&E.y>=0&&Math.floor(G/K.yaz.kirp)%2===0}function Ve(G,te,P,K,ee){return G.set(P,K,ee).multiplyScalar(te.s).applyQuaternion(te.q).add(te.konum)}function rt(G,te){let{grup:P}=te,K=N[G];if(v.copy(Ee.ray.origin).sub(P.konum).applyQuaternion(P.ters).divideScalar(P.s),_.copy(Ee.ray.direction).applyQuaternion(P.ters),G==="vazo"){let re=K.tabanR+K.sis+K.agiz,de=_.x*_.x+_.z*_.z,xe=v.x*_.x+v.z*_.z,ke=xe*xe-de*(v.x*v.x+v.z*v.z-re*re);if(ke<0||de<1e-6)return!1;let ae=(-xe-Math.sqrt(ke))/de,Ce=(-xe+Math.sqrt(ke))/de,Me=N.isaretci.vazoIsinOrnek;for(let _e=0;_e<=Me;_e++){if(g.copy(v).addScaledVector(_,Ue(ae,Ce,_e/Me)),g.y<0||g.y>K.boy)continue;let Fe=g.y/K.boy,it=Math.atan2(g.x,g.z);if(pa(g.x,g.z)<=ns(Fe,it))return!0}return!1}let ee=-v.z/_.z;return!Number.isFinite(ee)||ee<0?!1:(g.copy(v).addScaledVector(_,ee),G==="telefon"?Tu(g.x,g.y,K.en,K.boy,K.r)<=0:G==="hali"?Math.abs(g.x)<=K.en/2&&Math.abs(g.y)<=K.boy/2+K.puskulBoy:Math.abs(g.x)<=F*K.adim/2&&Math.abs(g.y)<=X*K.adim/2)}function et(G,te,P,K){let ee=N.isaretci;te.nesnede=!!(Ee&&G===Ie&&rt(G,te));let re=te.nesnede?ee.basincAc:ee.basincSon;te.basinc=Ue(te.basinc,te.nesnede?1:0,1-Math.exp(-K/re)),te.nesnede&&(te.izVar=te.etkin,te.izX=te.temas.x,te.izY=te.temas.y,te.temas.copy(g),G==="hali"&&(!te.etkin||P-te.halkaT>ee.halkaSure||te.halka.distanceToSquared(g)>ee.halkaYenile**2)&&(te.halka.copy(g),te.halkaT=P)),te.etkin=te.nesnede}function Ae(G,te,P,K,ee){let re=N.pano.iz;if(K.nesnede){let{x:xe,y:ke}=K.temas,ae=K.izVar?K.izX:xe,Ce=K.izVar?K.izY:ke,Me=xe-ae,_e=ke-Ce,Fe=Ne(((te-ae)*Me+(P-Ce)*_e)/(Me*Me+_e*_e||1));(Me||_e||!K.izVar)&&(te-ae-Fe*Me)**2+(P-Ce-Fe*_e)**2<=re.yaricap**2&&(ee-J[G]>re.tut&&(V[G]=ee),J[G]=ee)}let de=ee-J[G];return de<re.tut?$e(0,re.ac,ee-V[G]):1-$e(re.tut,re.tut+re.kapat,de)}function Xe(G,te){let P=N.isaretci;if(te>=P.halkaSure||te<0)return 0;let K=(G-te*P.halkaHiz)/P.halkaEn;return K*K<9?Math.exp(-K*K)*Math.sin(K*Math.PI)*(1-te/P.halkaSure):0}function oe(G,te,P){let K=N.telefon,[ee,re,de,xe]=K.goster;if(G.nesnede){Pe=te;return}if(!Number.isFinite(P)||P<N.sayfa.acilis+ee||te-Pe<xe||Ie!=="telefon"||!Ye||l.yol.ilerleme>N.iplik.dinlenme+N.iplik.salinim+1e-5)return;let ke=(P-N.sayfa.acilis-ee)%re;if(ke>=de)return;let ae=$e(0,1,ke/de);G.temas.set(K.en*(.82-1.64*ae),K.boy*(.31-.62*ae+.12*Math.sin(sn*ae)),0),G.etkin=!0}function Se(G,te,P,K,ee,re,de,xe,ke,ae,Ce){let Me=(re/G.nefesSure%1+1)%1*(1+2*G.nefesEn)-G.nefesEn,_e=(1-$e(0,G.nefesEn,Math.abs((te/G.en+P/G.boy+1)/2-Me)))*ve,Fe=ee.etkin?pa(te-ee.temas.x,P-ee.temas.y):1/0,it=1-$e(G.yaricap*G.icPay,G.yaricap,Fe),At=i[K],Vt=Math.abs(At),gt=1+G.tutma/G.kapanma,Et=it*gt,qe=Et>Vt?Math.min(Et,Vt+de*gt/G.acilma):Math.max(Et,Vt-de/G.kapanma),ot=Vt>.001?Math.sign(At):je;i[K]=ot*qe;let Tt=Ne((te/G.en-P/G.boy+1)/2),Ht=G.kodDalga,zn=1-$e(0,Ht[2],xe-Ht[0]-Ht[1]*Tt),Gt=Ne(qe+zn);if(Gt&&Math.abs(te)>G.en/2-G.r-G.en/G.sutun&&Math.abs(P)>G.boy/2-G.r-G.boy/G.satir){let jt=$e(0,1,Gt);for(let Wt=0;Wt<4;Wt++){let Mn=Ce+q.k+Wt*2,on=Ce+q.k+(Wt^1)*2;ke[Mn]=Ue(ae[Mn],-ae[on],jt),ke[Mn+1]=Ue(ae[Mn+1],ae[on+1],jt)}}let Lt=1+G.nefesBuyu*_e;return ke[Ce+q.s]*=Lt,ke[Ce+q.s+1]*=Lt,y.multiply(S.setFromEuler(b.set(G.nefesEgim*_e,0,0))).multiply(S.setFromAxisAngle(p,Math.PI*Gt*(zn>0?1:ot))),G.nefesCik*_e+Math.sin(Math.PI*Gt)*G.kalkis}function C(G,te){let P=Ee?.ray,K=P?P.origin.x-P.direction.x*P.origin.z/P.direction.z:NaN,ee=G.nesnede&&te>0&&Number.isFinite(K)&&Number.isFinite(k)?(K-k)/te:0;k=K,U.ilerle(te,G.nesnede?G.temas.y/N.vazo.boy*N.vazo.satir:1/0,ee*ve);for(let re=0;re<U.aci.length;re++){let de=U.aci[re],xe=re*4;B[xe]=Math.cos(de),B[xe+1]=Math.sin(de),B[xe+2]=Math.sin(de/2),B[xe+3]=Math.cos(de/2)}}function w(G,te,P,K,ee,re,de,xe,ke){let ae=n[G],Ce=N[G],{grup:Me,poz:_e}=ae,{ev:Fe}=H[G],it=G==="vazo"?0:1;if(ke)Me.konum.copy(ke.konum),Me.q.copy(ke.q),Me.ters.copy(ke.q).invert(),Me.s=ke.s;else if(vf(Me,G,Te,te,K,it*de,it*xe,ee),G==="telefon"&&z&&Y&&(Me.konum.y+=Y.y,Me.s*=Y.s),G==="pano"&&W){let{adim:gt,olcek:Et}=N.pano;Me.konum.x=W.x,Me.konum.y=W.y,Me.s=Math.min(W.w/(F*gt),W.h/(X*gt),z?1/0:Et[1])}et(G,ae,te,P),G==="telefon"&&oe(ae,te,re);let At=te-ae.halkaT,Vt=ae.basinc>.001;_e.set(Fe),G==="vazo"&&C(ae,P);for(let gt=0,Et=0;gt<N.adet;gt++,Et+=q.adim){let qe=Fe[Et],ot=Fe[Et+1],Tt=Fe[Et+2],Ht=qe,zn=ot,Gt=Tt;if(y.fromArray(Fe,Et+q.q),G==="telefon"&&(Gt+=Se(Ce,qe,ot,gt,ae,te,P,re,_e,Fe,Et)),G==="vazo"){let Lt=4*Math.floor(gt/Ce.sutun),jt=B[Lt],Wt=B[Lt+1];Ht=jt*qe+Wt*Tt,Gt=jt*Tt-Wt*qe,y.premultiply(S.set(0,B[Lt+2],0,B[Lt+3]))}if(G==="hali"){let Lt=qe/Ce.en+.5,jt=Ne(ot/Ce.boy+.5);Sf(c,Ce,Lt,jt,te);let Wt=Vt?pa(qe-ae.temas.x,ot-ae.temas.y):1/0,Mn=pa(qe-ae.halka.x,ot-ae.halka.y),on=ae.basinc*(1-$e(0,Ce.yaricap,Wt));Gt+=c[0]*ve+Ce.ucKalkis*jt*jt-Ce.cukur*on+N.isaretci.halkaBoy*Xe(Mn,At);let Ra=gt>=Ce.satir*Ce.sutun?-Math.sign(ot)*Math.atan2(Ce.puskulSark,Fe[Et+q.s+1]):0,br=Wt>0&&Wt<Ce.yaricap?6*Ce.cukur*ae.basinc/Ce.yaricap*(1-Wt/Ce.yaricap)/Ce.yaricap:0;y.setFromEuler(b.set(Math.atan(c[2]/Ce.boy*ve+2*Ce.ucKalkis*jt/Ce.boy+br*(ot-ae.temas.y))+Ra,-Math.atan(c[1]/Ce.en*ve+br*(qe-ae.temas.x)),0))}if(G==="pano"){let Lt=Math.floor(gt/F),jt=ge&&gt%F===E.x&&Lt>=E.y&&Lt<E.y+E.boy,Wt=R.aci(gt,te);y.setFromEuler(b.set(Math.PI*(jt?1:Ue(Wt,1-Wt,Ae(gt,qe,ot,ae,te))),0,0))}Ve(h,Me,Ht,zn,Gt).toArray(_e,Et),y.premultiply(Me.q).toArray(_e,Et+q.q);for(let Lt=0;Lt<3;Lt++)_e[Et+q.s+Lt]*=Me.s}}function Z(G,te,P,K,ee){return te?te==="vazo"?ee?Ue(P[K+q.on+G],1,N.vazo.seritBeyaz):P[K+q.on+G]:M[te][Number(ee)][G]:P[K+(ee?q.arka:q.on)+G]}function pe(G,te,P,K,ee,re,de,xe,ke,ae=r){if(P<=0||P>=1){Ni(ae,G,P<=0?K:re,P<=0?ee:de);return}let Ce=xe==="acilis",Me=N.iplik;If(u,te,P,K,ee,re,de);for(let qe=0;qe<3;qe++)ae[G+qe]=u.p[qe];m.fromArray(u.teg).normalize(),d.fromArray(u.yan).addScaledVector(m,-d.dot(m)).normalize(),d.applyAxisAngle(m,sn*(Ce?Me.acilisBurgu:Me.burgu)*u.v),x.crossVectors(m,d).normalize(),d.crossVectors(x,m),S.setFromRotationMatrix(f.makeBasis(x,m,d));let _e=1-$e(0,Me.bag*te.kalk,P),Fe=$e(1-Me.bag*te.kon,1,P),it=1-_e-Fe;y.fromArray(K,ee+q.q).slerp(S,1-_e).slerp(A.fromArray(re,de+q.q),Fe).toArray(ae,G+q.q);let At=ke==="vazo"?Ue(1,N.vazo.uc.seritEn,$e(1-Me.bag*te.kon,1,P)):1;ae[G+q.s]=K[ee+q.s]*_e+Me.boy[0]*At*it+re[de+q.s]*Fe,ae[G+q.s+1]=K[ee+q.s+1]*_e+te.boy*it+re[de+q.s+1]*Fe,ae[G+q.s+2]=K[ee+q.s+2]*_e+Me.boy[3]*it+re[de+q.s+2]*Fe;let Vt=P<.5?K:re,gt=P<.5?ee:de;for(let qe=0;qe<4;qe++)ae[G+q.uv+qe]=Vt[gt+q.uv+qe],ae[G+q.kz+qe]=K[ee+q.kz+qe]*_e+re[de+q.kz+qe]*Fe;for(let qe=0;qe<8;qe++)ae[G+q.k+qe]=K[ee+q.k+qe]*_e+re[de+q.k+qe]*Fe;let Et=$e(Me.renkGecis[0],Me.renkGecis[1],P);for(let qe=0;qe<3;qe++){let ot=Ue(Z(qe,xe,K,ee,!1),Z(qe,ke,re,de,!1),Et),Tt=Ue(Z(qe,xe,K,ee,!0),Z(qe,ke,re,de,!0),Et);ae[G+q.on+qe]=K[ee+q.on+qe]*_e+re[de+q.on+qe]*Fe+ot*it,ae[G+q.arka+qe]=K[ee+q.arka+qe]*_e+re[de+q.arka+qe]*Fe+Tt*it,ae[G+q.yan+qe]=K[ee+q.yan+qe]*_e+re[de+q.yan+qe]*Fe+ot*Me.yan*it}ae[G+q.d1]=Vt[gt+q.d1],ae[G+q.d2]=Vt[gt+q.d2],ae[G+q.b]=K[ee+q.b]*_e+re[de+q.b]*Fe,ae[G+q.r]=K[ee+q.r]*_e+re[de+q.r]*Fe+Me.roughness*it,ae[G+q.e]=K[ee+q.e]*_e+re[de+q.e]*Fe,ae[G+q.metal]=K[ee+q.metal]*_e+re[de+q.metal]*Fe,ae[G+q.kx]=K[ee+q.kx]*_e+re[de+q.kx]*Fe+Me.bombe*it,ae[G+q.ky]=K[ee+q.ky]*_e+re[de+q.ky]*Fe}function ye(G,te){let P=e[G+q.d1]===1,K=Ue(N.parca.mikro,P?N.telefon.mikro:0,e[G+q.b]);y.fromArray(e,G+q.q).multiply(S.setFromEuler(b.set(o[2*te]*K,o[2*te+1]*K,0))),y.toArray(e,G+q.q)}function we(G,te,P,K,ee,re,de=1/0,xe=1,ke=null,ae=1,Ce=0,Me=0,_e=1,Fe=!1){Ee=ke,je=ae||je,ve=_e,Ie=P>N.isaretci.sahneDevri&&te?te:G,Ye=!!(te&&P>0&&P<1);let it=l.yol;it.ilerleme=P,Oe=G==="telefon"&&xe<1,(te==="pano"||G==="pano"||ue>=0)&&j(K,G==="pano"?1:te==="pano"?P:0,Fe),w(G,K,ee,re,P,de,Ce,Me);let At=n[G].poz,Vt=At;te&&P>0&&(w(te,K,ee,te==="telefon"?re:0,0,de,Ce,Me),Vt=n[te].poz),Ye&&Dl(it,G,te,Te,P,K,At,H[G].cikis,Vt,H[te].giris);let gt=l.acilis;if(Oe){Dl(gt,"acilis","telefon",Te,xe,K,null,null,At,H.telefon.giris),t[0]=gt.tablo[0],t[1]=gt.tablo[1],t[2]=gt.tablo[2],t[q.q+3]=1,t[q.r]=N.iplik.roughness;for(let ot=0;ot<3;ot++)t[q.on+ot]=M.acilis[0][ot],t[q.arka+ot]=M.acilis[1][ot],t[q.yan+ot]=M.acilis[0][ot]*N.iplik.yan}let Et=O[G],qe=O[te];for(let ot=0,Tt=0;ot<N.adet;ot++,Tt+=q.adim){let Ht=Et.ev[ot]*q.adim,zn=qe?qe.ev[ot]*q.adim:Ht;Oe?pe(Tt,gt,Fl(xe,a[ot],gt.pay),t,0,At,Ht,"acilis","telefon"):Ye?pe(Tt,it,Fl(P,Et.sira[ot],it.pay),At,Ht,Vt,zn,G,te):Ni(e,Tt,P===1?Vt:At,P===1?zn:Ht),ye(Tt,ot)}}function Re(G){return Ee=G,rt(Ie,n[Ie])}function fe(G,te,P,K,ee,re,de=!1){return Ee=ee,Ie=G,ve=re,G==="pano"&&j(P,1,!1),w(G,P,K,0,0,de?-1/0:1/0,0,0,te),n[G].poz}function $(G,te,P,K){let ee=l.acilis;Dl(ee,"acilis",null,Te,P,K,null,null,G,te,N.telefon.pencere),t.set(ee.bas,0),t[q.q+3]=1,t[q.r]=N.iplik.roughness;for(let re=0;re<3;re++)t[q.on+re]=M.acilis[0][re],t[q.arka+re]=M.acilis[1][re],t[q.yan+re]=M.acilis[0][re]*N.iplik.yan;for(let re=0;re<te.length;re++){let de=te[re]*q.adim;pe(de,ee,Fl(P,re,ee.pay),t,0,G,de,"acilis",null,s)}return s}return{olc:xt,cikti:e,hesapla:we,pozla:fe,yaz:Mt,panoYeri(G){W=G},telefonYeri(G){Y=G},ustunde:Re,seritten:$,nesnede:()=>n[Ie].nesnede,pano:n.pano.grup,yol:l,siralar:()=>O,acilisSira:a,evler:n}}var{sin:qt,cos:Tn,abs:Ui,hypot:vi,max:rn,min:pr,round:ni,floor:Of,PI:mr}=Math,Bf={...Mf,...bf},Lu=[.42,0],va=[.3,0],Vf=[.08,0],iv=[.62,0],Du=[1,0,0],Fu=[0,1,0],_n=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],Ms=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],fr=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function gr(n){let e=vi(...n)||1;return n.map(t=>t/e)}function Nu([n,e,t,i],s,r,a,o){return s<=n||s>=n+t||r>=e||r<=e-i?null:[(s-a/2-n)/t,(r-o/2-e+i)/i,a/t,o/i]}function sv(n,e){if(n.length>N.adet)throw new Error(`Nesneye ${n.length} par\xE7a s\u0131\u011Fm\u0131yor.`);let t=Array(3).fill(N.nesne.sakli);for(;n.length<N.adet;)n.push({p:e,x:Du,y:Fu,s:t,c:"#000000",k:[0,0],m:Lu});return n}function Hf(n,{yer:e,w:t,h:i,a:s,b:r=s,kal:a=.07,c:o,m:l=Lu,ek:c,et:u}){let f=rn(1,ni(t/s)),h=rn(1,ni(i/r)),d=t/f,m=i/h;for(let x=0;x<h;x++)for(let p=0;p<f;p++){let y=-t/2+(p+.5)*d,S=i/2-(x+.5)*m,A=c?c(y,S,p,x,f,h):{};if(A===null)continue;let{p:b,x:v,y:_,k:g}=e(y,S);n.push({p:_n(b,Ms(v,_),A.z??0),x:v,y:_,s:[d*1.004,m*1.004,A.kal??a],c:A.c??o,k:A.k??g??[0,0],m:A.m??l,e:A.e,b:A.b,d:A.d??(u&&Nu(u,y,S,d,m))})}}function Ss(n,e,t){let i=0,s=e.length-1;for(;s-i>1;){let a=i+s>>1;e[a]<=t?i=a:s=a}let r=(t-e[i])/rn(1e-9,e[s]-e[i]);return n[i].map((a,o)=>Ue(a,n[s][o],r))}function rv(n,{prof:e,adim:t,us:i=2,c:s,m:r=va,kal:a=.06,ek:o,yer:l,adet:c,us2:u,et:f}){let m=[],x=[0];for(let b=0;b<=600;b++){let v=e(b/600);b&&x.push(x[b-1]+vi(v[0]-m[b-1][0],v[1]-m[b-1][1])),m.push(v)}let p=x[600],y=rn(1,ni(p/t)),S=p/y,A=(b,v=1)=>{let _=Ss(m,x,rn(0,b-.012)),g=Ss(m,x,pr(p,b+.012));return Math.atan2(g[v]-_[v],_[0]-g[0])};for(let b=0;b<y;b++){let v=(b+.5)*S,[_,g,M]=Ss(m,x,v),U=u?u(v/p):i;if(g<.001)continue;let k=[],B=[0];for(let I=0;I<=900;I++){let L=I/900*sn+1e-5,V=Tn(L),J=qt(L),W=(Ui(V)**U+Ui(J)**U)**(-1/U),Y=[V*W*g,J*W*M];I&&B.push(B[I-1]+vi(Y[0]-k[I-1][0],Y[1]-k[I-1][1])),k.push(Y)}let E=B[900],H=c?c(E,b,y):rn(4,ni(E/t)),O=E/H,z=I=>Ss(k,B,(I%E+E)%E),X=I=>{let L=z(I-O*.12),V=z(I+O*.12);return Math.atan2(V[1]-L[1],V[0]-L[0])},F=rn(.013,v-S/2),R=pr(p-.013,v+S/2),D=[1,2].map(I=>[A(F,I)-A(R,I),A(v,I)]);for(let I=0;I<H;I++){let L=(I+.5)*O,[V,J]=z(L),W=X(L),Y=[-Tn(W),0,-qt(W)],se=X(L+O/2)-X(L-O/2),le=Ui(se-sn*ni(se/sn)),ie=Ue(D[0][0],D[1][0],Y[0]**2),ge=Ue(D[0][1],D[1][1],Y[0]**2),be=gr([Y[2]*qt(ge),Tn(ge),-Y[0]*qt(ge)]),ue=o?.({u:(I+.5)/H,t:v/p,x:V,y:_,z:J,i:I,j:b,cev:H,ny:y})??{},Te={p:_n([V,_,J],Ms(Y,be),ue.z??0),x:Y,y:be,s:[O*1.02,S*1.02,ue.kal??a],c:ue.c??s,k:ue.k??[le,ie],m:ue.m??r,e:ue.e,d:f&&J>0&&Nu(f,V,_,O,S)};n.push(l?l(Te):Te)}}}function Gf(n,{R:e,adim:t,bol:i=1,z:s=0,c:r,m:a=Lu,kal:o=.12,ek:l,yer:c,ic:u=0}){let f=ni((e-u)/t),h=(e-u)/f;for(let d=0;d<f;d++){let m=u+(d+.5)*h,x=rn(i,ni(sn*m/h/i)*i);for(let p=0;p<x;p++){let y=(p+.5)/x*sn,S=l?.(y,m,d,f,p,x)??{},A={p:[qt(y)*m,Tn(y)*m,s+(S.z??0)],x:[Tn(y),-qt(y),0],y:[qt(y),Tn(y),0],s:[sn*(m+h*.42)/x,h*1.01,S.kal??o],c:S.c??r,k:S.k??[0,0],m:S.m??a,e:S.e,d:S.d};n.push(c?c(A):A)}}}function av(n,{egri:e,T:t,cev:i,r:s,c:r,m:a=va,kal:o=.03,bindirme:l=1.05}){for(let c=0;c<t;c++){let u=(c+.5)/t,f=.001,h=e(u),d=gr(_n(e(u+f),e(u-f),-1)),m=vi(..._n(e(u+.5/t),e(u-.5/t),-1)),x=Ui(d[1])<.9?Fu:Du,p=gr(_n(x,d,-fr(x,d))),y=Ms(d,p);for(let S=0;S<i;S++){let A=S/i*sn,b=_n(p.map(v=>v*Tn(A)),y,qt(A));n.push({p:_n(h,b,s*Tn(mr/i)),x:Ms(d,b),y:d,s:[2*s*qt(mr/i)*1.06,m*l,o],c:r,k:[sn/i,0],m:a})}}}function ov(n,{cizgi:e,T:t,us:i=3,adim:s,c:r,m:a=va,kal:o=.06}){let c=[],u=[],f=[],h=[],d=e.reduce((b,v)=>b+vi(...v),0)/e.length;for(let b=0;b<=400;b++){let v=b/400*mr/2,_=[qt(v)**(2/i),t*Tn(v)**(2/i)];u.push(b?u[b-1]+vi((_[0]-c[b-1][0])*d,_[1]-c[b-1][1]):0),c.push(_)}for(let b=0;b<=e.length;b++){let v=e[b%e.length];h.push(b?h[b-1]+vi(v[0]-f[b-1][0],v[1]-f[b-1][1]):0),f.push(v)}let m=u[400],x=h.at(-1),p=.001,y=(b,v)=>{let[_,g]=Ss(f,h,(b-Of(b))*x),[M,U]=Ss(c,u,Ne(v)*m),k=Ue(d*.86/(vi(_,g)||1),1,M**1.6)*M;return[_*k,g*k,U]},S=(b,v)=>{let _=gr(_n(y(b+p,v),y(b-p,v),-1)),g=_n(y(b,v-p),y(b,v+p),-1),M=gr(Ms(_,g)),U=fr(M,y(b,v))<0?-1:1;return[_.map(k=>k*U),M.map(k=>k*U)]},A=ni(m/s);for(let b=0;b<A;b++){let v=(b+.5)/A,_=rn(2*p,b/A),g=pr(1-2*p,(b+1)/A),M=2*rn(2,ni(Ss(c,u,v*m)[0]*x/s/2));for(let U=0;U<M;U++){let k=U/M,B=.5/M-2*p/M,E=y(k,v),[H,O]=S(k,v),z=Ms(O,H),X=fr(_n(y(k,(b+1)/A),y(k,b/A),-1),z),F=vi(..._n(y(k+.5/M,v),y(k-.5/M,v),-1)),R=[fr(_n(S(k+B,v)[1],S(k-B,v)[1],-1),H)*(fr(_n(y(k+B,v),y(k-B,v),-1),H)<0?-1:1),fr(_n(S(k,g)[1],S(k,_)[1],-1),z)*Math.sign(X)],D=[F*(U%(M/2)?1.05:1.5),Ui(X)*1.05,o];n.push({p:E,x:H,y:z,s:D,c:r,k:R,m:a}),n.push({p:[E[0],E[1],-E[2]],x:[-H[0],-H[1],H[2]],y:[z[0],z[1],-z[2]],s:D,c:r,k:R,m:a})}}}function lv(n,e,t,i,s,r="#D3D8DE"){Gf(n,{R:s,adim:.072,z:i,kal:.2,ek:(a,o)=>o<s*.52?{c:r,m:[.24,.9],z:o<s*.16?.05:0}:{c:"#191B1F",m:iv,z:.04},yer:a=>({...a,p:_n(a.p,[e,t,0])})})}function cv(n,{W:e,H:t,D:i,rk:s,a:r,yuz:a,bant:o,kal:l=.07}){let c=(y,S)=>{let A=Ui(y)-(e-s),b=Ui(S)-(t-s);return vi(rn(A,0),rn(b,0))+pr(rn(A,b),0)-s};Hf(n,{yer:(y,S)=>({p:[y,S,i],x:Du,y:Fu}),w:2*e,h:2*t,a:r,kal:l,ek:(y,S)=>c(y,S)>-.045?null:a(y,S)});let u=mr/2*s,f=2*(e-s),h=2*(t-s),d=[h,u,f,u,h,u,f,u],m=2*(h+f)+4*u,x=ni(m/r),p=ni(2*i/r);for(let y=0;y<x;y++){let S=(y+.5)/x*m,A=0;for(;S>d[A];)S-=d[A++];let b=A>>1,v=A%2,_=b*mr/2+(v?S/s:0),g=S-d[A]/2,M=[e-s,-(e-s),-(e-s),e-s][b],U=[t-s,t-s,-(t-s),-(t-s)][b],[k,B]=v?[M+Tn(_)*s,U+qt(_)*s]:[[e,g],[-g,t],[-e,-g],[g,-t]][b];if(v){let E=r*1.25,H=a(k-Tn(_)*E*.5,B-qt(_)*E*.5);n.push({p:[k-Tn(_)*E*.48,B-qt(_)*E*.48,i+.006],x:[-Tn(_),-qt(_),0],y:[qt(_),-Tn(_),0],s:[E,m/x*(1-E*.3/s)*1.06,l],c:H.m===Vf?o(k,B,i).c:H.c,k:[0,0],m:va})}for(let E=0;E<p;E++){let H=-i+(E+.5)/p*2*i,O=o(k,B,H);n.push({p:[k,B,H],x:[0,0,-1],y:[-qt(_),Tn(_),0],s:[2*i/p*1.01,m/x*1.02,l],c:O.c,k:[0,v?m/x/s:0],m:O.m??va,e:O.e,d:O.d})}}}var ku=Af({gizle:sv,levha:Hf,govde:rv,disk:Gf,boru:av,yastik:ov,teker:lv,arac:cv,kes:Nu,birim:gr,capraz:Ms,top3:_n,cam:Vf,kar:Ue,yum:$e}),Iu=new Map,Pu=new Map,Ru=new Map;for(let[n,e]of Object.entries(Pt)){if(!n.startsWith("/is/"))continue;Iu.set(e.slug,e),Pu.set(e.nesne,e);let t=e.nesne.split(":")[1];t&&Iu.set(t,e)}var Wf=Object.keys(ku),zl=n=>(Pu.get(n)??Iu.get(n.split(":")[1])??(n==="kod"?Pu.get("telefon"):null))?.renk??N.sayfa.renkler[0],Sa=(n,e)=>{let t=pr(n.w,n.wOran*e);return{w:t,x:rn(n.xOran*e,n.sol*e+t/2)}};function Xn(n,e,t=N.nesne.genis){let i=N.dunya.gorunenYukseklik,s=n*i/2,{dar:r}=N.nesne;if(n<N.darOran)return{w:2*s-r.kenar,h:r.h,x:r.x,y:r.y,zemin:r.zemin};let{kunye:a,menu:o}=N.liste,l=i/e,c=e>a.enAlcak?rn(t.zemin,(a.pay-.5)*i+(a.boy+a.ara)*l):t.zemin,u=c+t.ayak,f=pr(i/2-o*l,u+t.h);return{...Sa(t,s),h:f-u,y:(f+u)/2,zemin:c}}function Ol(n,e,t,i=n.y-n.h/2){let s=(.5-e/t)*N.dunya.gorunenYukseklik+N.nesne.dar.metinPay,r=rn(0,s-i);return{...n,h:n.h-r,y:n.y+r/2,zemin:n.zemin+r}}function yr(n,e=new Uint16Array(N.adet),t=new Float64Array(N.adet)){let{taban:i,bant:s,agirlik:r}=N.nesne.sira;for(let a=0,o=0;a<N.adet;a++,o+=q.adim){let l=Of((n[o+1]+i)/s);t[a]=l*r[0]+(l%2?-1:1)*n[o]*r[1]-n[o+2]*r[2],e[a]=a}return e.sort((a,o)=>t[a]-t[o])}function uv(n,e,t,i){let s=Ne(t[0]),r=Ne(t[1]),a=Ne(t[0]+t[2]),o=Ne(t[1]+t[3]);a<=s||o<=r||(n[e+q.d1]=4,n[e+q.uv]=i[0]+i[2]*s,n[e+q.uv+1]=i[1]+i[3]*r,n[e+q.uv+2]=i[2]*(a-s),n[e+q.uv+3]=i[3]*(o-r))}function hv(n,e){let t=In(),i=new Uint8Array(N.adet),s=new ne,r=new ne,a=new ne,o=new _t,l=new ht,c=new Map,u=e.hareket??[];for(let f=0,h=0;f<N.adet;f++,h+=q.adim){let d=e[f];s.fromArray(d.x).normalize(),r.fromArray(d.y).normalize(),a.crossVectors(s,r).normalize();let m=s.dot(r);r.crossVectors(a,s),o.setFromRotationMatrix(l.makeBasis(s,r,a)).normalize().toArray(t,h+q.q),t.set(d.p,h),t.set(d.s,h+q.s),t[h+q.s+1]*=Math.sqrt(rn(0,1-m*m));let x=m*d.s[1]/(2*d.s[0]);t.set([-x,0,-x,0,x,0,x,0],h+q.k),c.has(d.c)||c.set(d.c,cn(d.c));let p=c.get(d.c),y=d.m[1];for(let A=0;A<3;A++){let b=p[A]*(y>0?N.nesne.metalCarpan:1);t[h+q.on+A]=t[h+q.arka+A]=t[h+q.yan+A]=b}t[h+q.r]=d.m[0],t[h+q.metal]=y,t[h+q.e]=-(d.e??0),t[h+q.b]=1,t[h+q.kx]=d.k[0],t[h+q.ky]=d.k[1],t.set([gv(d.m),1,1,0],h+q.uv);let S=d.d&&Bf[d.b??n];S&&uv(t,h,d.d,S);for(let A=0;A<u.length;A+=2)f>=u[A]&&f<u[A+1]&&(i[f]=1)}for(let[f,h,d]of e.gruplar??[])i.fill(d,f,h);return{ev:t,isaret:i,gruplu:!!e.gruplar,kordon:e.kordon}}function dv(n,e,t=1/0){let i=new Hn,s=new ne,r=new ne,a=new _t,o=In();for(let l=0,c=0;l<N.adet;l++,c+=q.adim){if(s.fromArray(n,c).applyQuaternion(e).toArray(o,c),n[c+q.s]<=Math.fround(N.nesne.sakli)||l>=t)continue;a.fromArray(n,c+q.q).premultiply(e);let u=n[c+q.d1]!==3?1+N.telefon.bindirme:1;for(let f=0;f<8;f++){let h=f&3;r.set(((f&1?.5:-.5)+n[c+q.k+2*h])*n[c+q.s]*u,((f&2?.5:-.5)+n[c+q.k+2*h+1])*n[c+q.s+1]*u,((f&4?.5:-.5)+n[c+q.kz+h])*n[c+q.s+2]),i.expandByPoint(r.applyQuaternion(a).add(s))}}return{sinir:i,sira:yr(o)}}function Bl(n,e=!1){let t=n==="kod"?"telefon":n,i=N.sahneler.includes(t),s=e&&n==="pano"?"dar:pano":n;if(Ru.has(s))return Ru.get(s);let[r,a]=n.split(":"),o=Object.hasOwn(ku,n)?ku[n]:null,l=!o&&!i&&(r==="ekran"||r==="panel")&&/^[a-z0-9-]+$/.test(a??"")&&n===r+":"+a;if(!o&&!i&&!l)throw new RangeError(`Bilinmeyen nesne: ${n}`);let c=r==="panel"?N.nesne.panel:N[t]??N.telefon,u=new _t().setFromEuler(o?new tn(...o.don):new tn(c.pitch??0,c.yaw??0,c.roll??0,"YXZ")),f,h=null;if(o)f=hv(n,o.kur()),(o.doku||Bf[n])&&(h=N.dokular[o.doku??3]);else if(l){if(h=N.doku[r+"Klasoru"]+a+".webp",f=Pl({...N.telefon,...c,arka:zl(n)[2],yan:zl(n)[2]},n,5,0),r==="panel")for(let y=0,S=0;y<N.adet;y++,S+=q.adim)f.ev[S+q.e]=0,!(y<c.sutun*c.satir)&&(f.ev[S+q.q+3]=1,f.ev.fill(N.nesne.sakli,S+q.s,S+q.s+3))}else f=yf(t,e);let{ev:d}=f,{sinir:m,sira:x}=dv(d,u,f.kordon),p={ad:n,ev:d,don:u,sinir:m,sira:x,dar:e,anaAd:i?t:null,adres:h,isaret:f.isaret,gruplu:f.gruplu,kordon:f.kordon??1/0,kat:N.nesne.kat[r]??1,ayakta:N.nesne.ayakta.includes(n)};return Ru.set(s,p),p}function fv(n,e,t){let{min:i,max:s}=n.sinir,r=Math.min(e.w/(s.x-i.x),e.h/(s.y-i.y))*n.kat;t.s=r;let a=e.x+(n.dar&&n.ad==="ampul"?N.nesne.ampul.darX:0);t.konum.set(a-(i.x+s.x)*r/2,n.ayakta?e.zemin-i.y*r:e.y-(i.y+s.y)*r/2,0)}var pv=new ne(0,1,0),zf=new ne(0,0,1);function mv(n,e,t){let i=N.nesne,s=n.ad;return s==="cark"?t+i.cark.bos*e:s==="direk"?e*i.direk:s==="bilezik"?e*i.bilezik:s==="ampul"?i.ampul.salinim*qt(e*i.ampul.hiz):0}function gv([n,e]){let{derz:t,camPuruz:i,boyaPuruz:s}=N.nesne;return e>.5?t.metal:n<i?t.cam:n<s?t.boya:t.mat}function Uu(n,e){let{ev:t,ad:i,anaAd:s,isaret:r}=n,a=N.nesne,o=a.hareket,l=In(),c=new Float32Array(N.adet),u={s:1,konum:new ne,q:new _t},f=new _t,h=new _t,d=new tn(0,0,0,"YXZ"),m=new ne,x=new ne,p=new ne,y=[],S=[];if(n.gruplu)for(let X of new Set(r)){if(!X)continue;let F=Tf(i,X),R={no:X,oyna:F,kay:new ne,eksen:new ne,mil:new ne,q:new _t,don:null};y.push(R),S[X]=R}let A=s?Ul():null;A&&A.olc(n.dar?N.darOran/2:1);let b=i==="ampul"?{yer:new ne,r:0,guc:0}:null,v=0,_=0,g=0,M=0,U=0,k=!1,B=(n.sinir.max.x-n.sinir.min.x)/2,E=(n.sinir.max.y-n.sinir.min.y)/2;function H(X){if(!X)return!1;let F=-X.origin.z/X.direction.z,R=X.origin.x+F*X.direction.x-e.x,D=X.origin.y+F*X.direction.y,I=n.ayakta?e.zemin:e.y-E*u.s;return Ui(R)<=B*u.s&&D>=I&&D<=I+2*E*u.s}function O(X,F,R,D=e){let{ray:I,nx:L,ny:V,surukleX:J,surukleY:W,hareket:Y,diri:se=1}=R,le=F*Y,ie=X*Y,ge=-Math.expm1(-F/o.yonSure);e=D,fv(n,e,u);let be=H(I);if(v=Ue(v,i==="qr"?0:L*o.yat[0]*Y,ge),_=Ue(_,i==="qr"?0:V*o.yat[1]*Y,ge),g=Ue(g,be?1:0,ge),u.q.copy(n.don),i==="qr")u.q.slerp(f.identity(),g);else{let ue=o.salinim*qt(ie*o.salinimHiz),Te=i==="vazo"?ie*N.vazo.donus:0,Ee=i==="sise"?a.sise[0]*qt(ie*a.sise[1]):0;f.setFromEuler(d.set(_+W*Y,v+J*Y+ue+Te+Ee,0)),u.q.premultiply(f)}if(i==="cark"&&M){let ue=Math.exp(-a.cark.sonum*le);U+=M*(1-ue)/a.cark.sonum,M*=ue,Ui(M)<1e-5&&(M=0)}if(A)l.set(A.pozla(s,u,ie,F,I&&(i!=="pano"||se===1)?R.isin:null,Y,i==="kod"));else{l.set(t),h.setFromAxisAngle(i==="direk"?pv:zf,mv(n,ie,U));let ue=i==="bavul"||i==="mektup"?a[i][0]*(ma(Ne(ie/a[i][1]))-1):0,Ee=(i==="karavan"||i==="otobus")&&ie<a.arac[1]?a.arac[0]*qt(mr*ie/a.arac[1]):0,Ie=a.ampul.esik,je=i==="ev"?$e(0,a.ev,ie):i!=="ampul"||ie>=Ie[0]&&ie<Ie[1]||ie>=Ie[2]?1:0;b&&(b.yer.fromArray(a.ampul.merkez),b.yer.y-=o.ampulAski,b.yer.applyQuaternion(h),b.yer.y+=o.ampulAski,b.yer.multiplyScalar(u.s).applyQuaternion(u.q).add(u.konum),b.r=a.ampul.hale*u.s,b.guc=je);for(let ve of y)ve.oyna(ie,ve),ve.don!==null&&ve.q.setFromAxisAngle(ve.eksen,ve.don);for(let ve=0,Pe=0;ve<N.adet;ve++,Pe+=q.adim){m.fromArray(t,Pe),f.fromArray(t,Pe+q.q);let Oe=S[r?.[ve]];Oe?(Oe.don!==null&&(m.sub(Oe.mil).applyQuaternion(Oe.q).add(Oe.mil),f.premultiply(Oe.q)),m.add(Oe.kay)):r?.[ve]&&(m.y+=ue+Ee,m.applyQuaternion(h),f.premultiply(h)),i==="ampul"&&(m.y-=o.ampulAski,m.applyQuaternion(h),m.y+=o.ampulAski,f.premultiply(h)),m.multiplyScalar(u.s).applyQuaternion(u.q).add(u.konum).toArray(l,Pe),f.premultiply(u.q).toArray(l,Pe+q.q);for(let Ye=0;Ye<3;Ye++)l[Pe+q.s+Ye]*=u.s;l[Pe+q.e]*=i==="sunucu"&&l[Pe+q.e]?Ef(ie,ve):je}}if(i!=="vazo"&&(I||k)){let ue=-Math.expm1(-F/o.kalkSure),Te=-Math.expm1(-F/o.inSure);k=!1;for(let Ee=0,Ie=0;Ee<N.adet;Ee++,Ie+=q.adim){if(t[Ie+q.s]<=Math.fround(a.sakli))continue;m.fromArray(l,Ie),x.copy(zf).applyQuaternion(f.fromArray(l,Ie+q.q));let je=0;if(I&&x.dot(I.direction)<0){p.copy(m).sub(I.origin);let Pe=rn(0,p.dot(I.direction));p.addScaledVector(I.direction,-Pe),je=o.kalkis*Y*se*(1-$e(o.yakin,o.uzak,p.length()))}let ve=Ue(c[Ee],je,je>c[Ee]?ue:Te);c[Ee]=ve>1e-5?ve:0,c[Ee]&&(k=!0,m.addScaledVector(x,c[Ee]).toArray(l,Ie))}}return l}function z(X){i==="cark"&&(M=Ne(M+X,-a.cark.enHiz,a.cark.enHiz))}return{veri:n,poz:l,isik:b,hesapla:O,ustunde:H,cevir:z}}function zu(){let n=new _t,e=new ht,t=new Float64Array(4),i=new ne,s=new ne,r=new ne,a=N.donusum;function o(l,c,u,f,h,d,m=!1,x=null,p=!1,y=null){let S=m?a.kesikPay:a.pay,A=N.adet-1,b=x?-a.hizSure*Math.expm1(-h/a.hizSure):0,v=Ne(f),_=p?ma(v):0,g=sn*a.tur,M=c.poz,U=u.poz,k=c.sira,B=u.sira,E=c.renk,H=u.renk;for(let O=0;O<=A;O++){let z=k[O],X=B[O],F=z*q.adim,R=X*q.adim,D=y?Ne(.5-y[F+1]/N.telefon.boy):0,I=y?Ne((v-D*(1-a.kodDalgaPay))/a.kodDalgaPay):p?v:Ne((v-O/A*(1-S))/S);if(I===0||I===1){if(Ni(l,F,I===0?M:U,I===0?F:R),I===0&&b)for(let Ve=0;Ve<3;Ve++)l[F+Ve]+=x[3*z+Ve]*b;continue}let L=M[F],V=M[F+1],J=M[F+2];b&&(L+=x[3*z]*b,V+=x[3*z+1]*b,J+=x[3*z+2]*b);let W=p&&!y?_:ma(I),Y=U[R],se=U[R+1],le=U[R+2],ie=I<.5?M:U,ge=I<.5?F:R;if(Ni(l,F,ie,ge),p){l[F]=Ue(L,Y,W),l[F+1]=Ue(V,se,W),l[F+2]=Ue(J,le,W),_t.slerpFlat(l,F+q.q,M,F+q.q,U,R+q.q,W);for(let Ve=0;Ve<3;Ve++)l[F+q.s+Ve]=Ue(M[F+q.s+Ve],U[R+q.s+Ve],W);if(y)for(let Ve=0;Ve<8;Ve++)l[F+q.k+Ve]=Ue(M[F+q.k+Ve],U[R+q.k+Ve],W);continue}let be=I*g,ue=Math.cos(be),Te=Math.sin(be),Ee=Math.sin(Math.PI*I)*d,Ie=Math.PI*Math.cos(Math.PI*I)*d,je=a.yol[0]*ue,ve=a.yol[1]*Te,Pe=a.yol[2]+Te;l[F]=Ue(L,Y,W)+Ee*je,l[F+1]=Ue(V,se,W)+Ee*ve,l[F+2]=Ue(J,le,W)+Ee*Pe;let Oe=$e(0,a.ucus,I)*$e(0,a.ucus,1-I),Ye=1-Oe,Ze=30*I*I*(1-I)*(1-I);i.set((Y-L)*Ze+Ie*je-Ee*g*a.yol[0]*Te,(se-V)*Ze+Ie*ve+Ee*g*a.yol[1]*ue,(le-J)*Ze+Ie*Pe+Ee*g*ue),i.lengthSq()<1e-9&&i.set(0,1,0),i.normalize(),s.set(-i.x*i.z,-i.y*i.z,1-i.z*i.z),s.lengthSq()<1e-9&&s.set(0,1,0).addScaledVector(i,-i.y),s.normalize(),r.crossVectors(i,s),n.setFromRotationMatrix(e.makeBasis(r,i,s)).toArray(t),_t.slerpFlat(l,F+q.q,ie,ge+q.q,t,0,Oe);let xt=$e(a.renk[0],a.renk[1],I),Mt=$e(0,1,I);for(let Ve=0;Ve<3;Ve++)l[F+q.s+Ve]=Ue(Ue(M[F+q.s+Ve],U[R+q.s+Ve],Mt),a.boy[Ve],Oe);let kt=M[F+q.d1]?0:M[F+q.d2]?3:-1,j=U[R+q.d1]?0:U[R+q.d2]?3:-1;for(let Ve=0;Ve<9;Ve++){let rt=q.on+Ve,et=E&&(Ve<6||kt>=0)?E[z*6+(Ve<6?Ve:Ve-6+kt)]:M[F+rt],Ae=H&&(Ve<6||j>=0)?H[X*6+(Ve<6?Ve:Ve-6+j)]:U[R+rt],Xe=Ue(et,Ae,xt);l[F+rt]=Ue(Ue(M[F+rt],U[R+rt],xt),Xe,Oe)}for(let Ve=0;Ve<8;Ve++)l[F+q.k+Ve]*=Ye;for(let Ve=0;Ve<4;Ve++)l[F+q.kz+Ve]*=Ye;l[F+q.b]*=Ye,l[F+q.e]<0&&(l[F+q.e]*=Ye),l[F+q.kx]*=Ye,l[F+q.ky]*=Ye,l[F+q.r]=Ue(Ue(M[F+q.r],U[R+q.r],xt),a.puruz,Oe),l[F+q.metal]=Ue(M[F+q.metal],U[R+q.metal],xt)*Ye}}return o}function Xf(n,e,t,i){if(i<=0){n.fill(0);return}let s=N.donusum.hiz;for(let r=0,a=0;a<e.length;a+=q.adim,r+=3){let o=(e[a]-t[r])/i,l=(e[a+1]-t[r+1])/i,c=(e[a+2]-t[r+2])/i,u=o*o+l*l+c*c,f=u>s*s?s/Math.sqrt(u):1;n[r]=o*f,n[r+1]=l*f,n[r+2]=c*f}}function qf(n,e){for(let t=0,i=0;i<e.length;i+=q.adim,t+=3)n[t]=e[i],n[t+1]=e[i+1],n[t+2]=e[i+2]}function yv(n,e){return n+(N.doku.yenidenDene[e]??1/0)}function Yf(n,e,t){let i=Array.from({length:N.doku.yuvaAdedi},(d,m)=>({no:m+1,adres:N.dokular[m]??null,doku:null,ort:null,an:-1/0,son:0,deneme:0,yeniden:1/0})),s=0,r=0,a=0,o=0;function l(d,m){d.doku?.dispose(),d.doku=d.ort=null,d.adres=m,d.an=-1/0,d.yeniden=1/0;let x=d.son=++r;e(d.no,null);let p=()=>{d.son===x&&(d.yeniden=yv(a,d.deneme++))};n(m,y=>{if(d.son!==x){y.dispose();return}try{d.ort=t(y.image,y.userData?.tersBitmap)}catch(S){console.warn("Par\xE7a dokusunun ortalamas\u0131 okunamad\u0131.",m,S),y.dispose(),p();return}d.doku=y,d.deneme=0,d.an=a,s++,e(d.no,y)},p),s++}function c(d){if(!d)return null;for(let m of i)if(m.adres===d)return m;return null}function u(d){if(typeof d!="string"||!d)throw new TypeError("Doku adresi bo\u015F olamaz.");let m=c(d);if(m)return m.son||l(m,d),m.sonKullanim=++r,m.no;for(let x=N.dokular.length;x<i.length;x++){let p=i[x];if(!(o&1<<p.no)&&((!p.adres||!m||p.sonKullanim<m.sonKullanim)&&(m=p),!p.adres))break}return m?(m.deneme=0,l(m,d),m.sonKullanim=++r,m.no):0}function f(d,m){a=d;for(let x=0;x<i.length;x++){let p=i[x];d>=p.yeniden&&l(p,p.adres),m[x]=p.doku?Ne((d-p.an)/N.doku.sure):0}}function h(d,m){for(let x=0,p=0;p<m.length;x+=6,p+=q.adim)for(let y=0;y<2;y++){let S=p+(y?q.arka:q.on),A=i[m[p+q.d1+y]-1];d[x+3*y]=m[S],d[x+3*y+1]=m[S+1],d[x+3*y+2]=m[S+2],!(!A?.ort||!m[p+q.b])&&_v(A.ort,m,p,d,x+3*y,m[p+q.b])}return d}return{iste:u,zaman:f,renkler:h,bul:d=>1<<(c(d)?.no??0),koru:d=>{o=d},hazir:d=>!!i[d-1].doku,adet:()=>i.filter(d=>d.doku).length,surum:()=>s}}function Kf(n,e){let t=document.createElement("canvas"),i=Math.min(1,N.doku.ornek/Math.max(n.width,n.height));t.width=Math.max(1,Math.round(n.width*i)),t.height=Math.max(1,Math.round(n.height*i));let s=t.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("Doku ortalamas\u0131 i\xE7in 2D tuval a\xE7\u0131lamad\u0131.");return e&&(s.translate(0,t.height),s.scale(1,-1)),s.drawImage(n,0,0,t.width,t.height),xv(t.width,t.height,s.getImageData(0,0,t.width,t.height).data)}function xv(n,e,t){let i=(n+1)*3,s=new Float64Array((e+1)*i),r=Float64Array.from({length:256},(a,o)=>da(o/255));for(let a=1;a<=e;a++){let o=(a-1)*i,l=a*i,c=0,u=0,f=0;for(let h=1;h<=n;h++){let d=((a-1)*n+h-1)*4,m=3*h;c+=r[t[d]],u+=r[t[d+1]],f+=r[t[d+2]],s[l+m]=s[o+m]+c,s[l+m+1]=s[o+m+1]+u,s[l+m+2]=s[o+m+2]+f}}return{w:n,h:e,satir:i,toplam:s}}function _v({w:n,h:e,satir:t,toplam:i},s,r,a,o,l){let c=s[r+q.uv],u=s[r+q.uv+1],f=s[r+q.uv+2],h=s[r+q.uv+3],d=Math.min(n-1,Math.floor(Ne(c)*n)),m=Math.max(d+1,Math.ceil(Ne(c+f)*n)),x=Math.min(e-1,Math.floor(Ne(1-u-h)*e)),p=Math.max(x+1,Math.ceil(Ne(1-u)*e)),y=x*t+3*d,S=x*t+3*m,A=p*t+3*d,b=p*t+3*m,v=(m-d)*(p-x);for(let _=0;_<3;_++)a[o+_]=Ue(a[o+_],(i[b+_]-i[A+_]-i[S+_]+i[y+_])/v,l)}function Zf(n){let e=0;for(let t=0;t<n.length;t+=q.adim)n[t+q.b]&&(e|=1<<n[t+q.d1]|1<<n[t+q.d2]);return e}var Vl={ray:null,isin:null,nx:0,ny:0,surukleX:0,surukleY:0,hareket:1},vv=14,vn=N.donusum,xr=()=>new Uint16Array(N.adet),Hl=()=>new Float32Array(N.adet*6);function Ma(n,e){return n===e||!!(n&&e&&n.w===e.w&&n.h===e.h&&n.x===e.x&&n.y===e.y&&n.zemin===e.zemin)}function Jf(n){if(n==null)return null;let{w:e,h:t,x:i,y:s,zemin:r}=n;if(![e,t,i,s,r].every(Number.isFinite)||e<=0||t<=0)throw new TypeError("Vitrin kutusu ge\xE7ersiz.");return{w:e,h:t,x:i,y:s,zemin:r}}function $f({anaPozu:n,doku:e=null,degisti:t=()=>{},beklet:i=(r,a)=>a(),anaEv:s}){let r=In(),a={poz:In(),sira:xr(),renk:Hl()},o={poz:null,sira:xr(),renk:Hl()},l={poz:In(),sira:xr(),renk:Hl()},c=new Float32Array(N.adet*3),u=new Float32Array(c.length),f=new Float32Array(c.length),h=new Float64Array(N.adet),d=xr(),m=xr(),x=zu(),p=zu(),y=1,S=Xn(y,1/0),A=!1,b=null,v=null,_=null,g=null,M="ana",U=null,k=1,B=!0,E=!1,H=!1,O=N.dunya.kavis.y,z=Vl,X=0,F=0,R=-1,D=0,I=null,L=null,V=null,J=0;function W(oe,Se){y=oe,S=Xn(y,Se),A=y<N.darOran}function Y({ad:oe,kutu:Se},C=null){let w=Jf(Se),Z=Bl(oe,A),pe=C?.veri===Z?C.oynatici:Uu(Z,w??S);return{ad:oe,veri:Z,alan:w,oynatici:pe,poz:pe.poz,sira:Z.sira,renk:e?Hl():null,s:C?.s??0,yuva:0,surum:-1,sonKare:-1}}let se=oe=>oe.alan??S;function le(oe){let Se=Bl(oe.ad,A);oe.veri!==Se&&(oe.veri=Se,oe.oynatici=Uu(Se,se(oe)),oe.poz=oe.oynatici.poz,oe.sira=Se.sira,oe.surum=-1)}function ie(oe){!e||!oe?.veri.adres||(e.oneAl?.(oe.veri.adres),oe.yuva=e.iste(oe.veri.adres),oe.yuva&&(D|=1<<oe.yuva,e.koru(D)))}function ge(oe,Se,C,w=z){if(le(oe),oe.sonKare!==F&&(C>=vn.hareketBas&&(oe.s+=Se),oe.oynatici.hesapla(oe.s,Se,w,se(oe)),oe.sonKare=F,oe.veri.adres&&oe.veri.adres!==N.dokular[3]))for(let pe=0;pe<oe.poz.length;pe+=q.adim)oe.poz[pe+q.d1]&&(oe.poz[pe+q.d1]=oe.yuva||N.doku.yuvaAdedi+1);let Z=e?.surum();return e&&oe.surum!==Z&&(e.renkler(oe.renk,oe.poz),oe.surum=Z),oe}function be(oe){M!==oe&&(M=oe,t(M))}function ue(oe,Se=!0){for(let C of oe)i("nesne:"+C,()=>{let{adres:w}=Bl(C,A);w&&Se&&e?.iste(w)})}function Te(oe,Se){if(!_&&!g&&!V)return!1;let C=g??_;return V=oe(C?C.hedef:b)?null:Se,!0}function Ee(oe,{sure:Se=vn.sure,gecikme:C=0,kayma:w=vn.kayma,anaAd:Z,sirali:pe=!1,basla:ye}={}){if(!Number.isFinite(Se)||!Number.isFinite(C)||Se<0||C<0)throw new RangeError("Vitrin s\xFCresi ge\xE7ersiz.");if(pe&&Te($=>$?.ad===oe.ad&&Ma($.alan,Jf(oe.kutu)),()=>Ee(oe,{sure:Se,gecikme:C,kayma:w,anaAd:Z,basla:ye})))return;V=null,ye?.();let we=v&&(v.t===0?v.sol:v.t===1?v.sag:null),Re=_?.hedef??g?.hedef??b??(we||null),fe=Y(oe,Re);!g&&!_&&!v&&!I&&b?.ad===fe.ad&&Ma(b.alan,fe.alan)||(_={hedef:fe,sure:Se,gecikme:C,kayma:w,anaAd:Z,ciftSira:we&&v.sira,ciftHedef:we||null,kesik:!!(v&&!we)},v=null,I=null)}function Ie({sure:oe=vn.anaSure,kayma:Se=vn.kayma,ad:C,sirali:w=!1,basla:Z}={}){if(!Number.isFinite(oe)||oe<0)throw new RangeError("Ana sahne d\xF6n\xFC\u015F s\xFCresi ge\xE7ersiz.");if(M==="ana"&&!_){v=V=null,Z?.();return}if(w&&Te(ye=>!ye,()=>Ie({sure:oe,kayma:Se,ad:C,basla:Z})))return;V=null,Z?.();let pe=v&&(v.t===0?v.sol:v.t===1?v.sag:null);_={hedef:null,sure:oe,gecikme:0,kayma:Se,anaHedefAd:C,ciftSira:pe&&v.sira,ciftHedef:pe||null,kesik:!!(v&&!pe)},v=null,I=null}function je(oe,Se,C){if(!Number.isFinite(C))throw new TypeError("\u0130kili ilerleme sonlu olmal\u0131.");if(V=null,!(v&&oe.ad===v.sol.ad&&Se.ad===v.sag.ad&&Ma(oe.kutu,v.sol.alan)&&Ma(Se.kutu,v.sag.alan))){let Z=v,pe=Y(oe,Z?.sol??b),ye=Y(Se,Z?.sag?.oynatici!==pe.oynatici?Z?.sag:null);v={sol:pe,sag:ye,t:0,sira:Z?.sira??xr()},Z||v.sira.set(pe.sira)}b=null,v.t=Ne((C-vn.ikili[0])/(vn.ikili[1]-vn.ikili[0])),I=null}function ve(oe,Se){let{sol:C,sag:w,t:Z}=v;return ge(C,oe,Z===0?Se:1),ge(w,oe,Z>=vn.hareketBas?Se:0),C.veri.anaAd==="telefon"&&w.veri.anaAd==="telefon"&&C.ad!==w.ad?p(l.poz,C,w,Z,0,1,!1,null,!0,C.veri.ev):C.ad===w.ad&&Ma(C.alan,w.alan)?l.poz.set(C.poz):p(l.poz,C,w,Z,0,A?vn.dar:1,!1,null,C.ad===w.ad),l.sira.set(C.sira),e&&e.renkler(l.renk,l.poz),l}function Pe(){return o.poz=n(),H||(yr(o.poz,o.sira,h),H=!0),o}function Oe(){let{hedef:oe,sure:Se,gecikme:C}=_,w=!!(_.kesik||g&&!B),Z=b??_.ciftHedef,pe=!w&&oe&&oe.ad===_.anaAd?s?.(oe.ad):null,ye=!w&&Z&&Z.ad===_.anaHedefAd?s?.(Z.ad):null,we=!!(!w&&(oe&&oe.ad===Z?.ad||pe||ye));if(a.poz.set(r),we&&pe){for(let fe=0;fe<pe.length;fe++)m[pe[fe]]=fe;oe.sira.forEach((fe,$)=>{a.sira[$]=m[fe]})}else we?a.sira.set(_.ciftSira??m):yr(a.poz,a.sira,h);if(H=!!ye,ye){for(let fe=0;fe<ye.length;fe++)d[ye[fe]]=fe;Z.sira.forEach((fe,$)=>{o.sira[$]=d[fe]})}R=-1,u.set(c);let Re=!w&&!we&&!v?b:null;Re&&Re.sira.forEach((fe,$)=>{d[m[$]]=fe}),g={hedef:oe,sure:we&&Se!==0?_.kayma:Se,gecikme:C,bas:X,kesik:w,kayma:we,giden:Re,hiz:1},_=null,b=null,k=0,B=!1,U=oe?.ad??null,be("vitrin")}function Ye(oe,Se){for(let C=0;C<N.adet;C++)Ni(r,Se[C]*q.adim,oe.poz,oe.sira[C]*q.adim)}function Ze(oe,Se,C=Vl){if(X=oe,F++,z=C,V&&!g&&!_&&X>=J){let w=V;V=null,w()}if(M==="ana"&&!_&&!v)return L=n(),E=!0,L;if(L&&(r.set(L),L=null),e&&(D=Zf(r)|vv,e.koru(D)),_&&!E&&(r.set(n()),E=!0),_&&Oe(),e&&(D|=e.bul(g?.giden?.veri.adres)|e.bul((g?.hedef??b)?.veri.adres)|e.bul(v?.sol.veri.adres)|e.bul(v?.sag.veri.adres)|e.bul(I?.sol.veri.adres)|e.bul(I?.sag?.veri.adres),e.koru(D),ie(g?.giden),ie(g?.hedef??b),v&&(ie(v.sol),ie(v.sag)),I&&(ie(I.sol),ie(I.sag))),I){let{sol:w,sag:Z,t:pe}=I;ge(w,0,1,Vl),Z?x(r,w,ge(Z,0,1,Vl),pe,0,A?vn.dar:1):r.set(w.poz),O=Z?Ue(se(w).zemin,se(Z).zemin,pe):se(w).zemin}else if(g){V&&(g.hiz=Math.min(vn.siraHiz,g.hiz+Se*vn.siraIvme),g.bas-=Se*(g.hiz-1));let w=Math.max(0,X-g.bas-g.gecikme),Z=X<g.bas+g.gecikme?0:g.sure?Ne(w/g.sure):1,pe=g.hedef?v?ve(Se,Z):ge(g.hedef,Se,Z):Pe();if(g.giden){let ye=ge(g.giden,Se,1);for(let we=0;we<N.adet;we++)Ni(a.poz,we*q.adim,ye.poz,d[we]*q.adim)}e&&R!==e.surum()&&(e.renkler(a.renk,a.poz),R=e.surum()),e&&pe===o&&e.renkler(o.renk,o.poz),x(r,a,pe,Z,w,A?vn.dar:1,g.kesik,g.kesik?u:null,g.kayma&&!v),k=Z,O=g.hedef?v?Ue(se(v.sol).zemin,se(v.sag).zemin,v.t):se(g.hedef).zemin:N.dunya.kavis.y,k===1&&(B=!0,g.hedef?v?v.sira.set(a.sira):(b=g.hedef,m.set(a.sira)):(r.set(pe.poz),L=pe.poz,v=null,be("ana")),g=null,J=X+vn.siraAra)}else if(v){be("vitrin");let w=ve(Se,1);Ye(w,v.sira),k=v.t,U=k<.5?v.sol.ad:v.sag.ad,B=k===0||k===1,O=Ue(se(v.sol).zemin,se(v.sag).zemin,k)}else b?(ge(b,Se,1),Ye(b,m),O=se(b).zemin):(r.set(n()),O=N.dunya.kavis.y);return E&&Xf(c,r,f,Se),qf(f,r),E=!0,r}function xt(oe,Se=null,C=1){let w=Y(oe),Z=Se?Y(Se):null;Z&&(w.s=1),Z&&(Z.s=1),_=g=v=b=V=null,Z?I={sol:w,sag:Z,t:Ne(C)}:(I=null,b=w,m.set(w.sira)),U=Z&&C>=.5?Z.ad:w.ad,k=I?.t??1,B=!Se||k===0||k===1,be("vitrin")}function Mt(){return(v?v.t<.5?v.sol:v.sag:g?.hedef??b??I?.sol)?.oynatici}function kt(oe){Mt()?.cevir(oe)}function j(oe){return Mt()?.ustunde(oe)??!1}function Ve(){return _?{kip:"vitrin",ad:_.hedef?.ad??null,t:0,bitti:!1}:v&&!g?{kip:"vitrin",ad:v.t<.5?v.sol.ad:v.sag.ad,t:v.t,bitti:v.t===0||v.t===1}:{kip:M,ad:U,t:k,bitti:B&&!V}}let rt={yer:null,r:0,guc:0};function et(oe,Se){let C=oe?.oynatici.isik;return!C||Se<=0?null:(rt.yer=C.yer,rt.r=C.r,rt.guc=C.guc*Se,rt)}function Ae(){let[oe,Se]=vn.isik,C=v??I,w=C?.t??k,Z=1-$e(oe[0],oe[1],w),pe=$e(Se[0],Se[1],w);return C?et(C.sol,Z)??et(C.sag,pe):g?et(g.giden,Z)??et(g.hedef,pe):et(b,1)}return{arayuz:{hazirla:ue,goster:Ee,ikili:je,ana:Ie,durum:Ve},kare:Ze,olc:W,aninda:xt,ustunde:j,cevir:kt,isik:Ae,kip:()=>M,zemin:()=>O}}function Qf(){let n=N.kalite,e=new Float64Array(n.pencere),t=new Float64Array(n.pencere),i=new Float64Array(1+Math.ceil((n.max-n.min)/n.adim)),s=new Float64Array(i.length).fill(n.tavanSure),r=0,a=0,o=0,l=0,c=n.tabanMax,u=0,f=0,h=0,d=n.isinma,m=0,x=!1,p=0,y=0,S={oncekiDpr:0,oncekiMs:0,toplam:0,adet:0,olcumBasi:0,oncekiSure:0};function A(){d=h+n.isinma,r=a=o=l=u=f=p=S.oncekiDpr=0,x=!1,e.fill(0)}function b(v,_){if(v<=0||(h+=v,h<d))return _;let g=Math.min(v*1e3,n.uzunKare),M=e.length;if(a+=g-e[l],e[l]=g,l=(l+1)%M,o=Math.min(M,o+1),r=a/o,S.oncekiDpr&&h>=S.olcumBasi&&(S.toplam+=g,S.adet++),o<M)return _;if(!l){t.set(e),t.sort();let E=t[Math.ceil(M*n.yuzdelik)-1];c=x?E:Math.min(n.tabanMax,E)}if(u=r>c*n.dusurOran?u+v:0,f=r<c*n.yukseltOran?f+v:0,h<m)return _;if(S.oncekiDpr){let E=S.oncekiDpr,H=S.toplam/S.adet,O=Math.ceil((E-n.min)/n.adim),z=H>S.oncekiMs*n.denemePay;if(S.oncekiDpr=0,z)return x=!0,p=h+n.tavanSure,y=E,i[O]=0,s[O]=S.oncekiSure,u=f=0,m=h+n.bekleme,E}let U=u>=n.dusurSure&&(h>=p||_>y),k=Ne(_+(U?-n.adim:f>=n.yukseltSure?n.adim:0),n.min,n.max),B=Math.ceil((k-n.min)/n.adim);if(k===_||k>_&&h<i[B])return _;if(k<_){let E=Math.ceil((_-n.min)/n.adim);S.oncekiSure=s[E],i[E]=h+S.oncekiSure,s[E]=Math.min(n.tavanSureMax,2*S.oncekiSure),S.oncekiDpr=_,S.oncekiMs=r,S.toplam=S.adet=0,S.olcumBasi=h+n.denemeBos}return u=f=0,m=h+n.bekleme,k}return{olc:b,sifirla:A,ortalama:()=>r}}function jf(n,e,t,i){let{dokuRect:s,koseAlt:r,koseUst:a,koseDerinlik:o,renkOn:l,renkArka:c,renkYan:u,gorunum:f}=t;for(let h=0,d=0,m=0;h<n.length;h+=q.adim,d+=16,m+=4){let x=n[h+q.q],p=n[h+q.q+1],y=n[h+q.q+2],S=n[h+q.q+3],A=2*x*x,b=2*x*p,v=2*x*y,_=2*p*p,g=2*p*y,M=2*y*y,U=2*S*x,k=2*S*p,B=2*S*y,E=Math.max(1e-6,n[h+q.s]),H=Math.max(1e-6,n[h+q.s+1]),O=Math.max(1e-6,n[h+q.s+2]);if(e[d]=(1-_-M)*E,e[d+1]=(b+B)*E,e[d+2]=(v-k)*E,e[d+4]=(b-B)*H,e[d+5]=(1-A-M)*H,e[d+6]=(g+U)*H,e[d+8]=(v+k)*O,e[d+9]=(g-U)*O,e[d+10]=(1-A-_)*O,e[d+12]=n[h],e[d+13]=n[h+1],e[d+14]=n[h+2],e[d+15]=1,!!i){for(let z=0;z<4;z++)s[m+z]=n[h+q.uv+z],r[m+z]=n[h+q.k+z],a[m+z]=n[h+q.k+4+z],o[m+z]=n[h+q.kz+z];for(let z=0;z<3;z++)l[m+z]=n[h+q.on+z],c[m+z]=n[h+q.arka+z],u[m+z]=n[h+q.yan+z],f[m+z]=n[h+q.d1+z];f[m+3]=Math.floor(Math.fround(n[h+q.metal]*10))+n[h+q.r]*.99,l[m+3]=n[h+q.kx],c[m+3]=n[h+q.ky],u[m+3]=n[h+q.e]}}}function ep(){let n=new Map,e=!1;function t(){e||!n.size||(e=!0,requestAnimationFrame(()=>{let r=()=>{let[a,o]=n.entries().next().value;n.delete(a);try{o()}finally{e=!1,t()}};globalThis.requestIdleCallback?requestIdleCallback(r,{timeout:N.bosZamanSiniri}):setTimeout(r)}))}function i(r){if(!n.has(r)||n.keys().next().value===r)return;let a=n.get(r);n.delete(r);let o=[...n];n.clear(),n.set(r,a);for(let[l,c]of o)n.set(l,c)}function s(r,a,o=!1){n.set(r,a),o&&i(r),t()}return{ekle:s,oneAl:i}}function Sv(n,e,t,i){n.aspect=e/t,i>t?n.setViewOffset(e,t,0,0,e,i):n.clearViewOffset()}function Mv(n,e,t,i){return-n/e*t*i}function bv(n,e,t,i,s,r,a){if(n.position.set(i,s+a,r),n.lookAt(0,a,0),n.updateMatrixWorld(),n.projectionMatrix.copy(e),a){let o=n.matrixWorldInverse.elements,l=t.elements;for(let c=0;c<3;c++)for(let u=0;u<3;u++)l[c*4+u]=+(u===c)+Mv(a,r,o[4+u],o[8+c]);n.projectionMatrix.multiply(t)}n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}function wv(){let n=2,e=2,t=-1/0;return(i,s,r,a)=>(s&&(r!==n||a!==e)&&(n=r,e=a,t=i),1-$e(...N.isaretci.dinlen,i-t))}var Av={dokuRect:4,koseAlt:4,koseUst:4,koseDerinlik:4,renkOn:4,renkArka:4,renkYan:4,gorunum:4},ba=Array.from({length:N.doku.yuvaAdedi},(n,e)=>"parcaDoku"+(e+1));function Ev(){let n=[],e=[],t=[],i=[0,1,2],s=[-1,1],r=(l,c)=>[l,l.map((u,f)=>f===c?0:u)];function a(l,c){let u=([p,y])=>new ne(p[0]*.5-y[0]*.125,p[1]*.5-y[1]*.125,p[2]*.5-y[2]*.125),f=u(l[0]),h=u(l[1]),d=u(l[2]),m=new ne(...c).normalize();h.sub(f).cross(d.sub(f)).dot(m)<0&&l.reverse();let x=l.length===4?[0,1,2,0,2,3]:[0,1,2];for(let p of x){let[y,S]=l[p];n.push(y[0]*.5,y[1]*.5,y[2]*.5),t.push(...S),e.push(m.x,m.y,m.z)}}for(let l of i)for(let c of s){let u=(l+1)%3,f=(l+2)%3,h=[0,0,0];h[l]=c,a([[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,m])=>{let x=h.slice();return x[u]=d,x[f]=m,r(x,l)}),h)}for(let l of i)for(let c of s)for(let u of s){let f=(l+1)%3,h=(l+2)%3,d=[0,0,0];d[f]=c,d[h]=u;let m=d.slice(),x=d.slice();m[l]=-1,x[l]=1,a([r(m,f),r(x,f),r(x,h),r(m,h)],d)}for(let l of s)for(let c of s)for(let u of s){let f=[l,c,u];a(i.map(h=>r(f,h)),f)}let o=new Gn;return o.setAttribute("position",new yn(new Float32Array(n),3)),o.setAttribute("normal",new yn(new Float32Array(e),3)),o.setAttribute("pahYonu",new yn(new Float32Array(t),3)),o}var Tv=`
attribute vec3 pahYonu;
attribute vec4 koseAlt, koseUst, koseDerinlik, gorunum;
uniform vec2 parcaAyar;
vec3 parcaBoyu() {
  return vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
}
float birlesikYuz() {
  bool dokusuz = gorunum.x == 0.0 && gorunum.y == 0.0;
  bool ekran = gorunum.x == 1.0 || gorunum.x >= 4.0;
  return ekran || dokusuz ? gorunum.z : 0.0;
}
vec3 parcaSekli(vec3 boy) {
  float tel = birlesikYuz();
  float pah = parcaAyar.x * (1.0 - tel);
  vec3 p = position;
  p -= pahYonu * min(vec3(0.45), vec3(pah) / max(boy, vec3(0.00001)));
  vec2 f = p.xy + 0.5;
  p.xy += mix(mix(koseAlt.xy,koseAlt.zw,f.x),mix(koseUst.xy,koseUst.zw,f.x),f.y);
  float duz = step(0.5,abs(normal.z));
  p.xy *= 1.0 + parcaAyar.y * tel * duz;
  p.z *= 1.0 - 0.06 * tel * (1.0 - duz);
  p.z += mix(mix(koseDerinlik.x,koseDerinlik.y,f.x),mix(koseDerinlik.z,koseDerinlik.w,f.x),f.y);
  return p;
}
`,Cv=`
attribute vec4 dokuRect, renkOn, renkArka, renkYan;
varying vec2 parcaUV, parcaYer;
flat varying vec3 parcaRenk;
flat varying vec4 parcaYuz;
flat varying float panoIsima, nesneIsima;
flat varying vec3 parcaDerz;
`,Rv=`
flat varying vec3 parcaRenk;
flat varying vec4 parcaYuz;
flat varying float panoIsima, nesneIsima;
flat varying vec3 parcaDerz;
varying vec2 parcaUV, parcaYer;
uniform sampler2D ${ba.join(", ")};
uniform float dokuHazir[${ba.length}];
uniform vec2 derzAyar;
uniform vec3 ekranAyar;
vec3 parcaDoku(float yuva) {
  float keskinlik = yuva == 3.0 ? 1.0 : ekranAyar.y;
  vec2 dx = dFdx(parcaUV) * keskinlik, dy = dFdy(parcaUV) * keskinlik;
  vec3 sonuc = parcaRenk;
  ${ba.map((n,e)=>`if (yuva == ${e+1}.0 && dokuHazir[${e}] > 0.0) sonuc = mix(parcaRenk,textureGrad(${n},parcaUV,dx,dy).rgb,dokuHazir[${e}]);`).join(`
  else `)}
  return sonuc;
}
`;function Pn(n,e,t){if(n.split(e).length!==2)throw new Error(`Shader hedefi bir kez bulunmal\u0131: ${e}`);return n.replace(e,t)}function tp(n,e,t=!1){Object.assign(n.uniforms,e);let i="#include <common>",s="#include <begin_vertex>";n.vertexShader=Pn(n.vertexShader,i,`${i}
${Tv}${t?"":Cv}`);let r="vec3 transformed = parcaSekli(parcaBoyu());";if(t){n.vertexShader=Pn(n.vertexShader,s,r);return}n.vertexShader=Pn(n.vertexShader,"#include <beginnormal_vertex>",`
    #include <beginnormal_vertex>
    bool on = normal.z > 0.99, arka = normal.z < -0.99;
    if (on || arka) objectNormal = normalize(vec3(renkOn.w*position.x,renkArka.w*position.y,normal.z));
    objectNormal *= parcaBoyu();
  `),n.vertexShader=Pn(n.vertexShader,s,`${r}
    parcaYer = position.xy + 0.5;
    vec2 uvParca = clamp(transformed.xy + 0.5, 0.0, 1.0);
    if (arka) uvParca.x = 1.0 - uvParca.x;
    parcaUV = dokuRect.xy + uvParca*dokuRect.zw;
    float yuva = on ? gorunum.x : (arka ? gorunum.y : 0.0);
    bool dokusuz = gorunum.x == 0.0 && gorunum.y == 0.0;
    parcaDerz = dokusuz && (on || arka) ? dokuRect.xyz : vec3(0.0);
    parcaYuz = vec4(yuva,gorunum.z,gorunum.w,yuva > 0.0 ? max(0.0,renkYan.a) : 0.0);
    panoIsima = arka && dokusuz ? max(0.0,renkYan.a) : 0.0;
    nesneIsima = max(0.0,-renkYan.a);
    parcaRenk = on ? renkOn.rgb : (arka ? renkArka.rgb : renkYan.rgb);
  `),n.fragmentShader=Pn(n.fragmentShader,i,`${i}
${Rv}`),n.fragmentShader=Pn(n.fragmentShader,"#include <map_fragment>",`
    vec3 piksel = parcaDoku(parcaYuz.x);
    float isima = parcaYuz.y * (parcaYuz.w + panoIsima);
    diffuseColor.rgb = mix(parcaRenk,piksel,parcaYuz.y);
    diffuseColor.rgb *= mix(1.0,ekranAyar.x,parcaYuz.y*step(0.001,parcaYuz.w));
    vec2 kenar = min(parcaYer,1.0-parcaYer)/max(fwidth(parcaYer),vec2(0.00001));
    vec2 cizgi = (1.0-smoothstep(vec2(derzAyar.x),vec2(derzAyar.y),kenar))*parcaDerz.yz;
    float derz = 1.0-parcaDerz.x*max(cizgi.x,cizgi.y)*parcaYuz.y;
    diffuseColor.rgb *= derz;
    isima *= derz;
  `),n.fragmentShader=Pn(n.fragmentShader,"#include <roughnessmap_fragment>","float roughnessFactor = fract(parcaYuz.z)/0.99;"),n.fragmentShader=Pn(n.fragmentShader,"#include <metalnessmap_fragment>","float metalnessFactor = floor(parcaYuz.z)*0.1;"),n.fragmentShader=Pn(n.fragmentShader,"#include <emissivemap_fragment>",`
    vec3 bakis = normalize(vViewPosition);
    float sicak = step(1.001,nesneIsima)*smoothstep(0.25,0.95,abs(dot(normal,bakis)));
    totalEmissiveRadiance += piksel * isima + mix(parcaRenk,vec3(1.0,0.93,0.78),sicak) * min(nesneIsima,1.0) * derz;
    if (parcaYuz.x == 0.0 && parcaYuz.z < ${N.nesne.camPuruz}) {
      vec3 yansi = reflect(-bakis,normal);
      float yer = fract((yansi.x*0.86+yansi.y*0.5)/${N.nesne.camYansima.aralik});
      float serit = smoothstep(0.20,0.22,yer)*(1.0-smoothstep(0.22,0.66,yer))+0.35*smoothstep(0.11,0.125,yer)*(1.0-smoothstep(0.145,0.16,yer));
      totalEmissiveRadiance += vec3(0.62,0.78,1.0)*${N.nesne.camYansima.gok}+serit*${N.nesne.camYansima.serit};
    }
  `),n.fragmentShader=Pn(n.fragmentShader,"#include <lights_physical_fragment>",`
    #include <lights_physical_fragment>
    float cam = parcaYuz.x == 1.0 || (parcaYuz.x >= 5.0 && parcaYuz.w > 0.0) ? parcaYuz.y : 0.0;
    material.specularColor = mix(material.specularColor,vec3(ekranAyar.z),cam);
    material.specularColorBlended = mix(material.specularColorBlended,vec3(ekranAyar.z),cam);
  `)}function kv(n,e){Object.assign(n.uniforms,e),n.vertexShader=Pn(n.vertexShader,"#include <common>",`#include <common>
varying float kavisZ;`),n.vertexShader=Pn(n.vertexShader,"#include <worldpos_vertex>",`#include <worldpos_vertex>
kavisZ = (modelMatrix * vec4(transformed, 1.0)).z;`);let t="#include <shadowmask_pars_fragment>";n.fragmentShader=Pn(n.fragmentShader,t,`
    varying float kavisZ;
    uniform vec4 kavisGolge;
    uniform vec3 kavisMenzil;
    uniform int kavisOrnek;
    uniform vec4 golgeKutu;
    float kavisGolgeOku(float r) {
      float golge = 0.0;
      #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
        vec3 p = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
        float bias = directionalLightShadows[0].shadowBias;
        #ifdef USE_REVERSED_DEPTH_BUFFER
          p.z -= bias;
        #else
          p.z += bias;
        #endif
        vec4 uzak = vec4(golgeKutu.xy-p.xy,p.xy-golgeKutu.zw);
        if (receiveShadow && max(max(uzak.x,uzak.y),max(uzak.z,uzak.w)) <= r && all(greaterThanEqual(p.xy,vec2(0.0))) && all(lessThanEqual(p.xy,vec2(1.0))) && p.z <= 1.0) {
          float phi = interleavedGradientNoise(gl_FragCoord.xy) * PI2;
          for (int i = 0; i < kavisOrnek; i++) {
            vec2 d = vogelDiskSample(i,kavisOrnek,phi) * r;
            golge += 1.0 - texture(directionalShadowMap[0],vec3(p.xy+d,p.z));
          }
          golge /= float(kavisOrnek);
        }
      #endif
      return golge;
    }
  `),n.fragmentShader=Pn(n.fragmentShader,"opacity * ( 1.0 - getShadowMask() )",`
    mix(kavisGolge.z,kavisGolge.w,smoothstep(kavisMenzil.y,kavisMenzil.x,-kavisZ)) *
    kavisGolgeOku(mix(kavisGolge.x,kavisGolge.y,smoothstep(kavisMenzil.y,kavisMenzil.x,-kavisZ))*kavisMenzil.z)
  `)}function np(){let n=N.dunya.kavis,e=[],t=[];function i(r,a){e.push(-n.x,r,a,n.x,r,a)}i(n.y,n.on);for(let r=0;r<=n.adim;r++){let a=r/n.adim*Math.PI/2;i(n.y+n.r*(1-Math.cos(a)),n.z+n.r*(1-Math.sin(a)))}i(n.ust,n.z);for(let r=0;r<e.length/3-2;r+=2)t.push(r,r+1,r+2,r+1,r+3,r+2);let s=new Gn;return s.setAttribute("position",new yn(new Float32Array(e),3)),s.setIndex(t),s.computeVertexNormals(),s}function ip(){let n=N.vazo.uc,e=new Ci;for(let[t,i]of[[n.govdeProfil,n.govde],[n.pirincProfil,n.pirinc]]){let s=new Wr(t.map(o=>new Qe(o[0],o[1])),n.dilim),r=new Qs({color:i,metalness:n.metal,roughness:n.roughness}),a=new nn(s,r);a.castShadow=!0,e.add(a)}return e.visible=!1,e}function Iv(){let n=new Wn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{guc:{value:0}},vertexShader:"varying vec2 yer; void main() { yer = position.xy*2.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 yer; uniform float guc;
      void main() {
        float r = length(yer), sonum = pow(max(0.0,1.0-r),2.2);
        gl_FragColor = vec4(mix(vec3(1.0,0.80,0.42),vec3(1.0,0.96,0.84),pow(sonum,0.7)),sonum*guc);
      }`}),e=new nn(new Ji(1,1),n);return e.renderOrder=3,e.visible=!1,e}function sp(n){let e=new or(n),t=new Js,i=N.dunya,s=i.studyo,{oda:[r,a,o]}=s,l=(f,h=di)=>new $s({color:new at().setScalar(f),side:h,toneMapped:!1}),c=new nn(new Zi(s.kenar,s.kenar,s.kenar),[l(a,zt),l(a,zt),l(r,zt),l(o,zt),l(a,zt),l(a,zt)]);t.add(c);for(let[f,h,d,m]of s.levhalar){let x=new nn(new Ji(h,d),l(m));x.position.fromArray(f),x.lookAt(0,0,0),t.add(x)}let u=e.fromScene(t,i.ortamBulanikligi);for(let f of t.children)f.geometry.dispose(),Array.isArray(f.material)?f.material.forEach(h=>h.dispose()):f.material.dispose();return e.dispose(),u}function rp(n,e,t){let i=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!i)return null;let s=new Tl({canvas:n,context:i,alpha:!0});s.outputColorSpace=gn,s.toneMapping=jr,s.shadowMap.enabled=!0,s.shadowMap.type=ms,s.setClearColor(0,0);let r=new Js,a=new wn,o=Ul(),l=new Qe,c=new Qe,u=new Qe,f=new Qr,h=new ht,d=new ht,m=wv(),x=new tr,p=new tr,y=new Zr;x.castShadow=!0;let S=new Xr({depthWrite:!1});S.toneMapped=!1;let A=new nn(np(),S),b={kavisGolge:{value:new bt},kavisMenzil:{value:new ne},kavisOrnek:{value:0},golgeKutu:{value:new bt(0,0,1,1)}};S.onBeforeCompile=$=>kv($,b),A.receiveShadow=!0;let v=ip(),_=sp(s);r.environment=_.texture,r.add(x,p,y,A,v);let g={parcaAyar:{value:new Qe},ekranAyar:{value:new ne},derzAyar:{value:new Qe(...N.parca.derz)},dokuHazir:{value:new Float32Array(ba.length)},...Object.fromEntries(ba.map($=>[$,{value:null}]))},M={parcaAyar:g.parcaAyar},U=Ev(),k={},B={};for(let[$,G]of Object.entries(Av))k[$]=new ps(new Float32Array(N.adet*G),G).setUsage(Sl),U.setAttribute($,k[$]),B[$]=k[$].array;let E=new Qs,H=new js({depthPacking:ru});E.onBeforeCompile=$=>tp($,g),H.onBeforeCompile=$=>tp($,M,!0);let O=new Br(U,E,N.adet);O.customDepthMaterial=H,O.castShadow=O.receiveShadow=!0,O.frustumCulled=!1,O.instanceMatrix.setUsage(Sl),r.add(O);let z=Iv();r.add(z);let X=!0,F=!1,R=0;s.debug.onShaderError=($,G,te,P)=>{console.error("WebGL shader derlenemedi.",$.getProgramInfoLog(G),$.getShaderInfoLog(te),$.getShaderInfoLog(P)),X=!1,e(!1)};let D=ep(),I=new Yr,L=new Map,V=Math.min(N.dunya.anisotropy,s.capabilities.getMaxAnisotropy()),J=Yf(($,G,te)=>{let P=L.has($);if(L.set($,{teslim:G,basarisiz:te}),P)return;let K=re=>{let de=L.get($);L.delete($),console.warn("Par\xE7a dokusu y\xFCklenemedi.",$,re),de.basarisiz()},ee=re=>D.ekle("gpu:"+$,()=>{re.colorSpace=gn,re.minFilter=Li,re.anisotropy=V;try{X&&s.initTexture(re)}catch(xe){re.dispose(),K(xe);return}let de=L.get($);L.delete($),de.teslim(re)});D.ekle("doku:"+$,()=>{if(!globalThis.createImageBitmap){I.load($,ee,void 0,K);return}fetch($).then(re=>{if(!re.ok)throw new Error("Doku al\u0131namad\u0131: "+re.status);return re.blob()}).then(re=>createImageBitmap(re,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(re=>{let de=new ln(re);de.flipY=!1,de.userData.tersBitmap=!0,de.needsUpdate=!0,de.addEventListener("dispose",()=>re.close()),ee(de)}).catch(K)})},($,G)=>{g["parcaDoku"+$].value=G},Kf);J.oneAl=$=>{D.oneAl("doku:"+$),D.oneAl("gpu:"+$)},J.iste(N.dokular[0]),J.iste(N.dokular[1]);let W=Object.values(k),Y=new ne,se=Qf(),le=new at,ie=new at(16777215),ge=new Float64Array(4),be=0,ue=0,Te=0,Ee=1,Ie=1,je=0,ve=!1,Pe=1,Oe=-1/0,Ye=0,Ze="",xt=-1,Mt=-1,kt=-1/0,j,Ve=!1,rt=!1,et={isin:f,ray:null,nx:0,ny:0,surukleX:0,surukleY:0,hareket:1},Ae=$f({anaPozu:C,doku:J,degisti:t,beklet:D.ekle,anaEv:$=>o.siralar()[$]?.ev}),Xe=0,oe=null,Se;function C(){if(Ve)return o.cikti;let{ad:$,hedef:G,m:te,t:P,bekleme:K,acilis:ee,tau:re,etkilesimDt:de,aninda:xe,yaw:ke,pitch:ae,yenileme:Ce}=j;if(o.hesapla($,G,te,P,de,K,re,ee,ve&&($!=="pano"||et.diri===1)?f:null,Pe,ke+u.x,ae+u.y,et.hareket,xe),Ce<1)for(let Me=0;Me<o.cikti.length;Me+=q.adim)for(let _e=0;_e<3;_e++)o.cikti[Me+q.s+_e]*=Ce;return Ve=!0,o.cikti}function w(){let $=N.dunya,G=$.golge;s.toneMappingExposure=$.pozlama,r.environmentIntensity=$.ortam,x.position.fromArray($.ana),p.position.fromArray($.kenar),x.intensity=$.anaGuc,p.intensity=$.kenarGuc,y.intensity=$.yarimkure,x.shadow.radius=G.yayilma,x.shadow.bias=G.bias,x.shadow.normalBias=G.normalBias;let te=x.shadow.camera;te.left=te.bottom=-G.yariAlan,te.right=te.top=G.yariAlan,te.far=G.uzak,te.updateProjectionMatrix(),b.kavisGolge.value.set(...G.disk,...G.opaklik),b.kavisMenzil.value.set(-G.derinlik[1],-G.derinlik[0],1/(2*G.yariAlan)),b.kavisOrnek.value=G.ornek,g.parcaAyar.value.set(N.parca.pah,N.telefon.bindirme),g.ekranAyar.value.set(N.parca.ekranYayinik,N.telefon.dokuKeskinlik,N.telefon.cam)}function Z($,G,te,P=G){let K=N.kalite;be||(Ie=Ne(Math.max(K.bas,te),K.min,K.max)),be=Math.max(1,$),ue=Math.max(1,G),Te=Math.max(ue,P),Ee=be/ue,o.olc(Ee),Ae.olc(Ee,ue),a.fov=N.dunya.fov,je=N.dunya.gorunenYukseklik/(2*Math.tan(Math.PI*a.fov/360)),a.near=N.dunya.yakin,a.far=N.dunya.uzak,Sv(a,be,ue,Te),h.copy(a.projectionMatrix);let ee=Ee<N.darOran?N.dunya.golge.mobilHarita:N.dunya.golge.harita;x.shadow.mapSize.x!==ee&&(x.shadow.mapSize.setScalar(ee),x.shadow.map?.dispose(),x.shadow.map=null),X&&s.setDrawingBufferSize(be,Te,Ie),Ze=""}function pe(){if(Ze="",o.olc(Ee,!0),w(),!!X){_.dispose(),_=sp(s),r.environment=_.texture,A.geometry.dispose(),A.geometry=np();for(let $ of v.children)$.geometry.dispose(),$.material.dispose();r.remove(v),v=ip(),r.add(v)}}function ye($,G,te,P){c.set($/be*2-1,1-G/Te*2),ve=te,Pe=P||Pe}function we(){let[$,G]=ga(Ee<N.darOran),te=o.pano,P=N.pano.adim,K=$*P/2,ee=G*P/2;ge[0]=ge[1]=1/0,ge[2]=ge[3]=-1/0;for(let re=0;re<4;re++){Y.set(re&1?K:-K,re&2?ee:-ee,0).multiplyScalar(te.s).applyQuaternion(te.q).add(te.konum).project(a);let de=(Y.x+1)*be/2,xe=(1-Y.y)*Te/2;ge[0]=Math.min(ge[0],de),ge[1]=Math.min(ge[1],xe),ge[2]=Math.max(ge[2],de),ge[3]=Math.max(ge[3],xe)}return ge}function Re($){let G=x.shadow.matrix.elements,te=N.dunya.golge.pay/(2*N.dunya.golge.yariAlan),P=1/0,K=1/0,ee=-1/0,re=-1/0,de=(xe,ke,ae)=>{let Ce=G[0]*xe+G[4]*ke+G[8]*ae+G[12],Me=G[1]*xe+G[5]*ke+G[9]*ae+G[13];Ce<P&&(P=Ce),Ce>ee&&(ee=Ce),Me<K&&(K=Me),Me>re&&(re=Me)};for(let xe=0;xe<$.length;xe+=q.adim)de($[xe],$[xe+1],$[xe+2]);if(v.visible){let{x:xe,y:ke,z:ae}=v.position,[Ce,Me]=N.vazo.uc.golgePay;de(xe,ke+Me,ae),de(xe-Ce,ke,ae),de(xe+Ce,ke,ae)}b.golgeKutu.value.set(P-te,K-te,ee+te,re+te)}function fe($){let{ad:G,m:te,t:P,dt:K,palet:ee,yaw:re,pitch:de,azHareket:xe,acilis:ke,etkilesimDt:ae,aninda:Ce}=$;if(!X)return;let Me=se.olc(K,Ie);Ie!==Me&&(Ie=Me,s.setDrawingBufferSize(be,Te,Ie)),R+=ae,J.zaman(R,g.dokuHazir.value),j=$,Ve=!1;let _e=xe?N.isaretci.azHareket:1,Fe=N.dunya,it=Ce?1:1-Math.exp(-ae/Fe.kameraSure),At=Fe.kameraSiniri*_e,Vt=N.isaretci.yat,gt=ve?Ne(c.x,-1,1):0,Et=ve?Ne(c.y,-1,1):0;l.x=Ue(l.x,gt*At,it),l.y=Ue(l.y,Et*At,it),u.x=Ue(u.x,gt*Vt[0]*_e,it),u.y=Ue(u.y,Et*Vt[1]*_e,it);let qe=Ee<N.darOran?A.position.y*Fe.darGoz:0;bv(a,h,d,l.x,l.y,je,qe),ve&&f.setFromCamera(c,a),et.ray=ve?f.ray:null,et.nx=gt,et.ny=Et,et.diri=m(R,ve,c.x,c.y),et.surukleX=re,et.surukleY=de,et.hareket=_e,(G==="hali"||$.hedef==="hali"&&te>N.iplik.dinlenme)&&(J.iste(N.dokular[2]),J.oneAl(N.dokular[2])),G==="telefon"&&!rt&&(J.oneAl(N.dokular[1]),J.oneAl(N.dokular[0]));let ot=Ae.kare(R,ae,et),Tt=Ae.kip()==="vitrin",Ht=Tt?Ae.isik():null;if(z.visible=!!Ht,Ht&&(z.position.copy(Ht.yer),z.quaternion.copy(a.quaternion),z.scale.setScalar(Ht.r*2),z.material.uniforms.guc.value=Ht.guc*N.nesne.ampul.guc),Tt&&Xe){oe??=R;let on=Ne((R-oe)/Xe);on===1?Xe=0:(Se??=yr(ot).reverse(),ot=o.seritten(ot,Se,on,P))}Tt&&!rt&&(kt=R,Ye=v.position.y);let zn=Ae.zemin()-Fe.kavis.y;A.position.y=Ue(A.position.y,zn,Ce?1:-Math.expm1(-ae/N.donusum.zeminSure));let Gt=N.vazo.uc,Lt=N.iplik,jt=o.yol.yol;v.scale.setScalar(Ee<N.darOran?Gt.darOlcek:1),Tt?(v.visible=v.visible&&R-kt<N.donusum.ucSure,v.visible&&(v.position.y=Ye+$e(0,N.donusum.ucSure,R-kt)*Gt.kaybolma)):G==="telefon"&&te>Lt.dinlenme+Lt.salinim&&te<1&&ke===1?(v.position.fromArray(jt.tablo,jt.tablo.length-3),Ye=v.position.y,v.position.y+=(1-$e(Lt.dinlenme,Gt.giris,te))*Gt.kaybolma,Oe=P,v.visible=!0):G==="vazo"&&P>=Oe&&P-Oe<Gt.cikis?(v.position.y=Ye+$e(0,Gt.cikis,P-Oe)*Gt.kaybolma,v.visible=!0):v.visible=!1;let Wt=!F;if(Wt){v.visible=!0,v.position.set(0,Gt.isinY,0);for(let on of v.children)on.frustumCulled=!1}let Mn=Tt||rt||Ze!==G||xt!==te||Mt!==ke;if(rt=Tt,jf(ot,O.instanceMatrix.array,B,Mn),Re(ot),O.instanceMatrix.needsUpdate=!0,Mn){Ze=G,xt=te,Mt=ke;for(let on=0;on<W.length;on++)W[on].needsUpdate=!0}S.color.fromArray(ee[2]),p.color.copy(le.fromArray(ee[1])).lerp(ie,1-Fe.kenarTon);try{s.render(r,a)}finally{if(Wt){v.visible=!1;for(let on of v.children)on.frustumCulled=!0}}F=!0}return n.addEventListener("webglcontextlost",$=>{$.preventDefault(),X=!1,e(!1)}),n.addEventListener("webglcontextrestored",()=>{try{X=!0,pe(),Z(be,ue,Ie,Te),e(!0)}catch($){X=!1,e(!1),console.error("WebGL ba\u011Flam\u0131 yeniden kurulamad\u0131.",$)}}),w(),s.compile(r,a),{boyut:Z,yenile:pe,isaretci:ye,ciz:fe,panoKutusu:we,panoYeri:o.panoYeri,telefonYeri:o.telefonYeri,yaz:o.yaz,vitrin:Ae.arayuz,acilis($){Xe=$,oe=null,Se=null},isin($){for(let G of N.dokular)J.iste(G);Ae.arayuz.hazirla($,!1)},deneme:Ae.aninda,kaliteSifirla:se.sifirla,carkTik:()=>Ae.cevir(N.nesne.cark.tik),carkSurukle:$=>Ae.cevir($*N.nesne.cark.surukleme),telefonHazir:()=>J.hazir(1)&&J.hazir(2),ustunde:()=>!X||!F||!ve?!1:(f.setFromCamera(c,a),Ae.kip()==="vitrin"?Ae.ustunde(f.ray):o.ustunde(f)),nesnede:()=>X&&(Ae.kip()==="vitrin"?ve&&Ae.ustunde(f.ray):o.nesnede()),durum:()=>({ortalamaKareMs:se.ortalama(),pikselOrani:Ie,cagri:s.info.render.calls,ucgen:s.info.render.triangles,dokuSayisi:J.adet(),hazir:X})}}function dt(n,e){let t=n.querySelector(e);if(!t)throw new Error(`Sayfada gerekli \xF6\u011Fe bulunamad\u0131: ${e}`);return t}var un=N.sayfa,Pv=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function Lv(n,e,t){let i=Math.floor(n),s=n-i,r=un.otur;if(t(i)&&i+1<e)return s<=un.zamanli.oturBas||s>=1-un.zamanli.giris?null:i+1+un.dinlenmeBas;let a=t(i);return s<=(a?un.zamanli.cikis:r.bas)||s>=r.son?null:s<r.esik?i+un.dinlenmeSon:Math.min(i+1+un.dinlenmeSon,e)}function Gl(n,e,{odak:t=()=>!1,zamanli:i=()=>!1}={}){let s=[...n.querySelectorAll("[data-sahne]")];if(!s.length)throw new Error("Sayfada data-sahne ile i\u015Faretlenmi\u015F b\xF6l\xFCm bulunamad\u0131.");let r=s.map(R=>dt(R,".kap")),a=r.length-1,o=xa(),l=new AbortController,{signal:c}=l,{lenis:u}=e,f,h=-1,d=null,m,x,p,y=!1,S=!1,A=!0,b=(R,D)=>window.addEventListener(R,D,{signal:c,passive:!0,capture:!0});function v(){f=Pf(s.map(R=>R.offsetTop),s.map(R=>R.offsetHeight),r[0].offsetHeight,i)}function _(){return d??Lf(u.scroll,f,u.limit)}let g=R=>(i(R-1)?un.zamanli:un.metin).giris,M=R=>(i(R)?un.zamanli:un.metin).cikis;function U(R,D){let{tampon:I}=un.metin,L=Math.round(R),V=h>=0&&R>=h-g(h)-I&&R<=h+M(h)+I?h:R>=L-g(L)&&R<=L+M(L)?L:-1;V===h&&!D||(r[h]?.classList.remove("etkin","metin-oturdu"),h=V,!(h<0)&&(r[h].classList.toggle("metin-oturdu",D),r[h].classList.add("etkin")))}function k(){clearTimeout(p),y&&(y=!1,u.reset())}function B(){if(!e.canli||e.gecis||S||u.isTouching||e.surukleniyor)return;let R=un.otur,D=Lv(_(),a,i);if(D===null)return;let I=Cu(D,f,u.limit);y=!0,u.scrollTo(I,{lerp:0,duration:Ne(Math.abs(I-u.scroll)/R.hiz,...R.sure),easing:Pv,onComplete:()=>{y=!1}})}function E(){!e.canli||e.gecis||y||S||(clearTimeout(p),p=setTimeout(B,un.otur.bekleme))}function H(R,D=!0,I){k(),R=Ne(R,0,a);let L=Cu(R,f,u.limit);if(!D){d=null,u.scrollTo(L,I&&{onComplete:I});return}m=L,e.kaydir(L),d=o.deger=R,o.hiz=0,e.yenidenCiz()}let O=u.on("scroll",()=>{let R=u.scroll;d!==null&&Math.abs(R-m)>un.sonTolerans&&(d=null),R!==x&&(x=R,E())});for(let R of["wheel","touchstart","touchmove","pointerdown"])b(R,k);for(let R of["touchend","touchcancel","pointerup","pointercancel"])b(R,E);b("keydown",R=>{["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"," ","PageUp","PageDown","Home","End"].includes(R.key)&&k()}),n.addEventListener("focusin",R=>{if(!e.canli||e.gecis||!R.target.matches?.("a,button,textarea,input"))return;let D=r.indexOf(R.target.closest(".kap"));D>=0&&(D!==h||t(R.target))&&H(D===a?a:D+un.dinlenmeSon)},{signal:c});function z(R,D=!1){let I=_();return D||A?(o.deger=I,o.hiz=0,A=!1):_a(o,I,un.yay,R),Ne(o.deger,0,a)}function X(R,D=u.scroll){let I=f[R];return I?Ne((D-I.bekleme)/(I.bas-I.bekleme)):0}function F(R,D){let I=f[R];return Ue(I.bekleme,I.bas,D)}return{kaplar:r,olc:v,kare:z,metin:U,git:H,ilerleme:X,yeri:F,konum:_,oturmayiKes:k,kilitle(R){S=R,R&&k()},sil(){l.abort(),O(),k()}}}function Wl(n,e){n.classList.add("metin-giris"),e!=null&&n.style.setProperty("--gecikme",e+"ms")}var{listeBolum:wa,hizmetBolum:Bu,otur:Xl,zamanli:ap,renkler:Dv,dinlenmeBas:op,dinlenmeSon:Fv}=N.sayfa,ql=wa-1,Nv=N.sahneler.length-1;function Vu(n){return n<ql+Xl.esik?"ana":n<wa+Xl.esik?"liste":n<Bu+Xl.esik?"hizmet":"son"}var lp=n=>n>=ql&&n<=Bu,cp=n=>n>=wa-ap.giris&&n<=wa+ap.cikis,_r=n=>n<=ql?n:n<wa+Xl.esik?ql:Nv;function Hu({oran:n,boy:e}){let t=Xn(n,e,N.secki.genis),{dar:i}=N.secki;return n<N.darOran?Ol(t,e*(1-i.alt)-i.boy,e,t.zemin):t}function Gu({oran:n,boy:e}){if(n<N.darOran)return Xn(n,e);let{h:t,y:i,zemin:s}=N.hizmet.genis,{w:r,x:a}=Sa(N.hizmet.genis,N.dunya.gorunenYukseklik*n/2);return{w:r,h:t,x:-a,y:i,zemin:s}}var Ou=Object.keys(N.hizmet.renkler);function Uv(n){let e=Ne((n-Bu-op)/(Fv-op));return Ou[Math.min(Ou.length-1,Math.floor(e*Ou.length))]}function Yl(n,e,t){let i=Vu(n),s=_r(n);if(i==="liste"){let r=Pt["/is/"+e+"/"]??Pt["/is/"+N.secki.ilkIs+"/"];return{m:s,nesne:r.nesne,kutu:Hu(t),renk:r.renk}}if(i==="hizmet"){let r=Uv(n);return{m:s,nesne:r,kutu:Gu(t),renk:N.hizmet.renkler[r]}}return{m:s,nesne:N.sahneler[Math.floor(s)],renk:Dv[Math.round(s)]}}function Kl(n,e,{easing:t,opakligiOlc:i=!1}){let s;function r(){s&&(s.onfinish=null,s.cancel(),s=null)}function a(o,l=!1){let c=s||i?getComputedStyle(n).opacity:1;if(r(),l){o();return}let{kunyeCikis:u,kunyeGiris:f}=N.liste,h=s=n.animate([{opacity:c},{opacity:0}],{duration:u*e.hareket,easing:t,fill:"forwards"});h.onfinish=()=>{s===h&&(o(),r(),s=n.animate([{opacity:0},{opacity:1}],{duration:f*e.hareket,easing:t}))}}return{degistir:a,sil:r}}var Aa=n=>n.isScrolling==="smooth"?n.targetScroll:n.scroll;function Zl(n){let e=N.liste.nesne,t=-1,i=-1,s=0,r=0;function a(l){clearTimeout(s),s=0,t=i=l}function o(l,c){a(l),n(l,c)}return{iste(l){if(l===i)return;let c=performance.now();s||(r=c),clearTimeout(s),s=0,i=l,l!==t&&(s=setTimeout(o,Math.max(0,Math.min(e.bekle,r+e.enCok-c)),l))},uygula:o,isaretle:a,sil(){a(-1)}}}var{listeBolum:Ea,hizmetBolum:Wu,renkler:up}=N.sayfa,hp=N.gecis,zv=(n,e)=>Math.min(e-1,Math.floor(n*e));function dp(n,e,t,i){let s=new AbortController,{signal:r}=s,a=dt(n,".secki"),o=dt(n,".hizmetler"),l=[...a.querySelectorAll(".adlar a")],c=[...o.querySelectorAll(".hizmet")];if(!l.length||!c.length)throw new Error("Ana sayfada k\u0131sa liste veya hizmet gruplar\u0131 bo\u015F.");let u=l.map(L=>{let V=L.getAttribute("href"),J=Pt[V];if(!J)throw new Error("K\u0131sa listedeki i\u015Fin adresi bulunamad\u0131: "+V);return{...J,tur:dt(L,".tur").textContent,kisa:dt(L,".kisa").textContent}});for(let L of c){if(!N.hizmet.renkler[L.dataset.nesne])throw new Error("Hizmetin nesnesi tan\u0131ms\u0131z: "+L.dataset.nesne);[...L.querySelectorAll("li")].forEach((V,J)=>V.style.setProperty("--sira",J))}let f=dt(a,".kunye"),h=dt(f,".kunye-tur"),d=dt(f,".kunye-kisa"),m=Kl(f,e,{opakligiOlc:!0}),x=null,p=-1,y=-1,S=null,A,b,v,_=()=>(e.dar?hp.darNesne:hp.nesne)*e.hareket,g=()=>!e.gecis&&!e.deneme,M=(L,V,J)=>zv(t.ilerleme(L,J),V),U=()=>S??M(Ea,l.length,Aa(e.lenis)),k=()=>M(Wu,c.length,Aa(e.lenis)),B=L=>l.findIndex(V=>V.dataset.slug===L);function E(L){l[p]?.classList.remove("etkin-ad"),p=L,l[L].classList.add("etkin-ad")}let H=(L,V)=>Zl((J,{aninda:W=!1,anaAd:Y=null,kes:se=!1}={})=>{if(!g())return;let{nesne:le,renk:ie}=L[J],ge=N.liste.nesne,be=W?0:(e.dar?ge.darSure:ge.sure)*e.hareket,ue=()=>e.rengeGit(ie,be);e.vitrin?e.vitrin.goster({ad:le,kutu:V(e)},{sure:be/1e3,anaAd:Y,sirali:!W&&!se,basla:ue}):ue(),e.vitrin?.hazirla([L[J-1],L[J+1]].filter(Boolean).map(Te=>Te.nesne))}),O=H(u,Hu),z=H(c.map(L=>({nesne:L.dataset.nesne,renk:N.hizmet.renkler[L.dataset.nesne]})),Gu);function X(L){if(L===p)return;let V=u[L];E(L),m.degistir(()=>{h.textContent=V.tur,d.textContent=V.kisa}),e.kaydet()}function F(L,V=!1){L!==y&&(V||n.style.setProperty("--bolge-bekle","0ms"),c[y]?.classList.remove("etkin-hizmet"),y=L,c[L].classList.add("etkin-hizmet"))}function R(L,V,J,W){let Y=()=>e.rengeGit(V,L);e.vitrin?e.vitrin.ana({sure:L/1e3,sirali:J,basla:Y,ad:W}):Y()}function D(L){g()&&(x==="liste"&&O.uygula(p,L),x==="hizmet"&&z.uygula(y,L))}function I(L,V){let J=x,W=J===null;x=L,n.style.setProperty("--bolge-bekle",V||W?"0ms":N.sayfa.zamanli.bekle*e.hareket+"ms");let Y=V||W?0:_();if(L==="son"&&i(),L!=="hizmet"&&z.sil(),L==="liste"){X(S??M(Ea,l.length)),O.uygula(U(),{aninda:V||W,anaAd:J==="ana"?"hali":null});return}if(O.sil(),L==="hizmet"){F(M(Wu,c.length),!0),z.uygula(k(),{aninda:V||W});return}!g()||W&&L==="ana"||R(Y,L==="ana"?up[Ea-1]:up.at(-1),Y>0,L==="son"?"pano":"hali")}return n.addEventListener("pointermove",L=>{if(L.pointerType==="touch"||x!=="liste"||e.gecis||L.clientX===b&&L.clientY===v)return;b=L.clientX,v=L.clientY;let V=l.indexOf(L.target.closest(".secki .adlar a"));V>=0&&(S=V,X(V),O.iste(V))},{signal:r,passive:!0}),n.addEventListener("focusin",L=>{let V=l.indexOf(L.target);V<0||e.gecis||!L.target.matches(":focus-visible")||e.kaydir(t.yeri(Ea,(V+.5)/l.length))},{signal:r}),{kare(L,V){let J=e.lenis.scroll;J!==A&&(A!==void 0&&g()&&(S=null),A=J),L!==x?I(L,V):L==="liste"?(X(S??M(Ea,l.length)),V?O.uygula(U(),{aninda:V}):O.iste(U())):L==="hizmet"&&(F(M(Wu,c.length)),V?z.uygula(k(),{aninda:V}):z.iste(k()))},get bolge(){return x},get secilen(){return l[p]},olc(){D({aninda:!0})},geriDon(L,V){x==="ana"||x==="son"?R(_(),L,!1,V):D({kes:!0})},etkin(L){let V=B(L);return V<0?!1:(S=V,X(V),O.uygula(V),!0)},isaretle(L){let V=B(L);V<0||x!=="liste"||(S=V,E(V),O.isaretle(V))},sil(){s.abort(),O.sil(),z.sil(),m.sil()}}}var Ot=N.sayfa,fp="";function Ov(n){return n.toWellFormed?.()??n.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,e=>e.length===1?"\uFFFD":e)}function Bv(n,e){let{mobil:[,t,,i],darYer:s}=N.telefon,r=Math.min(i,(n-e-s.ust[1]-s.alt[1])/(s.ust[0]+s.alt[0]));return{s:r/i,y:Ne(t,e+s.alt[1]+s.alt[0]*r,n-s.ust[1]-s.ust[0]*r)-t}}function Jl(n,e,t,i,s,r,a){let o=Math.floor(e),l=Df(e,t),c=r||a||s?1/0:i,[u,f,h]=N.telefon.kodDalga;n.ad=N.sahneler[o],n.hedef=N.sahneler[o+1]??null,n.m=o===0&&e<Ot.otur.bas&&Number.isFinite(c)?l*$e(Ot.acilis,u+f+h,c):l,n.bekleme=Ne((e-Ot.dinlenmeBas)/(Ot.dinlenmeSon-Ot.dinlenmeBas)),n.acilis=r||a||s?1:Ne(i/Ot.acilis),n.tau=c,n.yenileme=r&&!s?$e(0,Ot.yenileme,i):1}function pp(n,e){let t=document.documentElement,i=dt(n,".iletisim"),s=dt(i,"#is"),r=dt(i,".whatsapp"),a=dt(i,"button"),o=r.href,l=dt(n,".pano-yuva"),c=dt(n,"h1"),u=dt(n,".acilis-alt .giris"),f=new AbortController,{signal:h}=f,d=new Float64Array(4).fill(1/0),m=["left","top","width","height"],x=Gl(n,e,{odak:O=>O===s&&!y,zamanli:lp}),p=Ff(),y=!1,S=0,A=0,b=!0,v=!1,_=!1,g=performance.now(),M=dp(n,e,x,k);for(let O of x.kaplar)for(let z of O.querySelectorAll(".kopya p, .portly > a, .baglar, .kapanis-alt p, .soz"))Wl(z,z.classList.contains("baglar")?Ot.metin.baglar:z.classList.contains("ipucu")?Ot.metin.ipucu:null);function U(O){let z=M.bolge==="son"&&O>=Ot.sonBolum-1+N.pano.tamam&&e.vitrin?.durum().kip==="ana";if(z!==y&&(y=z,t.classList.toggle("pano-hazir",z)),!z)return;let X=e.motor.panoKutusu(),F=X[0],R=X[1],D=X[2]-F,I=X[3]-R;for(let L=0;L<4;L++){let V=L===0?F:L===1?R:L===2?D:I;Math.abs(d[L]-V)<.25||(d[L]=V,s.style[m[L]]=V+"px")}}function k(O=!0){/[\r\n]/.test(s.value)&&(s.value=s.value.replace(/[\r\n]+/g," ")),fp=s.value;let z=s.value.trim();r.textContent=z?"WhatsApp\u2019tan g\xF6nderin":"WhatsApp\u2019tan yaz\u0131n",r.href=z?o+"?text="+encodeURIComponent(Ov(z)):o,M.bolge==="son"&&e.motor?.yaz(z,document.activeElement===s),O&&e.yenidenCiz()}s.addEventListener("input",k,{signal:h}),s.addEventListener("focus",k,{signal:h}),s.addEventListener("blur",k,{signal:h}),s.addEventListener("keydown",O=>{O.key!=="Enter"||O.isComposing||(O.preventDefault(),O.shiftKey||i.requestSubmit())},{signal:h}),i.addEventListener("submit",O=>{O.preventDefault(),k();let z=window.open("about:blank","_blank");z?(z.opener=null,z.location.replace(r.href)):location.assign(r.href)},{signal:h}),a.hidden=!0,r.hidden=!1,s.value=fp,k(!1);function B(){let O=Ot.renkAdim,z=_r(S),X=Math.floor(z),F=Math.min(p.length-1,X*O+Math.round(Ne((z-X-Ot.dinlenmeSon)/(1-Ot.dinlenmeSon))*O));return p[F]}function E(O){S=x.kare(O.etkilesimDt,O.aninda||b),b&&(v=e.lenis.scroll>Ot.yenilemeEsigi||e.gecis,b=!1),!v&&e.lenis.scroll>Ot.yenilemeEsigi&&(_=!0),(A||v||e.motor?.telefonHazir()||performance.now()-g>=1e3*Ot.dokuBekle)&&(!A&&!v&&(A=Ot.acilisBas),A+=O.etkilesimDt*(_&&A<Ot.acilis?Ot.acilisHiz:1)),M.kare(Vu(S),O.aninda),Jl(O,_r(S),O.t,A,O.aninda,v,_),e.canli&&!e.deneme&&e.metinAcik&&x.metin(S,O.aninda),!e.gecis&&!e.deneme&&M.bolge==="ana"&&e.renk(B())}function H(O=!1){if(x.olc(),!e.canli||!e.motor)return;O&&M.olc();let z=l.getBoundingClientRect();if(!z.width||!z.height)return;let X=N.dunya.gorunenYukseklik/e.boy,F=e.boy/2;e.dar&&e.motor.telefonYeri(Bv((F-c.offsetTop-c.offsetHeight)*X,(F-u.offsetTop)*X)),e.motor.panoYeri({w:z.width*X,h:z.height*X,x:(z.left+z.width/2-e.en/2)*X,y:(e.boy/2-z.top-z.height/2)*X})}return{...x,olc:H,kare:E,sonKare(){e.canli&&!e.deneme&&U(S)},acilisBitti:()=>A>=Ot.acilis,durum:()=>({M:S,sahne:N.sahneler[Math.floor(_r(S))],bolge:M.bolge,etkin:M.secilen?.dataset.slug}),slug:()=>M.bolge==="liste"?M.secilen?.dataset.slug:null,adres:()=>M.bolge==="liste"?M.secilen?.href:null,etkin:M.etkin,isaretle:M.isaretle,geriDon(){let O=_r(S),z=O%1<=Ot.metin.cikis?N.sahneler[Math.floor(O)]:null;M.geriDon(B().css,z)},git(O,z=!0,X){z&&(A=Math.max(A,Ot.acilis,N.telefon.kodDalga.reduce((F,R)=>F+R,0))),x.git(O,z,X)},yaz(O){s.value=String(O).slice(0,s.maxLength),k()},sil(){x.sil(),f.abort(),M.sil(),e.motor?.yaz("",!1),t.classList.remove("pano-hazir")}}}var Qt=N.liste,yp=(n,e)=>e?Qt.darKilavuz[0]*n:Math.max(Qt.kilavuz[0]*n,Qt.ilkSatir),xp=(n,e,t)=>(e?Qt.darKilavuz:Qt.kilavuz)[1]*n+t-n,Vv=(n,e,t=n)=>[yp(n,e),xp(n,e,t)],Hv=(n,e,t,i,s=t)=>Ue(yp(t,i),xp(t,i,s),e?Ne(n/e):0);function mp(n,e,t,i,s,r=-1/0,a=i){let o=e+Hv(e,t,i,s,a),l=0;for(let c=1;c<n.length&&!(c===n.length-1&&o<r);c++)Math.abs(n[c]-o)<Math.abs(n[l]-o)&&(l=c);return l}function gp(n,e,t){return t?Ne((n/e-Qt.darUst)/(Qt.darKilavuz[0]-Qt.darUst)):Ne(Math.min((n-Qt.kenar.ust)/(e*Qt.kenar.solma),(e-n)/(e*Qt.kenar.alt)))}function _p(n,e,t,i,s){let[r,a]=Vv(t,i,s);return Math.max(0,Math.min(e,(n-r)/(1+(a-r)/Math.max(e,1))))}function vp(n,e){let t=n.getBoundingClientRect().top,i=[...n.querySelectorAll(".adlar a[data-slug]")],s=Math.max(0,n.offsetHeight-e),r=i.map(o=>{let l=dt(o,".ad").getBoundingClientRect();return{ust:l.top-t,orta:(l.top+l.bottom)/2-t}}),a=n.querySelector(".digerleri")?.getBoundingClientRect();return{baglar:i,sinir:s,adlar:r,ortalar:r.map(o=>o.orta),digerUst:(a?.top??-1/0)-t,digerSon:(a?.bottom??-1/0)-t}}function Sp(n,e,{boy:t,dar:i,tam:s}){let{baglar:r,ortalar:a,sinir:o}=vp(n,s);return _p(a[r.findIndex(l=>l.dataset.slug===e)]??a[0],o,t,i,s)}function Mp(n,{ortak:e,veri:t,goster:i}){let s=new AbortController,{signal:r}=s,a=n.querySelector(".kunye"),o=a&&Kl(a,e,{easing:"ease-out"}),l=a&&dt(a,".kunye-tur"),c=a&&dt(a,".kunye-kisa"),u=a&&dt(a,"a"),f=u&&dt(u,"span"),h=n.querySelector(".digerleri"),d,m=-1,x=-1,p=null,y=null,S,A=!1,b,v,_=[],g=[],M,U;function k(){d=vp(n,e.tam),_=[],g=[],M=U=void 0,y=null,A=!1}function B(R){let D=dt(R,".ad").textContent,I=R.dataset.slug==="sizin-isiniz";l.textContent=R.querySelector(".tur")?.textContent??"",c.textContent=dt(R,".kisa").textContent,u.href=R.href,u.dataset.slug=R.dataset.slug,f.textContent=I?"\u0130\u015Finizi yaz\u0131n":"\u0130\u015Fi a\xE7",u.setAttribute("aria-label",I?"\u0130\u015Finizi yaz\u0131n":D+", i\u015Fi a\xE7")}let E=Zl((R,{aninda:D=!1,kes:I=!1}={})=>{let L=d.baglar[R];!L||e.gecis&&!D||(i(t(L),D?0:(e.dar?Qt.nesne.darSure:Qt.nesne.sure)*e.hareket,I),e.vitrin?.hazirla(d.baglar.slice(Math.max(0,R-1),R+2).filter(V=>V!==L).map(V=>t(V).nesne)))});function H(R,D=!1){let I=d.baglar[R];!I||m===R&&!D||(d.baglar[m]?.classList.remove("etkin-ad"),m=R,I.classList.add("etkin-ad"),o?.degistir(()=>B(I),D||e.dar),e.kaydet())}function O(R){R!==x&&(clearTimeout(S),x=R,R!==m&&(S=setTimeout(()=>{e.gecis?x=-1:H(R)},Qt.bekleme)))}function z(R){let{boy:D,dar:I}=e;if(d.baglar.forEach((L,V)=>{let J=Math.round(100*gp(d.ortalar[V]-R,D,I))/100;if(J!==_[V]&&(_[V]=J,L.parentElement.style.setProperty("--kenar",J),L.classList.toggle("sonuk",J===0)),I&&J>0){let W=Math.max(0,Math.ceil(Qt.darUst*D+R-d.adlar[V].ust));W!==g[V]&&(g[V]=W,L.parentElement.style.setProperty("--ad-kirp",W+"px"))}}),h){let L=I?Qt.darUst*D:Qt.digerUst,V=Math.max(-Qt.digerSolma*D,Math.round(L+R-d.digerUst));V!==U&&(U=V,h.style.setProperty("--diger-kirp",V+"px"));let J=I?Math.round(100*gp(d.digerSon-R,D,!0))/100:1;J!==M&&(M=J,h.classList.toggle("sonuk",J===0))}}function X(R){if(!d||e.gecis&&!e.metinAcik)return;let D=e.lenis.scroll,{boy:I,dar:L,tam:V}=e;if(D===y&&A)return;y!==null&&(p=null),y=D;let J=p??mp(d.ortalar,D,d.sinir,I,L,d.digerSon,V);!A||R?(clearTimeout(S),x=J,H(J,!0),E.uygula(J,{aninda:!0}),A=!0):(O(J),E.iste(p??mp(d.ortalar,Aa(e.lenis),d.sinir,I,L,d.digerSon,V))),z(D)}function F(R,D=!1){if(e.gecis)return;let I=R.closest(".adlar [data-slug]"),L=d?.baglar.indexOf(I)??-1;L<0||!D&&I.classList.contains("sonuk")||(D&&(_[L]!==1&&e.kaydir(_p(d.ortalar[L],d.sinir,e.boy,e.dar,e.tam)),y=null),p=L,O(L),E.iste(L))}return n.addEventListener("pointermove",R=>{if(R.pointerType==="touch"||R.clientX===b&&R.clientY===v)return;let D=b!==void 0||R.movementX||R.movementY;b=R.clientX,v=R.clientY,D&&F(R.target)},{signal:r,passive:!0}),n.addEventListener("focusin",R=>{if(!e.gecis&&e.dar&&h?.contains(R.target)){let D=R.target.getBoundingClientRect().top,I=Qt.darKilavuz[0]*e.boy;D<I&&e.kaydir(e.lenis.scroll+D-I)}else F(R.target,!0)},{signal:r}),{olc:k,kare:X,yerlestir:()=>z(e.lenis.scroll),geriDon(){m<0||(clearTimeout(S),x=m,y=e.lenis.scroll,A=!0,E.uygula(m,{kes:!0}))},adres:()=>d?.baglar[m]?.href,slug:()=>d?.baglar[m]?.dataset.slug,etkin(R){if(!d)return!1;let D=d.baglar.findIndex(I=>I.dataset.slug===R);return D<0?!1:(clearTimeout(S),x=p=D,y=null,H(D),E.uygula(D),!0)},isaretle(R){let D=d?.baglar.findIndex(I=>I.dataset.slug===R)??-1;D<0||(clearTimeout(S),d.baglar[m]?.classList.remove("etkin-ad"),m=x=p=D,E.isaretle(D),d.baglar[D].classList.add("etkin-ad"))},sil(){s.abort(),clearTimeout(S),E.sil(),o?.sil()}}}function bp(n,e){let t=Mp(n,{ortak:e,veri:i=>{let s=new URL(i.href);return Pt[s.pathname+s.hash]},goster(i,s,r){if(e.gecis||e.deneme)return;let a=()=>e.rengeGit(i.renk,s);e.vitrin?e.vitrin.goster({ad:i.nesne,kutu:Xn(e.oran,e.boy)},{sure:s/1e3,sirali:s>0&&!r,basla:a}):a()}});return{...t,kare:i=>t.kare(i.aninda),durum:()=>({etkin:t.slug()})}}function $l(n,e,t){let i=N.isSayfasi;if(n<N.darOran)return{...Xn(n,e),...i.darBoy.find(([l])=>e<=l)?.[1]};let s=e>i.kadrajBoy?i.kadraj[t]??i.genis:i.genis,r=N.dunya.gorunenYukseklik,a=s.y-s.h/2,o=Math.min(s.y+s.h/2,r*(.5-N.liste.menu/e));return{...Sa(s,r*n/2),h:o-a,y:(o+a)/2,zemin:s.zemin}}function wp(n,e){let t=Gl(n,e),i=Pt["/is/"+n.dataset.slug+"/"],s=Pt[i.siradaki],r=xi(i.renk),a=xi(s.renk),{metin:o,dinlenmeSon:l}=N.sayfa,[c,u]=N.donusum.ikili,f,h,d,m,x=0,p=-1,y=dt(n,".is-maddeler"),S=[...n.querySelectorAll(".is-ad")].map(v=>[...v.querySelectorAll(".kelime")]);for(let v of t.kaplar)[...v.querySelectorAll("[data-giris]")].forEach((_,g)=>Wl(_,g*o.satirAra));function A(){t.olc(),f=$l(e.oran,e.boy),h={ad:i.nesne,kutu:$l(e.oran,e.boy,i.slug)},d={ad:(e.dar?i.ekranDar:i.ekran)||i.nesne,kutu:e.dar?Ol(f,y.offsetTop,e.boy):f},m={ad:s.nesne,kutu:f};let v=S.map(_=>_.map(g=>g.offsetTop));S.forEach((_,g)=>{let M=[...new Set(v[g])];_.forEach((U,k)=>U.style.setProperty("--sira",M.indexOf(v[g][k])))})}function b(v){if(x=t.kare(v.etkilesimDt,v.aninda),!e.deneme&&e.metinAcik&&e.canli&&t.metin(x,v.aninda),e.gecis||e.deneme){p=-1;return}let _=Math.min(1,Math.floor(x)),g=Ne((x-_-l)/(1-l));e.vitrin?.ikili(_?d:h,_?m:d,g);let M=_?Ne((g-c)/(u-c)):0,U=Math.round(M*N.sayfa.renkAdim);U!==p&&(p=U,e.renk(vs(r,a,U/N.sayfa.renkAdim)))}return{...t,olc:A,kare:b,durum:()=>({M:x,sahne:x<.5?"nesne":x<1.5?"ekran":"siradaki"}),adres:()=>x>=2-o.giris?i.siradaki:null}}var Yt=N.gecis;function Rp(n,e){let t=n.state;!!t?.webglsiz!==e&&n.replaceState({...t,webglsiz:e},"")}function bs(n,e=Pt){let t=n.pathname+n.hash;return Object.hasOwn(e,t)?t:n.pathname}function Gv(n,e){return n.origin===e.origin&&n.pathname===e.pathname&&n.search===e.search&&n.hash!==e.hash&&bs(n)===bs(e)}function kp(n,e,t){if(!n||e.defaultPrevented||e.button!=null&&e.button!==0||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||n.hasAttribute("target")||n.hasAttribute("download"))return null;let i=new URL(n.href,t);return i.origin===new URL(t).origin&&!i.search?i:null}function Wv(n,e,t,i=Pt){let s=kp(n,e,t);return s&&Object.hasOwn(i,s.pathname+s.hash)?s:null}function Ap(n,e,t){if(e==="#iletisim"){let i=n.querySelector("#iletisim h2");if(i)return i}if(t){for(let i of n.querySelectorAll(".adlar a[data-slug]"))if(i.dataset.slug===t)return i}return dt(n,"h1")}function Xu(n){n.matches("a[href]")||(n.tabIndex=-1),n.focus({preventScroll:!0})}function Xv(n,e){return{x:e.left-n.left,y:e.top-n.top,sx:e.width/n.width,sy:e.height/n.height}}function qv(n=globalThis){let e;return t=>{e?.();let i=new AbortController,{signal:s}=i,r=[],a,o=new Promise(c=>{a=c});function l(c=!1){if(!s.aborted){e=null,i.abort();for(let u of r)u();try{t(c)}finally{a(c)}}}return e=l,{signal:s,soz:o,bitir:l,sonra(c,u){if(s.aborted)return;let f=n.setTimeout(()=>{s.aborted||c()},u);return r.push(()=>n.clearTimeout(f)),()=>n.clearTimeout(f)}}}}function Ep(n){return n.matches(".kelime")?[n]:[...n.querySelectorAll(".kelime")]}function Yv(n,e,t){let i=Ep(n),s=Ep(e);if(!i.length||i.length!==s.length||i.some((u,f)=>u.textContent!==s[f].textContent))return null;let r=i.map((u,f)=>{let h=u.getBoundingClientRect(),d=s[f].getBoundingClientRect(),m=getComputedStyle(u),x=getComputedStyle(s[f]),p=parseFloat(m.fontSize)>parseFloat(x.fontSize)?m:x;return{a:h,b:d,buyuk:p,taban:p===m?h:d}});if(r.some(({a:u,b:f})=>!u.width||!f.width||!u.height||!f.height))return null;let a=u=>Math.sign(Math.round((r[u].a.top-r[0].a.top)/r[0].a.height))!==Math.sign(Math.round((r[u].b.top-r[0].b.top)/r[0].b.height)),o=document.createElement("div");o.className="ucan-ad"+(n.closest(".kadraj-arka")||e.closest(".kadraj-arka")?" arkada":""),o.setAttribute("aria-hidden","true");let l=[];return r.forEach(({a:u,b:f,buyuk:h,taban:d},m)=>{let x=document.createElement("span");x.textContent=i[m].textContent;for(let y of["fontFamily","fontSize","fontWeight","fontStretch","lineHeight","letterSpacing","color"])x.style[y]=h[y];x.style.left=d.left+"px",x.style.top=d.top+"px",x.style.lineHeight=d.height+"px",o.append(x);let p=y=>{let{x:S,y:A,sx:b,sy:v}=Xv(d,y);return"translate("+S+"px,"+A+"px) scale("+b+","+v+")"};a(m)&&l.push(x.animate([{opacity:1},{opacity:0,offset:Yt.adSatir[0]},{opacity:0,offset:Yt.adSatir[1]},{opacity:1}],{duration:t,fill:"both"})),l.push(x.animate([{transform:p(u),color:getComputedStyle(i[m]).color},{transform:p(f),color:getComputedStyle(s[m]).color}],{duration:t,easing:Yt.egri,fill:"both"}))}),document.body.append(o),n.classList.add("ucus-gizle"),e.classList.add("ucus-gizle","ucus-oturdu"),{temizle:()=>{for(let u of l)u.cancel();o.remove(),n.classList.remove("ucus-gizle"),e.classList.remove("ucus-gizle")},hedef:e}}function Tp(n,e,t=!1){return e?[...n.querySelectorAll('[data-ucus="'+CSS.escape(e)+'"]')].find(i=>{if(!t)return!0;let s=i.getBoundingClientRect();return s.bottom>0&&s.top<innerHeight&&!i.closest(".sonuk,.kap:not(.etkin)")&&getComputedStyle(i).visibility==="visible"})??null:null}function Cp(n,e){let t=document.head.querySelector('meta[name="'+n+'"]');if(e==null){t?.remove();return}t||(t=document.createElement("meta"),t.name=n,document.head.append(t)),t.content=e}function Ip(n,e){let t=new Map,i=new Map,s=new AbortController,r=qv(),{signal:a}=s,o=dt(document,"header"),l=document.documentElement,c=dt(document,"#sayfa-duyuru"),u=new URL(location.href),f,h=0,d=0,m,x=!1;function p(_){let g=_.pathname,M=t.get(g);if(M)return t.delete(g),t.set(g,M),M;let U=new AbortController,k={belge:null,soz:null,iptal:U},B=setTimeout(()=>U.abort(new Error("HTML alma s\xFCresi doldu.")),Yt.zamanAsimi);if(k.soz=fetch(g,{signal:U.signal}).then(async E=>{if(!E.ok)throw new Error("HTML al\u0131namad\u0131: "+E.status+" "+g);let H=new DOMParser().parseFromString(await E.text(),"text/html");if(!H.querySelector("main[data-sayfa]"))throw new Error("Sayfa i\xE7eri\u011Fi bulunamad\u0131: "+g);return k.belge=H}).catch(E=>(t.get(g)===k&&t.delete(g),(!U.signal.aborted||U.signal.reason instanceof Error)&&console.warn(E),null)).finally(()=>clearTimeout(B)),t.set(g,k),t.size>Yt.onbellek){let[E,H]=t.entries().next().value;t.delete(E),H!==f?.kayit&&H.iptal.abort()}return k}function y(_=!1){if(!n.canli||f||location.href!==u.href)return;let g={y:n.lenis.scroll,slug:n.sayfa.slug?.()??null,m:n.sayfa.konum?.(),sira:h};if(i.set(h,g),!_&&m!=null)return;let M=()=>{if(m=null,!n.canli||f||location.href!==u.href)return;let U=i.get(h),k=history.state?.parca;U&&(!k||k.sira!==U.sira||k.y!==U.y||k.slug!==U.slug||k.m!==U.m)&&history.replaceState({...history.state,parca:U},"")};_?(clearTimeout(m),M()):m=setTimeout(M,Yt.kayitAra)}function S(_,g,M){g?(h=M?.sira??++d,d=Math.max(d,h)):history.pushState({parca:{sira:h=++d}},"",_.href),u=_}function A(_,{e:g,bag:M,pop:U=!1,durum:k}={}){if(x)return Promise.resolve(!1);let B=new URL(_,location.href),E=bs(B),H=Pt[E],O=B.pathname===u.pathname&&B.search===u.search&&B.origin===u.origin;if(!n.canli&&O)return U&&B.href!==u.href?S(B,U,k?.parca):u=B,B.href!==location.href&&location.assign(B.href),Promise.resolve(!0);if(!Object.hasOwn(Pt,E)||B.origin!==location.origin||B.search||!n.canli)return B.href!==location.href?location.assign(B.href):!n.canli&&U&&!O&&(x=!0,location.reload()),Promise.resolve(!1);U||(n.sayfa.isaretle?.(M?.dataset.slug),y(!0));let z=i.get(k?.parca?.sira)??k?.parca,X=Gv(u,B),F=U&&B.href===u.href&&(z?.sira==null||z.sira===h);if(X||F||O&&!U){let Xe=!!f;if(f?.bitir(),Xe&&n.sayfa.geriDon?.(),(B.href!==u.href||U&&!F)&&S(B,U,z),X&&U&&z?.y!=null)n.kaydir(z.y),z.slug&&n.sayfa.etkin?.(z.slug);else if(X&&B.hash){let oe=document.getElementById(B.hash.slice(1));oe&&(n.kaydir(n.lenis.scroll+oe.getBoundingClientRect().top),Xu(oe))}else if(!U&&B.hash==="#iletisim"){let oe=document.activeElement;n.sayfa.git?.(N.sayfa.sonBolum,!1,()=>{!f&&u.href===B.href&&document.activeElement===oe&&Xu(Ap(n.main,B.hash))})}else!U&&(!Xe||X)&&n.sayfa.git?.(0,!1);return y(!0),Promise.resolve(!0)}let R=n.main,D=R.dataset.slug,I=getComputedStyle(R).opacity,L=B.pathname==="/isler/",V=R.dataset.sayfa==="isler",J=L?z?.slug??(U||M?.closest("main")?D:null):null,W=J===Pt["/#iletisim"].slug?Pt["/#iletisim"]:Pt["/is/"+J+"/"],Y=L&&W?W:H;H.siradaki&&!L&&z?.m>=1-N.sayfa.metin.giris&&(Y=z.m>=2-N.sayfa.metin.giris?Pt[H.siradaki]:{...H,nesne:(n.dar?H.ekranDar:H.ekran)||H.nesne}),E==="/"&&z?.m&&(Y={...H,renk:Yl(z.m,z.slug,n).renk});let se=g?.detail?[g.clientX,g.clientY]:[n.en/2,n.boy/2],le=Xe=>Xe*n.hareket,ie=performance.now(),ge,be,ue,Te,Ee,Ie,je,ve=!1,Pe=0,Oe=!1,Ye=[],Ze=r(Xe=>{try{Te?.temizle(),Te?.hedef.classList.remove("ucus-oturdu"),ge?.bitir(Xe),be?.remove(),Ee?.cancel();for(let oe of Ye)oe.cancel();ue?.classList.remove("gecis-metin-bekle"),ue?.style.removeProperty("--ust"),ue?.style.removeProperty("--yazi"),Xe&&(Xu(Ap(n.main,B.hash,U?z?.slug:null)),c.textContent=document.title)}finally{f=null,n.gecisBitir()}Xe&&(y(!0),U||e?.())});f=Ze;function xt(Xe){if(Xe&&console.error("Sayfa ge\xE7i\u015Fi tamamlanamad\u0131.",Xe),!Ze.signal.aborted){x=!0;try{Ze.bitir()}finally{B.href===location.href?location.reload():location.assign(B.href)}}}let Mt=Xe=>(...oe)=>{if(!Ze.signal.aborted)try{Xe(...oe)}catch(Se){xt(Se)}},kt=E==="/"&&!!z?.slug&&cp(z.m),j=L?J:kt?z.slug:H.slug,Ve=()=>{if(!(!ve||Oe)&&(Oe=!0,n.gecisMetin(),L)){let Xe=[...ue.querySelectorAll(".adlar li,.digerleri,.kunye")].filter(oe=>{let Se=oe.getBoundingClientRect();return Se.height&&Se.bottom>0&&Se.top<n.boy&&(!Te||!oe.contains(Te.hedef))});ue.classList.remove("gecis-metin-bekle"),Xe.forEach((oe,Se)=>{let C=le(Math.min(Yt.metin/2,Se*N.sayfa.metin.satirAra));Ye.push(oe.animate([{opacity:0,transform:"translateY(var(--metin-mesafe))"},{opacity:getComputedStyle(oe).opacity,transform:"none"}],{delay:C,duration:le(Yt.metin)-C,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}};function rt(Xe){if(Ze.signal.aborted)return;R.replaceWith(ue),be?.remove(),ue.id="icerik",L&&ue.classList.add("gecis-metin-bekle"),ue.removeAttribute("inert"),ue.classList.remove("sahne-olc"),ue.style.removeProperty("--olcu-yazi"),ue.style.setProperty("--ust",Y.renk[0]),ue.style.setProperty("--yazi",Y.renk[2]),S(B,U,z),document.title=Xe?.title??document.title,Cp("description",Xe?Xe.querySelector('meta[name="description"]')?.content:document.querySelector('meta[name="description"]')?.content);let oe=Xe?.querySelector('link[rel="canonical"]');if(oe){let w=document.head.querySelector('link[rel="canonical"]');w||(w=document.createElement("link"),w.rel="canonical",document.head.append(w)),w.href=oe.href}Cp("theme-color",Y.renk[0]);let Se=B.pathname.startsWith("/is/")?"/isler/":B.pathname;for(let w of o.querySelectorAll("a"))w.getAttribute("href")===Se?w.setAttribute("aria-current","page"):w.removeAttribute("aria-current");n.takas(ue,Pe,J??(E==="/"?z?.slug:null),z?.y==null?B.hash:""),ve=!0,performance.now()-ie>=le(Yt.giris)&&Ve()}function et(Xe){if(Ze.signal.aborted)return;if(Ie?.(),!Xe){xt();return}ue=document.importNode(Xe.querySelector("main"),!0),ue.removeAttribute("id"),ue.querySelector(".kap.ilk")?.classList.remove("ilk"),be=document.createElement("div"),be.className="sayfa-olcu",ue.classList.add("sahne-olc"),ue.style.setProperty("--olcu-yazi",Y.renk[2]),ue.setAttribute("inert",""),be.append(ue),document.body.append(be),Pe=z?.y??(B.hash==="#iletisim"?Math.max(0,ue.offsetHeight-n.tam):L&&J?Sp(ue,J,n):0),be.style.top=-Pe+"px";let oe=L||kt?Tp(ue,j):ue.querySelector('h1[data-ucus="'+CSS.escape(j)+'"]'),Se=performance.now()-ie;je&&oe&&(Te=Yv(je,oe,le(Yt.ad)),Te&&Ze.sonra(Te.temizle,le(Yt.ad)));let C=performance.now()-ie,w=Math.max(0,le(Yt.takas)-C),Z=Math.max(w,le(Yt.giris)-C),pe=Mt(()=>{n.canli&&n.vitrin?.durum().bitti===!1?requestAnimationFrame(pe):Ze.bitir(!0)});Ze.sonra(Mt(()=>rt(Xe)),w),Ze.sonra(Mt(Ve),Z),Ze.sonra(pe,Math.max(0,Z+le(Yt.metin),Te?Se+le(Yt.ad)-C:0))}return Mt(()=>{n.gecisBaslat(Y,L,E,z?.m,z?.slug),l.style.setProperty("--menu-sure",le(Yt.menu)+"ms"),ge=n.daire(Y.renk,se,le(Yt.zemin)),Ze.sonra(Mt(()=>ge?.bitir(!0)),le(Yt.zemin)),je=V||M?.closest("main")||U?Tp(R,j,!0):null,Ee=R.animate([{opacity:I},{opacity:0}],{duration:le(Yt.cikis),easing:"ease-out",fill:"forwards"});let Xe=Ze.kayit=p(B);Xe.belge?et(Xe.belge):(Ie=Ze.sonra(()=>xt(),Yt.zamanAsimi),Xe.soz.then(Mt(et)))})(),Ze.soz}let b=_=>_.target.closest?.("a[href]");document.addEventListener("click",_=>{let g=b(_),M=kp(g,_,location.href);!M||!n.canli||!Object.hasOwn(Pt,bs(M))||(_.preventDefault(),A(M.href,{e:_,bag:g}))},{signal:a});let v=_=>{let g=Wv(b(_),_,location.href);if(g&&g.pathname!==u.pathname&&n.canli){p(g);let{nesne:M,ekran:U,ekranDar:k}=Pt[bs(g)],B=n.dar?k:U;n.vitrin?.hazirla(B&&B!==M?[M,B]:[M])}};for(let _ of["pointerover","focusin","touchstart"])document.addEventListener(_,v,{signal:a,passive:!0});return window.addEventListener("popstate",_=>{A(location.href,{pop:!0,durum:_.state})},{signal:a}),window.addEventListener("pageshow",_=>{_.persisted&&(x=!1)},{signal:a}),d=h=history.state?.parca?.sira??0,{gec:A,kaydet:y}}function Pp(n,e,t,i){let s=0,r=!1;return(a,o)=>{if(r)return!1;try{n(o)}catch(l){return console.error("Lenis kayd\u0131rmas\u0131 durdu.",l),r=!0,i(),!1}if(s<N.sayfa.hataSiniri)try{e(a,o),s=0}catch(l){s||console.error("Sahne \xE7izilemedi.",l),++s===N.sayfa.hataSiniri&&t()}return!0}}var Lp="https://keremcanarslan.github.io";function Dp(){let n=document.createElement("script");n.async=!0,n.dataset.goatcounter="https://keremcanarslan.goatcounter.com/count",n.src="https://gc.zgo.at/count.js",document.head.append(n)}function Fp(){try{globalThis.goatcounter?.count?.({path:location.pathname,title:document.title})}catch{}}var Zu=location.hostname===new URL(Lp).hostname;Zu&&Dp();var Kt=document.documentElement,Ju=dt(document,".dunya"),Np=dt(document,".zemin"),Up=dt(document.head,'meta[name="theme-color"]'),Vp=matchMedia("(prefers-reduced-motion: reduce)"),Si=new hh({autoRaf:!1,autoResize:!1,lerp:N.sayfa.lenis,respectReducedMotion:!1}),zi=xa(),Oi=xa(),Bt={x:0,y:0,etkin:!1,yon:0,testSon:0},mt={id:-1,x:0,y:0,ilkX:0,ilkY:0,zaman:0,yatay:!1,bas:0,mesafe:0},jl=["--ust","--alt","--yazi"],ss=N.sayfa,is=N.gecis,hn={en:0,boy:0,tam:0,dpr:0},$u=document.createElement("div");$u.className="ekran-olcer";document.body.append($u);var Kv={ortalamaKareMs:0,pikselOrani:0,cagri:0,ucgen:0,dokuSayisi:0,hazir:!1},vr={},ii=dt(document,"main[data-sayfa]"),wt,Rt,Sr,si=!1,qu=!1,Ta=0,rs=0,zp=0,ec=0,Sn=null,qn=null,Op=!0,as=!1,Hp=!1,Cn=null,tc=!0,Yu=0,Bp=!1,Ku,Mi=xi((Pt[bs(location)]??Pt["/"]).renk),Bi,nc,Gp={ana:pp,isler:bp,is:wp};function Mr(n,e=!0){Mi=n;for(let t=0;t<jl.length;t++)Kt.style.getPropertyValue(jl[t])!==n.css[t]&&Kt.style.setProperty(jl[t],n.css[t]);e&&Qu(n)}function Qu(n){for(let e of[0,2]){let t="--menu"+jl[e];Kt.style.getPropertyValue(t)!==n.css[e]&&Kt.style.setProperty(t,n.css[e])}}function rc(){ii.dataset.sayfa!=="ana"||!si||Cn||qn||Bi||Up.content!==Mi.css[0]&&(Up.content=Mi.css[0])}function ju(n){if(!Bi)return;let{ilk:e,son:t,bas:i,sure:s}=Bi,r=Ne((n-i)/s);Mr(vs(e,t,r)),r===1&&(Bi=null,rc())}function Zv(n,e){clearTimeout(nc);let t=performance.now();ju(t);let i=xi(n);Bi=e&&Mi.css.join()!==i.css.join()?{ilk:Mi,son:i,bas:t,sure:e}:null,Bi||(Mr(i),rc())}function Jv(n,[e,t],i){let s=xi(n),r=Mi;if(s.css.join()===r.css.join())return null;let a=Np.cloneNode();a.classList.add("zemin-gecis"),a.style.background="linear-gradient("+n[0]+","+n[1]+")",Np.after(a);let o=Math.hypot(Math.max(e,innerWidth-e),Math.max(t,innerHeight-t)),l=f=>"circle("+f+"px at "+e+"px "+t+"px)",c=a.animate([{clipPath:l(0)},{clipPath:l(o)}],{duration:i,easing:is.egri,fill:"both"});Ku=()=>vs(r,s,c.effect.getComputedTiming().progress??0);let u=!1;return{bitir(f){if(u)return;u=!0;let h=c.effect.getComputedTiming().progress??0;Mr(f?s:vs(r,s,h),!1),Ku=null,c.cancel(),a.remove()}}}function eh(n){as?window.scrollTo(0,n):Si.scrollTo(n,{immediate:!0,force:!0})}function Wp(){let n=Kt.clientWidth,e=$u.offsetHeight,t=Math.max(e,Ju.clientHeight),i=devicePixelRatio,s=n!==hn.en||e!==hn.boy||t!==hn.tam||i!==hn.dpr;return hn.en=n,hn.boy=e,hn.tam=t,hn.dpr=i,s}function As(n=!1){n||Wp(),as||Si.resize(),si&&Rt?.boyut(hn.en,hn.boy,hn.dpr,hn.tam),wt.olc(n)}function $v(n,e,t,i){wt.sil(),ii=n,wt=Gp[ii.dataset.sayfa](ii,an),As(),eh(e),wt.yerlestir?.(),i==="#iletisim"&&wt.git?.(ss.sonBolum),t&&wt.etkin?.(t),Cn&&Qu(xi(Cn.veri.renk))}function Qv(n,e,t,i,s){Sn!==null&&(rs=Sn,Sn=null,Es()),clearTimeout(nc),ju(performance.now()),Bi=null,qn=null,Kt.classList.remove("deneme-vitrin"),wt.oturmayiKes?.();let r=wt.durum(),a=t==="/#iletisim"||t==="/"?Yl(t==="/"?i??0:i??ss.sonBolum,s,an):null;if(Cn={veri:n,m:a&&!a.kutu?a.m:null},as||Si.stop(),Ca(),Rt?.acilis(0),tc=!1,Kt.classList.add("gecis"),Cn.m!==null)Rt?.vitrin.ana({sure:(an.dar?is.darNesne:is.nesne)*an.hareket/1e3,kayma:is.kayma*an.hareket/1e3,ad:Cn.m%1<=ss.metin.cikis?a.nesne:null});else{let o=a?.kutu??(e?Xn(an.oran,an.boy):$l(an.oran,an.boy,n.slug)),l=ii.dataset.sayfa==="ana"&&r.M%1<=ss.metin.cikis?r.sahne:null;Rt?.vitrin.goster({ad:a?.nesne??n.nesne,kutu:o},{sure:(an.dar?is.darNesne:is.nesne)*an.hareket/1e3,kayma:is.kayma*an.hareket/1e3,anaAd:l})}}function jv(){Cn&&(Cn=null,tc=!0,Kt.classList.remove("gecis"),Qu(Mi),rc(),as||Si.start())}var an={lenis:Si,kaydir:eh,takas:$v,gecisBaslat:Qv,gecisBitir:jv,daire:Jv,rengeGit:Zv,gecisMetin(){tc=!0},kaydet(){Sr?.kaydet()},yenidenCiz(){Sn!==null&&wt&&ws(0,0,!0)},renk(n){Cn||qn||(Bi?Bi.son=n:n!==Mi&&(Mr(n),clearTimeout(nc),nc=setTimeout(rc,ss.otur.bekleme)))},get motor(){return Rt},get vitrin(){return Rt?.vitrin},get main(){return ii},get sayfa(){return wt},get canli(){return si},get gecis(){return Cn!==null},get metinAcik(){return tc},get deneme(){return qn!==null},get surukleniyor(){return mt.id>=0},get en(){return hn.en},get boy(){return hn.boy},get tam(){return hn.tam},get oran(){return hn.en/hn.boy},get dar(){return an.oran<N.darOran},get hareket(){return Vp.matches?N.isaretci.azHareket:1}};function ic(n){n=n&&!Hp&&!as,si=n,history.scrollRestoration=n?"manual":"auto",Rp(history,!n),Kt.classList.toggle("canli",n),Kt.classList.toggle("webglsiz",!n),Ju.hidden=!n,n||(Ca(),qu=!1,Kt.classList.remove("nesne-ustu"),wt?.oturmayiKes?.()),wt&&As()}await new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0)));try{Rt=rp(Ju,ic,n=>{n==="ana"&&(qn=null,Kt.classList.remove("deneme-vitrin"))})}catch(n){console.error("WebGL sahnesi kurulamad\u0131.",n)}ic(Rt?.durum().hazir===!0);function ws(n,e=n,t=!1){if(!si)return;let i=Sn??rs;if(Cn||ju(performance.now()),Jl(vr,0,i,1/0,!0,!0,!1),Object.assign(vr,{t:i,dt:n,etkilesimDt:e,aninda:t,azHareket:Vp.matches,yaw:zi.deger,pitch:Oi.deger}),wt.kare(vr),Cn?.m!=null&&Jl(vr,Cn.m,i,1/0,!0,!0,!1),vr.palet=(qn??Ku?.()??Mi).lineer,Rt.isaretci(Bt.x,Bt.y,Bt.etkin,Bt.yon),Rt.ciz(vr),!si)return;Op&&(Op=!1,Kt.classList.add("hazir")),wt.sonKare?.();let s=!Cn&&Bt.etkin&&Rt.nesnede();s!==qu&&(qu=s,Kt.classList.toggle("nesne-ustu",s)),!Bp&&(wt.acilisBitti?.()||rs>=Yu&&!wt.acilisBitti)&&(Bp=!0,Rt.isin(Wf))}function Xp(){cancelAnimationFrame(Ta),Ta=ec=0}function Es(){!Ta&&!as&&!document.hidden&&Sn===null&&(Ta=requestAnimationFrame(tS))}var eS=Pp(n=>{zp+=n,Si.raf(zp*1e3)},(n,e)=>{si&&(Bt.testSon&&rs>=Bt.testSon&&(Bt.etkin=!1,Bt.testSon=0),mt.id<0&&(_a(zi,0,N.isaretci.geri,e),_a(Oi,0,N.isaretci.geri,e)),ws(n,e))},()=>{Hp=!0,ic(!1)},()=>{as=!0,Si.destroy(),ic(!1)});function tS(n){if(Ta=0,document.hidden||Sn!==null)return;let e=ec?(n-ec)/1e3:0,t=Math.min(e,ss.enUzunAdim);ec=n,rs+=t,eS(e,t)&&Es()}function th(n){Bt.yon=Math.sign(n.clientX-Bt.x)||Bt.yon,Bt.x=n.clientX,Bt.y=n.clientY,Bt.etkin=!0,Bt.testSon=0}function Ca(){mt.id<0||(mt.id=-1,performance.now()-mt.zaman>N.isaretci.birakma*1e3&&(zi.hiz=Oi.hiz=0),Kt.classList.remove("surukleniyor"))}window.addEventListener("pointerdown",n=>{!n.isPrimary||n.button!==0||(th(n),!(Cn||!Kt.classList.contains("canli")||n.target.closest("a, button, h1, h2, p, input, textarea"))&&(Rt.isaretci(Bt.x,Bt.y,!0,Bt.yon),Rt.ustunde()&&(wt.oturmayiKes?.(),mt.id=n.pointerId,mt.ilkX=mt.x=n.clientX,mt.ilkY=mt.y=n.clientY,mt.bas=mt.zaman=performance.now(),mt.mesafe=0,mt.yatay=n.pointerType!=="touch",zi.hiz=Oi.hiz=0,mt.yatay&&(n.preventDefault(),Kt.classList.add("surukleniyor")))))});window.addEventListener("pointermove",n=>{if(!n.isPrimary||((n.pointerType!=="touch"||n.buttons)&&th(n),mt.id!==n.pointerId))return;let e=N.isaretci;if(mt.mesafe=Math.max(mt.mesafe,Math.hypot(n.clientX-mt.ilkX,n.clientY-mt.ilkY)),!mt.yatay){let a=Math.abs(n.clientX-mt.ilkX),o=Math.abs(n.clientY-mt.ilkY);if(o>e.dokunmaEsik&&o>a)return Ca();if(a<=e.dokunmaEsik||o>=a)return;mt.yatay=!0,Kt.classList.add("surukleniyor")}let t=performance.now(),i=Math.max(.008,(t-mt.zaman)/1e3),s=(n.clientX-mt.x)*e.surukleme,r=(n.clientY-mt.y)*e.surukleme;zi.deger=Ne(zi.deger+s,-e.sinir,e.sinir),zi.hiz=Ne(s/i,-1,1)*e.atalet/e.geri,n.pointerType!=="touch"&&(Oi.deger=Ne(Oi.deger+r,-e.sinir,e.sinir),Oi.hiz=Ne(r/i,-1,1)*e.atalet/e.geri),Rt.carkSurukle(s/i),mt.x=n.clientX,mt.y=n.clientY,mt.zaman=t});function qp(n){if(n.isPrimary){if(n.pointerId===mt.id){let e=Math.max(mt.mesafe,Math.hypot(n.clientX-mt.ilkX,n.clientY-mt.ilkY)),{tikMesafe:t,tikSure:i}=N.gecis,r=n.type==="pointerup"&&e<t&&performance.now()-mt.bas<i&&wt.adres?.();if(r&&!qn){let a=[...ii.querySelectorAll("a[href]")].find(o=>o.href===new URL(r,location.href).href);Sr.gec(r,{e:{detail:1,clientX:n.clientX,clientY:n.clientY},bag:a})}else n.type==="pointerup"&&e<=N.isaretci.dokunmaEsik&&Rt.carkTik();Ca()}(n.pointerType==="touch"||n.type==="pointercancel")&&(Bt.etkin=!1)}}function Yp(){Ca(),Bt.etkin=!1}window.addEventListener("pointerup",qp);window.addEventListener("pointercancel",qp);window.addEventListener("pointerout",n=>{n.relatedTarget||Yp()});window.addEventListener("blur",Yp);window.addEventListener("resize",()=>{if(!Wp()){as||Si.resize();return}As(!0),an.yenidenCiz()});window.addEventListener("pageshow",()=>{As(),Es()});document.fonts.ready.then(()=>As());document.addEventListener("visibilitychange",()=>{document.hidden?Xp():(Rt?.kaliteSifirla(),Es())});function nS(){Si.options.lerp=ss.lenis,Rt?.yenile(),As(),an.yenidenCiz()}function Ql(n){if(!Rt)throw new Error("Vitrin i\xE7in WebGL 2 gerekiyor.");Sn!==null&&(rs=Sn),Sn=null,wt.kilitle?.(!0),qn=n?xi(zl(n)):qn,qn&&Mr(qn),n&&Kt.classList.add("deneme-vitrin"),Es()}wt=Gp[ii.dataset.sayfa](ii,an);As();Sr=Ip(an,Zu?Fp:void 0);var sc=history.state?.parca;sc?.y!=null&&si&&eh(sc.y);sc?.slug&&si&&wt.etkin?.(sc.slug);ii.dataset.sayfa==="ana"&&location.hash==="#iletisim"&&si&&wt.git(ss.sonBolum);ii.dataset.sayfa!=="ana"&&si&&(Yu=is.acilis*an.hareket/1e3,Rt.acilis(Yu));Si.on("scroll",()=>Sr.kaydet());Sr.kaydet(!0);Mr(Mi);Zu||(window.__parca={ayar:N,nesne(n,e){Ql(n),Rt.deneme({ad:n,kutu:e}),ws(0,0,!0)},goster(n,e){Ql(n),Rt.vitrin.goster({ad:n,kutu:e})},donustur(n,e,t){if(!Number.isFinite(t))throw new TypeError("Sonlu bir ilerleme de\u011Feri girin.");Ql(t<.5?n:e),Rt.deneme({ad:n},{ad:e},t),ws(0,0,!0)},anaya(){Ql(),Rt.vitrin.ana()},vitrin:Rt?.vitrin,yenile:nS,gec:Sr.gec,etkin:n=>wt.etkin?.(n)??!1,git(n){if(!Number.isFinite(n))throw new TypeError("Sonlu bir M de\u011Feri girin.");wt.kilitle?.(!0),Rt?.acilis(0),qn=null,Kt.classList.remove("deneme-vitrin"),wt.git?.(n),ws(0,0,!0)},yaz:n=>wt.yaz?.(n),dondur(n){if(!Number.isFinite(n))throw new TypeError("Sonlu bir saniye de\u011Feri girin.");Sn=n,wt.oturmayiKes?.(),Xp(),zi.deger=Oi.deger=zi.hiz=Oi.hiz=0,ws(0,1,!0)},coz(){Sn!==null&&(rs=Sn),Sn=null,wt.kilitle?.(!1),Es()},isaretci(n,e){if(!Number.isFinite(n)||!Number.isFinite(e))throw new TypeError("Piksel koordinatlar\u0131 sonlu olmal\u0131.");th({clientX:n,clientY:e}),Bt.testSon=(Sn??rs)+N.isaretci.denemeSure,Sn!==null&&ws(0,N.isaretci.denemeSure,!0)},durum:()=>({...wt.durum(),...Rt?.durum()??Kv})});Es();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
/*! lenis | MIT License | Copyright (c) 2024 darkroom.engineering | https://github.com/darkroomengineering/lenis */
