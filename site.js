var _h="1.3.32";function wh(n,e,t){return Math.max(n,Math.min(e,t))}function mm(n,e,t){return(1-t)*n+t*e}function gm(n,e,t,i){return mm(n,e,1-Math.exp(-t*i))}function vh(n,e){return(n%e+e)%e}var ym=.05,xm=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=wh(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=gm(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<ym&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:s,onStart:r,onUpdate:a}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function _m(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var vm=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){this.wrapper=n,this.content=e,t&&(this.debouncedResize=_m(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ah=class{events={};emit(n,...e){let t=this.events[n]||[];for(let i=0,s=t.length;i<s;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},Sh=40,Sm=.875,Mm=new Set(["button","checkbox","image","reset","submit"]);function bm(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&Mm.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function wm({key:n,shiftKey:e},t,i,s){if(e&&n!==" ")return;let r=t*Sm;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:Sh};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:Sh,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-r};if(n==="PageDown")return{deltaX:0,deltaY:r};if(n===" ")return{deltaX:0,deltaY:e?-r:r};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:s-i}}var Am=100/6,Zi={passive:!1};function Mh(n,e){return n===1?Am:n===2?e:1}var Em=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Ah;constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Zi),this.element.addEventListener("touchstart",this.onTouchStart,Zi),this.element.addEventListener("touchmove",this.onTouchMove,Zi),this.element.addEventListener("touchend",this.onTouchEnd,Zi)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Zi),this.element.removeEventListener("touchstart",this.onTouchStart,Zi),this.element.removeEventListener("touchmove",this.onTouchMove,Zi),this.element.removeEventListener("touchend",this.onTouchEnd,Zi)}onTouchStart=n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})};onTouchMove=n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})};onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})};onWheel=n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,s=Mh(e,this.window.width),r=Mh(e,this.window.height);t*=s,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},bh=n=>Math.min(1,1.001-2**(-10*n)),Nr=new WeakMap,Eh=class Th{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new xm;emitter=new Ah;dimensions;virtualScroll;static get(e){return Nr.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:u="vertical",gestureOrientation:f=u==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:x=1,autoResize:p=!0,prevent:g,virtualScroll:S,overscroll:b=!0,autoRaf:M=!1,anchors:A=!1,autoToggle:v=!1,allowNestedScroll:y=!1,__experimental__naiveDimensions:_=!1,naiveDimensions:F=_,stopInertiaOnNavigate:C=!1,respectReducedMotion:X=!0,smoothKeyboard:E=!1}={}){window.lenisVersion=_h,window.lenis||(window.lenis={}),window.lenis.version=_h,u==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=bh:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:f,orientation:u,touchMultiplier:m,wheelMultiplier:x,autoResize:p,prevent:g,virtualScroll:S,overscroll:b,autoRaf:M,anchors:A,autoToggle:v,allowNestedScroll:y,naiveDimensions:F,stopInertiaOnNavigate:C,respectReducedMotion:X,smoothKeyboard:E},this.dimensions=new vm(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Em(i,{touchMultiplier:m,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Nr.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Nr.get(this.rootElement)===this&&Nr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>i.host===s.host&&i.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(bm(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=wm(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?vh(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=o,c=Math.hypot(i.clientX-a.right,i.clientY-a.bottom)<=o;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&i===0,d=this.options.allowNestedScroll==="smooth";if(c||h&&!d)return;let u=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let f=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,x=v=>typeof m=="function"&&m?.(v)||v.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||a&&v.hasAttribute?.("data-lenis-prevent-touch")||o&&v.hasAttribute?.("data-lenis-prevent-wheel")||l&&v.hasAttribute?.("data-lenis-prevent-keyboard"),p=f.find(v=>v instanceof HTMLElement&&(x(v)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(v,{deltaX:i,deltaY:s})));if(p){d&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(v=>v instanceof HTMLElement&&x(v))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(h)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,S=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!S){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let b=s;this.options.gestureOrientation==="both"?b=Math.abs(s)>Math.abs(i)?s:i:this.options.gestureOrientation==="horizontal"&&(b=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?b:s)>0||this.animatedScroll===this.limit&&(this._adopter?b:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let M=a&&this.options.syncTouch,A=a&&r.type==="touchend";A&&(b=Math.sign(b)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+b,{programmatic:!1,...M?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:u}={}){if(this.prefersReducedMotion&&(r?i=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let f=e,m=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let x=null;if(typeof f=="string"?(x=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),x||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(x=f),x){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?A.left:A.top}let p=x.getBoundingClientRect(),g=getComputedStyle(x),S=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),b=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(b.scrollPaddingLeft):Number.parseFloat(b.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(S)?0:S)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=f-this.animatedScroll;x>this.limit/2?f-=this.limit:x<-this.limit/2&&(f+=this.limit)}}else f=wh(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=u??{},i){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof o=="number"&&typeof l!="function"?l=bh:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Nr.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),s=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Th({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,a,o,l,c,h,d,u,f,m,x;if(s-(r.time??0)>2e3){r.time=Date.now();let y=window.getComputedStyle(e);if(r.computedStyle=y,a=["auto","overlay","scroll"].includes(y.overflowX),o=["auto","overlay","scroll"].includes(y.overflowY),h=["auto"].includes(y.overscrollBehaviorX),d=["auto"].includes(y.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;u=e.scrollWidth,f=e.scrollHeight,m=e.clientWidth,x=e.clientHeight,l=u>m,c=f>x,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=u,r.scrollHeight=f,r.clientWidth=m,r.clientHeight=x,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,u=r.scrollWidth,f=r.scrollHeight,m=r.clientWidth,x=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",g,S,b,M,A,v;if(p==="horizontal")g=Math.round(e.scrollLeft),S=u-m,b=t,M=a,A=l,v=h;else if(p==="vertical")g=Math.round(e.scrollTop),S=f-x,b=i,M=o,A=c,v=d;else return!1;return!v&&(g>=S||g<=0)?!0:(b>0?g<S:g>0)&&M&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?vh(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Ch(n,e,t,i,s){return{ana:n,liste:e,ornekler:t,isKoku:i,iletisimId:s,iletisimEki:"#"+s,iletisim:n+"#"+s}}var ci={tr:Ch("/","/isler/","/ornekler/","/is/","iletisim"),en:Ch("/en/","/en/work/","/en/demos/","/en/work/","contact")},Ji=(n,e="tr")=>ci[e].isKoku+n+"/";function kh(n,e){let{isKoku:t,liste:i}=ci[e];return n.startsWith(t)?i:n}var Rh={"/":{slug:"ana",nesne:"telefon",ekran:null,ekranDar:null,renk:["#E6F1EC","#C6DCD3","#0E2B26"],siradaki:null,dil:"tr",oteki:"/en/"},"/#iletisim":{slug:"sizin-isiniz",nesne:"pano",ekran:null,ekranDar:null,renk:["#E9F3EF","#CFE3DA","#0E2B26"],siradaki:null,dil:"tr",oteki:"/en/#contact"},"/isler/":{slug:"isler",nesne:"bavul",ekran:null,ekranDar:null,renk:["#E1F5F8","#A2DCE3","#002E33"],siradaki:"/is/trend-airport/",dil:"tr",oteki:"/en/work/"},"/ornekler/":{slug:"ornekler",nesne:"panel:ornek-berber",ekran:null,ekranDar:"ekran:ornek-berber",renk:["#FFF3E2","#F6DABA","#3F1C0C"],siradaki:null,dil:"tr",oteki:"/en/demos/"},"/is/trend-airport/":{slug:"trend-airport",nesne:"bavul",ekran:"panel:trend-airport",ekranDar:"ekran:trend-airport",renk:["#E1F5F8","#A2DCE3","#002E33"],siradaki:"/is/filax/",dil:"tr",oteki:"/en/work/trend-airport/"},"/is/filax/":{slug:"filax",nesne:"vazo",ekran:"panel:filax",ekranDar:"ekran:filax",renk:["#E5E7FF","#C2C8FA","#14165C"],siradaki:"/is/event/",dil:"tr",oteki:"/en/work/filax/"},"/is/event/":{slug:"event",nesne:"qr",ekran:"panel:event",ekranDar:"ekran:event",renk:["#F8F2D0","#E1D188","#2F2700"],siradaki:"/is/karavan/",dil:"tr",oteki:"/en/work/event/"},"/is/karavan/":{slug:"karavan",nesne:"karavan",ekran:"panel:karavan",ekranDar:"ekran:karavan",renk:["#E8F2FF","#B3D3FE","#0B274B"],siradaki:"/is/bifera/",dil:"tr",oteki:"/en/work/karavan/"},"/is/bifera/":{slug:"bifera",nesne:"sise",ekran:"ekran:bifera",ekranDar:"ekran:bifera",renk:["#FCECF0","#F0C2CD","#441425"],siradaki:"/is/portly/",dil:"tr",oteki:"/en/work/bifera/"},"/is/portly/":{slug:"portly",nesne:"telefon",ekran:"kod",ekranDar:"kod",renk:["#E6F1EC","#C6DCD3","#0E2B26"],siradaki:"/is/clubhali/",dil:"tr",oteki:"/en/work/portly/"},"/is/clubhali/":{slug:"clubhali",nesne:"hali",ekran:"panel:clubhali",ekranDar:"ekran:clubhali",renk:["#FBEAE6","#EFC9C4","#4A1022"],siradaki:"/is/otobus/",dil:"tr",oteki:"/en/work/clubhali/"},"/is/otobus/":{slug:"otobus",nesne:"otobus",ekran:"ekran:otobus",ekranDar:"ekran:otobus",renk:["#E0F5FF","#99DBF9","#012C3C"],siradaki:"/is/dogrutas/",dil:"tr",oteki:"/en/work/otobus/"},"/is/dogrutas/":{slug:"dogrutas",nesne:"mermer",ekran:"panel:dogrutas",ekranDar:"ekran:dogrutas",renk:["#FAEEE8","#ECC8B6","#441900"],siradaki:"/is/serifaga/",dil:"tr",oteki:"/en/work/dogrutas/"},"/is/serifaga/":{slug:"serifaga",nesne:"bilezik",ekran:"ekran:serifaga",ekranDar:"ekran:serifaga",renk:["#E3F7EB","#AADFC1","#01301D"],siradaki:"/is/sneakerlife/",dil:"tr",oteki:"/en/work/serifaga/"},"/is/sneakerlife/":{slug:"sneakerlife",nesne:"cark",ekran:"ekran:sneakerlife",ekranDar:"ekran:sneakerlife",renk:["#FEECED","#F9BFC3","#45141C"],siradaki:"/is/aura/",dil:"tr",oteki:"/en/work/sneakerlife/"},"/is/aura/":{slug:"aura",nesne:"kilit",ekran:"panel:aura",ekranDar:"ekran:aura",renk:["#F5EDFE","#DCC5F5","#311C44"],siradaki:"/is/akyar/",dil:"tr",oteki:"/en/work/aura/"},"/is/akyar/":{slug:"akyar",nesne:"bidon",ekran:"ekran:akyar",ekranDar:"ekran:akyar",renk:["#FBF0D6","#E8CE8F","#332601"],siradaki:"/is/rovantis/",dil:"tr",oteki:"/en/work/akyar/"},"/is/rovantis/":{slug:"rovantis",nesne:"konteyner",ekran:"panel:rovantis",ekranDar:"ekran:rovantis",renk:["#E8F2FB","#B8D4ED","#012A46"],siradaki:"/is/proline/",dil:"tr",oteki:"/en/work/rovantis/"},"/is/proline/":{slug:"proline",nesne:"ev",ekran:"ekran:proline",ekranDar:"ekran:proline",renk:["#F9EEED","#E7C8C7","#461518"],siradaki:"/is/freindorf/",dil:"tr",oteki:"/en/work/proline/"},"/is/freindorf/":{slug:"freindorf",nesne:"direk",ekran:"ekran:freindorf",ekranDar:"ekran:freindorf",renk:["#EAF6DE","#C0DC9E","#1D2E01"],siradaki:"/is/larviya/",dil:"tr",oteki:"/en/work/freindorf/"},"/is/larviya/":{slug:"larviya",nesne:"ampul",ekran:"ekran:larviya",ekranDar:"ekran:larviya",renk:["#E8E4F5","#A9A3D2","#1B1740"],siradaki:"/is/bursabuluyor/",dil:"tr",oteki:"/en/work/larviya/"},"/is/bursabuluyor/":{slug:"bursabuluyor",nesne:"buyutec",ekran:"panel:bursabuluyor",ekranDar:"ekran:bursabuluyor",renk:["#EAF1FF","#BAD1FE","#14254C"],siradaki:"/is/haviar/",dil:"tr",oteki:"/en/work/bursabuluyor/"},"/is/haviar/":{slug:"haviar",nesne:"mektup",ekran:"ekran:haviar",ekranDar:"ekran:haviar",renk:["#E3F7E7","#A9E0B7","#013115"],siradaki:"/is/trend-airport/",dil:"tr",oteki:"/en/work/haviar/"},"/en/":{slug:"ana",nesne:"telefon",ekran:null,ekranDar:null,renk:["#E6F1EC","#C6DCD3","#0E2B26"],siradaki:null,dil:"en",oteki:"/"},"/en/#contact":{slug:"sizin-isiniz",nesne:"pano",ekran:null,ekranDar:null,renk:["#E9F3EF","#CFE3DA","#0E2B26"],siradaki:null,dil:"en",oteki:"/#iletisim"},"/en/work/":{slug:"isler",nesne:"bavul",ekran:null,ekranDar:null,renk:["#E1F5F8","#A2DCE3","#002E33"],siradaki:"/en/work/trend-airport/",dil:"en",oteki:"/isler/"},"/en/demos/":{slug:"ornekler",nesne:"panel:ornek-berber",ekran:null,ekranDar:"ekran:ornek-berber",renk:["#FFF3E2","#F6DABA","#3F1C0C"],siradaki:null,dil:"en",oteki:"/ornekler/"},"/en/work/trend-airport/":{slug:"trend-airport",nesne:"bavul",ekran:"panel:trend-airport",ekranDar:"ekran:trend-airport",renk:["#E1F5F8","#A2DCE3","#002E33"],siradaki:"/en/work/filax/",dil:"en",oteki:"/is/trend-airport/"},"/en/work/filax/":{slug:"filax",nesne:"vazo",ekran:"panel:filax",ekranDar:"ekran:filax",renk:["#E5E7FF","#C2C8FA","#14165C"],siradaki:"/en/work/event/",dil:"en",oteki:"/is/filax/"},"/en/work/event/":{slug:"event",nesne:"qr",ekran:"panel:event",ekranDar:"ekran:event",renk:["#F8F2D0","#E1D188","#2F2700"],siradaki:"/en/work/karavan/",dil:"en",oteki:"/is/event/"},"/en/work/karavan/":{slug:"karavan",nesne:"karavan",ekran:"panel:karavan",ekranDar:"ekran:karavan",renk:["#E8F2FF","#B3D3FE","#0B274B"],siradaki:"/en/work/bifera/",dil:"en",oteki:"/is/karavan/"},"/en/work/bifera/":{slug:"bifera",nesne:"sise",ekran:"ekran:bifera",ekranDar:"ekran:bifera",renk:["#FCECF0","#F0C2CD","#441425"],siradaki:"/en/work/portly/",dil:"en",oteki:"/is/bifera/"},"/en/work/portly/":{slug:"portly",nesne:"telefon",ekran:"kod",ekranDar:"kod",renk:["#E6F1EC","#C6DCD3","#0E2B26"],siradaki:"/en/work/clubhali/",dil:"en",oteki:"/is/portly/"},"/en/work/clubhali/":{slug:"clubhali",nesne:"hali",ekran:"panel:clubhali",ekranDar:"ekran:clubhali",renk:["#FBEAE6","#EFC9C4","#4A1022"],siradaki:"/en/work/otobus/",dil:"en",oteki:"/is/clubhali/"},"/en/work/otobus/":{slug:"otobus",nesne:"otobus",ekran:"ekran:otobus",ekranDar:"ekran:otobus",renk:["#E0F5FF","#99DBF9","#012C3C"],siradaki:"/en/work/dogrutas/",dil:"en",oteki:"/is/otobus/"},"/en/work/dogrutas/":{slug:"dogrutas",nesne:"mermer",ekran:"panel:dogrutas",ekranDar:"ekran:dogrutas",renk:["#FAEEE8","#ECC8B6","#441900"],siradaki:"/en/work/serifaga/",dil:"en",oteki:"/is/dogrutas/"},"/en/work/serifaga/":{slug:"serifaga",nesne:"bilezik",ekran:"ekran:serifaga",ekranDar:"ekran:serifaga",renk:["#E3F7EB","#AADFC1","#01301D"],siradaki:"/en/work/sneakerlife/",dil:"en",oteki:"/is/serifaga/"},"/en/work/sneakerlife/":{slug:"sneakerlife",nesne:"cark",ekran:"ekran:sneakerlife",ekranDar:"ekran:sneakerlife",renk:["#FEECED","#F9BFC3","#45141C"],siradaki:"/en/work/aura/",dil:"en",oteki:"/is/sneakerlife/"},"/en/work/aura/":{slug:"aura",nesne:"kilit",ekran:"panel:aura",ekranDar:"ekran:aura",renk:["#F5EDFE","#DCC5F5","#311C44"],siradaki:"/en/work/akyar/",dil:"en",oteki:"/is/aura/"},"/en/work/akyar/":{slug:"akyar",nesne:"bidon",ekran:"ekran:akyar",ekranDar:"ekran:akyar",renk:["#FBF0D6","#E8CE8F","#332601"],siradaki:"/en/work/rovantis/",dil:"en",oteki:"/is/akyar/"},"/en/work/rovantis/":{slug:"rovantis",nesne:"konteyner",ekran:"panel:rovantis",ekranDar:"ekran:rovantis",renk:["#E8F2FB","#B8D4ED","#012A46"],siradaki:"/en/work/proline/",dil:"en",oteki:"/is/rovantis/"},"/en/work/proline/":{slug:"proline",nesne:"ev",ekran:"ekran:proline",ekranDar:"ekran:proline",renk:["#F9EEED","#E7C8C7","#461518"],siradaki:"/en/work/freindorf/",dil:"en",oteki:"/is/proline/"},"/en/work/freindorf/":{slug:"freindorf",nesne:"direk",ekran:"ekran:freindorf",ekranDar:"ekran:freindorf",renk:["#EAF6DE","#C0DC9E","#1D2E01"],siradaki:"/en/work/larviya/",dil:"en",oteki:"/is/freindorf/"},"/en/work/larviya/":{slug:"larviya",nesne:"ampul",ekran:"ekran:larviya",ekranDar:"ekran:larviya",renk:["#E8E4F5","#A9A3D2","#1B1740"],siradaki:"/en/work/bursabuluyor/",dil:"en",oteki:"/is/larviya/"},"/en/work/bursabuluyor/":{slug:"bursabuluyor",nesne:"buyutec",ekran:"panel:bursabuluyor",ekranDar:"ekran:bursabuluyor",renk:["#EAF1FF","#BAD1FE","#14254C"],siradaki:"/en/work/haviar/",dil:"en",oteki:"/is/bursabuluyor/"},"/en/work/haviar/":{slug:"haviar",nesne:"mektup",ekran:"ekran:haviar",ekranDar:"ekran:haviar",renk:["#E3F7E7","#A9E0B7","#013115"],siradaki:"/en/work/trend-airport/",dil:"en",oteki:"/is/haviar/"}};var Cm={};function gn(n="tr"){return Cm[n]??=Object.fromEntries(Object.entries(Rh).filter(([,e])=>e.dil===n))}var Vn=Math.PI/180,N={paketSiniri:235e3,ad:{kisa:12,kelimeSiniri:11,bosluk:{FDKBPRLH:.08,\u0130:.07,C:.043,S\u015E:.037,A:.023}},liste:{kilavuz:[.17,.78],ilkSatir:96,darKilavuz:[.6,.82],darUst:.54,kenar:{ust:76,solma:.04,alt:.08},digerUst:64,digerSolma:.06,kunye:{pay:.06,boy:151,ara:20,enAlcak:480},menu:76,bekleme:60,kunyeCikis:160,kunyeGiris:240,nesne:{sure:900,darSure:800,bekle:90,enCok:600}},secki:{ilkIs:"trend-airport",dar:{alt:.03,boy:314},genis:{w:7.3,wOran:.82,h:5.8,xOran:.42,sol:0,ayak:.15,zemin:-2.75}},hizmet:{genis:{w:7.3,wOran:.8,h:6.3,xOran:.475,sol:0,y:.05,zemin:-3.1},renkler:{magaza:["#FFF3E2","#F6DABA","#3F1C0C"],tuslar:["#F0EDFF","#D3CBF8","#21134A"],balon:["#E9F8EE","#BDE7CD","#0B3320"],sunucu:["#EBF2F7","#C6D8E3","#13293A"]}},isSayfasi:{genis:{w:7.8,wOran:.94,h:6.6,xOran:.4,sol:-.02,y:.1,zemin:-3.2},darBoy:[[600,{h:2.6,y:2.4,zemin:.72}],[700,{h:3}]],kadrajBoy:480,kadraj:{filax:{tur:"arka",w:4.8,wOran:.9,h:8.2,xOran:.37,sol:.14,y:-.1,zemin:-4.25},bifera:{tur:"arka",w:4.5,wOran:.9,h:8.3,xOran:.42,sol:.2,y:-.1,zemin:-4.3},freindorf:{tur:"arka",w:3.5,wOran:.9,h:8.4,xOran:.465,sol:.31,y:-.1,zemin:-4.3},karavan:{tur:"yakin",w:12.8,wOran:1.26,h:9,xOran:.56,sol:-1,y:-.6,zemin:-4.2},sneakerlife:{tur:"yakin",w:13,wOran:1.28,h:13.6,xOran:.75,sol:-1,y:-2.7,zemin:-11},bursabuluyor:{tur:"sag",w:7.4,wOran:.86,h:6.4,xOran:.5,sol:-1,y:.1,zemin:-3.2},rovantis:{tur:"yakin",w:12.2,wOran:1.2,h:8,xOran:.566,sol:-1,y:-.6,zemin:-4.2}}},gecis:{egri:"cubic-bezier(.7,0,.2,1)",ad:800,adSatir:[.22,.55],zemin:800,cikis:180,takas:220,giris:420,metin:700,menu:300,nesne:1250,darNesne:1e3,kayma:900,acilis:1600,zamanAsimi:2500,onbellek:20,tikMesafe:6,tikSure:300,kayitAra:420},adet:2808,tohum:27122026,sahneler:["telefon","vazo","hali","pano"],darOran:.8,dunya:{fov:24,gorunenYukseklik:10,kameraSiniri:.6,kameraSure:.12,darGoz:.87,yakin:.1,uzak:120,pozlama:1,ortam:.55,ortamBulanikligi:.02,studyo:{oda:[.9,.55,.35],kenar:32,levhalar:[[[-9,5,7],6,9,9],[[8,3,6],.9,11,14],[[6,4,-9],1.2,10,8],[[0,11,0],10,6,4]]},ana:[-5,8,9],anaGuc:2.6,kenar:[7,3,-6],kenarGuc:1.6,kenarTon:.28,yarimkure:.35,anisotropy:8,golge:{harita:2048,mobilHarita:1024,yariAlan:13,uzak:42,pay:.35,bias:-12e-5,normalBias:.024,yayilma:1,disk:[.16,.9],opaklik:[.17,.07],derinlik:[3,-3.6],ornek:16},kavis:{y:-3.9,z:-3.6,r:2,x:34,on:14,ust:19,adim:24}},kalite:{min:1,bas:1.5,max:2,adim:.25,pencere:120,yuzdelik:.1,tabanMax:16.7,dusurOran:1.3,yukseltOran:1.08,dusurSure:.8,yukseltSure:2.5,bekleme:1.5,uzunKare:100,isinma:1,tavanSure:60,tavanSureMax:480,denemeBos:.5,denemePay:.92},parca:{pah:.003,ekranIsima:.9,ekranYayinik:.12,derz:[.35,1.35],mikro:.8*Vn},telefon:{sutun:36,satir:78,en:3.5,boy:7.58,kalinlik:.16,r:.52,pencere:72,konum:[0,-.1,0],mobil:[0,-.62,0,.56],mobilCek:[0,3.4,-1.5],mobilKucul:.58,mobilCekAralik:[.1,.7],darYer:{ust:[3.82,.1],alt:[2.84,1.13]},yaw:-16*Vn,sonYaw:6*Vn,pitch:5*Vn,roll:-2.5*Vn,yan:"#12A77B",on:"#DCEEE5",arka:"#1B3D36",roughness:.16,serit:["#10A374","#0B3F35"],mikro:0,bindirme:.015,dokuKeskinlik:.7,cam:.09,nefesSure:6,nefesEn:.15,nefesCik:.05,nefesEgim:2*Vn,nefesBuyu:.045,yaricap:.95,icPay:.22,kalkis:.25,acilma:.14,tutma:1.1,kapanma:.33,siraCapraz:.8,kodDalga:[1.75,.75,.42],goster:[1.4,9,1.9,6]},vazo:{sutun:54,satir:52,boy:6.8,taban:-3.85,x:3.4,kalinlik:.12,pencere:54,mobil:[0,-.55,0,.52],mobilCek:[1.3,-.9,-1.4],mobilCekAralik:[.1,.7],tabanR:1.05,sis:.75,sisAkim:.82,sisBas:.06,sisUs:1.2,agiz:.35,agizBas:.86,oluk:.09,olukAdet:7,olukDonus:1.7,katBosluk:0,katBombe:.95,renk:["#1B2BD6","#4B4DFF","#8B6CFF","#FF9CCB"],durak:[0,.45,.75,1],renkFarki:.03,arkaCarpan:.58,yanCarpan:.8,roughness:.36,seritBeyaz:.55,donus:.12,derz:[.45,0,1,0],bur:{r:1.7,enHiz:9,yay:6,gerilim:1500,geri:7,sonum:1.5,tut:.05,en:1.3,adim:.006,hizEsik:.4},uc:{darOlcek:.7,pay:.28,giris:.16,cikis:.15,kaybolma:7,seritEn:.3,isinY:-60,golgePay:[.4,1.6],govde:"#222733",pirinc:"#AF8142",dilim:24,govdeProfil:[[.105,.29],[.25,.29],[.31,.38],[.31,1.11],[.22,1.23],[0,1.23]],pirincProfil:[[.028,0],[.072,0],[.115,.075],[.21,.25],[.21,.31],[.07,.31]],metal:.78,roughness:.32}},hali:{sutun:44,satir:60,puskul:84,en:5.6,boy:7.64,kalinlik:.1,pencere:88,konum:[-3.25,-.15,0],mobil:[-.08,.95,0,.5],pitch:-56*Vn,roll:26*Vn,cek:[-.8,.6,-1.5],bombe:[.2,.35],on:"#A85643",arka:"#E9DFC8",yan:"#7A1518",ip:"#EFE3C4",roughness:1,serit:["#A01F24","#F0E2C6"],puskulEn:.026,puskulBoy:.28,puskulKal:.034,puskulSark:.15,puskulFark:.24,dalga1:[.26,.12,.9,.9],dalga2:[.12,-.4,1.7,1.3],ucKalkis:.18,cukur:.32,yaricap:1.15,siraCapraz:.6},pano:{genis:[108,26],dar:[54,52],adim:.125,karo:1,kalinlik:.05,konum:[0,-.55,0],mobil:[0,.1,0],pay:[1.2,.36],olcek:[.3,1.12],pitch:-5*Vn,on:"#123A31",arka:"#C9F7DF",serit:["#17463B","#BFF3D8"],isima:.35,roughness:.38,derz:[.45,1,1,0],yaz:{harf:1,bosluk:3,satir:13,imlecAra:2,imlecPay:1,kirp:.53,donus:.34,gecikme:.35,fark:.06},iz:{yaricap:.26,ac:.16,tut:.5,kapat:.45},tamam:.97,ornekSure:3.4,ornekler:["\u0130\u015Finizi buraya yaz\u0131n","Kurumsal site","Online ma\u011Faza","\u0130\u015Finizi buraya yaz\u0131n","Mobil uygulama","WhatsApp botu","Randevu sistemi"]},isaretci:{surukleme:.005,sinir:.66,atalet:.19,geri:.86,birakma:.21,dokunmaEsik:7,halkaSure:1.5,halkaHiz:2.3,halkaEn:.42,halkaBoy:.19,halkaYenile:.92,basincAc:.1,basincSon:.23,vazoIsinOrnek:24,sahneDevri:.52,azHareket:.85,yat:[.1,-.06],denemeSure:1,dinlen:[.3,.9]},iplik:{tablo:400,pay:.22,kalk:.06,vazoKalk:.085,kon:.06,gecisPay:.6,kabar:.16,salinimFaz:.55,dinlenme:.07,salinim:.005,salinimHiz:.5,salinimBoy:[.04,.14],darCarpan:.6,yolGecis:[.07,.22],boy:[.26,.07,.2,.04],bindir:1.8,burgu:1.5,acilisBurgu:1,bag:1.5,roughness:.32,renkGecis:[.3,.7],yan:.7,bombe:.5,yerPay:.18,tavanPay:.88,darTavanPay:.82,yollar:{telefon:{basPay:[.15,-.45,.45],sonPay:[0,.28,0],dinlenme:[["b",.55,-.35,.8],["b",1.7,-.45,1.5],["b",3.1,-.4,1.4],["b",3.9,-.13,1.35],["b",3.2,.02,.32],["b",2.5,-.38,.7],["b",3.2,-.45,1.2],["b",4.9,-.35,1.3],["b",6.4,.25,.9],["b",9.5,2.5,0],["b",8.5,8.5,-.5],["s",0,4.5,0]],gecis:[["b",.5,-.35,.7],["b",1.2,-.2,1.4],["k",.4,-.1,2.4,1.6],["k",.45,0,4.6,1.2],["k",.55,0,5.6,.9],["k",.7,0,6.2,.6],["k",.85,0,6.3,.3],["s",1.1,5.4,0],["s",1,4.4,0],["s",.6,3.5,0],["s",.2,2.7,0],["s",0,1.9,0]],dar:{dinlenme:[["b",.25,-.75,.6],["b",.6,-1.55,1.1],["b",1.45,-1.55,1.2],["b",1.85,-.75,.9],["b",1.6,.05,.5],["b",.95,-.2,.7],["b",1.4,-1.05,1.2],["b",1.75,-.85,2.5],["b",2.05,-.4,2.3],["b",2,1,2],["b",1.7,7.4,.8],["s",0,4.5,0]],gecis:[["b",.6,-.45,1.1],["b",1.45,-.1,1.8],["k",.28,2.05,.9,2.1],["k",.36,2.3,2.1,1.6],["k",.5,2.35,3.1,1],["k",.65,2.1,3.8,.8],["k",.78,1.7,4,.5],["s",1,3.8,.95],["s",.6,3.1,.85],["s",.35,2.4,.65],["s",.15,1.5,.55],["s",0,1,.5]]}},vazo:{basPay:[0,.55,0],sonPay:[0,-.43,.65],dinlenme:[["b",-.35,.75,.5],["b",-1.5,1.1,.9],["b",-2.7,.4,1.1],["b",-3,-1.1,1],["b",-2.4,-2.4,.9],["b",-2.9,-3.6,1.1],["k",.6,0,-2.5,2.2],["s",1.2,-1.2,1.6],["s",.3,-.6,.7]],gecis:[["b",-.35,.9,.5],["b",-1.3,1.5,.9],["b",-2.9,1.3,1.4],["k",.55,0,.9,1.9],["k",.7,0,-.55,2.45],["k",.82,0,-1.4,2.5],["s",1.3,-1.55,2.05],["s",.5,-1.2,1.4],["s",0,-.7,.8]],dar:{dinlenme:[["b",-.15,.65,.4],["b",-.9,.95,.7],["b",-2.2,.55,1.1],["b",-2.5,-.65,1],["b",-1.9,-2.2,.9],["b",-1.5,-3.5,1.1],["k",.6,0,-2.5,2.2],["s",.9,-1.4,1.6],["s",.3,-.7,.9]],gecis:[["b",-.35,.85,.5],["b",-1.4,1.35,1.1],["b",-2.65,.75,1.65],["k",.5,-2.7,-.55,2.3],["k",.6,-2.55,-2.1,2.6],["k",.75,-1.8,-2.7,2.5],["s",-.8,-2.4,2.1],["s",-.35,-1.5,1.55],["s",-.1,-.8,.9]]}},hali:{basPay:[.1,-.35,.4],sonPay:[0,.15,.45],dinlenme:[["b",.1,-.4,.5],["b",.6,-.75,1],["b",1.9,-.75,1.6],["b",3.3,-.8,1.5],["b",4.2,-.2,1],["b",3.6,.45,.6],["b",3,-.2,.9],["b",4.2,-.8,1.3],["k",.8,0,-1.5,1.5],["s",.8,-.6,1.2],["s",.4,0,.7]],gecis:[["b",.1,-.4,.5],["b",.7,-.75,1.2],["b",1.8,-.8,2],["k",.4,0,-1.4,2.6],["k",.55,0,-1,3.2],["k",.68,0,.1,3.3],["k",.8,0,1.1,3],["s",-.4,2,2.8],["s",0,1.8,2.2],["s",.2,1,1.5],["s",.1,.6,.9]],dar:{dinlenme:[["b",.1,-.55,.5],["b",.7,-.95,.85],["b",1.7,-1,1.3],["b",2.6,-.85,1.25],["b",3,-.15,1],["b",2.5,.35,.7],["b",1.9,-.45,.9],["b",2.5,-1.4,1.3],["k",.8,0,-1.5,1.5],["s",.8,-.6,1.2],["s",.4,0,.7]]}},acilis:{basPay:[0,0,0],sonPay:[0,.05,.38],pay:.3,kenar:[1.25,.42,2.2],darKenar:[1.72,.24,1.2],dinlenme:[["b",-2.6,.05,0],["b",-4.3,-.25,-.4],["s",1.35,2.25,1.4],["s",.45,1.55,.8],["s",.05,.7,.25]],dar:{dinlenme:[["b",-.35,-.3,.15],["k",.35,0,-.7,.6],["s",2,-.5,1.4],["s",1.05,-.45,.95],["s",.37,-.25,.45]]}}}},sayfa:{renkler:[["#E6F1EC","#C6DCD3","#0E2B26"],["#E5E7FF","#C2C8FA","#14165C"],["#FBEAE6","#EFC9C4","#4A1022"],["#E9F3EF","#CFE3DA","#0E2B26"]],renkAdim:512,araIsik:1.5,araTavan:.985,once:.25,sonra:.05,dinlenmeBas:.04,dinlenmeSon:.05,sonTolerans:1,yay:.16,lenis:.11,acilis:2.2,acilisBas:.35,dokuBekle:1.5,yenileme:.8,acilisHiz:6,yenilemeEsigi:2,enUzunAdim:.1,hataSiniri:5,listeBolum:3,hizmetBolum:4,sonBolum:5,metin:{giris:.12,cikis:.13,tampon:.015,satirAra:55,baglar:260,ipucu:340},zamanli:{once:-.55,giris:.5,cikis:.42,oturBas:.35,bekle:380},otur:{bekleme:420,bas:.13,son:.97,esik:.45,sure:[.7,1.6],hiz:1500}},dokular:["/doku/portly.webp","/doku/kod.webp","/doku/hali.webp","/doku/etiketler.webp","/doku/hizmet.webp"],dokuDosyalari:{en:{"/doku/hizmet.webp":"/doku/hizmet-en.webp"}},bosZamanSiniri:1e3,doku:{sure:.25,ornek:256,yuvaAdedi:7,yenidenDene:[2,8,30],ekranKlasoru:"/doku/ekran/",panelKlasoru:"/doku/panel/"},nesne:{ornekYan:"#15171C",metalCarpan:1.25,derz:{cam:0,boya:.1,metal:.16,mat:.22},camPuruz:.09,boyaPuruz:.36,camYansima:{aralik:.17,gok:.05,serit:.3},sakli:.002,sira:{taban:4,bant:.35,agirlik:[100,4,.5]},ayakta:["bavul","sise","karavan","otobus","ev","konteyner","bidon","mermer","qr","vazo"],kat:{qr:.86,bilezik:.92,sise:.95,mektup:.92,cark:.98,direk:.98,telefon:.97,kod:.97,ekran:.97},panel:{sutun:66,satir:42,en:8.2,boy:5.22,r:.28,kalinlik:.16,yaw:18*Vn,pitch:-6*Vn,roll:0},genis:{w:7.3,wOran:.92,h:5.6,xOran:.37,sol:-.05,ayak:.22,zemin:-2.6},dar:{kenar:.7,h:3.75,x:0,y:2.15,zemin:.12,metinPay:.1},hareket:{yat:[.14,-.07],salinim:3*Vn,salinimHiz:.7,yakin:.15,uzak:.75,kalkis:.16,kalkSure:.1,inSure:.55,yonSure:.12,ampulAski:5.9},cark:{bos:.15,enHiz:11,sonum:.8,tik:7,surukleme:1.5},direk:.9,bilezik:.2,bavul:[.9,.6],mektup:[1,.8],ampul:{esik:[.1,.18,.3],salinim:.05,hiz:1.8,merkez:[0,-.35,0],hale:4.6,guc:.85,darX:-.4},kilit:{tur:5.4,ac:[1.5,1.72],don:[1.7,2.2],geri:[3.5,3.95],kapa:[3.95,4.08],kalk:.36,aci:.62,mil:.84},igne:{tur:2.8,vuruslar:[[.5,.5,.36],[1,.3,.1]]},ev:.5,arac:[.05,.7],sise:[.2,.45],tus:{bas:.35,sonAra:1.5,ara:.62,sure:.42,derin:.13,sira:[2,6,4,5,3,7]},imlec:{tur:4.2,yol:[.62,-.42],git:[.5,1.3],tik:[1.5,.32,.2],don:[2.7,3.7]},nokta:{tur:1.5,ara:.16,sure:.5,boy:.2},anahtar:1.5,ibre:{deger:[74,12,5],hiz:[.8,2.1],kalk:1.3,mil:[.56,1.12],aci:[135,2.7]},isik:{hiz:2.4,sinif:5,ara:.4,faz:1.7,esik:-.35,sonuk:.3}},donusum:{pay:.42,kesikPay:.72,ucus:.22,boy:[.2,.12,.04],yol:[1.5,.55,1.5],tur:1.25,dar:.55,renk:[.3,.7],puruz:.32,hiz:14,hizSure:.22,sure:1.15,anaSure:1.25,kayma:.9,ikili:[.12,.88],isik:[[0,.16],[.8,1]],kodDalgaPay:.38,hareketBas:.92,ucSure:.2,zeminSure:.16,siraHiz:1.9,siraIvme:6,siraAra:.08,cevir:{sure:.72,darSure:.62,pay:.42,kalkis:.1,bekle:.8},one:{sure:550,git:480,don:4e3,kapanis:500,kilit:260,belir:220,golge:.08,tasma:.04,panel:[1760,1120,20,20,1100,40],ekran:[640,1386,16,54,1370,79]}}};var ld=0,$c=1,cd=2;var Es=1,ud=2,pr=3,gi=0,Bt=1,yi=2,Ts=0,mr=1,Qc=2,jc=3,eu=4,hd=5;var Cs=100,dd=101,fd=102,pd=103,md=104,gd=200,yd=201,xd=202,_d=203,tu=204,nu=205,vd=206,Sd=207,Md=208,bd=209,wd=210,Ad=211,Ed=212,Td=213,Cd=214,xo=0,_o=1,vo=2,er=3,So=4,Mo=5,bo=6,wo=7,iu=0,kd=1,Rd=2,xi=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6,ha=7;var uu=300,Ui=301,ls=302,da=303,fa=304,Ao=1e3,di=1001,Eo=1002,Ut=1003,Yo=1004;var hu=1005;var Cn=1006,Id=1007;var zi=1008;var In=1009,du=1010,fu=1011,gr=1012,Ko=1013,ii=1014,zn=1015,si=1016,Zo=1017,Jo=1018,ks=1020,pu=35902,mu=35899,gu=1021,yu=1022,ri=1023,pi=1026,_i=1027,$o=1028,Qo=1029,cs=1030,jo=1031;var el=1033,pa=33776,ma=33777,ga=33778,ya=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,xa=37490,ul=37491,hl=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,yl=37814,xl=37815,_l=37816,vl=37817,Sl=37818,Ml=37819,bl=37820,wl=37821,Al=36492,El=36494,Tl=36495,Cl=36283,kl=36284,_a=36285,Rl=36286;var Gr=2300,To=2301,mo=2302,Gc=2303,Wc=2400,Xc=2401,qc=2402;var Pd=3200,xu=3201;var Il=0,Dd=1,Oi="",_n="srgb",Wr="srgb-linear",Xr="linear",Et="srgb";var go=7680;var Ld=519,Fd=512,Nd=513,Ud=514,_u=515,zd=516,Od=517,vu=518,Su=519,Bd=35044,Pl=35048;var Mu="300 es",Gn=2e3,tr=2001;function km(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rm.Float16Array=Float16Array);function Im(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vd(){let n=nr("canvas");return n.style.display="block",n}var Ih={},ir=null;function bu(...n){let e="THREE."+n.shift();ir?ir("log",e,...n):console.log(e,...n)}function Hd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=Hd(n);let e="THREE."+n.shift();if(ir)ir("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Hd(n);let e="THREE."+n.shift();if(ir)ir("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fi(...n){let e=n.join(" ");e in Ih||(Ih[e]=!0,tt(...n))}function Gd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wd={[xo]:xo,[vo]:bo,[So]:So,[er]:Mo,[_o]:_o,[bo]:vo,[wo]:wo,[Mo]:er},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,Co=180/Math.PI;function va(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Pm(n,e){return(n%e+e)%e}function vc(n,e,t){return(1-t)*n+t*e}function Dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Lm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),b=Math.sin(S);g=Math.sin(g*S)/b,o=Math.sin(o*S)/b,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new se,Ph=new _t,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],p=s[3],g=s[6],S=s[1],b=s[4],M=s[7],A=s[2],v=s[5],y=s[8];return r[0]=a*x+o*S+l*A,r[3]=a*p+o*b+l*v,r[6]=a*g+o*M+l*y,r[1]=c*x+h*S+d*A,r[4]=c*p+h*b+d*v,r[7]=c*g+h*M+d*y,r[2]=u*x+f*S+m*A,r[5]=u*p+f*b+m*v,r[8]=u*g+f*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new it,Dh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var yt=Fm();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zs===void 0&&(zs=nr("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Um=0,wc=new se,cn=class n extends mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=di,s=di,r=Cn,a=zi,o=ri,l=In,c=n.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=va(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ao:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ao:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=uu;cn.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,A=(g+1)/2,v=(h+u)/4,y=(d+x)/4,_=(m+p)/4;return b>M&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=v/i,r=y/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=_/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=_/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Ro{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qr=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,m,x,p)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Om)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),$i.crossVectors(i,Ln),$i.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),$i.crossVectors(i,Ln)),$i.normalize(),Ha.crossVectors(Ln,$i),s[0]=$i.x,s[4]=Ha.x,s[8]=Ln.x,s[1]=$i.y,s[5]=Ha.y,s[9]=Ln.y,s[2]=$i.z,s[6]=Ha.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],S=i[3],b=i[7],M=i[11],A=i[15],v=s[0],y=s[4],_=s[8],F=s[12],C=s[1],X=s[5],E=s[9],q=s[13],G=s[2],V=s[6],K=s[10],k=s[14],z=s[3],L=s[7],U=s[11],P=s[15];return r[0]=a*v+o*C+l*G+c*z,r[4]=a*y+o*X+l*V+c*L,r[8]=a*_+o*E+l*K+c*U,r[12]=a*F+o*q+l*k+c*P,r[1]=h*v+d*C+u*G+f*z,r[5]=h*y+d*X+u*V+f*L,r[9]=h*_+d*E+u*K+f*U,r[13]=h*F+d*q+u*k+f*P,r[2]=m*v+x*C+p*G+g*z,r[6]=m*y+x*X+p*V+g*L,r[10]=m*_+x*E+p*K+g*U,r[14]=m*F+x*q+p*k+g*P,r[3]=S*v+b*C+M*G+A*z,r[7]=S*y+b*X+M*V+A*L,r[11]=S*_+b*E+M*K+A*U,r[15]=S*F+b*q+M*k+A*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],S=l*f-c*u,b=o*f-c*d,M=o*u-l*d,A=a*f-c*h,v=a*u-l*h,y=a*d-o*h;return t*(x*S-p*b+g*M)-i*(m*S-p*A+g*v)+s*(m*b-x*A+g*y)-r*(m*M-x*v+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],S=t*o-i*a,b=t*l-s*a,M=t*c-r*a,A=i*l-s*o,v=i*c-r*o,y=s*c-r*l,_=h*x-d*m,F=h*p-u*m,C=h*g-f*m,X=d*p-u*x,E=d*g-f*x,q=u*g-f*p,G=S*q-b*E+M*X+A*C-v*F+y*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return e[0]=(o*q-l*E+c*X)*V,e[1]=(s*E-i*q-r*X)*V,e[2]=(x*y-p*v+g*A)*V,e[3]=(u*v-d*y-f*A)*V,e[4]=(l*C-a*q-c*F)*V,e[5]=(t*q-s*C+r*F)*V,e[6]=(p*M-m*y-g*b)*V,e[7]=(h*y-u*M+f*b)*V,e[8]=(a*E-o*C+c*_)*V,e[9]=(i*C-t*E-r*_)*V,e[10]=(m*v-x*M+g*S)*V,e[11]=(d*M-h*v-f*S)*V,e[12]=(o*F-a*X-l*_)*V,e[13]=(t*X-i*F+s*_)*V,e[14]=(x*b-m*A-p*S)*V,e[15]=(h*A-d*b+u*S)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,p=a*d,g=o*d,S=l*c,b=l*h,M=l*d,A=i.x,v=i.y,y=i.z;return s[0]=(1-(x+g))*A,s[1]=(f+M)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(u+g))*v,s[6]=(p+S)*v,s[7]=0,s[8]=(m+b)*y,s[9]=(p-S)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,d=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Gn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===tr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Gn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===tr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new se,Qn=new pt,zm=new se(0,0,0),Om=new se(1,1,1),$i=new se,Ha=new se,Ln=new se,Fh=new pt,Nh=new _t,sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,Uh=new se,Bs=new _t,Ci=new pt,Ga=new se,Ur=new se,Vm=new se,Hm=new _t,zh=new se(1,0,0),Oh=new se(0,1,0),Bh=new se(0,0,1),Vh={type:"added"},Gm={type:"removed"},Vs={type:"childadded",child:null},Ac={type:"childremoved",child:null},Ec=!0,Tc=!0,Rn=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new se,t=new sn,i=new _t,s=new se(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new it}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ga.copy(e):Ga.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ur,Ga,this.up):Ci.lookAt(Ga,Ur,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=e}};Rn.DEFAULT_UP=new se(0,1,0);var Di=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Cc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Pm(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Cc(a,r,e+1/3),this.g=Cc(a,r,e),this.b=Cc(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let i=Xd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return yt.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=_n){yt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(vs),jn.s===0&&(jn.h=vs.h),vs.s===0&&(vs.h=jn.h);let i=vc(jn.h,vs.h,t),s=vc(jn.s,vs.s,t),r=vc(jn.l,vs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new rt;rt.NAMES=Xd;var or=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new se,ki=new se,kc=new se,Ri=new se,Hs=new se,Gs=new se,Hh=new se,Rc=new se,Ic=new se,Pc=new se,Dc=new Tt,Lc=new Tt,Fc=new Tt,Yr=class n{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),ki.subVectors(i,t),kc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(ki),l=ei.dot(kc),c=ki.dot(ki),h=ki.dot(kc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Dc.setScalar(0),Lc.setScalar(0),Fc.setScalar(0),Dc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,i),Fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),ki.subVectors(e,t),ei.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ei.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Gs.subVectors(r,i),Rc.subVectors(e,i);let l=Hs.dot(Rc),c=Gs.dot(Rc);if(l<=0&&c<=0)return t.copy(i);Ic.subVectors(e,s);let h=Hs.dot(Ic),d=Gs.dot(Ic);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Hs,a);Pc.subVectors(e,r);let f=Hs.dot(Pc),m=Gs.dot(Pc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Gs,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Hh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Hh,o);let g=1/(p+x+u);return a=x*g,o=u*g,t.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),Xa.subVectors(this.max,zr),Ws.subVectors(e.a,zr),Xs.subVectors(e.b,zr),qs.subVectors(e.c,zr),!Nc(Xm,Ws,Xs,qs,Xa)))return!1;Qi.subVectors(Xs,Ws),ji.subVectors(qs,Xs),Ss.subVectors(Ws,qs);let t=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-Ss.y,Ss.x,0];return Nc(t,Ws,Xs,qs,Xa)?(qa.crossVectors(Qi,ji),t=[qa.x,qa.y,qa.z],Nc(t,Ws,Xs,qs,Xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new se,new se,new se,new se,new se,new se,new se,new se],ti=new se,Wa=new Wn,Ws=new se,Xs=new se,qs=new se,Qi=new se,ji=new se,Ss=new se,zr=new se,Xa=new se,qa=new se,Ms=new se,Xm=[1,0,0,0,1,0,0,0,1];function Nc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ms.fromArray(n,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new se,Ya=new je,qm=0,vn=class extends mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?wu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lm(e,this.array)}};var Kr=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zr=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tn=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ym=new Wn,Or=new se,Uc=new se,ts=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ym.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(Uc)),this.expandByPoint(Or.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Km=0,Hn=new pt,zc=new Rn,Ys=new se,Fn=new Wn,Br=new Wn,ui=new se,Ka=new se,Za=new se,Xn=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(km(e)?Zr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,Fn.min),Za.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(Ka.addVectors(Fn.min,Br.min),Za.addVectors(Fn.max,Br.max),Fn.expandByPoint(Ka),Fn.expandByPoint(Za)):(Fn.expandByPoint(Br.min),Fn.expandByPoint(Br.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ui.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),ui.add(Ys)),s=Math.max(s,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new se,l[F]=new se;let h=new se,d=new se,u=new se,f=new je,m=new je,x=new je,p=new se,g=new se;function S(F,C,X){c[F]=c[C]=c[X]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,X),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,X),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let E=1/(m.x*x.y-x.x*m.y);isFinite(E)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(E),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(E),o[F].add(p),o[C].add(p),o[X].add(p),l[F].add(g),l[C].add(g),l[X].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,C=b.length;F<C;++F){let X=b[F],E=X.start,q=X.count;for(let G=E,V=Math.min(e.count,E+q);G<V;G+=3)S(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let M=new se,A=new se,v=new se,y=new se;function _(F){v.fromBufferAttribute(s,F),y.copy(v);let C=o[F];M.copy(C),M.sub(v.multiplyScalar(v.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),A.crossVectors(y,C);let E=A.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,E)}for(let F=0,C=i.count;F<C;++F)c[F]&&_(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new se,r=new se,a=new se,o=new se,l=new se,c=new se,h=new se,d=new se;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new vn(u,h,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new se,Zm=new se,Jm=new it,ni=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oc.subVectors(i,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$m=0,Fi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=va(),this.name="",this.type="Material",this.blending=mr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new se,Bc=new se,Ja=new se,$a=new se,Jr=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bc.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=$a.dot(this.direction),l=-$a.dot(Ja),c=$a.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bc).addScaledVector(Ja,u),f}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=i.x-a.x,S=i.y-a.y,b=i.z-a.z,M=Math.abs(l),A=Math.abs(c),v=Math.abs(h),y,_,F,C,X,E,q,G,V,K,k,z;if(M>=A&&M>=v?(F=l,E=d,V=m,z=g,l>=0?(y=c,_=h,C=u,X=f,q=x,G=p,K=S,k=b):(y=h,_=c,C=f,X=u,q=p,G=x,K=b,k=S)):A>=v?(F=c,E=u,V=x,z=S,c>=0?(y=h,_=l,C=f,X=d,q=p,G=m,K=b,k=g):(y=l,_=h,C=d,X=f,q=m,G=p,K=g,k=b)):(F=h,E=f,V=p,z=b,h>=0?(y=l,_=c,C=d,X=u,q=m,G=x,K=g,k=S):(y=c,_=l,C=u,X=d,q=x,G=m,K=S,k=g)),F===0)return null;let L=y/F,U=_/F,P=1/F,I=C-L*E,H=X-U*E,B=q-L*V,O=G-U*V,J=K-L*z,le=k-U*z,ne=J*O-le*B,ye=I*le-H*J,be=B*H-O*I;if(s){if(ne<0||ye<0||be<0)return null}else if((ne<0||ye<0||be<0)&&(ne>0||ye>0||be>0))return null;let ge=ne+ye+be;if(ge===0)return null;let Ee=P*(ne*E+ye*V+be*z);return(ge>0?Ee<0:Ee>0)?null:this.at(Ee/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lr=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new pt,bs=new Jr,Qa=new ts,Wh=new se,ja=new se,eo=new se,to=new se,Xh=new se,qh=new se,Yh=new se,no=new je,io=new je,so=new je,Vc=new Tt,ro=new Tt,Kh=new se,ao=new se,rn=class extends Rn{constructor(e=new Xn,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Vc.fromBufferAttribute(a[c],t),o?ro.addScaledVector(Vc,d):ro.addScaledVector(Vc.sub(i),d))}i.add(ro)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(Qa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Qa,Wh)===null||bs.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,A=b;M<A;M+=3){let v=o.getX(M),y=o.getX(M+1),_=o.getX(M+2);s=oo(this,g,e,i,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let S=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);s=oo(this,a,e,i,c,h,d,S,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,A=b;M<A;M+=3){let v=M,y=M+1,_=M+2;s=oo(this,g,e,i,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let S=p,b=p+1,M=p+2;s=oo(this,a,e,i,c,h,d,S,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Qm(n,e,t,i,s,r,a,o){let l;if(e.side===Bt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:n}}function oo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ja),n.getVertexAttribute("position",l,eo),n.getVertexAttribute("position",c,to);let h=Qm(n,e,t,i,ja,eo,to,Kh);if(h){let d=new se;Yr.getBarycoord(Kh,ja,eo,to,d),s&&(n.getVertexAttribute("uv",o,no),n.getVertexAttribute("uv",l,io),n.getVertexAttribute("uv",c,so),h.uv=new je().addScaledVector(no,d.x).addScaledVector(io,d.y).addScaledVector(so,d.z)),r&&(n.getVertexAttribute("uv1",o,no),n.getVertexAttribute("uv1",l,io),n.getVertexAttribute("uv1",c,so),h.uv1=new je().addScaledVector(no,d.x).addScaledVector(io,d.y).addScaledVector(so,d.z)),a&&(n.getVertexAttribute("normal",o,Xh),n.getVertexAttribute("normal",l,qh),n.getVertexAttribute("normal",c,Yh),h.normal=new se().addScaledVector(Xh,d.x).addScaledVector(qh,d.y).addScaledVector(Yh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new se,materialIndex:0};Yr.getNormal(ja,eo,to,u.normal),h.face=u,h.barycoord=d}return h}var $r=class extends cn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ut,h=Ut,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new pt,Zh=new pt,lo=[],Jh=new Wn,jm=new pt,Vr=new rn,Hr=new ts,Qr=class extends rn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),Jh.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),Hr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Zh.multiplyMatrices(i,Ks),Vr.matrixWorld=Zh,Vr.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,$o,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ts,e0=new je(.5,.5),co=new se,ns=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],S=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-m,A-S).normalize(),s[1].setComponents(c+a,f+h,g+m,A+S).normalize(),s[2].setComponents(c+o,f+d,g+x,A+b).normalize(),s[3].setComponents(c-o,f-d,g-x,A-b).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,g-p,A-M).normalize();else if(s[4].setComponents(c-l,f-u,g-p,A-M).normalize(),t===Gn)s[5].setComponents(c+l,f+u,g+p,A+M).normalize();else if(t===tr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=e0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new pt,Po=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ns),i[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jr=class extends cn{constructor(e=[],t=Ui,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ni=class extends cn{constructor(e,t,i=ii,s,r,a,o=Ut,l=Ut,c,h=pi,d=1){if(h!==pi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends Ni{constructor(e,t=ii,i=Ui,s,r,a=Ut,o=Ut,l,c=pi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},is=class n extends Xn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(d,2));function m(x,p,g,S,b,M,A,v,y,_,F){let C=M/y,X=A/_,E=M/2,q=A/2,G=v/2,V=y+1,K=_+1,k=0,z=0,L=new se;for(let U=0;U<K;U++){let P=U*X-q;for(let I=0;I<V;I++){let H=I*C-E;L[x]=H*S,L[p]=P*b,L[g]=G,c.push(L.x,L.y,L.z),L[x]=0,L[p]=0,L[g]=v>0?1:-1,h.push(L.x,L.y,L.z),d.push(I/y),d.push(1-U/_),k+=1}}for(let U=0;U<_;U++)for(let P=0;P<y;P++){let I=u+P+V*U,H=u+P+V*(U+1),B=u+(P+1)+V*(U+1),O=u+(P+1)+V*U;l.push(I,H,O),l.push(H,B,O),z+=6}o.addGroup(f,z,F),f+=z,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var na=class n extends Xn{constructor(e=[new je(0,-.5),new je(.5,0),new je(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new se,u=new je,f=new se,m=new se,x=new se,p=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let S=0;S<=t;S++){let b=i+S*h*s,M=Math.sin(b),A=Math.cos(b);for(let v=0;v<=e.length-1;v++){d.x=e[v].x*M,d.y=e[v].y,d.z=e[v].x*A,a.push(d.x,d.y,d.z),u.x=S/t,u.y=v/(e.length-1),o.push(u.x,u.y);let y=l[3*v+0]*M,_=l[3*v+1],F=l[3*v+0]*A;c.push(y,_,F)}}for(let S=0;S<t;S++)for(let b=0;b<e.length-1;b++){let M=b+S*e.length,A=M,v=M+e.length,y=M+e.length+1,_=M+1;r.push(A,v,_),r.push(y,_,v)}this.setIndex(r),this.setAttribute("position",new Tn(a,3)),this.setAttribute("uv",new Tn(o,2)),this.setAttribute("normal",new Tn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ss=class n extends Xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let S=g*u-a;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-S,0),x.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let b=S+c*g,M=S+c*(g+1),A=S+1+c*(g+1),v=S+1+c*g;f.push(b,M,v),f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new Tn(m,3)),this.setAttribute("normal",new Tn(x,3)),this.setAttribute("uv",new Tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ia=class extends Fi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new rt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Rs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Qh(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Rs(n[t]);for(let s in i)e[s]=i[s]}return e}function Qh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function t0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Au(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var qd={clone:Rs,merge:Sn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new se().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Do=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cr=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ur=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function uo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=e,o=2*t-i;break;case qc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:a=e,l=2*i-t;break;case qc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,S=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-f)*p+(1.5+f)*x+.5*m,M=f*p-f*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+S*a[c+A]+b*a[l+A]+M*a[d+A];return r}},No=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Uo=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(s-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*u+m*2,S=d[g],b=d[g+1],M=e*u+m*2,A=h[M],v=h[M+1],y=r0(i,t,S,A,s);r[m]=Yd(y,x,b,v,p)}return r}};function Yd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function s0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function r0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Yd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=s0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),uo(e.settings)&&(i.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;uo(this.settings)&&(jh(this.settings.inTangents,e),jh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;uo(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Im(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ed(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=To;var as=class extends Un{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Gr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Bo.prototype.ValueTypeName="number";var Vo=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)_t.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Un{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Gr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Ho.prototype.ValueTypeName="vector";var yo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(td(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!td(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function td(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Go=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kd=new Go,hr=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=new WeakMap,Wo=class extends hr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Js.get(a);d===void 0&&(d=[],Js.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=nr("img");function l(){h(),t&&t(this);let d=Js.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),yo.remove(`image:${e}`);let u=Js.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ra=class extends hr{constructor(e){super(e)}load(e,t,i,s){let r=new cn,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},aa=class extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hc=new pt,nd=new se,id=new se,Xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new se,fo=new _t,hi=new se,la=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,fo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ho,fo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},es=new se,sd=new je,rd=new je,En=class extends la{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_c*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ca=class extends la{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends Xo{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $s=-90,Qs=1,fr=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En($s,Qs,e,t);s.layers=this.layers,this.add(s);let r=new En($s,Qs,e,t);r.layers=this.layers,this.add(r);let a=new En($s,Qs,e,t);a.layers=this.layers,this.add(a);let o=new En($s,Qs,e,t);o.layers=this.layers,this.add(o);let l=new En($s,Qs,e,t);l.layers=this.layers,this.add(l);let c=new En($s,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qo=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eu="\\[\\]\\.:\\/",a0=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",o0="[^"+Eu.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Tu),c0=/(WCOD+)?/.source.replace("WCOD",o0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),d0=new RegExp("^"+l0+c0+u0+h0+"$"),f0=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Kc=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(i)||po.includes(t.objectIndex)||po.includes(s)||po.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Kc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W1=new Float32Array(1);var ad=new pt,ua=class{constructor(e,t,i=0,s=1/0){this.ray=new Jr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ad.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(e,t=!0,i=[]){return Zc(e,this,i,t),i.sort(od),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Zc(e[s],this,i,t);return i.sort(od),i}};function od(n,e){return n.distance-e.distance}function Zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zc(r[a],e,t,!0)}}var Jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Cu(n,e,t,i){let s=p0(i);switch(t){case gu:return n*e;case $o:return n*e/s.components*s.byteLength;case Qo:return n*e/s.components*s.byteLength;case cs:return n*e*2/s.components*s.byteLength;case jo:return n*e*2/s.components*s.byteLength;case yu:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case el:return n*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case rl:case al:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case xa:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case El:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _a:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p0(n){switch(n){case In:case du:return{byteLength:1,components:1};case gr:case fu:case si:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case ii:case Ko:case zn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function g0(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let x=u[f],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform float backgroundBlurriness;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:y0,alphahash_pars_fragment:x0,alphamap_fragment:_0,alphamap_pars_fragment:v0,alphatest_fragment:S0,alphatest_pars_fragment:M0,aomap_fragment:b0,aomap_pars_fragment:w0,batching_pars_vertex:A0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:C0,bsdfs:k0,iridescence_fragment:R0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:F0,color_fragment:N0,color_pars_fragment:U0,color_pars_vertex:z0,color_vertex:O0,common:B0,defaultnormal_vertex:V0,displacementmap_pars_vertex:H0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:K0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:J0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:lg,envmap_vertex:Q0,fog_vertex:j0,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:ug,lights_phong_fragment:hg,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:yg,lightprobes_pars_fragment:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Ag,map_particle_pars_fragment:Eg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:kg,morphcolor_vertex:Rg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Pg,morphtarget_vertex:Dg,normal_fragment_begin:Lg,normal_fragment_maps:Fg,normal_pars_fragment:Ng,normal_pars_vertex:Ug,normal_vertex:zg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Kg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:jg,shadowmap_vertex:ey,shadowmask_pars_fragment:ty,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:ay,specularmap_pars_fragment:oy,tonemapping_fragment:ly,tonemapping_pars_fragment:cy,transmission_fragment:uy,transmission_pars_fragment:hy,uv_pars_fragment:dy,uv_pars_vertex:fy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:yy,backgroundCube_vert:xy,backgroundCube_frag:_y,cube_vert:vy,cube_frag:Sy,depth_vert:My,depth_frag:by,distance_vert:wy,distance_frag:Ay,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:Cy,linedashed_frag:ky,meshbasic_vert:Ry,meshbasic_frag:Iy,meshlambert_vert:Py,meshlambert_frag:Dy,meshmatcap_vert:Ly,meshmatcap_frag:Fy,meshnormal_vert:Ny,meshnormal_frag:Uy,meshphong_vert:zy,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:Vy,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Wy,points_frag:Xy,shadow_vert:qy,shadow_frag:Yy,sprite_vert:Ky,sprite_frag:Zy},ba=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:Ts});r.uniforms.tEquirect.value=t;let a=new rn(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=Cn),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Nl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new rn(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ui||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(n,e,t){return new ba(n,{minFilter:zi,generateMipmaps:e,type:si,colorSpace:Wr,depthBuffer:t})}function _r(n,e,t){return new qn({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Bt,blending:Ts,depthTest:!1,depthWrite:!1})}function Zd(n){return _r(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jd(n){return _r(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jy=256,$d=256,$y=512,Iu=class{constructor(e){this._cubeMapGenerator=new Nl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dl(6/r),16),Jy),o=Math.min(2*a,$d),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ul(a,!1,!1),i.texture.minFilter=Cn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Dl(s),$d),$y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qy(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Si={basic:{uniforms:Sn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Sn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Sn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Sn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Sn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Sn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Sn([ze.points,ze.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Sn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Sn([ze.common,ze.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Sn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Sn([ze.sprite,ze.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Sn([ze.common,ze.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Sn([ze.lights,ze.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Si.physical={uniforms:Sn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Ll={r:0,b:0,g:0},jy=new pt,xf=new it;xf.set(-1,0,0,0,1,0,0,0,1);function ex(n,e,t,i,s,r){let a=new rt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function x(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let y=v.mapping;(y===Ui||y===ls||y===da||y===fa)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(A):v=e.get(v)}return v}function p(A){let v=A.background,y=f.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(A,y));let _=A.backgroundBlurriness;if(y.texture!==v||y.version!==v.pmremVersion||y.blurriness!==_){let F=v.image;if(!(F&&(v.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;m===null&&(m=new Iu(n)),y.renderTarget=m.fromTexture(v,_,y.renderTarget),y.texture!==v&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),v.addEventListener("dispose",y.onTextureDispose),y.texture=v),y.version=v.pmremVersion,y.blurriness=_}return y.renderTarget.texture}function g(A){let v=!1,y=x(A);y===null?b(a,o):y&&y.isColor&&(b(y,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,v){let y=x(v);y&&y.isCubeTexture?(c===void 0&&(c=new rn(new is(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Rs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xf),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new rn(new ss(2,2),new qn({name:"BackgroundMaterial",uniforms:Rs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,v){A.getRGB(Ll,Au(n)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:g,addToRenderList:S,dispose:M}}function tx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(X,E,q,G,V){let K=!1,k=d(X,G,q,E);r!==k&&(r=k,c(r.object)),K=f(X,G,q,V),K&&m(X,G,q,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(X,E,q,G),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function d(X,E,q,G){let V=G.wireframe===!0,K=i[E.id];K===void 0&&(K={},i[E.id]=K);let k=X.isInstancedMesh===!0?X.id:0,z=K[k];z===void 0&&(z={},K[k]=z);let L=z[q.id];L===void 0&&(L={},z[q.id]=L);let U=L[V];return U===void 0&&(U=u(l()),L[V]=U),U}function u(X){let E=[],q=[],G=[];for(let V=0;V<t;V++)E[V]=0,q[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:q,attributeDivisors:G,object:X,attributes:{},index:null}}function f(X,E,q,G){let V=r.attributes,K=E.attributes,k=0,z=q.getAttributes();for(let L in z)if(z[L].location>=0){let P=V[L],I=K[L];if(I===void 0&&(L==="instanceMatrix"&&X.instanceMatrix&&(I=X.instanceMatrix),L==="instanceColor"&&X.instanceColor&&(I=X.instanceColor)),P===void 0||P.attribute!==I||I&&P.data!==I.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function m(X,E,q,G){let V={},K=E.attributes,k=0,z=q.getAttributes();for(let L in z)if(z[L].location>=0){let P=K[L];P===void 0&&(L==="instanceMatrix"&&X.instanceMatrix&&(P=X.instanceMatrix),L==="instanceColor"&&X.instanceColor&&(P=X.instanceColor));let I={};I.attribute=P,P&&P.data&&(I.data=P.data),V[L]=I,k++}r.attributes=V,r.attributesNum=k,r.index=G}function x(){let X=r.newAttributes;for(let E=0,q=X.length;E<q;E++)X[E]=0}function p(X){g(X,0)}function g(X,E){let q=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;q[X]=1,G[X]===0&&(n.enableVertexAttribArray(X),G[X]=1),V[X]!==E&&(n.vertexAttribDivisor(X,E),V[X]=E)}function S(){let X=r.newAttributes,E=r.enabledAttributes;for(let q=0,G=E.length;q<G;q++)E[q]!==X[q]&&(n.disableVertexAttribArray(q),E[q]=0)}function b(X,E,q,G,V,K,k){k===!0?n.vertexAttribIPointer(X,E,q,V,K):n.vertexAttribPointer(X,E,q,G,V,K)}function M(X,E,q,G){x();let V=G.attributes,K=q.getAttributes(),k=E.defaultAttributeValues;for(let z in K){let L=K[z];if(L.location>=0){let U=V[z];if(U===void 0&&(z==="instanceMatrix"&&X.instanceMatrix&&(U=X.instanceMatrix),z==="instanceColor"&&X.instanceColor&&(U=X.instanceColor)),U!==void 0){let P=U.normalized,I=U.itemSize,H=e.get(U);if(H===void 0)continue;let B=H.buffer,O=H.type,J=H.bytesPerElement,le=O===n.INT||O===n.UNSIGNED_INT||U.gpuType===Ko;if(U.isInterleavedBufferAttribute){let ne=U.data,ye=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,be=U.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let ge=0;ge<L.locationSize;ge++)g(L.location+ge,ne.meshPerAttribute);X.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ge=0;ge<L.locationSize;ge++)p(L.location+ge);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ge=0;ge<L.locationSize;ge++)b(L.location+ge,I/L.locationSize,O,P,ye*J,(be+I/L.locationSize*ge)*J,le)}else{if(U.isInstancedBufferAttribute){for(let ne=0;ne<L.locationSize;ne++)g(L.location+ne,U.meshPerAttribute);X.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ne=0;ne<L.locationSize;ne++)p(L.location+ne);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ne=0;ne<L.locationSize;ne++)b(L.location+ne,I/L.locationSize,O,P,I*J,I/L.locationSize*ne*J,le)}}else if(k!==void 0){let P=k[z];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(L.location,P);break;case 3:n.vertexAttrib3fv(L.location,P);break;case 4:n.vertexAttrib4fv(L.location,P);break;default:n.vertexAttrib1fv(L.location,P)}}}}S()}function A(){F();for(let X in i){let E=i[X];for(let q in E){let G=E[q];for(let V in G){let K=G[V];for(let k in K)h(K[k].object),delete K[k];delete G[V]}}delete i[X]}}function v(X){if(i[X.id]===void 0)return;let E=i[X.id];for(let q in E){let G=E[q];for(let V in G){let K=G[V];for(let k in K)h(K[k].object),delete K[k];delete G[V]}}delete i[X.id]}function y(X){for(let E in i){let q=i[E];for(let G in q){let V=q[G];if(V[X.id]===void 0)continue;let K=V[X.id];for(let k in K)h(K[k].object),delete K[k];delete V[X.id]}}}function _(X){for(let E in i){let q=i[E],G=X.isInstancedMesh===!0?X.id:0,V=q[G];if(V!==void 0){for(let K in V){let k=V[K];for(let z in k)h(k[z].object),delete k[z];delete V[K]}delete q[G],Object.keys(q).length===0&&delete i[E]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function nx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ix(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ri&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let _=y===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==In&&y!==zn&&!_&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:v}}function sx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ni,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:i,b=S*4,M=g.clippingState||null;l.value=M,M=h(m,u,b,f);for(let A=0;A!==b;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,M=f;b!==x;++b,M+=4)a.copy(d[b]).applyMatrix4(S,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Qd=256,rx=3,ax=20,_f=256,vf=16,ox=3,lx=new se,cx=new rt,xr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=lx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(cx));let p=new fr(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,Dl(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===ls?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ul(e,!1,!1),i=Math.log2(e)-rx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ux(),this._integrationMaterial=hx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ox)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function ux(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`)}function hx(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function dx(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function fx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===da||f===fa)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new ba(m.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===da||f===fa,x=f===Ui||f===ls;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new xr(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return m&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new xr(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===da?u.mapping=Ui:f===fa&&(u.mapping=ls),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function px(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fi("WebGLRenderer: "+i+" extension not supported."),s}}}function mx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=x!==null?x.count:p.count-1,b=p.count>=65535?Zr:Kr,M=new b(Math.ceil(S/3)*6,1),A=M.array;if(x!==null){let y=x.array;g=x.version;for(let _=0,F=0;_<S;_+=3){let C=y[_+0],X=y[_+1],E=y[_+2];A[F++]=C,A[F++]=X,A[F++]=X,A[F++]=E,A[F++]=E,A[F++]=C}}else{g=p.version;for(let y=0,_=0;y<S;y+=3){let F=y+0,C=y+1,X=y+2;A[_++]=F,A[_++]=C,A[_++]=C,A[_++]=X,A[_++]=X,A[_++]=F}}M.version=g;let v=r.get(m);v&&e.remove(v),r.set(m,M)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function gx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xx(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let F=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*A*4*d),y=new qr(v,M,A,d);y.type=zn,y.needsUpdate=!0;let _=b*4;for(let C=0;C<d;C++){let X=p[C],E=g[C],q=S[C],G=M*A*4*C;for(let V=0;V<X.count;V++){let K=V*_;f===!0&&(s.fromBufferAttribute(X,V),v[G+K+0]=s.x,v[G+K+1]=s.y,v[G+K+2]=s.z,v[G+K+3]=0),m===!0&&(s.fromBufferAttribute(E,V),v[G+K+4]=s.x,v[G+K+5]=s.y,v[G+K+6]=s.z,v[G+K+7]=0),x===!0&&(s.fromBufferAttribute(q,V),v[G+K+8]=s.x,v[G+K+9]=s.y,v[G+K+10]=s.z,v[G+K+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new je(M,A)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _x(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vx={[su]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[ha]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function Sx(n,e,t,i,s,r){let a=new Nn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xn;h.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tn([0,2,0,0,2,0],2));let d=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rn(h,d),f=new ca(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,S=null,b=[],M=!1,A=performance.now();this.setSize=function(v,y){a.setSize(v,y),o!==null&&o.setSize(v,y),l!==null&&l.setSize(v,y);for(let _=0;_<b.length;_++){let F=b[_];F.setSize&&F.setSize(v,y)}},this.setEffects=function(v){b=v,M=b.length>0&&b[0].isRenderPass===!0;let y=a.width,_=a.height;b.length>0&&o===null&&(o=new Nn(y,_,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(y,_,{type:si,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&b.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Ni(y,_),r===!0&&(c.format=_i,c.type=ks)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<b.length;C++){let X=b[C];X.setSize&&X.setSize(y,_),F&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(v,y){if(p||v.toneMapping===xi&&b.length===0)return!1;if(S=y,y!==null){let _=y.width,F=y.height;(a.width!==_||a.height!==F)&&this.setSize(_,F)}return M===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=g,p=!0;let y=performance.now(),_=(y-A)/1e3;A=y;let F=a,C=o;for(let X=0;X<b.length;X++){let E=b[X];E.enabled!==!1&&(E.render(v,C,F,_),E.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(m!==v.outputColorSpace||x!==v.toneMapping){m=v.outputColorSpace,x=v.toneMapping,d.defines={},yt.getTransfer(m)===Et&&(d.defines.SRGB_TRANSFER="");let X=vx[x];X&&(d.defines[X]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,v.setRenderTarget(S),v.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Sf=new cn,Mf=new Ni(1,1),bf=new ea(1),wf=new qr,Af=new Io,Ef=new jr,jd=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ol(n,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),jt(t,i)}}function Tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),jt(t,i)}}function Cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;tf.set(i),n.uniformMatrix4fv(this.addr,!1,tf),jt(t,i)}}function kx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Bl(n){return n.version===0&&(n.compareFunction=Su,n.needsUpdate=!0),n}function Ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bl(Mf):r=Sf,t.setTexture2D(e||r,s)}function zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Af,s)}function Ox(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bl(bf):r=Ef,t.setTextureCube(e||r,s)}function Bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wf,s)}function Vx(n){switch(n){case 5126:return Mx;case 35664:return bx;case 35665:return wx;case 35666:return Ax;case 35674:return Ex;case 35675:return Tx;case 35676:return Cx;case 5124:case 35670:return kx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Dx;case 36294:return Lx;case 36295:return Fx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function Hx(n,e){n.uniform1fv(this.addr,e)}function Gx(n,e){let t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Wx(n,e){let t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Xx(n,e){let t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function qx(n,e){let t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yx(n,e){let t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kx(n,e){let t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zx(n,e){n.uniform1iv(this.addr,e)}function Jx(n,e){n.uniform2iv(this.addr,e)}function $x(n,e){n.uniform3iv(this.addr,e)}function Qx(n,e){n.uniform4iv(this.addr,e)}function jx(n,e){n.uniform1uiv(this.addr,e)}function e_(n,e){n.uniform2uiv(this.addr,e)}function t_(n,e){n.uniform3uiv(this.addr,e)}function n_(n,e){n.uniform4uiv(this.addr,e)}function i_(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bl(Mf):a=Sf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function s_(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function r_(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bl(bf):a=Ef;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function a_(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wf,r[a])}function o_(n){switch(n){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}},Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ku=/(\w+)(\])?(\[|\.)?/g;function rf(n,e){n.seq.push(e),n.map[e.id]=e}function l_(n,e,t){let i=n.name,s=i.length;for(ku.lastIndex=0;;){let r=ku.exec(i),a=ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rf(t,c===void 0?new Pu(o,n,e):new Du(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Lu(o),rf(t,d)),t=d}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);l_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function af(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var c_=37297,u_=0;function h_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var of=new it;function d_(n){yt._getMatrix(of,yt.workingColorSpace,n);let e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(n.getShaderSource(e),o)}else return r}function f_(n,e){let t=d_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[su]:"Linear",[ru]:"Reinhard",[au]:"Cineon",[ou]:"ACESFilmic",[cu]:"AgX",[ha]:"Neutral",[lu]:"Custom"};function m_(n,e){let t=p_[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new se;function g_(){yt.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function x_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function __(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ma(n){return n!==""}function cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(v_,S_)}function S_(n,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fu(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(n){return n.replace(M_,b_)}function b_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var w_={[Es]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function A_(n){return w_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[ls]:"ENVMAP_MODE_REFRACTION"};function T_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[iu]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function k_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C_[n.combine]||"ENVMAP_BLENDING_NONE"}function R_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=A_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T_(t),d=k_(t),u=y_(t),f=x_(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ma).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(x=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?lt.tonemapping_pars_fragment:"",t.toneMapping!==xi?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Fu(a),a=cf(a,t),a=uf(a,t),o=Fu(o),o=cf(o,t),o=uf(o,t),a=hf(a),o=hf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+x+a,b=g+p+o,M=af(s,s.VERTEX_SHADER,S),A=af(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(C){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(m)||"",E=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(A)||"",G=X.trim(),V=E.trim(),K=q.trim(),k=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,A);else{let L=lf(s,M,"vertex"),U=lf(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+L+`
`+U)}else G!==""?tt("WebGLProgram: Program Info Log:",G):(V===""||K==="")&&(z=!1);z&&(C.diagnostics={runnable:k,programLog:G,vertexShader:{log:V,prefix:x},fragmentShader:{log:K,prefix:p}})}s.deleteShader(M),s.deleteShader(A),y=new yr(s,m),_=__(s,m)}let y;this.getUniforms=function(){return y===void 0&&v(this),y};let _;this.getAttributes=function(){return _===void 0&&v(this),_};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,c_)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var I_=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uu(e),t.set(e,i)),i}},Uu=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function P_(n){return n===cs||n===xa||n===_a}function D_(n,e,t,i,s,r){let a=new rr,o=new Nu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,F,C,X,E){let q=C.fog,G=X.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||V,K),z=u[y.type],L=i.precision;y.precision!==null&&(L=i.getMaxPrecision(y.precision),L!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",L,"instead."));let U=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,P=U!==void 0?U.length:0,I=0;G.morphAttributes.position!==void 0&&(I=1),G.morphAttributes.normal!==void 0&&(I=2),G.morphAttributes.color!==void 0&&(I=3);let H,B,O,J;if(z){let xe=Si[z];H=xe.vertexShader,B=xe.fragmentShader}else{H=y.vertexShader,B=y.fragmentShader;let xe=o.getVertexShaderStage(y),ke=o.getFragmentShaderStage(y);o.update(y,xe,ke),O=xe.id,J=ke.id}let le=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),ye=X.isInstancedMesh===!0,be=X.isBatchedMesh===!0,ge=!!y.map,Ee=!!y.matcap,we=!!k,Ne=we&&k.isPMREMTexture===!0,He=!!y.aoMap,Ae=!!y.lightMap,Te=!!y.bumpMap&&y.wireframe===!1,Ie=!!y.normalMap,Ze=!!y.displacementMap,Ve=!!y.emissiveMap,nt=!!y.metalnessMap,St=!!y.roughnessMap,xt=y.anisotropy>0,Q=y.clearcoat>0,Oe=y.diffuseRoughness>0,at=y.dispersion>0,ut=y.retroreflectivity>0,Ce=y.iridescence>0,ot=y.sheen>0,Ue=y.transmission>0,Xe=xt&&!!y.anisotropyMap,W=Q&&!!y.clearcoatMap,T=Q&&!!y.clearcoatNormalMap,oe=Q&&!!y.clearcoatRoughnessMap,Se=Oe&&!!y.diffuseRoughnessMap,_e=Ce&&!!y.iridescenceMap,te=Ce&&!!y.iridescenceThicknessMap,de=ot&&!!y.sheenColorMap,ie=ot&&!!y.sheenRoughnessMap,re=!!y.specularMap,pe=!!y.specularColorMap,D=!!y.specularIntensityMap,w=Ue&&!!y.transmissionMap,Y=Ue&&!!y.thicknessMap,$=!!y.gradientMap,j=!!y.alphaMap,ae=y.alphaTest>0,fe=!!y.alphaHash,Re=!!y.extensions,ce=xi;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ce=n.toneMapping);let ve=Ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Me={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:H,fragmentShader:B,defines:y.defines,customVertexShaderID:O,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:L,batching:be,batchingColor:be&&X._colorsTexture!==null,instancing:ye,instancingColor:ye&&X.instanceColor!==null,instancingMorph:ye&&X.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ge,matcap:Ee,envMap:we,envMapMode:we&&k.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?ve.length-1:null,envMapSize:Ne?ve[0].width:null,aoMap:He,lightMap:Ae,bumpMap:Te,normalMap:Ie,displacementMap:Ze,emissiveMap:Ve,normalMapObjectSpace:Ie&&y.normalMapType===Dd,normalMapTangentSpace:Ie&&y.normalMapType===Il,packedNormalMap:Ie&&y.normalMapType===Il&&P_(y.normalMap.format),metalnessMap:nt,roughnessMap:St,anisotropy:xt,anisotropyMap:Xe,clearcoat:Q,clearcoatMap:W,clearcoatNormalMap:T,clearcoatRoughnessMap:oe,diffuseRoughness:Oe,diffuseRoughnessMap:Se,dispersion:at,retroreflection:ut,iridescence:Ce,iridescenceMap:_e,iridescenceThicknessMap:te,sheen:ot,sheenColorMap:de,sheenRoughnessMap:ie,specularMap:re,specularColorMap:pe,specularIntensityMap:D,transmission:Ue,transmissionMap:w,thicknessMap:Y,gradientMap:$,opaque:y.transparent===!1&&y.blending===mr&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:ae,alphaHash:fe,combine:y.combine,mapUv:ge&&f(y.map.channel),aoMapUv:He&&f(y.aoMap.channel),lightMapUv:Ae&&f(y.lightMap.channel),bumpMapUv:Te&&f(y.bumpMap.channel),normalMapUv:Ie&&f(y.normalMap.channel),displacementMapUv:Ze&&f(y.displacementMap.channel),emissiveMapUv:Ve&&f(y.emissiveMap.channel),metalnessMapUv:nt&&f(y.metalnessMap.channel),roughnessMapUv:St&&f(y.roughnessMap.channel),anisotropyMapUv:Xe&&f(y.anisotropyMap.channel),clearcoatMapUv:W&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:te&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(y.sheenRoughnessMap.channel),specularMapUv:re&&f(y.specularMap.channel),specularColorMapUv:pe&&f(y.specularColorMap.channel),specularIntensityMapUv:D&&f(y.specularIntensityMap.channel),transmissionMapUv:w&&f(y.transmissionMap.channel),thicknessMapUv:Y&&f(y.thicknessMap.channel),alphaMapUv:j&&f(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ie||xt),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!G.attributes.uv&&(ge||j),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&Ie===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:I,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:ge&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Ve&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yi,flipSided:y.side===Bt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function x(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)_.push(F),_.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(p(_,y),g(_,y)),_.push(y.customProgramCacheKey),_.join()}function p(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function g(y,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){let _=u[y.type],F;if(_){let C=Si[_];F=qd.clone(C.uniforms)}else F=y.uniforms;return F}function b(y,_){let F=h.get(_);return F!==void 0?++F.usedTimes:(F=new R_(n,_,y,s),c.push(F),h.set(_,F)),F}function M(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:v}}function L_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function F_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ff(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,p,g){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=m,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=p,S.group=g),e++,S}function l(u,f,m,x,p,g,S){S.reversedDepth===!0&&(p=-p);let b=o(u,f,m,x,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(u,f,m,x,p,g){let S=o(u,f,m,x,p,g);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,f){t.length>1&&t.sort(u||F_),i.length>1&&i.sort(f||ff),s.length>1&&s.sort(f||ff)}function d(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function N_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new pf,n.set(i,[a])):s>=r.length?(a=new pf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function U_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new rt};break;case"SpotLight":t={position:new se,direction:new se,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function z_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var O_=0;function B_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function V_(n){let e=new U_,t=z_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new se,r=new pt,a=new pt;function o(c){let h=0,d=0,u=0,f=0,m=0,x=0,p=0,g=0,S=0,b=0,M=0,A=0,v=0,y=0,_=0,F=0;c.sort(B_);for(let X=0,E=c.length;X<E;X++){let q=c[X],G=q.color,V=q.intensity,K=q.distance,k=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===cs?k=q.shadow.map.texture:k=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)h+=G.r*V,d+=G.g*V,u+=G.b*V;else if(q.isSunLight){let z=e.get(q);if(z.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let L=q.shadow,U=t.get(q);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[m]=U,i.sunShadowMap[m]=k;let P=L.getViewportCount();for(let I=0;I<P;I++)i.sunShadowMatrix[x+I]=L.getMatrix(I),i.sunShadowCascade[x+I]=L._cascadeData[I];x+=P,m++}i.sun[f]=z,f++}else if(q.isDirectionalLight){let z=e.get(q);if(z.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let L=q.shadow,U=t.get(q);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=q.shadow.matrix,A++}i.directional[p]=z,p++}else if(q.isSpotLight){let z=e.get(q);z.position.setFromMatrixPosition(q.matrixWorld),z.color.copy(G).multiplyScalar(V),z.distance=K,z.coneCos=Math.cos(q.angle),z.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),z.decay=q.decay,i.spot[S]=z;let L=q.shadow;if(q.map&&(i.spotLightMap[_]=q.map,_++,L.updateMatrices(q),q.castShadow&&F++),i.spotLightMatrix[S]=L.matrix,q.castShadow){let U=t.get(q);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[S]=U,i.spotShadowMap[S]=k,y++}S++}else if(q.isRectAreaLight){let z=e.get(q);z.color.copy(G).multiplyScalar(V),z.halfWidth.set(q.width*.5,0,0),z.halfHeight.set(0,q.height*.5,0),i.rectArea[b]=z,b++}else if(q.isPointLight){let z=e.get(q);if(z.color.copy(q.color).multiplyScalar(q.intensity),z.distance=q.distance,z.decay=q.decay,q.castShadow){let L=q.shadow,U=t.get(q);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=q.shadow.matrix,v++}i.point[g]=z,g++}else if(q.isHemisphereLight){let z=e.get(q);z.skyColor.copy(q.color).multiplyScalar(V),z.groundColor.copy(q.groundColor).multiplyScalar(V),i.hemi[M]=z,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==S||C.rectAreaLength!==b||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+_-F,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=F,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=S,C.rectAreaLength=b,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=_,i.version=O_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let M=c[S];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function mf(n){let e=new V_(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mf(n),e.set(s,[o])):r>=a.length?(o=new mf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,X_=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],q_=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],gf=new pt,Sa=new se,Ru=new se;function Y_(n,e,t){let i=new ns,s=new je,r=new je,a=new Tt,o=new ur,l=new Lo,c={},h=t.maxTextureSize,d={[gi]:Bt,[Bt]:gi,[yi]:yi},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Xn;m.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rn(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(v,y,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===ud&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Ts),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let q=g!==this.type;q&&y.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=v.length;G<V;G++){let K=v[G],k=K.shadow;if(k===void 0){tt("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=L,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===pr){if(K.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Nn(s.x,s.y,{format:cs,type:si,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new Ni(s.x,s.y,zn),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut}else K.isPointLight?(k.map=new ba(s.x),k.map.depthTexture=new ea(s.x,ii)):(k.map=new Nn(s.x,s.y),k.map.depthTexture=new Ni(s.x,s.y,ii)),k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=pi,this.type===Es?(k.map.depthTexture.compareFunction=L?vu:_u,k.map.depthTexture.minFilter=Cn,k.map.depthTexture.magFilter=Cn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let U=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();K.isPointLight!==!0&&k.updateMatrices(K,_);let P=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let I=0;I<U;I++){let H=k.getCamera(I);if(K.isPointLight){let B=k.camera,O=k.matrix,J=K.distance||B.far;J!==B.far&&(B.far=J,B.updateProjectionMatrix()),Sa.setFromMatrixPosition(K.matrixWorld),B.position.copy(Sa),Ru.copy(B.position),Ru.add(X_[I]),B.up.copy(q_[I]),B.lookAt(Ru),B.updateMatrixWorld(),O.makeTranslation(-Sa.x,-Sa.y,-Sa.z),gf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),k._frustum.setFromProjectionMatrix(gf,B.coordinateSystem,B.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,I),n.clear();else{I===0&&(n.setRenderTarget(k.map),n.clear());let B=k.getViewport(I);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),E.viewport(a)}i=k.getFrustum(I),M(y,_,H,K,P,this.type)}k.isPointLightShadow!==!0&&this.type===pr&&S(k,_),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(F,C,X)};function S(v,y){let _=e.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Nn(s.x,s.y,{format:cs,type:si}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(y,null,_,u,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(y,null,_,f,x,null)}function b(v,y,_,F){let C=null,X=_.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(X!==void 0)C=X;else if(C=_.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let E=C.uuid,q=y.uuid,G=c[E];G===void 0&&(G={},c[E]=G);let V=G[q];V===void 0&&(V=C.clone(),G[q]=V,y.addEventListener("dispose",A)),C=V}if(C.visible=y.visible,C.wireframe=y.wireframe,F===pr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let E=n.properties.get(C);E.light=_}return C}function M(v,y,_,F,C,X){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&X===pr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld);let G=e.update(v),V=v.material;if(Array.isArray(V)){let K=G.groups;for(let k=0,z=K.length;k<z;k++){let L=K[k],U=V[L.materialIndex];if(U&&U.visible){let P=b(v,U,F,X);v.onBeforeShadow(n,v,y,_,G,P,L),n.renderBufferDirect(_,null,G,P,v,L),v.onAfterShadow(n,v,y,_,G,P,L)}}}else if(V.visible){let K=b(v,V,F,X);v.onBeforeShadow(n,v,y,_,G,K,null),n.renderBufferDirect(_,null,G,K,v,null),v.onAfterShadow(n,v,y,_,G,K,null)}}let q=v.children;for(let G=0,V=q.length;G<V;G++)M(q[G],y,_,F,C,X)}function A(v){v.target.removeEventListener("dispose",A);for(let _ in c){let F=c[_],C=v.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function K_(n,e){function t(){let w=!1,Y=new Tt,$=null,j=new Tt(0,0,0,0);return{setMask:function(ae){$!==ae&&!w&&(n.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){w=ae},setClear:function(ae,fe,Re,ce,ve){ve===!0&&(ae*=ce,fe*=ce,Re*=ce),Y.set(ae,fe,Re,ce),j.equals(Y)===!1&&(n.clearColor(ae,fe,Re,ce),j.copy(Y))},reset:function(){w=!1,$=null,j.set(-1,0,0,0)}}}function i(){let w=!1,Y=!1,$=null,j=null,ae=null;return{setReversed:function(fe){if(Y!==fe){let Re=e.get("EXT_clip_control");fe?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Y=fe;let ce=ae;ae=null,this.setClear(ce)}},getReversed:function(){return Y},setTest:function(fe){fe?ne(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!w&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(Y&&(fe=Wd[fe]),j!==fe){switch(fe){case xo:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case So:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=fe}},setLocked:function(fe){w=fe},setClear:function(fe){ae!==fe&&(ae=fe,Y&&(fe=1-fe),n.clearDepth(fe))},reset:function(){w=!1,$=null,j=null,ae=null,Y=!1}}}function s(){let w=!1,Y=null,$=null,j=null,ae=null,fe=null,Re=null,ce=null,ve=null;return{setTest:function(Me){w||(Me?ne(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Me){Y!==Me&&!w&&(n.stencilMask(Me),Y=Me)},setFunc:function(Me,xe,ke){($!==Me||j!==xe||ae!==ke)&&(n.stencilFunc(Me,xe,ke),$=Me,j=xe,ae=ke)},setOp:function(Me,xe,ke){(fe!==Me||Re!==xe||ce!==ke)&&(n.stencilOp(Me,xe,ke),fe=Me,Re=xe,ce=ke)},setLocked:function(Me){w=Me},setClear:function(Me){ve!==Me&&(n.clearStencil(Me),ve=Me)},reset:function(){w=!1,Y=null,$=null,j=null,ae=null,fe=null,Re=null,ce=null,ve=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,S=null,b=null,M=null,A=null,v=null,y=null,_=new rt(0,0,0),F=0,C=!1,X=null,E=null,q=null,G=null,V=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),k=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),k=z>=2);let U=null,P={},I=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),B=new Tt().fromArray(I),O=new Tt().fromArray(H);function J(w,Y,$,j){let ae=new Uint8Array(4),fe=n.createTexture();n.bindTexture(w,fe),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<$;Re++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Y+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return fe}let le={};le[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(er),Ie(!1),Ze($c),ne(n.CULL_FACE),Ae(Ts);function ne(w){h[w]!==!0&&(n.enable(w),h[w]=!0)}function ye(w){h[w]!==!1&&(n.disable(w),h[w]=!1)}function be(w,Y){return w===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[w]===Y?!1:(n.bindFramebuffer(w,Y),u[w]=Y,!0)}function ge(w){return w===n.FRAMEBUFFER&&(w=n.DRAW_FRAMEBUFFER),u[w]||null}function Ee(w,Y){let $=m,j=!1;if(w){$=f.get(Y),$===void 0&&($=[],f.set(Y,$));let ae=w.textures;if($.length!==ae.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Re=ae.length;fe<Re;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=ae.length,j=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,j=!0);j&&n.drawBuffers($)}function we(w){return x!==w?(n.useProgram(w),x=w,!0):!1}let Ne={[Cs]:n.FUNC_ADD,[dd]:n.FUNC_SUBTRACT,[fd]:n.FUNC_REVERSE_SUBTRACT};Ne[pd]=n.MIN,Ne[md]=n.MAX;let He={[gd]:n.ZERO,[yd]:n.ONE,[xd]:n.SRC_COLOR,[tu]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[Md]:n.DST_COLOR,[vd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[nu]:n.ONE_MINUS_SRC_ALPHA,[bd]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Td]:n.CONSTANT_ALPHA,[Cd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(w,Y,$,j,ae,fe,Re,ce,ve,Me){if(w===Ts){p===!0&&(ye(n.BLEND),p=!1);return}if(p===!1&&(ne(n.BLEND),p=!0),w!==hd){if(w!==g||Me!==C){if((S!==Cs||A!==Cs)&&(n.blendEquation(n.FUNC_ADD),S=Cs,A=Cs),Me)switch(w){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",w);break}else switch(w){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",w);break}b=null,M=null,v=null,y=null,_.set(0,0,0),F=0,g=w,C=Me}return}ae=ae||Y,fe=fe||$,Re=Re||j,(Y!==S||ae!==A)&&(n.blendEquationSeparate(Ne[Y],Ne[ae]),S=Y,A=ae),($!==b||j!==M||fe!==v||Re!==y)&&(n.blendFuncSeparate(He[$],He[j],He[fe],He[Re]),b=$,M=j,v=fe,y=Re),(ce.equals(_)===!1||ve!==F)&&(n.blendColor(ce.r,ce.g,ce.b,ve),_.copy(ce),F=ve),g=w,C=!1}function Te(w,Y){w.side===yi?ye(n.CULL_FACE):ne(n.CULL_FACE);let $=w.side===Bt;Y&&($=!$),Ie($),w.blending===mr&&w.transparent===!1?Ae(Ts):Ae(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let j=w.stencilWrite;o.setTest(j),j&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),nt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(w){X!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),X=w)}function Ze(w){w!==ld?(ne(n.CULL_FACE),w!==E&&(w===$c?n.cullFace(n.BACK):w===cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),E=w}function Ve(w){w!==q&&(k&&n.lineWidth(w),q=w)}function nt(w,Y,$){w?(ne(n.POLYGON_OFFSET_FILL),(G!==Y||V!==$)&&(G=Y,V=$,a.getReversed()&&(Y=-Y,$=-$),n.polygonOffset(Y,$))):ye(n.POLYGON_OFFSET_FILL)}function St(w){w?ne(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function xt(w){w===void 0&&(w=n.TEXTURE0+K-1),U!==w&&(n.activeTexture(w),U=w)}function Q(w,Y,$){$===void 0&&(U===null?$=n.TEXTURE0+K-1:$=U);let j=P[$];j===void 0&&(j={type:void 0,texture:void 0},P[$]=j),(j.type!==w||j.texture!==Y)&&(U!==$&&(n.activeTexture($),U=$),n.bindTexture(w,Y||le[w]),j.type=w,j.texture=Y)}function Oe(){let w=P[U];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch(w){$e("WebGLState:",w)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(w){$e("WebGLState:",w)}}function Ce(){try{n.texSubImage2D(...arguments)}catch(w){$e("WebGLState:",w)}}function ot(){try{n.texSubImage3D(...arguments)}catch(w){$e("WebGLState:",w)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(w){$e("WebGLState:",w)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(w){$e("WebGLState:",w)}}function W(){try{n.texStorage2D(...arguments)}catch(w){$e("WebGLState:",w)}}function T(){try{n.texStorage3D(...arguments)}catch(w){$e("WebGLState:",w)}}function oe(){try{n.texImage2D(...arguments)}catch(w){$e("WebGLState:",w)}}function Se(){try{n.texImage3D(...arguments)}catch(w){$e("WebGLState:",w)}}function _e(w){return d[w]!==void 0?d[w]:n.getParameter(w)}function te(w,Y){d[w]!==Y&&(n.pixelStorei(w,Y),d[w]=Y)}function de(w){B.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),B.copy(w))}function ie(w){O.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),O.copy(w))}function re(w,Y){let $=c.get(Y);$===void 0&&($=new WeakMap,c.set(Y,$));let j=$.get(w);j===void 0&&(j=n.getUniformBlockIndex(Y,w.name),n.uniformBlockBinding(Y,j,j),$.set(w,j))}function pe(w,Y,$){let ae=c.get(Y).get(w);l[ae]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,$),l[ae]=$)}function D(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},U=null,P={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,S=null,b=null,M=null,A=null,v=null,y=null,_=new rt(0,0,0),F=0,C=!1,X=null,E=null,q=null,G=null,V=null,B.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:ye,bindFramebuffer:be,getBoundFramebuffer:ge,drawBuffers:Ee,useProgram:we,setBlending:Ae,setMaterial:Te,setFlipSided:Ie,setCullFace:Ze,setLineWidth:Ve,setPolygonOffset:nt,setScissorTest:St,activeTexture:xt,bindTexture:Q,unbindTexture:Oe,compressedTexImage2D:at,compressedTexImage3D:ut,texImage2D:oe,texImage3D:Se,pixelStorei:te,getParameter:_e,updateUBOMapping:re,uniformBlockBinding:pe,texStorage2D:W,texStorage3D:T,texSubImage2D:Ce,texSubImage3D:ot,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Xe,scissor:de,viewport:ie,reset:D}}function Z_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(W=>m.delete(W)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(W,T){return p?new OffscreenCanvas(W,T):nr("canvas")}function S(W,T,oe){let Se=1,_e=Xe(W);if((_e.width>oe||_e.height>oe)&&(Se=oe/Math.max(_e.width,_e.height)),Se<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let te=Math.floor(Se*_e.width),de=Math.floor(Se*_e.height);u===void 0&&(u=g(te,de));let ie=T?g(te,de):u;return ie.width=te,ie.height=de,ie.getContext("2d").drawImage(W,0,0,te,de),tt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+te+"x"+de+")."),ie}else return"data"in W&&tt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),W;return W}function b(W){return W.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function M(W){n.generateMipmap(W)}function A(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(W,T,oe,Se,_e,te=!1){if(W!==null){if(n[W]!==void 0)return n[W];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let de;Se&&(de=e.get("EXT_texture_norm16"),de||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(oe===n.FLOAT&&(ie=n.R32F),oe===n.HALF_FLOAT&&(ie=n.R16F),oe===n.UNSIGNED_BYTE&&(ie=n.R8),oe===n.UNSIGNED_SHORT&&de&&(ie=de.R16_EXT),oe===n.SHORT&&de&&(ie=de.R16_SNORM_EXT)),T===n.RED_INTEGER&&(oe===n.UNSIGNED_BYTE&&(ie=n.R8UI),oe===n.UNSIGNED_SHORT&&(ie=n.R16UI),oe===n.UNSIGNED_INT&&(ie=n.R32UI),oe===n.BYTE&&(ie=n.R8I),oe===n.SHORT&&(ie=n.R16I),oe===n.INT&&(ie=n.R32I)),T===n.RG&&(oe===n.FLOAT&&(ie=n.RG32F),oe===n.HALF_FLOAT&&(ie=n.RG16F),oe===n.UNSIGNED_BYTE&&(ie=n.RG8),oe===n.UNSIGNED_SHORT&&de&&(ie=de.RG16_EXT),oe===n.SHORT&&de&&(ie=de.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(oe===n.UNSIGNED_BYTE&&(ie=n.RG8UI),oe===n.UNSIGNED_SHORT&&(ie=n.RG16UI),oe===n.UNSIGNED_INT&&(ie=n.RG32UI),oe===n.BYTE&&(ie=n.RG8I),oe===n.SHORT&&(ie=n.RG16I),oe===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(oe===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),oe===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),oe===n.UNSIGNED_INT&&(ie=n.RGB32UI),oe===n.BYTE&&(ie=n.RGB8I),oe===n.SHORT&&(ie=n.RGB16I),oe===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(oe===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),oe===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),oe===n.UNSIGNED_INT&&(ie=n.RGBA32UI),oe===n.BYTE&&(ie=n.RGBA8I),oe===n.SHORT&&(ie=n.RGBA16I),oe===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(oe===n.UNSIGNED_SHORT&&de&&(ie=de.RGB16_EXT),oe===n.SHORT&&de&&(ie=de.RGB16_SNORM_EXT),oe===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),oe===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){let re=te?Xr:yt.getTransfer(_e);oe===n.FLOAT&&(ie=n.RGBA32F),oe===n.HALF_FLOAT&&(ie=n.RGBA16F),oe===n.UNSIGNED_BYTE&&(ie=re===Et?n.SRGB8_ALPHA8:n.RGBA8),oe===n.UNSIGNED_SHORT&&de&&(ie=de.RGBA16_EXT),oe===n.SHORT&&de&&(ie=de.RGBA16_SNORM_EXT),oe===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),oe===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(W,T){let oe;return W?T===null||T===ii||T===ks?oe=n.DEPTH24_STENCIL8:T===zn?oe=n.DEPTH32F_STENCIL8:T===gr&&(oe=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ii||T===ks?oe=n.DEPTH_COMPONENT24:T===zn?oe=n.DEPTH_COMPONENT32F:T===gr&&(oe=n.DEPTH_COMPONENT16),oe}function _(W,T){return b(W)===!0||W.isFramebufferTexture&&W.minFilter!==Ut&&W.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?T.mipmaps.length:1}function F(W){let T=new WeakRef(W);i.get(W).__ref=T,m.add(T),x.register(W,T,T)}function C(W){let T=i.get(W).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function X(W){q(W.target)}function E(W){G(W.target)}function q(W){W.removeEventListener("dispose",X),C(W),K(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&d.delete(W)}function G(W){W.removeEventListener("dispose",E),C(W),z(W)}function V(){for(let W of m){let T=W.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):q(T))}m.clear(),d.clear()}function K(W){let T=i.get(W);if(T.__webglInit===void 0)return;let oe=W.source,Se=f.get(oe);if(Se){let _e=Se[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&k(W),Object.keys(Se).length===0&&f.delete(oe)}i.remove(W)}function k(W){let T=i.get(W);n.deleteTexture(T.__webglTexture);let oe=W.source,Se=f.get(oe);delete Se[T.__cacheKey],a.memory.textures--}function z(W){let T=i.get(W);T.__depthDisposeCallback&&T.__depthDisposeCallback();let oe=W.depthTexture;if(oe&&oe.renderTarget===W&&q(oe),W.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let te=0;te<T.__webglFramebuffer[_e].length;te++)n.deleteFramebuffer(T.__webglFramebuffer[_e][te]);else n.deleteFramebuffer(T.__webglFramebuffer[_e]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)n.deleteFramebuffer(T.__webglFramebuffer[_e]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)T.__webglColorRenderbuffer[_e]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[_e]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Se=W.textures;for(let _e=0,te=Se.length;_e<te;_e++){let de=i.get(Se[_e]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(Se[_e])}i.remove(W)}let L=0;function U(){L=0}function P(){return L}function I(W){L=W}function H(){let W=L;return W>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,W}function B(W){let T=[];return T.push(W.wrapS),T.push(W.wrapT),T.push(W.wrapR||0),T.push(W.magFilter),T.push(W.minFilter),T.push(W.anisotropy),T.push(W.internalFormat),T.push(W.format),T.push(W.type),T.push(W.generateMipmaps),T.push(W.mipmapsAutoUpdate),T.push(W.premultiplyAlpha),T.push(W.flipY),T.push(W.unpackAlignment),T.push(W.colorSpace),T.join()}function O(W,T){let oe=i.get(W);if(W.isVideoTexture&&ot(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&oe.__version!==W.version){let Se=W.image;if(Se===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(oe,W,T);return}}else W.isExternalTexture&&(oe.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture,n.TEXTURE0+T)}function J(W,T){let oe=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&oe.__version!==W.version){Ae(oe,W,T);return}else W.isExternalTexture&&(oe.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,oe.__webglTexture,n.TEXTURE0+T)}function le(W,T){let oe=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&oe.__version!==W.version){Ae(oe,W,T);return}t.bindTexture(n.TEXTURE_3D,oe.__webglTexture,n.TEXTURE0+T)}function ne(W,T){let oe=i.get(W);if(W.version>0&&oe.__version!==W.version){Te(oe,W,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture,n.TEXTURE0+T)}let ye={[Ao]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[Eo]:n.MIRRORED_REPEAT},be={[Ut]:n.NEAREST,[Yo]:n.NEAREST_MIPMAP_NEAREST,[hu]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Id]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},ge={[Fd]:n.NEVER,[Su]:n.ALWAYS,[Nd]:n.LESS,[_u]:n.LEQUAL,[Ud]:n.EQUAL,[vu]:n.GEQUAL,[zd]:n.GREATER,[Od]:n.NOTEQUAL};function Ee(W,T){let oe=T.magFilter,Se=T.minFilter;if(T.type===zn&&T.format!==pi&&T.format!==_i&&e.has("OES_texture_float_linear")===!1&&((oe!==Ut||Se!==Ut&&Se!==Yo)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=Ut,Se=Se!==Ut&&Se!==Cn&&T.mipmaps.length>0?Yo:Ut),n.texParameteri(W,n.TEXTURE_WRAP_S,ye[T.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,ye[T.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,ye[T.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,be[oe]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,be[Se]),T.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ut||T.minFilter!==hu&&T.minFilter!==zi||T.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");n.texParameterf(W,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function we(W,T){let oe=!1;W.__webglInit===void 0&&(W.__webglInit=!0,T.addEventListener("dispose",X),F(T));let Se=T.source,_e=f.get(Se);_e===void 0&&(_e={},f.set(Se,_e));let te=B(T);if(te!==W.__cacheKey){_e[te]===void 0&&(_e[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),_e[te].usedTimes++;let de=_e[W.__cacheKey];de!==void 0&&(_e[W.__cacheKey].usedTimes--,de.usedTimes===0&&k(T)),W.__cacheKey=te,W.__webglTexture=_e[te].texture}return oe}function Ne(W,T,oe){return Math.floor(Math.floor(W/oe)/T)}function He(W,T,oe,Se){let te=W.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,oe,Se,T.data);else{te.sort((D,w)=>D.start-w.start);let de=0;for(let D=1;D<te.length;D++){let w=te[de],Y=te[D],$=w.start+w.count,j=Ne(Y.start,T.width,4),ae=Ne(w.start,T.width,4);Y.start<=$+1&&j===ae&&Ne(Y.start+Y.count-1,T.width,4)===j?w.count=Math.max(w.count,Y.start+Y.count-w.start):(++de,te[de]=Y)}te.length=de+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let D=0,w=te.length;D<w;D++){let Y=te[D],$=Math.floor(Y.start/4),j=Math.ceil(Y.count/4),ae=$%T.width,fe=Math.floor($/T.width),Re=j,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,ae,fe,Re,ce,oe,Se,T.data)}W.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Ae(W,T,oe){let Se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Se=n.TEXTURE_3D);let _e=we(W,T),te=T.source;t.bindTexture(Se,W.__webglTexture,n.TEXTURE0+oe);let de=i.get(te);if(te.version!==de.__version||_e===!0){if(t.activeTexture(n.TEXTURE0+oe),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=yt.getPrimaries(yt.workingColorSpace),ve=T.colorSpace===Oi?null:yt.getPrimaries(T.colorSpace),Me=T.colorSpace===Oi||ce===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let re=S(T.image,!1,s.maxTextureSize);re=Ue(T,re);let pe=r.convert(T.format,T.colorSpace),D=r.convert(T.type),w=v(T.internalFormat,pe,D,T.normalized,T.colorSpace,T.isVideoTexture);Ee(Se,T);let Y,$=T.mipmaps,j=T.isVideoTexture!==!0,ae=de.__version===void 0||_e===!0,fe=te.dataReady,Re=_(T,re);if(T.isDepthTexture)w=y(T.format===_i,T.type),ae&&(j?t.texStorage2D(n.TEXTURE_2D,1,w,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,w,re.width,re.height,0,pe,D,null));else if(T.isDataTexture)if($.length>0){j&&ae&&t.texStorage2D(n.TEXTURE_2D,Re,w,$[0].width,$[0].height);for(let ce=0,ve=$.length;ce<ve;ce++)Y=$[ce],j?fe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,pe,D,Y.data):t.texImage2D(n.TEXTURE_2D,ce,w,Y.width,Y.height,0,pe,D,Y.data);T.generateMipmaps=!1}else j?(ae&&t.texStorage2D(n.TEXTURE_2D,Re,w,re.width,re.height),fe&&He(T,re,pe,D)):t.texImage2D(n.TEXTURE_2D,0,w,re.width,re.height,0,pe,D,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,w,$[0].width,$[0].height,re.depth);for(let ce=0,ve=$.length;ce<ve;ce++)if(Y=$[ce],T.format!==ri)if(pe!==null)if(j){if(fe)if(T.layerUpdates.size>0){let Me=Cu(Y.width,Y.height,T.format,T.type);for(let xe of T.layerUpdates){let ke=Y.data.subarray(xe*Me/Y.data.BYTES_PER_ELEMENT,(xe+1)*Me/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,xe,Y.width,Y.height,1,pe,ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,re.depth,pe,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,w,Y.width,Y.height,re.depth,0,Y.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,re.depth,pe,D,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,w,Y.width,Y.height,re.depth,0,pe,D,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{j&&ae&&t.texStorage2D(n.TEXTURE_2D,Re,w,$[0].width,$[0].height);for(let ce=0,ve=$.length;ce<ve;ce++)Y=$[ce],T.format!==ri?pe!==null?j?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,pe,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,w,Y.width,Y.height,0,Y.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?fe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,pe,D,Y.data):t.texImage2D(n.TEXTURE_2D,ce,w,Y.width,Y.height,0,pe,D,Y.data)}else if(T.isDataArrayTexture)if(j){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,w,re.width,re.height,re.depth),fe)if(T.layerUpdates.size>0){let ce=Cu(re.width,re.height,T.format,T.type);for(let ve of T.layerUpdates){let Me=re.data.subarray(ve*ce/re.data.BYTES_PER_ELEMENT,(ve+1)*ce/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,re.width,re.height,1,pe,D,Me)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,D,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,w,re.width,re.height,re.depth,0,pe,D,re.data);else if(T.isData3DTexture)j?(ae&&t.texStorage3D(n.TEXTURE_3D,Re,w,re.width,re.height,re.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,D,re.data)):t.texImage3D(n.TEXTURE_3D,0,w,re.width,re.height,re.depth,0,pe,D,re.data);else if(T.isFramebufferTexture){if(ae)if(j)t.texStorage2D(n.TEXTURE_2D,Re,w,re.width,re.height);else{let ce=re.width,ve=re.height;for(let Me=0;Me<Re;Me++)t.texImage2D(n.TEXTURE_2D,Me,w,ce,ve,0,pe,D,null),ce>>=1,ve>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==ce){ce.appendChild(re),d.add(T),ce.onpaint=ke=>{let qe=ke.changedElements;for(let dt of d)qe.includes(dt.image)&&(dt.needsUpdate=!0)},ce.requestPaint();return}let ve;try{ve=ce.getElementImageDefaultSize(re)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;ce.requestPaint();return}let Me=Math.ceil(ve.width),xe=Math.ceil(ve.height);if(Me===0||xe===0)return;(ae||W.__width!==Me||W.__height!==xe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Me,xe,0,n.RGBA,n.UNSIGNED_BYTE,null),W.__width=Me,W.__height=xe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:Me,height:xe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if($.length>0){if(j&&ae){let ce=Xe($[0]);t.texStorage2D(n.TEXTURE_2D,Re,w,ce.width,ce.height)}for(let ce=0,ve=$.length;ce<ve;ce++)Y=$[ce],j?fe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,pe,D,Y):t.texImage2D(n.TEXTURE_2D,ce,w,pe,D,Y);T.generateMipmaps=!1}else if(j){if(ae){let ce=Xe(re);t.texStorage2D(n.TEXTURE_2D,Re,w,ce.width,ce.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,D,re)}else t.texImage2D(n.TEXTURE_2D,0,w,pe,D,re);b(T)&&T.mipmapsAutoUpdate===!0&&M(Se),de.__version=te.version,T.onUpdate&&T.onUpdate(T)}W.__version=T.version}function Te(W,T,oe){if(T.image.length!==6)return;let Se=we(W,T),_e=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+oe);let te=i.get(_e);if(_e.version!==te.__version||Se===!0){t.activeTexture(n.TEXTURE0+oe);let de=yt.getPrimaries(yt.workingColorSpace),ie=T.colorSpace===Oi?null:yt.getPrimaries(T.colorSpace),re=T.colorSpace===Oi||de===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,w=[];for(let xe=0;xe<6;xe++)!pe&&!D?w[xe]=S(T.image[xe],!0,s.maxCubemapSize):w[xe]=D?T.image[xe].image:T.image[xe],w[xe]=Ue(T,w[xe]);let Y=w[0],$=r.convert(T.format,T.colorSpace),j=r.convert(T.type),ae=v(T.internalFormat,$,j,T.normalized,T.colorSpace),fe=T.isVideoTexture!==!0,Re=te.__version===void 0||Se===!0,ce=_e.dataReady,ve=_(T,Y);Ee(n.TEXTURE_CUBE_MAP,T);let Me;if(T.isDepthTexture){if(ae=y(T.format===_i,T.type),Re)if(fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,Y.width,Y.height,0,$,j,null)}else if(pe){fe&&Re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,ae,Y.width,Y.height);for(let xe=0;xe<6;xe++){Me=w[xe].mipmaps;for(let ke=0;ke<Me.length;ke++){let qe=Me[ke];T.format!==ri?$!==null?fe?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,0,0,qe.width,qe.height,$,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,ae,qe.width,qe.height,0,qe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,0,0,qe.width,qe.height,$,j,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,ae,qe.width,qe.height,0,$,j,qe.data)}}}else{if(Me=T.mipmaps,fe&&Re){Me.length>0&&ve++;let xe=Xe(w[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,ae,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(D){fe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,w[xe].width,w[xe].height,$,j,w[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,w[xe].width,w[xe].height,0,$,j,w[xe].data);for(let ke=0;ke<Me.length;ke++){let dt=Me[ke].image[xe].image;fe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,0,0,dt.width,dt.height,$,j,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,ae,dt.width,dt.height,0,$,j,dt.data)}}else{fe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,$,j,w[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,$,j,w[xe]);for(let ke=0;ke<Me.length;ke++){let qe=Me[ke];fe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,0,0,$,j,qe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,ae,$,j,qe.image[xe])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),te.__version=_e.version,T.onUpdate&&T.onUpdate(T)}W.__version=T.version}function Ie(W,T,oe,Se,_e,te){let de=r.convert(oe.format,oe.colorSpace),ie=r.convert(oe.type),re=v(oe.internalFormat,de,ie,oe.normalized,oe.colorSpace),pe=i.get(T),D=i.get(oe);if(D.__renderTarget=T,!pe.__hasExternalTextures){let w=Math.max(1,T.width>>te),Y=Math.max(1,T.height>>te);_e===n.TEXTURE_3D||_e===n.TEXTURE_2D_ARRAY?t.texImage3D(_e,te,re,w,Y,T.depth,0,de,ie,null):t.texImage2D(_e,te,re,w,Y,0,de,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),Ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,_e,D.__webglTexture,0,ut(T)):(_e===n.TEXTURE_2D||_e>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,_e,D.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(W,T,oe){if(n.bindRenderbuffer(n.RENDERBUFFER,W),T.depthBuffer){let Se=T.depthTexture,_e=Se&&Se.isDepthTexture?Se.type:null,te=y(T.stencilBuffer,_e),de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(T),te,T.width,T.height):oe?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(T),te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,W)}else{let Se=T.textures;for(let _e=0;_e<Se.length;_e++){let te=Se[_e],de=r.convert(te.format,te.colorSpace),ie=r.convert(te.type),re=v(te.internalFormat,de,ie,te.normalized,te.colorSpace);Ce(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(T),re,T.width,T.height):oe?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(T),re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(W,T,oe){let Se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=i.get(T.depthTexture);_e.__renderTarget=T;let te=Se?T.depthTexture.image[0]:T.depthTexture.image;(!_e.__webglTexture||te.width!==T.width||te.height!==T.height)&&(te.width=T.width,te.height=T.height,T.depthTexture.needsUpdate=!0),Se?ne(T.depthTexture,0):O(T.depthTexture,0);let de=_e.__webglTexture,ie=ut(T),re=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+oe:n.TEXTURE_2D,pe=T.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)Ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,re,de,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,pe,re,de,0);else if(T.depthTexture.format===_i)Ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,re,de,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,pe,re,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(W){let T=i.get(W),oe=W.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==W.depthTexture){let Se=W.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Se){let _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Se.removeEventListener("dispose",_e)};Se.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=Se}if(W.depthTexture&&!T.__autoAllocateDepthBuffer)if(oe)for(let Se=0;Se<6;Se++)Ve(T.__webglFramebuffer[Se],W,Se);else W.texture.mipmaps.length>0?Ve(T.__webglFramebuffer[0],W,0):Ve(T.__webglFramebuffer,W,0);else if(oe){T.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Se]),T.__webglDepthbuffer[Se]===void 0)T.__webglDepthbuffer[Se]=n.createRenderbuffer(),Ze(T.__webglDepthbuffer[Se],W,!1);else{let _e=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,te)}}else if(W.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ze(T.__webglDepthbuffer,W,!1);else{let _e=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(W,T,oe){let Se=i.get(W);T!==void 0&&Ie(Se.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),oe!==void 0&&nt(W)}function xt(W){let T=W.texture,oe=i.get(W),Se=i.get(T);W.addEventListener("dispose",E),F(W);let _e=W.textures,te=W.isWebGLCubeRenderTarget===!0,de=_e.length>1;if(de||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=T.version,a.memory.textures++),te){oe.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){oe.__webglFramebuffer[ie]=[];for(let re=0;re<T.mipmaps.length;re++)oe.__webglFramebuffer[ie][re]=n.createFramebuffer()}else oe.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){oe.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)oe.__webglFramebuffer[ie]=n.createFramebuffer()}else oe.__webglFramebuffer=n.createFramebuffer();if(de)for(let ie=0,re=_e.length;ie<re;ie++){let pe=i.get(_e[ie]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(W.samples>0&&Ce(W)===!1){oe.__webglMultisampledFramebuffer=n.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let ie=0;ie<_e.length;ie++){let re=_e[ie];oe.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let pe=r.convert(re.format,re.colorSpace),D=r.convert(re.type),w=v(re.internalFormat,pe,D,re.normalized,re.colorSpace,W.isXRRenderTarget===!0),Y=ut(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,w,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(oe.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(oe.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Ie(oe.__webglFramebuffer[ie][re],W,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else Ie(oe.__webglFramebuffer[ie],W,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);b(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let ie=0,re=_e.length;ie<re;ie++){let pe=_e[ie],D=i.get(pe),w=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(w=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(w,D.__webglTexture),Ee(w,pe),Ie(oe.__webglFramebuffer,W,pe,n.COLOR_ATTACHMENT0+ie,w,0),b(pe)&&M(w)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(ie=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,Se.__webglTexture),Ee(ie,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Ie(oe.__webglFramebuffer[re],W,T,n.COLOR_ATTACHMENT0,ie,re);else Ie(oe.__webglFramebuffer,W,T,n.COLOR_ATTACHMENT0,ie,0);b(T)?M(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}W.depthBuffer&&nt(W)}function Q(W){let T=W.textures;for(let oe=0,Se=T.length;oe<Se;oe++){let _e=T[oe];if(b(_e)&&_e.mipmapsAutoUpdate===!0){let te=A(W),de=i.get(_e).__webglTexture;t.bindTexture(te,de),M(te),t.unbindTexture()}}}let Oe=[];function at(W){if(W.samples>0){if(Ce(W)===!1){let T=W.textures,oe=W.width,Se=W.height,_e=n.COLOR_BUFFER_BIT,te=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(W),ie=T.length>1;if(ie)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(_e|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(_e|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[pe]);let D=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,oe,Se,0,0,oe,Se,_e,n.NEAREST),l===!0&&(Oe.length=0,Oe.push(n.COLOR_ATTACHMENT0+pe),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&Oe.push(te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,de.__webglColorRenderbuffer[pe]);let D=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let T=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ut(W){return Math.min(s.maxSamples,W.samples)}function Ce(W){let T=i.get(W);return W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(W){let T=a.render.frame;h.get(W)!==T&&(h.set(W,T),W.update())}function Ue(W,T){let oe=W.colorSpace,Se=W.format,_e=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||oe!==Wr&&oe!==Oi&&(yt.getTransfer(oe)===Et?(Se!==ri||_e!==In)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",oe)),T}function Xe(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.getTextureUnits=P,this.setTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=J,this.setTexture3D=le,this.setTextureCube=ne,this.rebindTextures=St,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Ce,this.dispose=V}function J_(n,e){function t(i,s=Oi){let r,a=yt.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===Zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===du)return n.BYTE;if(i===fu)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===Ko)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===yu)return n.RGB;if(i===ri)return n.RGBA;if(i===pi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===ya)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===xa||i===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===al)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return r.COMPRESSED_R11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===dl||i===fl||i===pl||i===ml||i===gl||i===yl||i===xl||i===_l||i===vl||i===Sl||i===Ml||i===bl||i===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===El||i===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===kl||i===_a||i===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qn({vertexShader:$_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends mi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new zu,g={},S=t.getContextAttributes(),b=null,M=null,A=[],v=[],y=new je,_=null,F=null,C=new En;C.viewport=new Tt;let X=new En;X.viewport=new Tt;let E=[C,X],q=new qo,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let O=A[B];return O===void 0&&(O=new ar,A[B]=O),O.getTargetRaySpace()},this.getControllerGrip=function(B){let O=A[B];return O===void 0&&(O=new ar,A[B]=O),O.getGripSpace()},this.getHand=function(B){let O=A[B];return O===void 0&&(O=new ar,A[B]=O),O.getHandSpace()};function K(B){let O=v.indexOf(B.inputSource);if(O===-1)return;let J=A[O];J!==void 0&&(J.update(B.inputSource,B.frame,c||a),J.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let B=0;B<A.length;B++){let O=v[B];O!==null&&(v[B]=null,A[B].disconnect(O))}G=null,V=null,p.reset();for(let B in g)delete g[B];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,M=null,H.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(y.width,y.height,!1),F!==null){let B=F.camera;B.fov=F.fov,B.zoom=F.zoom,B.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,le=null,ne=null;S.depth&&(ne=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=S.stencil?_i:pi,le=S.stencil?ks:ii);let ye={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Nn(u.textureWidth,u.textureHeight,{format:ri,type:In,depthTexture:new Ni(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ri,type:In,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(B){for(let O=0;O<B.removed.length;O++){let J=B.removed[O],le=v.indexOf(J);le>=0&&(v[le]=null,A[le].disconnect(J))}for(let O=0;O<B.added.length;O++){let J=B.added[O],le=v.indexOf(J);if(le===-1){for(let ye=0;ye<A.length;ye++)if(ye>=v.length){v.push(J),le=ye;break}else if(v[ye]===null){v[ye]=J,le=ye;break}if(le===-1)break}let ne=A[le];ne&&ne.connect(J)}}function L(B,O){O===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(O.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let O=B.near,J=B.far;p.texture!==null&&(p.depthNear>0&&(O=p.depthNear),p.depthFar>0&&(J=p.depthFar)),q.near=X.near=C.near=O,q.far=X.far=C.far=J,(G!==q.near||V!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),G=q.near,V=q.far),q.layers.mask=B.layers.mask|6,C.layers.mask=q.layers.mask&-5,X.layers.mask=q.layers.mask&-3;let le=B.parent,ne=q.cameras;L(q,le);for(let ye=0;ye<ne.length;ye++)L(ne[ye],le);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&B.isPerspectiveCamera&&(F={camera:B,fov:B.fov,zoom:B.zoom}),U(B,q,le)};function U(B,O,J){J===null?B.matrix.copy(O.matrixWorld):(B.matrix.copy(J.matrixWorld),B.matrix.invert(),B.matrix.multiply(O.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(O.projectionMatrix),B.projectionMatrixInverse.copy(O.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Co*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(B){return g[B]};let P=null;function I(B,O){if(h=O.getViewerPose(c||a),m=O,h!==null){let J=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let le=!1;J.length!==q.cameras.length&&(q.cameras.length=0,le=!0);for(let ge=0;ge<J.length;ge++){let Ee=J[ge],we=null;if(f!==null)we=f.getViewport(Ee);else{let He=d.getViewSubImage(u,Ee);we=He.viewport,ge===0&&(e.setRenderTargetTextures(M,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(M))}let Ne=E[ge];Ne===void 0&&(Ne=new En,Ne.layers.enable(ge),Ne.viewport=new Tt,E[ge]=Ne),Ne.matrix.fromArray(Ee.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ee.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(we.x,we.y,we.width,we.height),ge===0&&(q.matrix.copy(Ne.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),le===!0&&q.cameras.push(Ne)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ge=d.getDepthInformation(J[0]);ge&&ge.isValid&&ge.texture&&p.init(ge,s.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ge=0;ge<J.length;ge++){let Ee=J[ge].camera;if(Ee){let we=g[Ee];we||(we=new ta,g[Ee]=we);let Ne=d.getCameraImage(Ee);we.sourceTexture=Ne}}}}for(let J=0;J<A.length;J++){let le=v[J],ne=A[J];le!==null&&ne!==void 0&&ne.update(le,O,c||a)}P&&P(B,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}let H=new yf;H.setAnimationLoop(I),this.setAnimationLoop=function(B){P=B},this.dispose=function(){}}},j_=new pt,Tf=new it;Tf.set(-1,0,0,0,1,0,0,0,1);function ev(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Au(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Bt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Bt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=e.get(g),b=S.envMap,M=S.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tv(n,e,t,i){let s={},r={};function a(S,b){let M=b.program;i.uniformBlockBinding(S,M,s[S.id])}function o(S,b){let M=s[S.id];M===void 0&&(m(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let A=b.program;i.updateUBOMapping(S,A);let v=e.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let b=n.createBuffer(),M=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],M=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,y=M.length;v<y;v++){let _=M[v];if(Array.isArray(_))for(let F=0,C=_.length;F<C;F++)h(_[F],v,F,A);else h(_,v,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,b,M,A){if(u(S,b,M,A)===!0){let v=S.__offset,y=S.value;if(Array.isArray(y)){let _=0;for(let F=0;F<y.length;F++){let C=y[F],X=x(C,!0);d(C,S.__data,_),_+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,S.__data)}}function d(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function u(S,b,M,A){let v=S.value,y=b+"_"+M;if(Array.isArray(v)){A[y]===void 0&&(A[y]=[]);let _=A[y],F=!1;for(let C=0;C<v.length;C++)f(v[C],_,C)===!0&&(F=!0);return F}return f(v,A,y)}function f(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{let A=b[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function m(S){let b=S.uniforms,M=0,A=16;for(let y=0,_=b.length;y<_;y++){let F=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,X=F.length;C<X;C++){let E=F[C],q=Array.isArray(E.value)?E.value:[E.value],G=Array.isArray(b[y])||Array.isArray(E.value),V=M;for(let k=0,z=q.length;k<z;k++){let L=q[k],U=x(L,G),P=M%A,I=P%U.boundary,H=P+I;M+=I,H!==0&&A-H<U.storage&&(M+=A-H),k===0&&(V=M),M+=U.storage}let K=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new K((M-V)/Float32Array.BYTES_PER_ELEMENT),E.__offset=V}}let v=M%A;return v>0&&(M+=A-v),S.__size=M,S.__cache={},this}function x(S,b){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let b=S.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function iv(){return vi===null&&(vi=new $r(nv,16,16,cs,si),vi.name="DFG_LUT",vi.minFilter=Cn,vi.magFilter=Cn,vi.wrapS=di,vi.wrapT=di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var zl=class{constructor(e={}){let{canvas:t=Vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([el,jo,Qo]),g=new Set([In,ii,gr,ks,Zo,Jo]),S=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,y=[],_=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,X=!1,E=null,q=null,G=null,V=null;this._outputColorSpace=_n;let K=0,k=0,z=null,L=-1,U=null,P=new Tt,I=new Tt,H=null,B=new rt(0),O=0,J=t.width,le=t.height,ne=1,ye=null,be=null,ge=new Tt(0,0,J,le),Ee=new Tt(0,0,J,le),we=!1,Ne=new ns,He=new Po,Ae=!1,Te=!1,Ie=new pt,Ze=new se,Ve=new Tt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function xt(){return z===null?ne:1}let Q=i;function Oe(R,ee){return t.getContext(R,ee)}let at,ut,Ce,ot,Ue,Xe,W,T,oe,Se,_e,te,de,ie,re,pe,D,w,Y,$,j,ae,fe;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",xe,!1),Q===null){let ee="webgl2";if(Q=Oe(ee,R),Q===null)throw Oe(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(R){throw t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),$e("WebGLRenderer: "+R.message),R}function Re(){at=new px(Q),at.init(),j=new J_(Q,at),ut=new ix(Q,at,e,j),Ce=new K_(Q,at),ut.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),q=Q.createFramebuffer(),G=Q.createFramebuffer(),V=Q.createFramebuffer(),ot=new yx(Q),Ue=new L_,Xe=new Z_(Q,at,Ce,Ue,ut,j,ot),W=new fx(C),T=new g0(Q),ae=new tx(Q,T),oe=new mx(Q,T,ot,ae),Se=new _x(Q,oe,T,ae,ot),w=new xx(Q,ut,Xe),re=new sx(Ue),_e=new D_(C,W,at,ut,ae,re),te=new ev(C,Ue),de=new N_,ie=new H_(at),D=new ex(C,W,Ce,Se,m,l),pe=new Y_(C,Se,ut),fe=new tv(Q,ot,ut,Ce),Y=new nx(Q,at,ot),$=new gx(Q,at,ot),ot.programs=_e.programs,C.capabilities=ut,C.extensions=at,C.properties=Ue,C.renderLists=de,C.shadowMap=pe,C.state=Ce,C.info=ot}x!==In&&(F=new Sx(x,t.width,t.height,o,s,r));let ce=new Ou(C,Q);this.xr=ce,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R===void 0||R===ne||(ne=R,this.setSize(J,le,!1))},this.getSize=function(R){return R.set(J,le)},this.setSize=function(R,ee,me=!0){if(ce.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,le=ee,t.width=Math.floor(R*ne),t.height=Math.floor(ee*ne),me===!0&&(t.style.width=R+"px",t.style.height=ee+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,R,ee)},this.getDrawingBufferSize=function(R){return R.set(J*ne,le*ne).floor()},this.setDrawingBufferSize=function(R,ee,me){J=R,le=ee,ne=me,t.width=Math.floor(R*me),t.height=Math.floor(ee*me),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,R,ee)},this.setEffects=function(R){if(x===In){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let ee=0;ee<R.length;ee++)if(R[ee].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(ge)},this.setViewport=function(R,ee,me,ue){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,ee,me,ue),Ce.viewport(P.copy(ge).multiplyScalar(xt()).round())},this.getScissor=function(R){return R.copy(Ee)},this.setScissor=function(R,ee,me,ue){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,ee,me,ue),Ce.scissor(I.copy(Ee).multiplyScalar(xt()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(R){Ce.setScissorTest(we=R)},this.setOpaqueSort=function(R){ye=R},this.setTransparentSort=function(R){be=R},this.getClearColor=function(R){return R.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(R=!0,ee=!0,me=!0){let ue=0;if(R){let he=!1;if(z!==null){let Le=z.texture.format;he=p.has(Le)}if(he){let Le=z.texture.type,Ge=g.has(Le),Fe=D.getClearColor(),Be=D.getClearAlpha(),Je=Fe.r,et=Fe.g,gt=Fe.b;Ge?(S[0]=Je,S[1]=et,S[2]=gt,S[3]=Be,Q.clearBufferuiv(Q.COLOR,0,S)):(b[0]=Je,b[1]=et,b[2]=gt,b[3]=Be,Q.clearBufferiv(Q.COLOR,0,b))}else ue|=Q.COLOR_BUFFER_BIT}ee&&(ue|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(ue|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&Q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),E=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),F!==null&&F.dispose(),D.dispose(),de.dispose(),ie.dispose(),Xe.dispose(),Ue.dispose(),W.dispose(),Se.dispose(),oe.dispose(),ae.dispose(),fe.dispose(),_e.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ct),ce.removeEventListener("sessionend",Ke),st.stop()};function ve(R){R.preventDefault(),bu("WebGLRenderer: Context Lost."),X=!0}function Me(){bu("WebGLRenderer: Context Restored."),X=!1;let R=ot.autoReset,ee=pe.enabled,me=pe.autoUpdate,ue=pe.needsUpdate,he=pe.type;Re(),ot.autoReset=R,pe.enabled=ee,pe.autoUpdate=me,pe.needsUpdate=ue,pe.type=he}function xe(R){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ke(R){let ee=R.target;ee.removeEventListener("dispose",ke),qe(ee)}function qe(R){dt(R),Ue.remove(R)}function dt(R){let ee=Ue.get(R).programs;ee!==void 0&&(ee.forEach(function(me){_e.releaseProgram(me)}),(R.isShaderMaterial||R.isNodeMaterial)&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,ee,me,ue,he,Le){ee===null&&(ee=nt);let Ge=he.isMesh&&he.matrixWorld.determinantAffine()<0,Fe=ys(R,ee,me,ue,he);Ce.setMaterial(ue,Ge);let Be=me.index,Je=1;if(ue.wireframe===!0){if(Be=oe.getWireframeAttribute(me),Be===void 0)return;Je=2}let et=me.drawRange,gt=me.attributes.position,Ye=et.start*Je,ht=(et.start+et.count)*Je;Le!==null&&(Ye=Math.max(Ye,Le.start*Je),ht=Math.min(ht,(Le.start+Le.count)*Je)),Be!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,Be.count)):gt!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,gt.count));let Ot=ht-Ye;if(Ot<0||Ot===1/0)return;ae.setup(he,ue,Fe,me,Be);let It,kt=Y;if(Be!==null&&(It=T.get(Be),kt=$,kt.setIndex(It)),he.isMesh)ue.wireframe===!0?(Ce.setLineWidth(ue.wireframeLinewidth*xt()),kt.setMode(Q.LINES)):kt.setMode(Q.TRIANGLES);else if(he.isLine){let pn=ue.linewidth;pn===void 0&&(pn=1),Ce.setLineWidth(pn*xt()),he.isLineSegments?kt.setMode(Q.LINES):he.isLineLoop?kt.setMode(Q.LINE_LOOP):kt.setMode(Q.LINE_STRIP)}else he.isPoints?kt.setMode(Q.POINTS):he.isSprite&&kt.setMode(Q.TRIANGLES);if(he.isBatchedMesh)if(at.get("WEBGL_multi_draw"))kt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let pn=he._multiDrawStarts,We=he._multiDrawCounts,An=he._multiDrawCount,wt=Be?T.get(Be).bytesPerElement:1,xs=Ue.get(ue).currentProgram.getUniforms();for(let mn=0;mn<An;mn++)xs.setValue(Q,"_gl_DrawID",mn),kt.render(pn[mn]/wt,We[mn])}else if(he.isInstancedMesh)kt.renderInstances(Ye,Ot,he.count);else if(me.isInstancedBufferGeometry){let pn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,We=Math.min(me.instanceCount,pn);kt.renderInstances(Ye,Ot,We)}else kt.render(Ye,Ot)};function zt(R,ee,me,ue){E!==null&&R.isNodeMaterial&&E.setObject(ue,R),Ae===!0&&re.setState(R,me,!1),R.transparent===!0&&R.side===yi&&R.forceSinglePass===!1?(R.side=Bt,R.needsUpdate=!0,At(R,ee,ue),R.side=gi,R.needsUpdate=!0,At(R,ee,ue),R.side=yi):At(R,ee,ue)}this.compile=function(R,ee,me=null){me===null&&(me=R),E!==null&&E.renderStart(R,ee,me),v=ie.get(me),v.init(ee),_.push(v),me.traverseVisible(function(he){he.isLight&&he.layers.test(ee.layers)&&(v.pushLight(he),he.castShadow&&v.pushShadow(he))}),R!==me&&R.traverseVisible(function(he){he.isLight&&he.layers.test(ee.layers)&&(v.pushLight(he),he.castShadow&&v.pushShadow(he))}),v.setupLights(),E!==null&&E.updateLights(v.state.lightsArray),Te=this.localClippingEnabled,Ae=re.init(this.clippingPlanes,Te),Ae===!0&&re.setGlobalState(this.clippingPlanes,ee),E!==null&&pe.render(v.state.shadowsArray,me,ee);let ue=new Set;return R.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Le=he.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){let Fe=Le[Ge];zt(Fe,me,ee,he),ue.add(Fe)}else zt(Le,me,ee,he),ue.add(Le)}),v=_.pop(),E!==null&&E.renderEnd(),ue},this.compileAsync=function(R,ee,me=null){let ue=this.compile(R,ee,me);return new Promise(he=>{function Le(){if(ue.forEach(function(Ge){let Be=Ue.get(Ge).currentProgram;(Be===void 0||Be.isReady())&&ue.delete(Ge)}),ue.size===0){he(R);return}setTimeout(Le,10)}at.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Nt=null;function bt(R){Nt&&Nt(R)}function Ct(){st.stop()}function Ke(){st.start()}let st=new yf;st.setAnimationLoop(bt),typeof self<"u"&&st.setContext(self),this.setAnimationLoop=function(R){Nt=R,ce.setAnimationLoop(R),R===null?st.stop():st.start()},ce.addEventListener("sessionstart",Ct),ce.addEventListener("sessionend",Ke),this.render=function(R,ee){if(ee!==void 0&&ee.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;E!==null&&E.renderStart(R,ee);let me=ce.enabled===!0&&ce.isPresenting===!0,ue=F!==null&&(z===null||me)&&F.begin(C,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(ee),ee=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,ee,z),v=ie.get(R,_.length),v.init(ee),v.state.textureUnits=Xe.getTextureUnits(),_.push(v),Ie.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?He.setFromArrayCamera(ee):Ne.setFromProjectionMatrix(Ie,Gn,ee.reversedDepth),Te=this.localClippingEnabled,Ae=re.init(this.clippingPlanes,Te),A=de.get(R,y.length),A.init(),y.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ge=C.xr.getDepthSensingMesh();Ge!==null&&Jt(Ge,ee,-1/0,C.sortObjects)}Jt(R,ee,0,C.sortObjects),A.finish(),E!==null&&E.updateLights(v.state.lightsArray),C.sortObjects===!0&&A.sort(ye,be),St=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,St&&D.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&re.beginShadows();let he=v.state.shadowsArray;if(pe.render(he,R,ee),Ae===!0&&re.endShadows(),(ue&&F.hasRenderPass())===!1){let Ge=A.opaque,Fe=A.transmissive;if(v.setupLights(),ee.isArrayCamera){let Be=ee.cameras;if(Fe.length>0)for(let Je=0,et=Be.length;Je<et;Je++){let gt=Be[Je];fn(Ge,Fe,R,gt)}St&&D.render(R);for(let Je=0,et=Be.length;Je<et;Je++){let gt=Be[Je];tn(A,R,gt,gt.viewport)}}else Fe.length>0&&fn(Ge,Fe,R,ee),St&&D.render(R),tn(A,R,ee)}z!==null&&k===0&&(Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),ue&&F.end(C),R.isScene===!0&&R.onAfterRender(C,R,ee),ae.resetDefaultState(),L=-1,U=null,_.pop(),_.length>0?(v=_[_.length-1],Xe.setTextureUnits(v.state.textureUnits),Ae===!0&&re.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,E!==null&&E.renderEnd()};function Jt(R,ee,me,ue){if(R.visible===!1)return;if(R.layers.test(ee.layers)){if(R.isGroup)me=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ee);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let Ge=ee.isArrayCamera?He:Ne;if(!R.frustumCulled||R.intersectsFrustum(Ge)){ue&&Ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ie);let Fe=Se.update(R),Be=R.material;Be.visible&&A.push(R,Fe,Be,me,Ve.z,null,ee)}}else if(R.isMesh||R.isLine||R.isPoints){let Ge=ee.isArrayCamera?He:Ne;if(!R.frustumCulled||R.intersectsFrustum(Ge)){let Fe=Se.update(R),Be=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ve.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ve.copy(Fe.boundingSphere.center)),Ve.applyMatrix4(R.matrixWorld).applyMatrix4(Ie)),Array.isArray(Be)){let Je=Fe.groups;for(let et=0,gt=Je.length;et<gt;et++){let Ye=Je[et],ht=Be[Ye.materialIndex];ht&&ht.visible&&A.push(R,Fe,ht,me,Ve.z,Ye,ee)}}else Be.visible&&A.push(R,Fe,Be,me,Ve.z,null,ee)}}}let Le=R.children;for(let Ge=0,Fe=Le.length;Ge<Fe;Ge++)Jt(Le[Ge],ee,me,ue)}function tn(R,ee,me,ue){let{opaque:he,transmissive:Le,transparent:Ge}=R;v.setupLightsView(me),Ae===!0&&re.setGlobalState(C.clippingPlanes,me),ue&&Ce.viewport(P.copy(ue)),he.length>0&&Gt(he,ee,me),Le.length>0&&Gt(Le,ee,me),Ge.length>0&&Gt(Ge,ee,me),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function fn(R,ee,me,ue){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ue.id]===void 0){let Ye=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ue.id]=new Nn(1,1,{generateMipmaps:!0,type:Ye?si:In,minFilter:zi,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Le=v.state.transmissionRenderTarget[ue.id],Ge=ue.viewport||P;Le.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);let Fe=C.getRenderTarget(),Be=C.getActiveCubeFace(),Je=C.getActiveMipmapLevel();C.setRenderTarget(Le),C.getClearColor(B),O=C.getClearAlpha(),O<1&&C.setClearColor(16777215,.5),C.clear(),St&&D.render(me);let et=C.toneMapping;C.toneMapping=xi;let gt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),v.setupLightsView(ue),Ae===!0&&re.setGlobalState(C.clippingPlanes,ue),Gt(R,me,ue),Xe.updateMultisampleRenderTarget(Le),Xe.updateRenderTargetMipmap(Le),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ht=0,Ot=ee.length;ht<Ot;ht++){let It=ee[ht],{object:kt,geometry:pn,material:We,group:An}=It;if(We.side===yi&&kt.layers.test(ue.layers)){let wt=We.side;We.side=Bt,We.needsUpdate=!0,Pt(kt,me,ue,pn,We,An),We.side=wt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(Xe.updateMultisampleRenderTarget(Le),Xe.updateRenderTargetMipmap(Le))}C.setRenderTarget(Fe,Be,Je),C.setClearColor(B,O),gt!==void 0&&(ue.viewport=gt),C.toneMapping=et}function Gt(R,ee,me){let ue=ee.isScene===!0?ee.overrideMaterial:null;for(let he=0,Le=R.length;he<Le;he++){let Ge=R[he],{object:Fe,geometry:Be,group:Je}=Ge,et=Ge.material;et.allowOverride===!0&&ue!==null&&(et=ue),Fe.layers.test(me.layers)&&Pt(Fe,ee,me,Be,et,Je)}}function Pt(R,ee,me,ue,he,Le){E!==null&&he.isNodeMaterial&&E.setObject(R,he),R.onBeforeRender(C,ee,me,ue,he,Le),R.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),he.onBeforeRender(C,ee,me,ue,R,Le),he.transparent===!0&&he.side===yi&&he.forceSinglePass===!1?(he.side=Bt,he.needsUpdate=!0,C.renderBufferDirect(me,ee,ue,he,R,Le),he.side=gi,he.needsUpdate=!0,C.renderBufferDirect(me,ee,ue,he,R,Le),he.side=yi):C.renderBufferDirect(me,ee,ue,he,R,Le),R.onAfterRender(C,ee,me,ue,he,Le)}function ln(R){let ee=0;for(let me of R)me.texture!==null&&ee++;return ee}function At(R,ee,me){ee.isScene!==!0&&(ee=nt);let ue=Ue.get(R),he=v.state.lights,Le=v.state.shadowsArray,Ge=he.state.version,Fe=_e.getParameters(R,he.state,Le,ee,me,v.state.lightProbeGridArray),Be=_e.getProgramCacheKey(Fe),Je=ue.programs;ue.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?ee.environment:null,ue.fog=ee.fog;let et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ue.envMap=W.get(R.envMap||ue.environment,et),ue.envMapRotation=ue.environment!==null&&R.envMap===null?ee.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ke),Je=new Map,ue.programs=Je,ue.programVariants=new Map);let gt=Je.get(Be);if(gt!==void 0){if(ue.currentProgram===gt&&ue.lightsStateVersion===Ge)return gs(R,Fe),gt}else Fe.uniforms=_e.getUniforms(R),E!==null&&R.isNodeMaterial&&E.build(R,me,Fe),R.onBeforeCompile(Fe,C),gt=_e.acquireProgram(Fe,Be),Je.set(Be,gt),ue.uniforms=Fe.uniforms;let Ye=ue.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=re.uniform),gs(R,Fe),ue.needsLights=pm(R),ue.lightsStateVersion=Ge,ue.needsLights&&(Ye.ambientLightColor.value=he.state.ambient,Ye.sunLights.value=he.state.sun,Ye.sunLightShadows.value=he.state.sunShadow,Ye.directionalLights.value=he.state.directional,Ye.directionalLightShadows.value=he.state.directionalShadow,Ye.spotLights.value=he.state.spot,Ye.spotLightShadows.value=he.state.spotShadow,Ye.rectAreaLights.value=he.state.rectArea,Ye.ltc_1.value=he.state.rectAreaLTC1,Ye.ltc_2.value=he.state.rectAreaLTC2,Ye.pointLights.value=he.state.point,Ye.pointLightShadows.value=he.state.pointShadow,Ye.hemisphereLights.value=he.state.hemi,Ye.sunShadowMatrix.value=he.state.sunShadowMatrix,Ye.sunShadowCascade.value=he.state.sunShadowCascade,Ye.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ye.spotLightMatrix.value=he.state.spotLightMatrix,Ye.spotLightMap.value=he.state.spotLightMap,Ye.pointShadowMatrix.value=he.state.pointShadowMatrix),ue.numLightProbeGrids=ln(v.state.lightProbeGridArray),ue.currentProgram=gt,ue.uniformsList=null,gt}function On(R,ee,me,ue,he){let Le=Ue.get(R),Ge=Le.currentProgram.id+","+ue+","+he,Fe=Le.programVariants.get(Ge);return Fe===void 0?(Fe=At(R,ee,me),Le.programVariants.set(Ge,Fe)):(Le.currentProgram=Fe,Le.uniformsList=null,Le.outputColorSpace=ue,Le.toneMapping=he),Fe}function oi(R){if(R.uniformsList===null){let ee=R.currentProgram.getUniforms();R.uniformsList=yr.seqWithValue(ee.seq,R.uniforms)}return R.uniformsList}function gs(R,ee){let me=Ue.get(R);me.outputColorSpace=ee.outputColorSpace,me.batching=ee.batching,me.batchingColor=ee.batchingColor,me.instancing=ee.instancing,me.instancingColor=ee.instancingColor,me.instancingMorph=ee.instancingMorph,me.skinning=ee.skinning,me.morphTargets=ee.morphTargets,me.morphNormals=ee.morphNormals,me.morphColors=ee.morphColors,me.morphTargetsCount=ee.morphTargetsCount,me.numClippingPlanes=ee.numClippingPlanes,me.numIntersection=ee.numClipIntersection,me.vertexAlphas=ee.vertexAlphas,me.vertexTangents=ee.vertexTangents,me.toneMapping=ee.toneMapping}function ys(R,ee,me,ue,he){ee.isScene!==!0&&(ee=nt),Xe.resetTextureUnits();let Le=ee.fog,Ge=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?ee.environment:null,Fe=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:yt.workingColorSpace,Be=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,Je=W.get(ue.envMap||Ge,Be),et=ue.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,gt=!!me.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ye=!!me.morphAttributes.position,ht=!!me.morphAttributes.normal,Ot=!!me.morphAttributes.color,It=xi;ue.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(It=C.toneMapping);let kt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,pn=kt!==void 0?kt.length:0,We=Ue.get(ue),An=v.state.lights;if(Ae===!0&&(Te===!0||R!==U)){let Dt=R===U&&ue.id===L;re.setState(ue,R,Dt)}let wt=!1,xs=!1;ue.version===We.__version?We.needsLights&&We.lightsStateVersion!==An.state.version||he.isBatchedMesh&&We.batching===!1||!he.isBatchedMesh&&We.batching===!0||he.isBatchedMesh&&We.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&We.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&We.instancing===!1||!he.isInstancedMesh&&We.instancing===!0||he.isSkinnedMesh&&We.skinning===!1||!he.isSkinnedMesh&&We.skinning===!0||he.isInstancedMesh&&We.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&We.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&We.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&We.instancingMorph===!1&&he.morphTexture!==null||We.envMap!==Je||ue.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==re.numPlanes||We.numIntersection!==re.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==gt||We.morphTargets!==Ye||We.morphNormals!==ht||We.morphColors!==Ot||We.morphTargetsCount!==pn||We.numLightProbeGrids!==ln(v.state.lightProbeGridArray)?wt=!0:(We.outputColorSpace!==Fe||We.toneMapping!==It)&&(xs=!0):(wt=!0,We.__version=ue.version);let mn=We.currentProgram;(wt===!0||xs===!0)&&(mn=xs===!0?On(ue,ee,he,Fe,It):At(ue,ee,he),E&&ue.isNodeMaterial&&E.onUpdateProgram(ue,mn,We));let Va=!1,Ki=!1,_s=!1,Mt=mn.getUniforms(),nn=We.uniforms;if(Ce.useProgram(mn.program)&&(Va=!0,Ki=!0,_s=!0),ue.id!==L&&(L=ue.id,Ki=!0),Va||U!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(Q,"projectionMatrix",R.projectionMatrix),Mt.setValue(Q,"viewMatrix",R.matrixWorldInverse);let $t=Mt.map.cameraPosition;$t!==void 0&&$t.setValue(Q,Ze.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&Mt.setValue(Q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Mt.setValue(Q,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,Ki=!0,_s=!0)}if(We.needsLights&&(An.state.sunShadowMap.length>0&&Mt.setValue(Q,"sunShadowMap",An.state.sunShadowMap,Xe),An.state.directionalShadowMap.length>0&&Mt.setValue(Q,"directionalShadowMap",An.state.directionalShadowMap,Xe),An.state.spotShadowMap.length>0&&Mt.setValue(Q,"spotShadowMap",An.state.spotShadowMap,Xe),An.state.pointShadowMap.length>0&&Mt.setValue(Q,"pointShadowMap",An.state.pointShadowMap,Xe)),he.isSkinnedMesh){Mt.setOptional(Q,he,"bindMatrix"),Mt.setOptional(Q,he,"bindMatrixInverse");let Dt=he.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Mt.setValue(Q,"boneTexture",Dt.boneTexture,Xe))}he.isBatchedMesh&&(Mt.setOptional(Q,he,"batchingTexture"),Mt.setValue(Q,"batchingTexture",he._matricesTexture,Xe),Mt.setOptional(Q,he,"batchingIdTexture"),Mt.setValue(Q,"batchingIdTexture",he._indirectTexture,Xe),Mt.setOptional(Q,he,"batchingColorTexture"),he._colorsTexture!==null&&Mt.setValue(Q,"batchingColorTexture",he._colorsTexture,Xe));let $n=me.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&w.update(he,me,mn),(Ki||We.receiveShadow!==he.receiveShadow)&&(We.receiveShadow=he.receiveShadow,Mt.setValue(Q,"receiveShadow",he.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&ee.environment!==null&&(nn.envMapIntensity.value=ee.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=iv()),Ki){if(Mt.setValue(Q,"toneMappingExposure",C.toneMappingExposure),We.needsLights&&Bn(nn,_s),Le&&ue.fog===!0&&te.refreshFogUniforms(nn,Le),te.refreshMaterialUniforms(nn,ue,ne,le,v.state.transmissionRenderTarget[R.id]),We.needsLights&&We.numLightProbeGrids>0){let Dt=M,$t=0;for(let li of v.state.lightProbeGridArray)li.texture!==null&&(Dt.textures[$t]=li.texture,Dt.min[$t]=li.boundingBox.min,Dt.max[$t]=li.boundingBox.max,Dt.resolution[$t]=li.resolution,Dt.intensity[$t]=li.intensity,$t++);for(let li in Dt)Dt[li].length=$t;nn.probesSH.value=Dt.textures,nn.probesMin.value=Dt.min,nn.probesMax.value=Dt.max,nn.probesResolution.value=Dt.resolution,nn.probesIntensity.value=Dt.intensity}yr.upload(Q,oi(We),nn,Xe)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(yr.upload(Q,oi(We),nn,Xe),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Mt.setValue(Q,"center",he.center),Mt.setValue(Q,"modelViewMatrix",he.modelViewMatrix),Mt.setValue(Q,"normalMatrix",he.normalMatrix),Mt.setValue(Q,"modelMatrix",he.matrixWorld),ue.uniformsGroups!==void 0){let Dt=ue.uniformsGroups;for(let $t=0,li=Dt.length;$t<li;$t++){let xh=Dt[$t];fe.update(xh,mn),fe.bind(xh,mn)}}return mn}function Bn(R,ee){R.ambientLightColor.needsUpdate=ee,R.sunLights.needsUpdate=ee,R.sunLightShadows.needsUpdate=ee,R.directionalLights.needsUpdate=ee,R.directionalLightShadows.needsUpdate=ee,R.pointLights.needsUpdate=ee,R.pointLightShadows.needsUpdate=ee,R.spotLights.needsUpdate=ee,R.spotLightShadows.needsUpdate=ee,R.rectAreaLights.needsUpdate=ee,R.hemisphereLights.needsUpdate=ee}function pm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,ee,me){let ue=Ue.get(R);ue.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Ue.get(R.texture).__webglTexture=ee,Ue.get(R.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:me,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,ee){let me=Ue.get(R);me.__webglFramebuffer=ee,me.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(R,ee=0,me=0){z=R,K=ee,k=me;let ue=null,he=!1,Le=!1;if(R){let Fe=Ue.get(R);if(Fe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(Q.FRAMEBUFFER,Fe.__webglFramebuffer),P.copy(R.viewport),I.copy(R.scissor),H=R.scissorTest,Ce.viewport(P),Ce.scissor(I),Ce.setScissorTest(H),L=-1;return}else if(Fe.__webglFramebuffer===void 0)Xe.setupRenderTarget(R);else if(Fe.__hasExternalTextures)Xe.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(Fe.__boundDepthTexture!==et){if(et!==null&&Ue.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(R)}}let Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Le=!0);let Je=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[ee])?ue=Je[ee][me]:ue=Je[ee],he=!0):R.samples>0&&Xe.useMultisampledRTT(R)===!1?ue=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ue=Je[me]:ue=Je,P.copy(R.viewport),I.copy(R.scissor),H=R.scissorTest}else P.copy(ge).multiplyScalar(ne).round(),I.copy(Ee).multiplyScalar(ne).round(),H=we;if(me!==0&&(ue=q),Ce.bindFramebuffer(Q.FRAMEBUFFER,ue)&&Ce.drawBuffers(R,ue),Ce.viewport(P),Ce.scissor(I),Ce.setScissorTest(H),he){let Fe=Ue.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe.__webglTexture,me)}else if(Le){let Fe=ee;for(let Be=0;Be<R.textures.length;Be++){let Je=Ue.get(R.textures[Be]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Be,Je.__webglTexture,me,Fe)}}else if(R!==null&&me!==0){let Fe=Ue.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Fe.__webglTexture,me)}L=-1};function yh(R){let ee=Ue.get(R);return(ee.__readFormat!==R.format||ee.__readType!==R.type)&&(ee.__readFormat=R.format,ee.__readType=R.type,ee.__formatReadable=ut.textureFormatReadable(R.format),ee.__typeReadable=ut.textureTypeReadable(R.type)),ee}this.readRenderTargetPixels=function(R,ee,me,ue,he,Le,Ge,Fe=0){if(!(R&&R.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge]),Array.isArray(Be)&&(Be=Be[0]),Be){let Je=Ce.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Be);try{let et=R.textures[Fe],gt=et.format,Ye=et.type;R.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Fe);let ht=yh(et);if(ht.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=R.width-ue&&me>=0&&me<=R.height-he&&Q.readPixels(ee,me,ue,he,j.convert(gt),j.convert(Ye),Le)}finally{Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,ee,me,ue,he,Le,Ge,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge]),Array.isArray(Be)&&(Be=Be[0]),Be)if(ee>=0&&ee<=R.width-ue&&me>=0&&me<=R.height-he){let Je=Ce.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Be);let et=R.textures[Fe],gt=et.format,Ye=et.type;R.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Fe);let ht=yh(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ot),Q.bufferData(Q.PIXEL_PACK_BUFFER,Le.byteLength,Q.STREAM_READ),Q.readPixels(ee,me,ue,he,j.convert(gt),j.convert(Ye),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Je);let It=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Gd(Q,It,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ot),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Le),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ot),Q.deleteSync(It),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,ee=null,me=0){let ue=Math.pow(2,-me),he=Math.floor(R.image.width*ue),Le=Math.floor(R.image.height*ue),Ge=ee!==null?ee.x:0,Fe=ee!==null?ee.y:0;Xe.setTexture2D(R,0),Ce.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,me,0,0,Ge,Fe,he,Le),Ce.unbindTexture()},this.copyTextureToTexture=function(R,ee,me=null,ue=null,he=0,Le=0){let Ge,Fe,Be,Je,et,gt,Ye,ht,Ot,It=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(me!==null)Ge=me.max.x-me.min.x,Fe=me.max.y-me.min.y,Be=me.isBox3?me.max.z-me.min.z:1,Je=me.min.x,et=me.min.y,gt=me.isBox3?me.min.z:0;else{let Mt=Math.pow(2,-he);Ge=Math.floor(R.width*Mt),Fe=Math.floor(R.height*Mt),R.isDataArrayTexture?Be=It.depth:R.isData3DTexture?Be=Math.floor(It.depth*Mt):Be=1,Je=0,et=0,gt=0}ue!==null?(Ye=ue.x,ht=ue.y,Ot=ue.z):(Ye=0,ht=0,Ot=0);let kt=j.convert(ee.format),pn=j.convert(ee.type),We;ee.isData3DTexture?(Xe.setTexture3D(ee,0),We=Q.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(Xe.setTexture2DArray(ee,0),We=Q.TEXTURE_2D_ARRAY):(Xe.setTexture2D(ee,0),We=Q.TEXTURE_2D),Ce.activeTexture(Q.TEXTURE0),Ce.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ee.flipY),Ce.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Ce.pixelStorei(Q.UNPACK_ALIGNMENT,ee.unpackAlignment);let An=Ce.getParameter(Q.UNPACK_ROW_LENGTH),wt=Ce.getParameter(Q.UNPACK_IMAGE_HEIGHT),xs=Ce.getParameter(Q.UNPACK_SKIP_PIXELS),mn=Ce.getParameter(Q.UNPACK_SKIP_ROWS),Va=Ce.getParameter(Q.UNPACK_SKIP_IMAGES);Ce.pixelStorei(Q.UNPACK_ROW_LENGTH,It.width),Ce.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,It.height),Ce.pixelStorei(Q.UNPACK_SKIP_PIXELS,Je),Ce.pixelStorei(Q.UNPACK_SKIP_ROWS,et),Ce.pixelStorei(Q.UNPACK_SKIP_IMAGES,gt);let Ki=R.isDataArrayTexture||R.isData3DTexture,_s=ee.isDataArrayTexture||ee.isData3DTexture;if(R.isDepthTexture){let Mt=Ue.get(R),nn=Ue.get(ee),$n=Ue.get(Mt.__renderTarget),Dt=Ue.get(nn.__renderTarget);Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,$n.__webglFramebuffer),Ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<Be;$t++)Ki&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,he,gt+$t),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ue.get(ee).__webglTexture,Le,Ot+$t)),Q.blitFramebuffer(Je,et,Je+Ge,et+Fe,Ye,ht,Ye+Ge,ht+Fe,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(he!==0||R.isRenderTargetTexture||Ue.has(R)){let Mt=Ue.get(R),nn=Ue.get(ee);Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,G),Ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,V);for(let $n=0;$n<Be;$n++)Ki?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Mt.__webglTexture,he,gt+$n):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Mt.__webglTexture,he),_s?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,nn.__webglTexture,Le,Ot+$n):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,nn.__webglTexture,Le),he!==0?Q.blitFramebuffer(Je,et,Je+Ge,et+Fe,Ye,ht,Ye+Ge,ht+Fe,Q.COLOR_BUFFER_BIT,Q.NEAREST):_s?Q.copyTexSubImage3D(We,Le,Ye,ht,Ot+$n,Je,et,Ge,Fe):Q.copyTexSubImage2D(We,Le,Ye,ht,Je,et,Ge,Fe);Ce.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else _s?R.isDataTexture||R.isData3DTexture?Q.texSubImage3D(We,Le,Ye,ht,Ot,Ge,Fe,Be,kt,pn,It.data):ee.isCompressedArrayTexture?Q.compressedTexSubImage3D(We,Le,Ye,ht,Ot,It.width,It.height,Be,kt,It.data):Q.texSubImage3D(We,Le,Ye,ht,Ot,Ge,Fe,Be,kt,pn,It):R.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Le,Ye,ht,Ge,Fe,kt,pn,It.data):R.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Le,Ye,ht,It.width,It.height,kt,It.data):Q.texSubImage2D(Q.TEXTURE_2D,Le,Ye,ht,Ge,Fe,kt,pn,It);Ce.pixelStorei(Q.UNPACK_ROW_LENGTH,An),Ce.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,wt),Ce.pixelStorei(Q.UNPACK_SKIP_PIXELS,xs),Ce.pixelStorei(Q.UNPACK_SKIP_ROWS,mn),Ce.pixelStorei(Q.UNPACK_SKIP_IMAGES,Va),Le===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&Q.generateMipmap(We),Ce.unbindTexture()},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&Xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xe.setTextureCube(R,0):R.isData3DTexture?Xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xe.setTexture2DArray(R,0):Xe.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){K=0,k=0,z=null,Ce.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Z={q:3,s:7,uv:10,k:14,on:22,arka:25,yan:28,d1:31,d2:32,b:33,r:34,e:35,kz:36,kx:40,ky:41,metal:42,adim:43},an=2*Math.PI,De=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Pe=(n,e,t)=>n+(e-n)*t,Ea=(n,e)=>Math.sqrt(n*n+e*e),Vl=(n,e,t)=>Math.sqrt(n*n+e*e+t*t);function Qe(n,e,t){let i=De((t-n)/(e-n));return i*i*(3-2*i)}function Mi(n){return n*n*n*(n*(6*n-15)+10)}function Sr(n){return()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var wa=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,kf=n=>n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055;function un(n){let e=Number.parseInt(n.slice(1),16);return[wa((e>>16)/255),wa((e>>8&255)/255),wa((e&255)/255)]}function Pn(){return new Float32Array(N.adet*Z.adim)}function Hl(n){return{ad:n,ev:Pn(),cikis:new Uint16Array(N.adet),giris:new Uint16Array(N.adet)}}function Aa(n,e,t,i,s,r,a,o,l,c,h,d,u=1){let f=e*Z.adim;return n[f]=t,n[f+1]=i,n[f+2]=s,n[f+Z.q+3]=1,n[f+Z.s]=r,n[f+Z.s+1]=a,n[f+Z.s+2]=o,n.set(l,f+Z.on),n.set(c,f+Z.arka),n.set(h,f+Z.yan),n[f+Z.b]=u,n[f+Z.r]=d,f}function Rf(n,e,t,i,s,r,a,o,l){n.set([t,i,s,r],e+Z.uv),n[e+Z.d1]=a,n[e+Z.d2]=o,n[e+Z.e]=l}function If(n,e,t,i){let s=new Int16Array(i),r=new Float32Array(i);for(let a=0;a<i;a++)r[a]=e(a),s[a]=Math.floor(n(a)+t*r[a]);return Uint16Array.from(Array.from({length:i},(a,o)=>o).sort((a,o)=>s[a]-s[o]||(s[a]%2?r[o]-r[a]:r[a]-r[o])))}function Bu(n,e,t,i,s){return Math.hypot(Math.max(0,Math.abs(n)-t/2+s),Math.max(0,Math.abs(e)-i/2+s))-s}function Gl(n=N.telefon,e="telefon",t=1,i=2){let s=Hl(e),{ev:r}=s,a=un(n.on),o=un(n.arka),l=un(n.yan),c=n.en/n.sutun,h=n.boy/n.satir;for(let d=0;d<n.satir;d++)for(let u=0;u<n.sutun;u++){let f=(u+.5)*c-n.en/2,m=(d+.5)*h-n.boy/2,x=Math.max(0,Math.abs(f)-c/2),p=Math.max(0,Math.abs(m)-h/2),g=Bu(x,p,n.en,n.boy,n.r)<=0,S=Aa(r,d*n.sutun+u,f,m,0,g?c:0,g?h:0,g?n.kalinlik:0,a,o,l,n.roughness);Rf(r,S,u/n.sutun,d/n.satir,1/n.sutun,1/n.satir,t,i,N.parca.ekranIsima);for(let b=0;b<4;b++){let M=f+(b&1?c/2:-c/2),A=m+(b&2?h/2:-h/2),v=Math.sign(M)*Math.min(Math.abs(M),n.en/2-n.r),y=Math.sign(A)*Math.min(Math.abs(A),n.boy/2-n.r),_=Math.hypot(M-v,A-y);_<=n.r||(r[S+Z.k+b*2]=(v+(M-v)*n.r/_-M)/c,r[S+Z.k+b*2+1]=(y+(A-y)*n.r/_-A)/h)}}if(e!=="telefon")return s;s.cikis=If(d=>Math.floor(d/n.sutun),d=>n.sutun-1-d%n.sutun,n.siraCapraz,N.adet);for(let d=0;d<n.satir;d++)for(let u=0;u<n.sutun;u++)s.giris[d*n.sutun+u]=(n.satir-1-d)*n.sutun+(d%2?n.sutun-1-u:u);return s}function us(n,e){let t=N.vazo;return(t.tabanR+t.sis*Math.sin(Math.PI*(t.sisAkim*n+t.sisBas))**t.sisUs+t.agiz*Qe(t.agizBas,1,n))*(1+t.oluk*Math.cos(t.olukAdet*(e+t.olukDonus*n)))}function Cf(n,e,t){let s=us(e,t),r=(us(e,t+1e-4)-us(e,t-1e-4))/(2*1e-4),a=(us(e+1e-4,t)-us(e-1e-4,t))/(2*1e-4);return n.set(Math.sin(t)-r/s*Math.cos(t),-a/N.vazo.boy,Math.cos(t)+r/s*Math.sin(t)).normalize()}function Pf(n){let e=N.vazo,t=Hl("vazo"),{ev:i}=t,s=e.renk.map(un),r=new _t,a=new sn(0,0,0,"YXZ"),o=new se,l=new se,c=new se,h=an/e.sutun;for(let d=0;d<e.satir;d++){let u=(d+.5)/e.satir,f=(d+e.katBosluk/2)/e.satir,m=(d+1-e.katBosluk/2)/e.satir,x=e.durak.findIndex(A=>A>=u)-1,p=(u-e.durak[x])/(e.durak[x+1]-e.durak[x]),g=1+(2*n()-1)*e.renkFarki,S=s[x].map((A,v)=>Pe(A,s[x+1][v],p)*g),b=S.map(A=>A*e.arkaCarpan),M=S.map(A=>A*e.yanCarpan);for(let A=0;A<e.sutun;A++){let v=A*h,y=v-h/2,_=v+h/2,F=[[f,y],[f,_],[m,y],[m,_]].map(([L,U])=>{let P=us(L,U);return new se(P*Math.sin(U),e.boy*L,P*Math.cos(U))}),C=F[0].clone().add(F[1]).add(F[2]).add(F[3]).multiplyScalar(.25),X=F[1].clone().sub(F[0]).add(F[3]).sub(F[2]).multiplyScalar(.5),E=F[2].clone().add(F[3]).sub(F[0]).sub(F[1]).multiplyScalar(.5),q=Math.atan2(-X.z,X.x),G=Math.atan2(E.x*Math.sin(q)+E.z*Math.cos(q),E.y);r.setFromEuler(a.set(G,q,0)),C.sub(o.set(0,0,e.kalinlik/2).applyQuaternion(r));let V=X.length(),K=E.length(),k=d*e.sutun+A,z=Aa(i,k,C.x,C.y,C.z,V,K,e.kalinlik,S,b,M,e.roughness);i.set(e.derz,z+Z.uv),r.toArray(i,z+Z.q),r.invert(),i[z+Z.kx]=Cf(l,u,_).applyQuaternion(r).x-Cf(c,u,y).applyQuaternion(r).x,i[z+Z.ky]=e.katBombe;for(let L=0;L<4;L++)F[L].sub(C).applyQuaternion(r),i[z+Z.k+L*2]=F[L].x/V-(L&1?.5:-.5),i[z+Z.k+L*2+1]=F[L].y/K-(L&2?.5:-.5),i[z+Z.kz+L]=F[L].z/e.kalinlik-.5;t.giris[k]=k,t.cikis[k]=(e.satir-1-d)*e.sutun+A}}return t}function Df(n){let e=N.hali,t=Hl("hali"),{ev:i}=t,s=un(e.on),r=un(e.arka),a=un(e.yan),o=un(e.ip),l=e.satir*e.sutun;for(let d=0;d<e.satir;d++)for(let u=0;u<e.sutun;u++){let f=d*e.sutun+u,m=Aa(i,f,e.en*((u+.5)/e.sutun-.5),e.boy*((d+.5)/e.satir-.5),0,e.en/e.sutun,e.boy/e.satir,e.kalinlik,s,r,a,e.roughness);Rf(i,m,u/e.sutun,d/e.satir,1/e.sutun,1/e.satir,3,0,0),i[m+Z.kx]=e.bombe[0],i[m+Z.ky]=e.bombe[1];let x=e.satir-1-d;t.giris[e.puskul+x*e.sutun+(x%2?u:e.sutun-1-u)]=f}for(let d=0;d<2;d++)for(let u=0;u<e.puskul;u++){let f=l+d*e.puskul+u,m=d?1:-1,x=e.puskulBoy*(1+(2*n()-1)*e.puskulFark);Aa(i,f,e.en*((u+.5)/e.puskul-.5),m*(e.boy+x)/2,-e.puskulSark/2,e.puskulEn,x,e.puskulKal,o,o,o,e.roughness),t.giris[(d?0:e.puskul+l)+(d?u:e.puskul-1-u)]=f}let c=d=>d<l?Math.floor(d/e.sutun):d<l+e.puskul?-1:e.satir,h=d=>d<l?d%e.sutun:((d-l)%e.puskul+.5)*e.sutun/e.puskul-.5;return t.cikis=If(c,h,e.siraCapraz,N.adet),t}function Ta(n){return n?N.pano.dar:N.pano.genis}function Lf(n){let e=N.pano,t=Hl("pano"),{ev:i}=t,[s,r]=Ta(n),a=un(e.on),o=un(e.arka),l=e.adim*e.karo;for(let c=0;c<r;c++)for(let h=0;h<s;h++){let d=c*s+h,u=s-1-h,f=Aa(i,d,(h+.5-s/2)*e.adim,(c+.5-r/2)*e.adim,0,l,l,e.kalinlik,a,o,a,e.roughness);i.set(e.derz,f+Z.uv),i[f+Z.e]=e.isima,t.giris[n?c*s+(c%2?u:h):u*r+(u%2?c:r-1-c)]=d,t.cikis[d]=d}return t}function Ff(n,e=!1){if(n==="telefon")return Gl();if(n==="pano")return Lf(e);let t=Sr(N.tohum);if(n==="vazo")return Pf(t);for(let i=0;i<N.vazo.satir;i++)t();return Df(t)}function Nf(n=!1){let e=Sr(N.tohum);return{telefon:Gl(),vazo:Pf(e),hali:Df(e),pano:Lf(n)}}function Uf(){return{konum:new se,q:new _t,ters:new _t,s:1,euler:new sn(0,0,0,"YXZ")}}function zf(n,e,t,i,s,r,a,o=0){let l=t<N.darOran,c=N[e],h=n.konum,d=t*N.dunya.gorunenYukseklik/2,u=c.pitch??0,f=0,m=c.roll??0;if(n.s=1,h.set(0,0,0),c.konum&&h.fromArray(c.konum),e==="telefon"&&(f=Pe(c.yaw,c.sonYaw,s)),e==="vazo"&&(h.set(Math.min(c.x,d-c.tabanR),c.taban,0),f=i*c.donus),e==="hali"&&(h.x=Math.max(h.x,-d+c.en/2)),l&&(h.fromArray(c.mobil),n.s=c.mobil[3]??1,e==="telefon"||e==="vazo")){let x=Qe(c.mobilCekAralik[0],c.mobilCekAralik[1],o),p=c.mobilCek;n.s*=Pe(1,c.mobilKucul??1,x),h.x+=p[0]*x,h.y+=p[1]*x,h.z+=p[2]*x}if(e==="hali"&&(h.x+=c.cek[0]*o,h.y+=c.cek[1]*o,h.z+=c.cek[2]*o),e==="pano"){let x=(l?c.dar[0]:c.genis[0])*c.adim,p=(2*d-c.pay[l?1:0])/x;n.s=l?Math.max(.05,p):De(p,c.olcek[0],c.olcek[1])}n.q.setFromEuler(n.euler.set(u+a,f+r,m)),n.ters.copy(n.q).invert()}function Of(n,e,t,i,s,r=an,a=an){let o=e.dalga1,l=e.dalga2,c=(o[1]*t+o[2]*i)*r-o[3]*s,h=(l[1]*t+l[2]*i)*a-l[3]*s,d=o[0]*r*Math.cos(c),u=l[0]*a*Math.cos(h);n[0]=o[0]*Math.sin(c)+l[0]*Math.sin(h),n[1]=d*o[1]+u*l[1],n[2]=d*o[2]+u*l[2]}var Bf={cark:[0,.8023529411764706,1,.1976470588235294],mermer:[0,.37588235294117645,.75,.41705882352941176],sise:[.7578125,.4494117647058824,.2421875,.34352941176470586],mektup:[0,.1770588235294117,.546875,.18941176470588236],konteyner:[.5546875,.2664705882352941,.341796875,.1],bidon:[.5546875,.004117647058823559,.234375,.2529411764705882],otobus:[.796875,.18882352941176472,.1875,.06823529411764706],bavul:[.796875,.050000000000000044,.1611328125,.12941176470588237]};var Vf={magaza:[0,.47058823529411764,1,.5294117647058824],tuslar:[0,.1705882352941176,.5859375,.29411764705882354],ekran:[0,.00588235294117645,.546875,.1588235294117647],kadran:[.59375,.1588235294117647,.40625,.3058823529411765]};var Hf=["#######..#......#.#######","#.....#.##.##.##..#.....#","#.###.#..###..#.#.#.###.#","#.###.#.##.#.####.#.###.#","#.###.#...#.##..#.#.###.#","#.....#.#.#..####.#.....#","#######.#.#.#.#.#.#######","............#..##........","#####.#####.####.#.#.#.#.",".#.###...#....#.#..#...#.","#######..#.##.##.....#.##","#.###..#.###...#####....#","#...#.#..#.#.#...##.#.###","#...#...###.##..#..#.#.#.","#.######.#...####..###.##","#.#.##.####.#..#...##...#","#..####.###.#########.#..","........##.....##...##...","#######.#.####..#.#.#.###","#.....#...##..#.#...##..#","#.###.#.##.##########.#..","#.###.#.###.##.#.##.#####","#.###.#.#....##......##.#","#.....#.##....#.#..###..#","#######.##.####..########"];function Gf({gizle:n,levha:e,govde:t,disk:i,boru:s,yastik:r,teker:a,arac:o,kes:l,birim:c,capraz:h,top3:d,cam:u,kar:f,yum:m}){let{sin:x,cos:p,abs:g,hypot:S,max:b,round:M,floor:A,PI:v,sqrt:y}=Math,_=2*v,F=[.3,0],C=[.16,1],X=[.2,1];return{qr:{don:[-.06,-.26,0],kur(){let E=[];return e(E,{yer:(G,V)=>({p:[G,V,0],x:[1,0,0],y:[0,1,0]}),w:52*.088,h:54*.088,a:.088,c:"#FFFCEF",ek:(G,V,K,k)=>K>=1&&K<51&&k>=2&&k<52&&Hf[A((k-2)/2)][A((K-1)/2)]==="#"?{c:"#2A1C06",z:.06,kal:.2,m:[.42,0]}:{kal:.08,m:[.5,0]}}),n(E,[0,0,0])}},cark:{don:[-.1,-.46,0],kur(){let E=[],G=_/12;i(E,{R:2.36,adim:.0865,bol:12,ek:(k,z,L,U)=>{let P=A(k/G);if(L>=U-2)return{c:"#E3AE52",z:.12,kal:.22,m:[.24,.8],k:[0,L===U-1?.5:-.5]};if(z<.2)return{c:"#E3AE52",z:.24,kal:.2,m:[.24,.8]};if(z<.62)return{c:"#FBEBDA",z:.15,kal:.2,m:[.34,0]};let I=12*b(1,M(_*z/(2.36/U)/12)),H=_/I,B=2.36/U;return{c:P%2?"#8E1420":"#231719",z:P%2?.045:0,d:[(k-H/2)/_,(z-B/2-.62)/1.57,H/_,B/1.57]}}});for(let k=0;k<12;k++)for(let z=0;z<19;z++){let L=k*G,U=.66+(z+.5)*(1.53/19);E.push({p:[x(L)*U,p(L)*U,.11],x:[p(L),-x(L),0],y:[x(L),p(L),0],s:[.034,1.53/19*1.03,.06],c:"#FBEBDA",k:[0,0],m:F})}let V=E.length;for(let k=0;k<9;k++){let z=.42*(1-k/9.4),L=b(1,M(z/.07));for(let U=0;U<L;U++)E.push({p:[((U+.5)/L-.5)*z,2.36+.26-k*.052,.3],x:[1,0,0],y:[0,1,0],s:[z/L*1.02,.053,.16],c:"#FBEBDA",k:[0,0],m:[.3,0]})}let K=n(E,[0,0,.05]);return K.hareket=[0,V],K}},bavul:{don:[.1,-.6,0],kur(){let E=[],q="#F0742A",G="#0F3B40";t(E,{adim:.099,us:6,c:q,m:[.3,0],et:[.03,.98,.8,.533],us2:P=>P<.12?f(4,6,P/.12):6,prof:P=>{let H=[.37999999999999995,v/2*.2,2.8400000000000003,v/2*.2],B=H.reduce((le,ne)=>le+ne),O=P*B;if(O<H[0]){let le=O;return[1.62,b(1e-4,(1.16-.2)*le/(.58-.2)),b(1e-4,le)]}if(O-=H[0],O<H[1]){let le=O/.2;return[1.62-.2+p(le)*.2,1.16-.2+x(le)*.2,.58-.2+x(le)*.2]}if(O-=H[1],O<H[2])return[1.62-.2-O,1.16,.58];O-=H[2];let J=O/.2;return[-1.62+.2-x(J)*.2,1.16-.2+p(J)*.2,.58-.2+p(J)*.2]},adet:P=>P>6?64:b(6,M(P/.099)),ek:({i:P,x:I,y:H,z:B,cev:O})=>{let J=O===64?m(1.6,1.32,H)*m(-1.6,-1.32,H):0,le=P%4;return g(H)<.052?{c:G,m:[.5,0],z:.035}:B>0&&I>.03&&I<.83&&H<.98&&H>.447?{z:.045,k:[0,0],m:[.4,0],c:"#FFFFFF"}:le===0?{z:-.055*J,k:[0,0]}:{z:(le===2?.035:.012)*J,k:[J&&(le===1||le===3)?.5:.1,0]}}});let U=E.length;for(let P of[-.42,.42])s(E,{egri:I=>[P,f(1.62-.02,1.62+.98,I),-.12],T:13,cev:5,r:.05,c:"#CDD5D8",m:C});s(E,{egri:P=>[f(-.56,.56,P),1.62+1,-.12],T:13,cev:7,r:.085,c:G,m:[.45,0]}),E.hareket=[U,E.length],e(E,{yer:(P,I)=>({p:[P,1.62+.09,.22],x:[1,0,0],y:[0,0,-1]}),w:.5,h:.1,a:.1,c:G,kal:.08});for(let[P,I]of[[-.78,.32],[.78,.32],[-.78,-.32],[.78,-.32]])i(E,{R:.16,adim:.08,kal:.13,c:G,m:[.5,0],yer:H=>({...H,p:[P+H.p[2],-1.62-.13+H.p[1],I+H.p[0]],x:[0,H.x[1],H.x[0]],y:[0,H.y[1],H.y[0]]})});return n(E,[0,0,0])}},sise:{don:[.08,-.5,0],kur(){let E=[],G="#1A1218";return t(E,{adim:.0945,us:5,c:G,m:[.1,0],prof:V=>{let L=[.62,v/2*.2*.8,2.45,.16],U=L.reduce((H,B)=>H+B),P=V*U;if(P<L[0]){let H=P/L[0];return[1.18-.2*H,f(.34,1.12-.2,H),f(.3,.56-.2*.8,H)]}if(P-=L[0],P<L[1]){let H=P/L[1]*v/2;return[.98-(1-p(H))*.2,1.12-.2+x(H)*.2,.56-.2*.8+x(H)*.2*.8]}if(P-=L[1],P<L[2])return[.78-P,1.12,.56];P-=L[2];let I=P/L[3];return[-1.67-I*.1,1.12-I*.09,.56-I*.09]},et:[-.93,.7,1.86,2.19]}),t(E,{adim:.085,c:"#D9D6D2",m:C,prof:V=>[1.42-.26*V,.31,.31]}),t(E,{adim:.0945,c:G,m:[.1,0],prof:V=>{let z=V*1.51;if(z<.42)return[2.46,b(1e-4,z),b(1e-4,z)];if(z-=.42,z<.09){let L=z/.09*v/2;return[2.46-(1-p(L))*.06,.42+x(L)*.06,.42+x(L)*.06]}return z-=.09,[2.4-z,.48,.48]}}),n(E,[0,-.4,0])}},bilezik:{don:[-1,.2,.12],kur(){let E=[];for(let G=0;G<3;G++)s(E,{egri:V=>{let K=V*_,k=K*13+G*_/3,z=.135;return[p(K)*(1.9+p(k)*z),x(K)*(1.9+p(k)*z),x(k)*z]},T:156,cev:6,r:.118,c:"#F6C667",m:X});return n(E,[0,0,0])}},karavan:{don:[.09,-.48,0],kur(){let E=[],K="#FFFDF6",k="#F4B62C",z="#173A6B",L="#13294A",U=B=>B<-.3?k:B<-.19?z:K;o(E,{W:2.1,H:1.12,D:.82,rk:.62,a:.1165,yuz:(B,O)=>B>-1.56&&B<-.4&&O>.1&&O<.7?{c:L,m:u,z:-.05}:B>.44&&B<1.13&&O>-1.02&&O<.8?B>.58&&B<1&&O>.2&&O<.66?{c:L,m:u,z:0}:B<.56&&O<-.02&&O>-.14?{c:"#1A1C20",z:.09}:{c:"#E4EBF1",z:.035,m:F}:B>1.34&&B<1.84&&O>.1&&O<.66?{c:L,m:u,z:-.05}:{c:U(O),m:F},bant:(B,O,J)=>B>2.1-.12&&g(J)<.58&&O>.02&&O<.56?{c:L,m:u}:{c:U(O)}}),E.hareket=[0,E.length],a(E,-.35,-1.12-.04,.82+.05,.47);let P=26,I=8;for(let B=0;B<I;B++)for(let O=0;O<P;O++){let J=(B+.5)/I,le=2*.36*J;E.push({p:[-1.86+(O+.5)*.084,1.02-.36*J*J,.82+.04+J*.95],x:[1,0,0],y:c([0,le,-.95]),s:[.0845,S(.95,le*.95)/I*1.05,.035],c:A(O/2)%2?k:K,k:[0,.08],m:[.6,0]})}let H=E.length;return s(E,{egri:B=>[2.1+B*.55,-.93,0],T:6,cev:4,r:.05,c:"#2B2F36",m:[.4,.6]}),E.hareket.push(H,E.length),n(E,[0,0,0])}},otobus:{don:[.09,-.5,0],kur(){let E=[],K="#D9362B",k="#FFFDF8",z="#122238";return o(E,{W:2.42,H:.92,D:.66,rk:.24,a:.1075,yuz:(L,U)=>{let P=L>-.66&&L<.02||L>1.02&&L<1.7,I=g(L+.32)<.055||g(L-1.36)<.055;return P&&U>-.8&&U<.6?I?{c:"#C9D1D8",z:.02}:{c:z,m:u,z:-.03}:U>-.02&&U<.6&&[[-2.24,-1.5],[-1.4,-.76],[.14,.92],[1.8,2.26]].some(([H,B])=>L>H&&L<B)?{c:z,m:u,z:-.03}:U<-.34&&U>-.46?{c:k,m:F}:{c:K,m:F}},bant:(L,U,P)=>L>2.42-.12?U>-.1&&U<.5&&g(P)<.54?{c:z,m:u}:U>.5&&U<.8&&g(P)<.5?{c:"#16130F",e:.9,d:l([-.5,.8,1,.3],-P,U,2*.66/M(2*.66/.1075),.1075)}:U<-.42&&U>-.64&&g(g(P)-.44)<.12?{c:"#FFF3CF",e:.7}:{c:U<-.34&&U>-.46?k:K}:{c:U<-.34&&U>-.46?k:K}}),E.hareket=[0,E.length],a(E,-1.45,-.92-.02,.66+.05,.37),a(E,1.98,-.92-.02,.66+.05,.37),n(E,[0,0,0])}},ev:{don:[.17,-.6,0],kur(){let E=[],z="#23272B",L=["#B9824E","#A9723F","#C58F5A"],U="#FFD28A",P="#F3EFE8";e(E,{yer:(I,H)=>({p:[I,-.98+1.62/2+H,1.15],x:[1,0,0],y:[0,1,0]}),w:2*2.15,h:1.62,a:.1135,c:z,ek:(I,H,B,O,J,le)=>{let ne=B/J;return B===0||B===J-1||O===0?{z:.06}:ne<.36?{c:L[B*7%3],z:B%2?.03:0,k:[.6,0],m:[.55,0]}:ne<.385?{z:.06}:(B-A(J*.385))%8===0||O===le-1?{c:z,z:.03}:{c:U,e:H<-.35?.55:.8,m:u,z:-.05}}}),e(E,{yer:(I,H)=>({p:[2.15,-.98+1.62/2+H,-I],x:[0,0,-1],y:[0,1,0]}),w:2*1.15,h:1.62,a:.1135,c:z,ek:(I,H,B,O,J)=>B===0||B===J-1||O===0?{z:.06}:{c:L[(B*5+1)%3],z:B%2?.03:0,k:[.6,0],m:[.55,0]}});for(let[I,H]of[[2.15,1.15],[2.15,-1.15],[-2.15,1.15]])for(let B=0;B<14;B++)E.push({p:[I,-.98+(B+.5)*1.62/14,H],x:[1,0,0],y:[0,1,0],s:[.17,1.62/14*1.01,.17],c:z,k:[0,0],m:[.45,0]});e(E,{yer:(I,H)=>({p:[I,-.98+1.62+.09,-H+.16],x:[1,0,0],y:[0,0,-1]}),w:2*2.15+.56,h:2*1.15+.72,a:.15,kal:.16,c:z,m:[.5,0]}),e(E,{yer:(I,H)=>({p:[I,-.98-.07,1.15+.62-H],x:[1,0,0],y:[0,0,-1]}),w:2*2.15+.3,h:1.15,a:.115,kal:.12,m:[.6,0],ek:(I,H,B,O)=>({c:L[(O*2+1)%3],z:O%2?.012:0})}),e(E,{yer:(I,H)=>({p:[I+1.2,-.98-.2,1.15+1.32-H],x:[1,0,0],y:[0,0,-1]}),w:.92,h:.24,a:.115,kal:.12,c:L[0],m:[.6,0]});for(let I of[-1.95,-1.1,-.2,.7,1.6])e(E,{yer:(H,B)=>({p:[I+H,-.98-.24+B,1.15+1.12],x:[1,0,0],y:[0,1,0]}),w:.12,h:.24,a:.12,kal:.12,c:z});t(E,{adim:.09,c:P,m:[.6,0],prof:I=>[-.98+.42-.42*I,.19-.03*I,.19-.03*I],yer:I=>({...I,p:d(I.p,[-1.55,0,1.15+.5])})});for(let I=0;I<46;I++){let H=I*2.39996,B=.05+.26*y((I+.5)/46),O=.62-B*.75+I%5*.045,J=[x(H),.35+O*.6,p(H)],le=c(h([0,1,0],J));E.push({p:[-1.55+x(H)*B,-.98+O,1.15+.5+p(H)*B],x:le,y:h(c(J),le),s:[.13,.13,.03],c:["#5E8F3F","#7BAA52","#4C7A35"][I%3],k:[.6,.6],m:[.6,0]})}return n(E,[0,-.2,0])}},direk:{don:[.06,-.3,-.1],kur(){let E=[],k=.62*_;for(let U=0;U<44;U++)for(let P=0;P<48;P++){let I=(P+.5)/48*_+(U+.5)/44*k,H=P%24,B=3/2-(U+.5)*3/44,O=-k*.6/3,J=[p(I)*O,1,-x(I)*O],le=S(...J);E.push({p:[x(I)*.6,B,p(I)*.6],x:[p(I),0,-x(I)],y:c(J),s:[_*.6/48*1.02,3/44*le*1.02,.05],c:H<7?"#C9202B":H<12?"#FFFDF8":H<19?"#1D3F8F":"#FFFDF8",k:[_/48,0],m:[.14,0]})}let z=E.length;for(let U of[1,-1])t(E,{adim:.115,c:"#D6D9DC",m:C,prof:P=>{let I=P*(v/2*.72+.34);return I<v/2*.72?[U*(3/2+.3+p(I/.72)*.62),b(1e-4,x(I/.72)*.72),b(1e-4,x(I/.72)*.72)]:[U*(3/2+.3-(I-v/2*.72)),.74,.74]}});let L=n(E,[0,0,0]);return L.hareket=[0,z],L}},mektup:{don:[-.1,-.4,.05],kur(){let E=[],V="#0E4A33",K="#13603F",k="#FFF8E8";e(E,{yer:(U,P)=>({p:[U,P-.45,0],x:[1,0,0],y:[0,1,0]}),w:4.5,h:2.75,a:.0905,kal:.09,ek:(U,P)=>{let I=g(U)/2.25,H=-2.75/2+(1-I)*2.75*.62;return P<H?{c:K,z:.05,m:[.5,0]}:{c:V,m:[.55,0]}}});let L=E.length;return e(E,{yer:(U,P)=>({p:[U,1.52+P,-.09],x:[1,0,0],y:[0,1,0]}),w:4,h:1.15,a:.0975,kal:.05,c:k,m:[.6,0],et:[-2,.575,4,1.15]}),E.hareket=[L,E.length],i(E,{R:.46,adim:.077,z:.16,kal:.16,c:"#E2B04E",m:[.26,.9],ek:(U,P)=>P>.36?{z:.03}:P<.16?{z:.02}:{z:-.02},yer:U=>({...U,p:d(U.p,[0,-.12,0])})}),n(E,[0,-.4,0])}},konteyner:{don:[.16,-.58,0],kur(){let E=[];return[["#1F4E79",.1,-1.18,0],["#E9EDF1",-.22,-.03,.05],["#C2552D",.2,1.12,-.07]].forEach(([k,z,L,U])=>{let P=p(U),I=x(U),H=O=>[O[0]*P+O[2]*I,O[1],-O[0]*I+O[2]*P],B=(O,J,le)=>({p:d(H(O),[z,L,0]),x:H(J),y:H(le)});e(E,{yer:(O,J)=>B([O,J,1.1/2],[1,0,0],[0,1,0]),w:3.1,h:1.12,a:.104,c:k,m:[.42,0],et:k==="#1F4E79"?[-1.16,.285,2.32,.565]:null,ek:(O,J,le,ne,ye,be)=>le===0||le===ye-1||ne===0||ne===be-1?{z:.02}:le%2?{z:-.045,k:[-.5,0]}:{z:0,k:[.5,0]}}),e(E,{yer:(O,J)=>B([3.1/2,J,-O],[0,0,-1],[0,1,0]),w:1.1,h:1.12,a:.104,c:k,m:[.42,0],ek:(O,J,le,ne,ye)=>le===A(ye*.3)||le===A(ye*.7)?{c:"#D8DDE2",m:C,z:.05}:ne===0||ne===10||le===0||le===ye-1?{z:.02}:{z:-.02}}),e(E,{yer:(O,J)=>B([O,1.12/2,-J],[1,0,0],[0,0,-1]),w:3.1,h:1.1,a:.104*1.12,c:k,m:[.42,0]})}),n(E,[0,0,0])}},ampul:{don:[.05,-.2,0],kur(){let E=[];return t(E,{adim:.087,c:"#FFB547",m:[.12,0],ek:()=>({e:1.3}),prof:G=>{let V=2.42*(1-G),K=1.12;if(V<=2.05)return[-K*p(V)-.35,b(1e-4,K*x(V)),b(1e-4,K*x(V))];let k=(V-2.05)/.37,z=.62,L=K*x(2.05),U=.47,P=z*p(2.05)/x(2.05),I=L+P*k+(3*(U-L)-2*P)*k*k+(2*(L-U)+P)*k**3;return[-K*p(2.05)-.35+k*z,I,I]}}),t(E,{adim:.087,c:"#CFC6B8",m:C,prof:G=>[1.58-.78*G,.45+.035*p(G*_*3.5),.45+.035*p(G*_*3.5)]}),t(E,{adim:.087,c:"#2A2220",m:[.4,0],prof:G=>{let V=G*.62;return V<.34?[1.74,.06+V,.06+V]:[1.74-(V-.34)*.55,.42+(V-.34)*.12,.42+(V-.34)*.12]}}),E.kordon=E.length,s(E,{egri:G=>[0,1.7+G*4.2,0],T:34,cev:5,r:.045,c:"#2A2220",m:[.5,0]}),n(E,[0,0,0])}},bidon:{don:[.08,-.46,0],kur(){let E=[],G="#1B1C1F",V="#D9A93F";return t(E,{adim:.0985,us:4.5,c:G,m:[.26,0],prof:K=>{let U=[.75,v/2*.18,2.45,.15],P=U.reduce((H,B)=>H+B),I=K*P;if(I<U[0]){let H=I/U[0];return[1.28-.12*H*H,b(1e-4,(1.12-.18)*H),b(1e-4,(.52-.18)*H)]}if(I-=U[0],I<U[1]){let H=I/.18;return[1.16-(1-p(H))*.18,1.12-.18+x(H)*.18,.52-.18+x(H)*.18]}return I-=U[1],I<U[2]?[.98-I,1.12,.52]:(I-=U[2],[-1.47-I*.6,1.12-I*.6,.52-I*.6])},et:[-.8,.42,1.6,1.434],ek:({x:K,y:k,z})=>z>.25&&g(K)<.8&&k>-1.014&&k<.42?{c:V,m:[.34,.2],z:.02}:null}),t(E,{adim:.0985,c:V,m:[.34,.35],prof:K=>{let k=K*.74;return k<.27?[1.78,b(1e-4,k),b(1e-4,k)]:k<.32?[1.78-(k-.27)*.6,.27+(k-.27)*.8,.27+(k-.27)*.8]:[1.75-(k-.32),.31,.31]},yer:K=>({...K,p:d(K.p,[.55,0,0])})}),s(E,{egri:K=>{let k=v*(1-K);return[-.38+p(k)*.44,1.16+x(k)*.46,0]},T:17,cev:8,r:.13,c:G,m:[.26,0]}),n(E,[0,-.2,0])}},mermer:{don:[-.05,-.34,0],kur(){let E=[];return[[-1.36,.7,"#EFECE7"],[.04,0,"#2C2522"],[1.44,-.7,"#4D7F77"]].forEach(([G,V,K],k)=>e(E,{yer:(z,L)=>({p:[G+z*.95,L,V+z*.31],x:c([.95,0,.31]),y:[0,1,0]}),w:26*.0895,h:36*.0895,a:.0895,kal:.16,m:[.12,0],c:K,ek:(z,L)=>({d:[(k+(z-.0895/2)/(26*.0895)+.5)/3,(L-.0895/2)/(36*.0895)+.5,1/78,1/36]})})),n(E,[0,0,0])}},magaza:{don:[.1,.42,0],doku:4,kur(){let E=[],k=4.7/M(39.83050847457628),z=2*1.65/M(2*1.65/.118),L="#D8412F",U="#FFFBF3",P={x:[1,0,0],y:[0,1,0]};o(E,{W:2.35,H:1.65,D:.12,rk:.2,a:.118,yuz:(Ae,Te)=>({c:Te>1.2?"#F1E7EA":"#FFFDF9",m:[.42,0],d:l([-2.35,1.65,2*2.35,2*1.65],Ae,Te,k,z)}),bant:(Ae,Te)=>({c:Te>1.2?"#E3D3D9":"#F1E7E2"})});let I=44,H=8,B=2*2.35+.4,O=1.2,J=.6,le=.74;for(let Ae=0;Ae<H;Ae++)for(let Te=0;Te<I;Te++){let Ie=(Ae+.5)/H,Ze=2*J*Ie;E.push({p:[-B/2+(Te+.5)*B/I,O-J*Ie*Ie,.12+.03+Ie*le],x:[1,0,0],y:c([0,Ze,-le]),s:[B/I*1.01,S(le,Ze)/H*1.03,.045],c:A(Te/4)%2?U:L,k:[0,.1],m:[.5,0]})}for(let Ae=0;Ae<I;Ae++){let Te=Ae%4,Ie=Te===0||Te===3?2:3;for(let Ze=0;Ze<Ie;Ze++)E.push({p:[-B/2+(Ae+.5)*B/I,O-J-.02-(Ze+.5)*.095,.12+.03+le],...P,s:[B/I*1.01,.097,.045],c:A(Ae/4)%2?U:L,k:[0,0],m:[.5,0]})}let ne=(Ae,Te,Ie)=>Ze=>({...Ze,p:d(Ze.p,[Ae,Te,Ie])}),ye=-1,be=.12+.34;t(E,{adim:.088,c:"#2F5FD0",m:[.2,0],prof:Ae=>{let Te=Ae*.92;return Te<.12?[.6,.18+Te,.18+Te]:[.6-(Te-.12)*.75,.3,.3]},yer:ne(-1.52,ye,be)}),i(E,{R:.27,adim:.09,c:"#4A2A1C",m:[.2,0],kal:.04,yer:Ae=>({...Ae,p:[-1.52+Ae.p[0],ye+.52,be+Ae.p[1]],x:[Ae.x[0],0,Ae.x[1]],y:[Ae.y[0],0,Ae.y[1]]})}),s(E,{egri:Ae=>{let Te=v*(.5-Ae);return[-1.52+.29+p(Te)*.2,ye+.3+x(Te)*.19,be]},T:8,cev:5,r:.055,c:"#2F5FD0",m:[.2,0]});let ge=.76,Ee=.6;e(E,{yer:(Ae,Te)=>({p:[Ae,ye+Ee/2+Te,be+ge/2],...P}),w:ge,h:Ee,a:.109,c:"#E4B24A",m:[.4,0],ek:Ae=>g(Ae)<.06?{c:"#FFFBF3",z:.03}:{}});for(let Ae of[-1,1])e(E,{yer:(Te,Ie)=>({p:[Ae*ge/2,ye+Ee/2+Ie,be-Ae*Te],x:[0,0,-Ae],y:[0,1,0]}),w:ge,h:Ee,a:.15,c:"#D7A23A",m:[.4,0]});e(E,{yer:(Ae,Te)=>({p:[Ae,ye+Ee+.05,be-Te],x:[1,0,0],y:[0,0,-1]}),w:ge+.08,h:ge+.08,a:.12,kal:.12,c:"#E9BC5B",m:[.4,0],ek:(Ae,Te)=>g(Ae)<.06||g(Te)<.06?{c:"#FFFBF3",z:.02}:{}});for(let Ae of[-1,1])s(E,{egri:Te=>{let Ie=v*2*Te;return[Ae*(.15-.15*p(Ie)),ye+Ee+.13+.1*(1-p(Ie))+.05*x(Ie)*Ae,be+.09*x(Ie)]},T:9,cev:4,r:.04,c:"#FFFBF3",m:[.4,0]});t(E,{adim:.09,c:"#D86F48",m:[.55,0],prof:Ae=>[.4-.4*Ae,.27-.07*Ae,.27-.07*Ae],yer:ne(1.5,ye,be)});for(let Ae=0;Ae<58;Ae++){let Te=Ae*2.39996,Ie=.05+.36*y((Ae+.5)/58),Ze=.86-Ie*.85+Ae%5*.05,Ve=[x(Te),.35+Ze*.6,p(Te)],nt=c(h([0,1,0],Ve));E.push({p:[1.5+x(Te)*Ie,ye+Ze,be+p(Te)*Ie],x:nt,y:h(c(Ve),nt),s:[.17,.17,.03],c:["#5E8F3F","#7BAA52","#4C7A35"][Ae%3],k:[.6,.6],m:[.6,0]})}let we=E.length,Ne=["#","##","###","####","#####","######","#######","########","#####","##.##","#..##","...##"],He=.082;return Ne.forEach((Ae,Te)=>[...Ae].forEach((Ie,Ze)=>{Ie==="#"&&E.push({p:[2+(Ze+.5)*He,-1.2-(Te+.5)*He,.12+.5],...P,s:[He*1.01,He*1.01,.14],c:"#201726",k:[0,0],m:[.3,0]})})),E.gruplar=[[we,E.length,2]],n(E,[0,0,0])}},tuslar:{don:[-.52,.3,.1],doku:4,kur(){let E=[],q=[],k="#EFE9DF";o(E,{W:2.28,H:2.34,D:.22,rk:.4,a:.205,yuz:()=>({c:k,m:[.46,0]}),bant:()=>({c:"#DCD4C7",m:[.46,0]})});let z=(be,ge,Ee,we,Ne)=>{let He=[],Ae=E.length;o(He,we);for(let Te of He)E.push({...Te,p:d(Te.p,[be,ge,Ee])});Ne&&q.push([Ae,E.length,Ne])},L=[["#F0634A","#F4C043","#2F9E8A"],["#4C6FE8","#FFFDF7","#8A6BE0"]],U=[["#CB4B35","#D3A02B","#227A6A"],["#3654BE","#E0D9CB","#6B4EC0"]],P=.62,I=.1128,H=2*P/M(2*P/I);for(let be=0;be<2;be++)for(let ge=0;ge<3;ge++)z(-1.46+ge*1.46,.03-be*1.46,.22+.19,{W:P,H:P,D:.17,rk:.19,a:I,yuz:(Ee,we)=>({c:L[be][ge],m:[.28,0],b:"tuslar",d:[(ge+(Ee-H/2+P)/(2*P))/3,(1-be+(we-H/2+P)/(2*P))/2,H/(6*P),H/(4*P)]}),bant:()=>({c:U[be][ge],m:[.34,0]})},2+be*3+ge);let B=1.4,O=.54,J=.112,le=2*B/M(2*B/J),ne=2*O/M(2*O/J);z(-.74,1.5,.22+.04,{W:B,H:O,D:.05,rk:.14,a:J,yuz:(be,ge)=>({c:"#10231F",m:[.12,0],b:"ekran",d:l([-B,O,2*B,2*O],be,ge,le,ne)}),bant:()=>({c:"#10231F",m:[.3,0]})}),t(E,{adim:.1,c:"#F2763C",m:[.32,0],prof:be=>{let ge=be*1.02;return ge<.46?[.5,b(1e-4,ge),b(1e-4,ge)]:[.5-(ge-.46)*.9,.5,.5]},ek:({i:be,t:ge})=>ge>.5?{z:be%2?.018:-.01}:{},yer:((be,ge,Ee)=>we=>({...we,p:[be+we.p[0],ge-we.p[2],Ee+we.p[1]],x:[we.x[0],-we.x[2],we.x[1]],y:[we.y[0],-we.y[2],we.y[1]]}))(1.46,1.5,.22)});for(let be=0;be<5;be++)E.push({p:[1.46,1.5+.1+be*.075,.22+.52],x:[1,0,0],y:[0,1,0],s:[.075,.077,.05],c:"#FFFBF3",k:[0,0],m:[.3,0]});return E.gruplar=q,n(E,[0,0,0])}},kilit:{don:[.08,-.44,.03],kur(){let E=[],K=Array.from({length:720},(U,P)=>{let I=P/720*_;return[16*x(I)**3*.109375,(13*p(I)-5*p(2*I)-2*p(3*I)-p(4*I)+1.5)*.109375]});for(let U=0;U<260;U++)K=K.map((P,I)=>[0,1].map(H=>(K[(I+720-2)%720][H]+2*P[H]+K[(I+2)%720][H])/4));r(E,{cizgi:K,T:.66,us:2.7,adim:.112,c:"#D91E5A",m:[.13,0]});let k=E.length;s(E,{egri:U=>{let B=1.65+v*.84,O=U*B;if(O<.5)return[-.84,1.7-.5+O,0];if(O>B-1.15)return[.84,1.7-1.15+B-O,0];let J=(O-.5)/.84;return[-.84*p(J),1.7+x(J)*.84,0]},T:46,cev:8,r:.205,bindirme:1.3,c:"#E4E7EE",m:C});let z=E.length,L=U=>P=>({...P,p:[P.p[0],P.p[1]-.1,P.p[2]+U]});i(E,{R:.42,adim:.084,c:"#F6CF72",m:[.3,.3],kal:.1,yer:L(.66)}),s(E,{egri:U=>[x(U*_)*.42,p(U*_)*.42-.1,.7],T:34,cev:6,r:.062,c:"#F2C25B",m:X}),i(E,{R:.16,adim:.08,c:"#3A0A1B",m:[.5,0],kal:.05,z:.035,yer:L(.7)});for(let U=0;U<4;U++)E.push({p:[0,-.26-U*.06,.735],x:[1,0,0],y:[0,1,0],s:[.13+U*.026,.066,.05],c:"#3A0A1B",k:[0,0],m:[.5,0]});return E.gruplar=[[k,z,1]],n(E,[0,0,0])}},buyutec:{don:[.06,-.38,0],kur(){let E=[],k=Math.SQRT1_2,z=O=>({...O,p:[O.p[0]+-.42,O.p[1]+.62,O.p[2]]});i(E,{R:1.62-.02,adim:.1,c:"#C9DEFA",m:u,kal:.06,z:-.02,yer:z}),s(E,{egri:O=>[-.42+x(O*_)*1.62,.62+p(O*_)*1.62,0],T:92,cev:8,r:.17,bindirme:1.16,c:"#E2E7EF",m:C});let L=O=>{let J=([ne,ye,be])=>[(ne-ye)*k,(ne+ye)*k,be],le=J([O.p[0],O.p[1]-1.62-.17,O.p[2]]);return{...O,p:[le[0]+-.42,le[1]+.62,le[2]],x:J(O.x),y:J(O.y)}};t(E,{adim:.1,c:"#F2C25B",m:X,prof:O=>[.02-.36*O,.19,.19],yer:L}),t(E,{adim:.1,c:"#143F9B",m:[.16,0],yer:L,prof:O=>{let le=O*2.39;if(le<.3)return[-.32,b(1e-4,le),b(1e-4,le)];if(le-=.3,le<1.62){let ye=.3+.05*x(le/1.62*v);return[-.32-le,ye,ye]}let ne=(le-1.62)/.47*v/2;return[-1.94-.3*x(ne),b(1e-4,.3*p(ne)),b(1e-4,.3*p(ne))]}});let U=E.length,P=.62,I=1.42,H=v/2+Math.asin(P/I),B=O=>({...O,p:[O.p[0]+-.42,O.p[1]+.62+.3,O.p[2]+.72]});return t(E,{adim:.1,c:"#E8352B",m:[.16,0],yer:B,prof:O=>{let J=P*H,le=y(I*I-P*P),ne=O*(J+le);if(ne<J)return[P*p(ne/P),b(1e-4,P*x(ne/P)),b(1e-4,P*x(ne/P))];let ye=(ne-J)/le,be=b(1e-4,P*x(H)*(1-ye));return[f(P*p(H),-I,ye),be,be]}}),i(E,{R:.27,adim:.09,c:"#FFFFFF",m:[.3,0],kal:.12,yer:O=>B({...O,p:[O.p[0],O.p[1],O.p[2]+.62]})}),E.gruplar=[[U,E.length,1]],n(E,[0,0,0])}},balon:{don:[.06,.36,0],kur(){let E=[],z="#22A866";t(E,{adim:.118,us:4.6,c:z,m:[.24,0],prof:ne=>{let ye=[1.13,v/2*.82,1.0800000000000003,v/2*.82,1.13],be=ye.reduce((we,Ne)=>we+Ne),ge=ne*be;if(ge<ye[0]){let we=ge/ye[0];return[1.36,b(1e-4,(1.95-.82)*we),b(1e-4,(.62-.4)*we)]}if(ge-=ye[0],ge<ye[1]){let we=ge/.82;return[1.36-.82+p(we)*.82,1.95-.82+x(we)*.82,.62-.4+x(we)*.4]}if(ge-=ye[1],ge<ye[2])return[1.36-.82-ge,1.95,.62];if(ge-=ye[2],ge<ye[3]){let we=ge/.82;return[-1.36+.82-x(we)*.82,1.95-.82+p(we)*.82,.62-.4+p(we)*.4]}let Ee=1-(ge-ye[3])/ye[4];return[-1.36,b(1e-4,(1.95-.82)*Ee),b(1e-4,(.62-.4)*Ee)]}});let U=E.filter(ne=>h(ne.x,ne.y)[2]>-.55);E.length=0,E.push(...U);let P=p(-.5),I=x(-.5),H=ne=>[ne[0]*P-ne[1]*I,ne[0]*I+ne[1]*P,ne[2]];t(E,{adim:.105,us:2.4,c:z,m:[.24,0],prof:ne=>{let ye=.56*(1-ne)**.8+.004;return[.2-1.2*ne,ye,ye*.7]},yer:ne=>({...ne,p:d(H(ne.p),[-1,-1.12,0]),x:H(ne.x),y:H(ne.y)})});let B=[];for(let ne=0;ne<3;ne++){let ye=E.length;i(E,{R:.27,adim:.088,z:.62+.06,c:"#F6FFF9",m:[.26,0],kal:.2,yer:be=>({...be,p:d(be.p,[(ne-1)*.88,0,0])})}),B.push([ye,E.length,2+ne])}let O=E.length,J="#D9A441",le=[.22,1];s(E,{egri:ne=>[1.95-.1+ne*.62,0,0],T:7,cev:8,r:.11,c:J,m:le});for(let ne of[-1,1])s(E,{egri:ye=>{let be=ye*_+v;return[1.95+.88+p(be)*.36,ne*(.4+.02)+x(be)*.36,0]},T:26,cev:7,r:.105,c:J,m:le});return B.push([O,E.length,1]),E.gruplar=B,n(E,[0,0,0])}},sunucu:{don:[.12,.52,0],doku:4,kur(){let E=[],k="#2B313A",z="#3A424D",H=[.18,-.38,-.94,-1.5];e(E,{yer:(J,le)=>({p:[J,le,1.05],x:[1,0,0],y:[0,1,0]}),w:2*1.5,h:2*2.05,a:.1,c:z,m:[.42,0],ek:(J,le,ne,ye,be,ge)=>{if(ne===0||ne===be-1||ye===0||ye===ge-1)return{c:k,z:.03};if(le>.26)return S(J-.56,le-1.12)<.74-.12?null:J<-.4&&le>.42&&le<1.85&&ye%2&&J>-1.32?{c:"#171B21",z:-.04}:{};let Ee=H.findIndex(Ne=>le<Ne+.06&&le>Ne-.5);if(Ee<0)return{c:"#171B21",z:-.05};let we=le-H[Ee];return we>-.04?{c:"#171B21",z:-.05}:J>.72?J>.88&&we<-.12&&we>-.42&&ne%2&&(ne+ye*3+Ee*5)%7?{c:(ne*3+ye+Ee)%5===1?"#FFC247":"#59F0A8",e:1.1,z:.02,m:[.3,0]}:{z:.01}:ne%4===2?{c:"#262C35",z:-.02}:{z:.02,k:[ne%4===1?-.25:ne%4===3?.25:0,0]}}});for(let[J,le]of[[-1,.15],[1,.21]])e(E,{yer:(ne,ye)=>({p:[J*1.5,ye,-J*ne],x:[0,0,-J],y:[0,1,0]}),w:2*1.05,h:2*2.05,a:le,c:k,m:[.42,0],ek:(ne,ye,be,ge,Ee,we)=>J<0&&g(ye)<1.4&&g(ne)<.62&&ge%2?{c:"#171B21",z:-.03}:{}});e(E,{yer:(J,le)=>({p:[J,2.05,-le],x:[1,0,0],y:[0,0,-1]}),w:2*1.5,h:2*1.05,a:.19,c:"#343B46",m:[.42,0]});let B=2*.74/17;e(E,{yer:(J,le)=>({p:[.56+J,1.12+le,1.05+.09],x:[1,0,0],y:[0,1,0]}),w:2*.74,h:2*.74,a:B,kal:.1,c:"#FBF7EF",m:[.3,0],ek:(J,le)=>S(J,le)>.74?null:{b:"kadran",d:[(J-B/2+.74)/(2*.74),(le-B/2+.74)/(2*.74),1/17,1/17]}}),s(E,{egri:J=>[.56+x(J*_)*.74,1.12+p(J*_)*.74,1.05+.12],T:44,cev:6,r:.085,c:"#D4D9DE",m:C});let O=E.length;for(let J=0;J<8;J++)E.push({p:[.56,1.12-.1+(J+.5)*.078,1.05+.24],x:[1,0,0],y:[0,1,0],s:[.085-J*.007,.08,.05],c:"#E4532F",k:[0,0],m:[.3,0]});i(E,{R:.12,adim:.06,z:1.05+.28,kal:.12,c:"#1F2430",m:[.3,0],yer:J=>({...J,p:d(J.p,[.56,1.12,0])})}),E.gruplar=[[O,O+8,2]];for(let J of[-1.2,1.2])for(let le of[-.75,.75])t(E,{adim:.12,c:"#171B21",m:[.6,0],prof:ne=>[-2.05-.16*ne,.16,.16],yer:ne=>({...ne,p:d(ne.p,[J,0,le])})});return n(E,[0,0,0])}}}}var Bi=N.nesne,Wl=(n,e)=>n>0&&n<e?Math.sin(Math.PI*n/e):0;function ov(n,{kay:e}){let{tur:t,yol:i,git:s,tik:r,don:a}=Bi.imlec,o=n%t,l=Qe(...s,o)*(1-Qe(...a,o));e.set(i[0]*(1-l),i[1]*(1-l),-r[2]*Wl(o-r[0],r[1]))}function lv(n,e){let{bas:t,ara:i,sonAra:s,sira:r,sure:a,derin:o}=Bi.tus,l=n-t-r.indexOf(e.no)*i,c=i*(r.length+s);e.kay.z=l<0?0:-o*Wl(l%c,a)}function cv(n,e){e.eksen.set(1,0,0),e.don=n*Bi.anahtar}function uv(n,e){let{tur:t,ara:i,sure:s,boy:r}=Bi.nokta;e.kay.y=r*Wl((n+t-(e.no-2)*i)%t,s)}function hv(n,e){let{deger:[t,i,s],hiz:r,kalk:a,mil:o,aci:l}=Bi.ibre,c=(t+i*Math.sin(n*r[0])+s*Math.sin(n*r[1]))*Qe(0,a,n);e.eksen.set(0,0,1),e.mil.set(o[0],o[1],0),e.don=(l[0]-l[1]*c)*Math.PI/180}function Wf(n,e){let{hiz:t,sinif:i,ara:s,faz:r,esik:a,sonuk:o}=Bi.isik;return Math.sin(n*t*(1+e%i*s)+e*r)>a?1:o}function dv(n,e){let t=Bi.kilit,i=n%t.tur;e.kay.y=t.kalk*(Qe(...t.ac,i)-Qe(...t.kapa,i)),e.eksen.set(0,1,0),e.mil.set(t.mil,0,0),e.don=t.aci*(Qe(...t.don,i)-Qe(...t.geri,i))}function fv(n,e){let t=n%Bi.igne.tur,i=0;for(let[s,r,a]of Bi.igne.vuruslar)i+=a*Wl(t-s,r);e.kay.y=i}var pv={magaza:ov,tuslar:lv,sunucu:hv,kilit:dv,buyutec:fv};function Xf(n,e){return n==="balon"?e===1?cv:uv:pv[n]}function Yf(n,e=N.sahneler){let t={},i=e[0],s=new Uint16Array(N.adet);for(let r=0;r<N.adet;r++)s[r]=r;t[i]={ev:s,sira:new Uint16Array(N.adet)};for(let r=0;r<e.length;r++){let a=e[r],{ev:o,sira:l}=t[a],c=new Uint16Array(N.adet),h=e[r+1],d=h?new Uint16Array(N.adet):null;for(let u=0;u<N.adet;u++)c[o[u]]=u;for(let u=0;u<N.adet;u++){let f=c[n[a].cikis[u]];l[f]=u,d&&(d[f]=n[h].giris[u])}d&&(t[h]={ev:d,sira:new Uint16Array(N.adet)})}return t}function Ca(){let n=N.iplik.tablo;return{noktalar:new Float64Array(48),ham:new Float64Array(n*3),uzunluklar:new Float64Array(n),tablo:new Float64Array(n*3),eksen:new Float64Array(n*3),bas:new Float64Array(3),son:new Float64Array(3),uzunluk:0,boy:0,pay:0,kalk:0,kon:0}}function mv(n,e){let{noktalar:t,ham:i,uzunluklar:s,tablo:r}=n,a=s.length,o=0;for(let m=0;m<a;m++){let x=m/(a-1)*(e-1),p=Math.min(Math.floor(x),e-2),g=x-p,S=p*3,b=S+3,M=1-g,A=g*g,v=M*M,y=v*M/6,_=(4-6*A+3*A*g)/6,F=(4-6*v+3*v*M)/6,C=A*g/6,X=m*3;for(let E=0;E<3;E++){let q=p?t[S-3+E]:2*t[S+E]-t[b+E],G=p+2<e?t[b+3+E]:2*t[b+E]-t[S+E];i[X+E]=y*q+_*t[S+E]+F*t[b+E]+C*G}m&&(o+=Vl(i[X]-i[X-3],i[X+1]-i[X-2],i[X+2]-i[X-1])),s[m]=o}n.uzunluk=o;for(let m=0,x=0;m<a;m++){let p=m/(a-1)*o;for(;x<a-2&&s[x+1]<p;)x++;let g=s[x+1]-s[x],S=g>0?(p-s[x])/g:0;for(let b=0;b<3;b++)r[3*m+b]=Pe(i[3*x+b],i[3*x+3+b],S)}let l=0,c=0,h=1,d=0,u=0,f=0;for(let m=0;m<a;m++){let x=3*Math.max(0,m-1),p=3*Math.min(a-1,m+1),g=r[p]-r[x],S=r[p+1]-r[x+1],b=r[p+2]-r[x+2],M=Vl(g,S,b)||1,A=g/M,v=S/M,y=b/M;if(m){let F=(l*A+c*v+h*y)/Math.max(1e-5,1+d*A+u*v+f*y);l-=F*(d+A),c-=F*(u+v),h-=F*(f+y)}else{Math.abs(y)>.98&&(h=0,c=1);let F=l*A+c*v+h*y;l-=F*A,c-=F*v,h-=F*y}let _=Vl(l,c,h)||1;n.eksen[3*m]=l/=_,n.eksen[3*m+1]=c/=_,n.eksen[3*m+2]=h/=_,d=A,u=v,f=y}}function qf(n,e,t,i,s){let r=De(i-(s-1)/2,0,N.adet-s),a=r+s;n.fill(0);for(let o=Math.floor(r);o<a;o++){let l=(Math.min(a,o+1)-Math.max(r,o))/s,c=t[o]*Z.adim;for(let h=0;h<3;h++)n[h]+=l*e[c+h]}}function Mr(n,e,t,i,s){let r=n[0],a=r==="k"?n[1]:r==="b"?0:1;return Pe(t[e],i[e],a)+n[e+(r==="k"?2:1)]*s}function Xl(n,e,t,i,s,r,a,o,l,c,h){let d=N.iplik,u=d.yollar[e],f=i<N.darOran,m=e==="acilis",{bas:x,son:p,noktalar:g}=n;n.pay=u.pay??d.pay,n.kalk=e==="vazo"?d.vazoKalk:d.kalk,n.kon=d.kon;let S=1-n.pay;if(m){let X=f?u.darKenar:u.kenar;x[0]=X[0]*i*N.dunya.gorunenYukseklik/2,x[1]=X[1]*N.dunya.gorunenYukseklik/2,x[2]=X[2]}else qf(x,a,o,De(s/S)*(N.adet-1),N[e].pencere);let b=h??(t==="pano"?(f?N.pano.dar[0]:N.pano.genis[1])*2:N[t].pencere);qf(p,l,c,De((s-n.pay)/S)*(N.adet-1),b);let M=f?d.darCarpan:1,A=f&&u.dar?u.dar:u,v=A.dinlenme,y=A.gecis??u.gecis??v,_=m?1:Qe(d.yolGecis[0],d.yolGecis[1],s),F=N.dunya.kavis.y+d.yerPay,C=(v.length+1)*3;for(let X=0;X<3;X++)g[X]=x[X]+u.basPay[X]*M,g[C+X]=p[X]+u.sonPay[X]*M;g[1]=Math.max(F,g[1]),g[C+1]=Math.max(F,g[C+1]);for(let X=0;X<v.length;X++){let E=(1-_)*Pe(d.salinimBoy[0],d.salinimBoy[1],(X+1)/v.length),q=r*d.salinimHiz+X*d.salinimFaz,G=3*(X+1);if(g[G]=Pe(Mr(v[X],0,x,p,M),Mr(y[X],0,x,p,M),_),g[G+1]=Math.max(F,Pe(Mr(v[X],1,x,p,M),Mr(y[X],1,x,p,M),_)+Math.sin(q)*E),g[G+2]=Pe(Mr(v[X],2,x,p,M),Mr(y[X],2,x,p,M),_)+Math.cos(q)*E,_&&!m){let V=N.dunya.gorunenYukseklik/(2*Math.tan(Math.PI*N.dunya.fov/360)),K=(f?d.darTavanPay:d.tavanPay)*N.dunya.gorunenYukseklik/2*(1-g[G+2]/V);g[G+1]=Pe(g[G+1],Math.min(K,g[G+1]),_)}}mv(n,v.length+2),n.boy=De(d.bindir*n.uzunluk/(n.pay/S*N.adet),d.boy[1],d.boy[2])}function gv(n,e,t,i,s){let r=e.tablo,a=r.length/3-1,o=t*a,l=Math.min(a-1,Math.floor(o)),c=o-l,h=l*3,d=h+3,u=Math.max(0,h-3),f=Math.min(a*3,d+3);for(let m=0;m<3;m++)n[m]=Pe(r[h+m],r[d+m],c),i[m]=Pe(r[d+m]-r[u+m],r[f+m]-r[h+m],c),s[m]=Pe(e.eksen[h+m],e.eksen[d+m],c)}function ql(n,e,t=N.iplik.pay){return De((n-e/(N.adet-1)*(1-t))/t)}function Kf(){return{p:new Float64Array(3),teg:new Float64Array(3),yan:new Float64Array(3),q:new _t,normal:new se,v:0}}function Zf(n,e,t,i,s,r,a){let{p:o,teg:l,yan:c,normal:h,q:d}=n,{kalk:u,kon:f,tablo:m}=e,x=N.iplik,p=De((t-x.gecisPay*u)/(1-x.gecisPay*(u+f)));n.v=p,gv(o,e,p,l,c);let g=De(t/u),S=De((t-1+f)/f),b=1-Qe(0,1,g),M=Qe(0,1,S),A=m.length-3;for(let v=0;v<3;v++)o[v]+=(i[s+v]-m[v])*b+(r[a+v]-m[A+v])*M;if(g>0&&g<1&&(h.set(0,0,1).applyQuaternion(d.fromArray(i,s+Z.q)).multiplyScalar(x.kabar*Math.sin(Math.PI*g)),o[0]+=h.x,o[1]+=h.y,o[2]+=h.z),S>0&&S<1&&(h.set(0,0,1).applyQuaternion(d.fromArray(r,a+Z.q)).multiplyScalar(x.kabar*Math.sin(Math.PI*S)),o[0]+=h.x,o[1]+=h.y,o[2]+=h.z),b+M<1){let v=Math.min(N.dunya.kavis.y+x.yerPay,i[s+1],r[a+1]);o[1]=Math.max(v,o[1])}}function Jf(n,e,t,i=()=>!1){return n.slice(0,-1).map((s,r)=>({bekleme:r?s+2*N.sayfa.sonra*t:s,bas:s+e[r]-(1+(i(r)?N.sayfa.zamanli:N.sayfa).once)*t,son:n[r+1]+N.sayfa.sonra*t}))}function $f(n,e,t=1/0){if(n>=t-N.sayfa.sonTolerans)return e.length;let{dinlenmeBas:i,dinlenmeSon:s}=N.sayfa;for(let r=0;r<e.length;r++){let a=e[r];if(!(n>=a.son))return n<=a.bekleme&&r?r+i*De((n-e[r-1].son)/(a.bekleme-e[r-1].son)):n<=a.bas?r+Pe(i,s,De((n-a.bekleme)/(a.bas-a.bekleme))):r+Pe(s,1,De((n-a.bas)/(a.son-a.bas)))}return e.length}function Vu(n,e,t){let i=Math.floor(n),s=n-i,r=e[i];if(!r)return t;let{dinlenmeBas:a,dinlenmeSon:o}=N.sayfa;return s<a&&i?Pe(e[i-1].son,r.bekleme,s/a):s<=o?Pe(r.bekleme,r.bas,De((s-a)/(o-a))):Pe(r.bas,r.son,(s-o)/(1-o))}function Qf(n,e){let t=Math.floor(n),i=n-t,s=N.iplik;if(t>=N.sahneler.length-1)return 0;let r=s.dinlenme+s.salinim*Math.sin(s.salinimHiz*e),{dinlenmeBas:a,dinlenmeSon:o}=N.sayfa;return i<a?r*Qe(0,a,i):Pe(r,1,De((i-o)/(1-o)))}function ka(){return{deger:0,hiz:0}}function Ra(n,e,t,i){let s=2/t,r=n.deger-e,a=n.hiz+s*r,o=Math.exp(-s*i);n.deger=e+(r+a*i)*o,n.hiz=(n.hiz-s*a*i)*o,Math.abs(n.deger-e)+Math.abs(n.hiz)<1e-5&&(n.deger=e,n.hiz=0)}function yv(n){let[e,t,i]=un(n),s=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*i),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*i),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*i);return[.2104542553*s+.793617785*r-.0040720468*a,1.9779984951*s-2.428592205*r+.4505937099*a,.0259040371*s+.7827717662*r-.808675766*a]}function xv([n,e,t]){let i=(n+.3963377774*e+.2158037573*t)**3,s=(n-.1055613458*e-.0638541728*t)**3,r=(n-.0894841775*e-1.291485548*t)**3;return[4.0767416621*i-3.3077115913*s+.2309699292*r,-1.2684380046*i+2.6097574011*s-.3413193965*r,-.0041960863*i-.7034186147*s+1.707614701*r]}function bi(n){return{css:n,lineer:n.map(un),lab:n.map(yv)}}function Is(n,e,t){if(t===0)return n;if(t===1)return e;let i=o=>Math.hypot(o[1],o[2]),s=n.lab.map((o,l)=>{let c=e.lab[l],h=o.map((d,u)=>Pe(d,c[u],t));return l<2&&(h[0]=Math.min(N.sayfa.araTavan,h[0]+N.sayfa.araIsik*(Pe(i(o),i(c),t)-i(h)))),h}),r=s.map(xv),a=r.map(o=>"rgb("+o.map(l=>Math.round(255*De(kf(l)))).join(" ")+")");return{lab:s,lineer:r,css:a}}function jf(){let n=N.sayfa.renkler.map(bi),e=N.sayfa.renkAdim,t=[];for(let i=0;i<n.length-1;i++)for(let s=0;s<e;s++)t.push(Is(n[i],n[i+1],s/e));return t.push(n.at(-1)),t}function wi(n,e,t,i){for(let s=0;s<Z.adim;s++)n[e+s]=t[i+s]}var br={ust:9,alt:2,harf:{A:[".....",".....",".###.","#...#","#...#","#####","#...#","#...#","#...#",".....","....."],B:[".....",".....","####.","#...#","#...#","####.","#...#","#...#","####.",".....","....."],C:[".....",".....",".###.","#...#","#....","#....","#....","#...#",".###.",".....","....."],D:[".....",".....","####.","#...#","#...#","#...#","#...#","#...#","####.",".....","....."],E:[".....",".....","#####","#....","#....","####.","#....","#....","#####",".....","....."],F:[".....",".....","#####","#....","#....","####.","#....","#....","#....",".....","....."],G:[".....",".....",".###.","#...#","#....","#.###","#...#","#...#",".###.",".....","....."],H:[".....",".....","#...#","#...#","#...#","#####","#...#","#...#","#...#",".....","....."],I:["...","...","###",".#.",".#.",".#.",".#.",".#.","###","...","..."],J:[".....",".....","..###","...#.","...#.","...#.","...#.","#..#.",".##..",".....","....."],K:[".....",".....","#...#","#..#.","#.#..","##...","#.#..","#..#.","#...#",".....","....."],L:[".....",".....","#....","#....","#....","#....","#....","#....","#####",".....","....."],M:[".....",".....","#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#",".....","....."],N:[".....",".....","#...#","##..#","##..#","#.#.#","#..##","#..##","#...#",".....","....."],O:[".....",".....",".###.","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],P:[".....",".....","####.","#...#","#...#","####.","#....","#....","#....",".....","....."],Q:[".....",".....",".###.","#...#","#...#","#...#","#...#","#...#",".###.","..#..","...#."],R:[".....",".....","####.","#...#","#...#","####.","#.#..","#..#.","#...#",".....","....."],S:[".....",".....",".####","#....","#....",".###.","....#","....#","####.",".....","....."],T:[".....",".....","#####","..#..","..#..","..#..","..#..","..#..","..#..",".....","....."],U:[".....",".....","#...#","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],V:[".....",".....","#...#","#...#","#...#","#...#","#...#",".#.#.","..#..",".....","....."],W:[".....",".....","#...#","#...#","#...#","#.#.#","#.#.#","##.##","#...#",".....","....."],X:[".....",".....","#...#","#...#",".#.#.","..#..",".#.#.","#...#","#...#",".....","....."],Y:[".....",".....","#...#","#...#",".#.#.","..#..","..#..","..#..","..#..",".....","....."],Z:[".....",".....","#####","....#","...#.","..#..",".#...","#....","#####",".....","....."],a:[".....",".....",".....",".....",".###.","....#",".####","#...#",".####",".....","....."],b:[".....",".....","#....","#....","####.","#...#","#...#","#...#","####.",".....","....."],c:[".....",".....",".....",".....",".###.","#...#","#....","#...#",".###.",".....","....."],d:[".....",".....","....#","....#",".####","#...#","#...#","#...#",".####",".....","....."],e:[".....",".....",".....",".....",".###.","#...#","#####","#....",".###.",".....","....."],f:["....","....","..##",".#..","####",".#..",".#..",".#..",".#..","....","...."],g:[".....",".....",".....",".....",".####","#...#","#...#","#...#",".####","....#",".###."],h:[".....",".....","#....","#....","####.","#...#","#...#","#...#","#...#",".....","....."],\u0131:[".",".",".",".","#","#","#","#","#",".","."],j:["..","..",".#","..",".#",".#",".#",".#",".#",".#","#."],k:["....","....","#...","#...","#..#","#.#.","##..","#.#.","#..#","....","...."],l:["..","..","#.","#.","#.","#.","#.","#.",".#","..",".."],m:[".....",".....",".....",".....","##.#.","#.#.#","#.#.#","#.#.#","#.#.#",".....","....."],n:[".....",".....",".....",".....","####.","#...#","#...#","#...#","#...#",".....","....."],o:[".....",".....",".....",".....",".###.","#...#","#...#","#...#",".###.",".....","....."],p:[".....",".....",".....",".....","####.","#...#","#...#","#...#","####.","#....","#...."],q:[".....",".....",".....",".....",".####","#...#","#...#","#...#",".####","....#","....#"],r:["....","....","....","....","#.##","##..","#...","#...","#...","....","...."],s:[".....",".....",".....",".....",".####","#....",".###.","....#","####.",".....","....."],t:["....","....",".#..",".#..","####",".#..",".#..",".#..","..##","....","...."],u:[".....",".....",".....",".....","#...#","#...#","#...#","#...#",".####",".....","....."],v:[".....",".....",".....",".....","#...#","#...#","#...#",".#.#.","..#..",".....","....."],w:[".....",".....",".....",".....","#...#","#...#","#.#.#","#.#.#",".#.#.",".....","....."],x:[".....",".....",".....",".....","#...#",".#.#.","..#..",".#.#.","#...#",".....","....."],y:[".....",".....",".....",".....","#...#","#...#","#...#","#...#",".####","....#",".###."],z:[".....",".....",".....",".....","#####","...#.","..#..",".#...","#####",".....","....."],"0":[".....",".....",".###.","#...#","#..##","#.#.#","##..#","#...#",".###.",".....","....."],"1":["...","...",".#.","##.",".#.",".#.",".#.",".#.","###","...","..."],"2":[".....",".....",".###.","#...#","....#","...#.","..#..",".#...","#####",".....","....."],"3":[".....",".....","#####","...#.","..#..","...#.","....#","#...#",".###.",".....","....."],"4":[".....",".....","...#.","..##.",".#.#.","#..#.","#####","...#.","...#.",".....","....."],"5":[".....",".....","#####","#....","####.","....#","....#","#...#",".###.",".....","....."],"6":[".....",".....","..##.",".#...","#....","####.","#...#","#...#",".###.",".....","....."],"7":[".....",".....","#####","....#","...#.","..#..",".#...",".#...",".#...",".....","....."],"8":[".....",".....",".###.","#...#","#...#",".###.","#...#","#...#",".###.",".....","....."],"9":[".....",".....",".###.","#...#","#...#",".####","....#","...#.",".##..",".....","....."],".":[".",".",".",".",".",".",".",".","#",".","."],",":["..","..","..","..","..","..","..","..",".#","#.",".."],":":[".",".",".",".",".","#",".",".","#",".","."],";":["..","..","..","..","..",".#","..","..",".#","#.",".."],"!":[".",".","#","#","#","#","#",".","#",".","."],"?":[".....",".....",".###.","#...#","....#","...#.","..#..",".....","..#..",".....","....."],"-":["...","...","...","...","...","...","###","...","...","...","..."],"+":[".....",".....",".....",".....","..#..","..#..","#####","..#..","..#..",".....","....."],"/":[".....",".....","....#","...#.","...#.","..#..",".#...",".#...","#....",".....","....."],"'":[".",".","#","#",".",".",".",".",".",".","."],'"':["...","...","#.#","#.#","...","...","...","...","...","...","..."],"(":["...","...","..#",".#.","#..","#..","#..",".#.","..#","...","..."],")":["...","...","#..",".#.","..#","..#","..#",".#.","#..","...","..."],"%":[".....",".....","##..#","##..#","...#.","..#..",".#...","#..##","#..##",".....","....."],"&":[".....",".....",".##..","#..#.","#.#..",".#...","#.#.#","#..#.",".##.#",".....","....."],"@":[".....",".....",".###.","#...#","#.###","#.#.#","#.###","#....",".###.",".....","....."],"#":[".....",".....",".#.#.",".#.#.","#####",".#.#.","#####",".#.#.",".#.#.",".....","....."],"=":[".....",".....",".....",".....",".....",".####",".####",".....",".....",".....","....."],_:["....","....","....","....","....","....","....","....","####","....","...."],"<":[".....","....#","...#.","..#..",".#...","#....",".#...","..#..","...#.","....#","....."],">":[".....","#....",".#...","..#..","...#.","....#","...#.","..#..",".#...","#....","....."],"*":["..","..","##","##","..","..","..","..","..","..",".."],"\u2019":[".",".","#","#",".",".",".",".",".",".","."],"\u20BA":[".....",".....",".#...",".##..","##...",".##.#","##..#",".#..#",".###.",".....","....."],i:[".",".","#",".","#","#","#","#","#",".","."],\u0130:[".#.","...","###",".#.",".#.",".#.",".#.",".#.","###","...","..."],\u00D6:[".#.#.",".....",".###.","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],\u00DC:[".#.#.",".....","#...#","#...#","#...#","#...#","#...#","#...#",".###.",".....","....."],\u011E:[".###.",".....",".###.","#...#","#....","#.###","#...#","#...#",".###.",".....","....."],\u00F6:[".....",".....",".#.#.",".....",".###.","#...#","#...#","#...#",".###.",".....","....."],\u00FC:[".....",".....",".#.#.",".....","#...#","#...#","#...#","#...#",".####",".....","....."],\u011F:[".....",".....",".###.",".....",".####","#...#","#...#","#...#",".####","....#",".###."],\u00E7:[".....",".....",".....",".....",".###.","#...#","#....","#...#",".###.","..#..",".#..."],\u015F:[".....",".....",".....",".....",".####","#....",".###.","....#","####.","..#..",".#..."],\u00C7:[".....",".....",".###.","#...#","#....","#....","#....","#...#",".###.","..#..",".#..."],\u015E:[".....",".....",".####","#....","#....",".###.","....#","....#","####.","..#..",".#..."]}};function vv(n){return br.harf[n]??br.harf[n.normalize("NFD").replace(/\p{M}/gu,"")]??br.harf["?"]}function Yl(n,e,t,i=null){let{harf:s,bosluk:r,satir:a,imlecAra:o,imlecPay:l}=N.pano.yaz,c=br.ust+br.alt,h=new Uint8Array(e*t);if(i&&(i.x=i.y=-1),e<1||t<c)return h;let d=[],u=[],f=0,m=()=>{d.push({dizi:u,en:f}),u=[],f=0};for(let b of n.normalize("NFC").trim().split(/\s+/u)){if(!b)continue;let M=Array.from(b,vv),A=M.reduce((y,_)=>y+_[0].length+s,-s);f&&f+r+A>e&&m();let v=f?r:0;for(let y of M)f+v+y[0].length>e&&f&&(m(),v=0),u.push({x:f+v,g:y}),f+=y[0].length+v,v=s}i&&f&&(f+o+1>e?m():f+=o+1),m();let x=Math.max(0,Math.floor((t-c)/a)+1),p=Math.max(0,d.length-x),g=(d.length-p-1)*a+c,S=Math.floor((t-g)/2);for(let b=p;b<d.length;b++,S+=a){let M=d[b],A=Math.max(0,Math.floor((e-M.en)/2));for(let{x:v,g:y}of M.dizi)for(let _=0;_<c;_++)for(let F=0;F<y[_].length&&A+v+F<e;F++)y[_][F]==="#"&&(h[(t-1-S-_)*e+A+v+F]=1);if(i&&b===d.length-1){i.x=M.en?A+M.en-1:A;let v=M.dizi.at(-1)?.g,y=v?.findIndex(X=>X.includes("#"))??0,_=v?.findLastIndex(X=>X.includes("#"))??c-1,F=Math.max(0,S+y-l),C=Math.min(t-1,S+_+l);i.y=t-1-C,i.boy=C-F+1}}return h}function ep(n,e){let t=n*e,i=N.pano.yaz,s=new Uint8Array(t),r=new Float64Array(t),a=new Float64Array(t),o=new Float32Array(t),l=Sr(N.tohum);a.fill(-1/0);for(let d=0;d<t;d++)o[d]=i.gecikme*(d%n)/(n-1)+i.fark*l();function c(d,u){return Pe(r[d],s[d],Qe(0,i.donus,u-a[d]))}function h(d,u,f=!1){for(let m=0;m<t;m++)!f&&d[m]===s[m]||(r[m]=f?d[m]:c(m,u),s[m]=d[m],a[m]=f?-1/0:u+o[m])}return{aci:c,yaz:h}}var tp={"\u0130\u015Finizi yaz\u0131n":"Describe your project","\u0130\u015Fi a\xE7":"View project","{ad}, i\u015Fi a\xE7":"{ad}, view project","WhatsApp\u2019tan yaz\u0131n":"Message on WhatsApp","WhatsApp\u2019tan g\xF6nderin":"Send on WhatsApp","\u0130\u015Finizi buraya yaz\u0131n":"Write it here","Kurumsal site":"Company website","Online ma\u011Faza":"Online store","Mobil uygulama":"Mobile app","WhatsApp botu":"WhatsApp bot","Randevu sistemi":"Booking system"};var Ps=(n,e)=>e==="en"?tp[n]:n;function np(){let n=N.vazo.satir,e=new Float64Array(n),t=new Float64Array(n),i=new Float64Array(n),s=new Float64Array(n),r=new Float64Array(n);function a(o,l,c){if(o<=0)return;let h=N.vazo.bur,d=De(c/h.r,-h.enHiz,h.enHiz),u=Math.ceil(o/h.adim),f=o/u,m=f/2,x=Math.min(1,Math.abs(d)/h.hizEsik)/h.tut,p=-m*m*h.gerilim,g=1+m*h.sonum+m*m*h.geri;for(let S=0;S<n;S++){i[S]=x?x*Math.exp(-(((S-l)/h.yay)**2)):0;let b=S<n-1?2:1;s[S]=1/(g+m*i[S]-p*b-(S?p*p*s[S-1]:0))}for(let S=0;S<u;S++){for(let b=0;b<n;b++){let M=b?e[b-1]:0,A=b<n-1?e[b+1]:e[b],v=h.gerilim*(M-2*e[b]+A)-h.geri*e[b]+i[b]*d;r[b]=(t[b]+m*v-(b?p*r[b-1]:0))*s[b]}for(let b=n-1;b>=0;b--){let M=r[b]-=b<n-1?p*s[b]*r[b+1]:0,A=e[b]+f*M;e[b]=De(A,-h.en,h.en),t[b]=e[b]===A?2*M-t[b]:0}}}return{aci:e,hiz:t,ilerle:a}}function Mv(){return{grup:Uf(),poz:Pn(),halka:new se,halkaT:-1/0,temas:new se,etkin:!1,nesnede:!1,basinc:0}}var Ai={metin:"",odak:!1,surum:0};function Kl(n){let e=Object.fromEntries(N.sahneler.map(D=>[D,Mv()])),t=Pn(),i=Pn(),s=new Float32Array(N.adet),r=Pn(),a=t,o=new Uint16Array(N.adet),l=new Float32Array(N.adet*2),c={yol:Ca(),acilis:Ca()},h=new Float64Array(3),d=Kf(),u=new pt,f=new se,m=new se,x=new se,p=new se,g=new se(0,1,0),S=new _t,b=new _t,M=new _t,A=new sn(0,0,0,"YXZ"),v=new se,y=new se,_=new se,F={},C=np(),X=NaN,E=new Float64Array(N.vazo.satir*4),q={x:0,y:0,boy:0},G,V,K,k,z,L,U,P,I,H=new Float64Array(N.adet).fill(-1/0),B=new Float64Array(N.adet).fill(-1/0),O=null,J=null,le=-1,ne="",ye=!1,be=!1,ge,Ee=-1,we=1,Ne=null,He="telefon",Ae=1,Te=1,Ie=-1/0,Ze=!1,Ve=!1;function nt(D,w,Y){L.yaz(D,w,Y),ge=D}function St(D,w=!1){we=D;let Y=we<N.darOran;if(K===Y&&!w)return;K=Y,G=Nf(K),V=Yf(G),[z,k]=Ta(K),L=ep(z,k),U=new Uint8Array(N.adet),P=N.pano.ornekler.map(j=>Yl(Ps(j,n),z,k)),I=Yl(ne,z,k,ye?q:null),Ee=-1,nt(U,0,!0);let $=Sr(N.tohum^1169935027);for(let j of N.sahneler)N[j].serit&&(F[j]=N[j].serit.map(un));F.acilis=F.telefon;for(let j=0;j<N.adet;j++){o[G.telefon.giris[j]]=j;let ae=an*$(),fe=Math.sqrt($());l[2*j]=fe*Math.cos(ae),l[2*j+1]=fe*Math.sin(ae)}c.yol.tablo.length!==N.iplik.tablo*3&&(c.yol=Ca(),c.acilis=Ca())}function xt(D,w){D===Ai.metin&&w===Ai.odak||(Ai.metin=D,Ai.odak=w,Ai.surum++)}function Q(){le===Ai.surum||!L||(le=Ai.surum,!Ai.metin&&ne&&(Ee=-1),ne=Ai.metin,ye=Ai.odak,I=Yl(ne,z,k,ye?q:null))}function Oe(D,w,Y){let $=N.pano;if(Q(),w<$.tamam){Ee>=0&&nt(U,D,Y),Ee=-1,be=!1;return}(Ee<0||D<Ee)&&(Ee=D);let j=ne||ye?I:P[Math.floor((D-Ee)/$.ornekSure)%P.length];(j!==ge||Y)&&nt(j,D,Y),be=ye&&q.y>=0&&Math.floor(D/$.yaz.kirp)%2===0}function at(D,w,Y,$,j){return D.set(Y,$,j).multiplyScalar(w.s).applyQuaternion(w.q).add(w.konum)}function ut(D,w){let{grup:Y}=w,$=N[D];if(v.copy(Ne.ray.origin).sub(Y.konum).applyQuaternion(Y.ters).divideScalar(Y.s),y.copy(Ne.ray.direction).applyQuaternion(Y.ters),D==="vazo"){let ae=$.tabanR+$.sis+$.agiz,fe=y.x*y.x+y.z*y.z,Re=v.x*y.x+v.z*y.z,ce=Re*Re-fe*(v.x*v.x+v.z*v.z-ae*ae);if(ce<0||fe<1e-6)return!1;let ve=(-Re-Math.sqrt(ce))/fe,Me=(-Re+Math.sqrt(ce))/fe,xe=N.isaretci.vazoIsinOrnek;for(let ke=0;ke<=xe;ke++){if(_.copy(v).addScaledVector(y,Pe(ve,Me,ke/xe)),_.y<0||_.y>$.boy)continue;let qe=_.y/$.boy,dt=Math.atan2(_.x,_.z);if(Ea(_.x,_.z)<=us(qe,dt))return!0}return!1}let j=-v.z/y.z;return!Number.isFinite(j)||j<0?!1:(_.copy(v).addScaledVector(y,j),D==="telefon"?Bu(_.x,_.y,$.en,$.boy,$.r)<=0:D==="hali"?Math.abs(_.x)<=$.en/2&&Math.abs(_.y)<=$.boy/2+$.puskulBoy:Math.abs(_.x)<=z*$.adim/2&&Math.abs(_.y)<=k*$.adim/2)}function Ce(D,w,Y,$){let j=N.isaretci;w.nesnede=!!(Ne&&D===He&&ut(D,w));let ae=w.nesnede?j.basincAc:j.basincSon;w.basinc=Pe(w.basinc,w.nesnede?1:0,1-Math.exp(-$/ae)),w.nesnede&&(w.izVar=w.etkin,w.izX=w.temas.x,w.izY=w.temas.y,w.temas.copy(_),D==="hali"&&(!w.etkin||Y-w.halkaT>j.halkaSure||w.halka.distanceToSquared(_)>j.halkaYenile**2)&&(w.halka.copy(_),w.halkaT=Y)),w.etkin=w.nesnede}function ot(D,w,Y,$,j){let ae=N.pano.iz;if($.nesnede){let{x:Re,y:ce}=$.temas,ve=$.izVar?$.izX:Re,Me=$.izVar?$.izY:ce,xe=Re-ve,ke=ce-Me,qe=De(((w-ve)*xe+(Y-Me)*ke)/(xe*xe+ke*ke||1));(xe||ke||!$.izVar)&&(w-ve-qe*xe)**2+(Y-Me-qe*ke)**2<=ae.yaricap**2&&(j-B[D]>ae.tut&&(H[D]=j),B[D]=j)}let fe=j-B[D];return fe<ae.tut?Qe(0,ae.ac,j-H[D]):1-Qe(ae.tut,ae.tut+ae.kapat,fe)}function Ue(D,w){let Y=N.isaretci;if(w>=Y.halkaSure||w<0)return 0;let $=(D-w*Y.halkaHiz)/Y.halkaEn;return $*$<9?Math.exp(-$*$)*Math.sin($*Math.PI)*(1-w/Y.halkaSure):0}function Xe(D,w,Y){let $=N.telefon,[j,ae,fe,Re]=$.goster;if(D.nesnede){Ie=w;return}if(!Number.isFinite(Y)||Y<N.sayfa.acilis+j||w-Ie<Re||He!=="telefon"||!Ve||c.yol.ilerleme>N.iplik.dinlenme+N.iplik.salinim+1e-5)return;let ce=(Y-N.sayfa.acilis-j)%ae;if(ce>=fe)return;let ve=Qe(0,1,ce/fe);D.temas.set($.en*(.82-1.64*ve),$.boy*(.31-.62*ve+.12*Math.sin(an*ve)),0),D.etkin=!0}function W(D,w,Y,$,j,ae,fe,Re,ce,ve,Me){let xe=(ae/D.nefesSure%1+1)%1*(1+2*D.nefesEn)-D.nefesEn,ke=(1-Qe(0,D.nefesEn,Math.abs((w/D.en+Y/D.boy+1)/2-xe)))*Te,qe=j.etkin?Ea(w-j.temas.x,Y-j.temas.y):1/0,dt=1-Qe(D.yaricap*D.icPay,D.yaricap,qe),zt=s[$],Nt=Math.abs(zt),bt=1+D.tutma/D.kapanma,Ct=dt*bt,Ke=Ct>Nt?Math.min(Ct,Nt+fe*bt/D.acilma):Math.max(Ct,Nt-fe/D.kapanma),st=Nt>.001?Math.sign(zt):Ae;s[$]=st*Ke;let Jt=De((w/D.en-Y/D.boy+1)/2),tn=D.kodDalga,fn=1-Qe(0,tn[2],Re-tn[0]-tn[1]*Jt),Gt=De(Ke+fn);if(Gt&&Math.abs(w)>D.en/2-D.r-D.en/D.sutun&&Math.abs(Y)>D.boy/2-D.r-D.boy/D.satir){let ln=Qe(0,1,Gt);for(let At=0;At<4;At++){let On=Me+Z.k+At*2,oi=Me+Z.k+(At^1)*2;ce[On]=Pe(ve[On],-ve[oi],ln),ce[On+1]=Pe(ve[On+1],ve[oi+1],ln)}}let Pt=1+D.nefesBuyu*ke;return ce[Me+Z.s]*=Pt,ce[Me+Z.s+1]*=Pt,S.multiply(b.setFromEuler(A.set(D.nefesEgim*ke,0,0))).multiply(b.setFromAxisAngle(g,Math.PI*Gt*(fn>0?1:st))),D.nefesCik*ke+Math.sin(Math.PI*Gt)*D.kalkis}function T(D,w){let Y=Ne?.ray,$=Y?Y.origin.x-Y.direction.x*Y.origin.z/Y.direction.z:NaN,j=D.nesnede&&w>0&&Number.isFinite($)&&Number.isFinite(X)?($-X)/w:0;X=$,C.ilerle(w,D.nesnede?D.temas.y/N.vazo.boy*N.vazo.satir:1/0,j*Te);for(let ae=0;ae<C.aci.length;ae++){let fe=C.aci[ae],Re=ae*4;E[Re]=Math.cos(fe),E[Re+1]=Math.sin(fe),E[Re+2]=Math.sin(fe/2),E[Re+3]=Math.cos(fe/2)}}function oe(D,w,Y,$,j,ae,fe,Re,ce){let ve=e[D],Me=N[D],{grup:xe,poz:ke}=ve,{ev:qe}=G[D],dt=D==="vazo"?0:1;if(ce)xe.konum.copy(ce.konum),xe.q.copy(ce.q),xe.ters.copy(ce.q).invert(),xe.s=ce.s;else if(zf(xe,D,we,w,$,dt*fe,dt*Re,j),D==="telefon"&&K&&J&&(xe.konum.y+=J.y,xe.s*=J.s),D==="pano"&&O){let{adim:bt,olcek:Ct}=N.pano;xe.konum.x=O.x,xe.konum.y=O.y,xe.s=Math.min(O.w/(z*bt),O.h/(k*bt),K?1/0:Ct[1])}Ce(D,ve,w,Y),D==="telefon"&&Xe(ve,w,ae);let zt=w-ve.halkaT,Nt=ve.basinc>.001;ke.set(qe),D==="vazo"&&T(ve,Y);for(let bt=0,Ct=0;bt<N.adet;bt++,Ct+=Z.adim){let Ke=qe[Ct],st=qe[Ct+1],Jt=qe[Ct+2],tn=Ke,fn=st,Gt=Jt;if(S.fromArray(qe,Ct+Z.q),D==="telefon"&&(Gt+=W(Me,Ke,st,bt,ve,w,Y,ae,ke,qe,Ct)),D==="vazo"){let Pt=4*Math.floor(bt/Me.sutun),ln=E[Pt],At=E[Pt+1];tn=ln*Ke+At*Jt,Gt=ln*Jt-At*Ke,S.premultiply(b.set(0,E[Pt+2],0,E[Pt+3]))}if(D==="hali"){let Pt=Ke/Me.en+.5,ln=De(st/Me.boy+.5);Of(h,Me,Pt,ln,w);let At=Nt?Ea(Ke-ve.temas.x,st-ve.temas.y):1/0,On=Ea(Ke-ve.halka.x,st-ve.halka.y),oi=ve.basinc*(1-Qe(0,Me.yaricap,At));Gt+=h[0]*Te+Me.ucKalkis*ln*ln-Me.cukur*oi+N.isaretci.halkaBoy*Ue(On,zt);let gs=bt>=Me.satir*Me.sutun?-Math.sign(st)*Math.atan2(Me.puskulSark,qe[Ct+Z.s+1]):0,ys=At>0&&At<Me.yaricap?6*Me.cukur*ve.basinc/Me.yaricap*(1-At/Me.yaricap)/Me.yaricap:0;S.setFromEuler(A.set(Math.atan(h[2]/Me.boy*Te+2*Me.ucKalkis*ln/Me.boy+ys*(st-ve.temas.y))+gs,-Math.atan(h[1]/Me.en*Te+ys*(Ke-ve.temas.x)),0))}if(D==="pano"){let Pt=Math.floor(bt/z),ln=be&&bt%z===q.x&&Pt>=q.y&&Pt<q.y+q.boy,At=L.aci(bt,w);S.setFromEuler(A.set(Math.PI*(ln?1:Pe(At,1-At,ot(bt,Ke,st,ve,w))),0,0))}at(f,xe,tn,fn,Gt).toArray(ke,Ct),S.premultiply(xe.q).toArray(ke,Ct+Z.q);for(let Pt=0;Pt<3;Pt++)ke[Ct+Z.s+Pt]*=xe.s}}function Se(D,w,Y,$,j){return w?w==="vazo"?j?Pe(Y[$+Z.on+D],1,N.vazo.seritBeyaz):Y[$+Z.on+D]:F[w][Number(j)][D]:Y[$+(j?Z.arka:Z.on)+D]}function _e(D,w,Y,$,j,ae,fe,Re,ce,ve=a){if(Y<=0||Y>=1){wi(ve,D,Y<=0?$:ae,Y<=0?j:fe);return}let Me=Re==="acilis",xe=N.iplik;Zf(d,w,Y,$,j,ae,fe);for(let Ke=0;Ke<3;Ke++)ve[D+Ke]=d.p[Ke];x.fromArray(d.teg).normalize(),m.fromArray(d.yan).addScaledVector(x,-m.dot(x)).normalize(),m.applyAxisAngle(x,an*(Me?xe.acilisBurgu:xe.burgu)*d.v),p.crossVectors(x,m).normalize(),m.crossVectors(p,x),b.setFromRotationMatrix(u.makeBasis(p,x,m));let ke=1-Qe(0,xe.bag*w.kalk,Y),qe=Qe(1-xe.bag*w.kon,1,Y),dt=1-ke-qe;S.fromArray($,j+Z.q).slerp(b,1-ke).slerp(M.fromArray(ae,fe+Z.q),qe).toArray(ve,D+Z.q);let zt=ce==="vazo"?Pe(1,N.vazo.uc.seritEn,Qe(1-xe.bag*w.kon,1,Y)):1;ve[D+Z.s]=$[j+Z.s]*ke+xe.boy[0]*zt*dt+ae[fe+Z.s]*qe,ve[D+Z.s+1]=$[j+Z.s+1]*ke+w.boy*dt+ae[fe+Z.s+1]*qe,ve[D+Z.s+2]=$[j+Z.s+2]*ke+xe.boy[3]*dt+ae[fe+Z.s+2]*qe;let Nt=Y<.5?$:ae,bt=Y<.5?j:fe;for(let Ke=0;Ke<4;Ke++)ve[D+Z.uv+Ke]=Nt[bt+Z.uv+Ke],ve[D+Z.kz+Ke]=$[j+Z.kz+Ke]*ke+ae[fe+Z.kz+Ke]*qe;for(let Ke=0;Ke<8;Ke++)ve[D+Z.k+Ke]=$[j+Z.k+Ke]*ke+ae[fe+Z.k+Ke]*qe;let Ct=Qe(xe.renkGecis[0],xe.renkGecis[1],Y);for(let Ke=0;Ke<3;Ke++){let st=Pe(Se(Ke,Re,$,j,!1),Se(Ke,ce,ae,fe,!1),Ct),Jt=Pe(Se(Ke,Re,$,j,!0),Se(Ke,ce,ae,fe,!0),Ct);ve[D+Z.on+Ke]=$[j+Z.on+Ke]*ke+ae[fe+Z.on+Ke]*qe+st*dt,ve[D+Z.arka+Ke]=$[j+Z.arka+Ke]*ke+ae[fe+Z.arka+Ke]*qe+Jt*dt,ve[D+Z.yan+Ke]=$[j+Z.yan+Ke]*ke+ae[fe+Z.yan+Ke]*qe+st*xe.yan*dt}ve[D+Z.d1]=Nt[bt+Z.d1],ve[D+Z.d2]=Nt[bt+Z.d2],ve[D+Z.b]=$[j+Z.b]*ke+ae[fe+Z.b]*qe,ve[D+Z.r]=$[j+Z.r]*ke+ae[fe+Z.r]*qe+xe.roughness*dt,ve[D+Z.e]=$[j+Z.e]*ke+ae[fe+Z.e]*qe,ve[D+Z.metal]=$[j+Z.metal]*ke+ae[fe+Z.metal]*qe,ve[D+Z.kx]=$[j+Z.kx]*ke+ae[fe+Z.kx]*qe+xe.bombe*dt,ve[D+Z.ky]=$[j+Z.ky]*ke+ae[fe+Z.ky]*qe}function te(D,w){let Y=t[D+Z.d1]===1,$=Pe(N.parca.mikro,Y?N.telefon.mikro:0,t[D+Z.b]);S.fromArray(t,D+Z.q).multiply(b.setFromEuler(A.set(l[2*w]*$,l[2*w+1]*$,0))),S.toArray(t,D+Z.q)}function de(D,w,Y,$,j,ae,fe=1/0,Re=1,ce=null,ve=1,Me=0,xe=0,ke=1,qe=!1){Ne=ce,Ae=ve||Ae,Te=ke,He=Y>N.isaretci.sahneDevri&&w?w:D,Ve=!!(w&&Y>0&&Y<1);let dt=c.yol;dt.ilerleme=Y,Ze=D==="telefon"&&Re<1,(w==="pano"||D==="pano"||Ee>=0)&&Oe($,D==="pano"?1:w==="pano"?Y:0,qe),oe(D,$,j,ae,Y,fe,Me,xe);let zt=e[D].poz,Nt=zt;w&&Y>0&&(oe(w,$,j,w==="telefon"?ae:0,0,fe,Me,xe),Nt=e[w].poz),Ve&&Xl(dt,D,w,we,Y,$,zt,G[D].cikis,Nt,G[w].giris);let bt=c.acilis;if(Ze){Xl(bt,"acilis","telefon",we,Re,$,null,null,zt,G.telefon.giris),i[0]=bt.tablo[0],i[1]=bt.tablo[1],i[2]=bt.tablo[2],i[Z.q+3]=1,i[Z.r]=N.iplik.roughness;for(let st=0;st<3;st++)i[Z.on+st]=F.acilis[0][st],i[Z.arka+st]=F.acilis[1][st],i[Z.yan+st]=F.acilis[0][st]*N.iplik.yan}let Ct=V[D],Ke=V[w];for(let st=0,Jt=0;st<N.adet;st++,Jt+=Z.adim){let tn=Ct.ev[st]*Z.adim,fn=Ke?Ke.ev[st]*Z.adim:tn;Ze?_e(Jt,bt,ql(Re,o[st],bt.pay),i,0,zt,tn,"acilis","telefon"):Ve?_e(Jt,dt,ql(Y,Ct.sira[st],dt.pay),zt,tn,Nt,fn,D,w):wi(t,Jt,Y===1?Nt:zt,Y===1?fn:tn),te(Jt,st)}}function ie(D){return Ne=D,ut(He,e[He])}function re(D,w,Y,$,j,ae,fe=!1){return Ne=j,He=D,Te=ae,D==="pano"&&Oe(Y,1,!1),oe(D,Y,$,0,0,fe?-1/0:1/0,0,0,w),e[D].poz}function pe(D,w,Y,$){let j=c.acilis;Xl(j,"acilis",null,we,Y,$,null,null,D,w,N.telefon.pencere),i.set(j.bas,0),i[Z.q+3]=1,i[Z.r]=N.iplik.roughness;for(let ae=0;ae<3;ae++)i[Z.on+ae]=F.acilis[0][ae],i[Z.arka+ae]=F.acilis[1][ae],i[Z.yan+ae]=F.acilis[0][ae]*N.iplik.yan;for(let ae=0;ae<w.length;ae++){let fe=w[ae]*Z.adim;_e(fe,j,ql(Y,ae,j.pay),i,0,D,fe,"acilis",null,r)}return r}return{olc:St,cikti:t,hesapla:de,pozla:re,yaz:xt,panoYeri(D){O=D},telefonYeri(D){J=D},ustunde:ie,seritten:pe,nesnede:()=>e[He].nesnede,pano:e.pano.grup,yol:c,siralar:()=>V,acilisSira:o,evler:e}}var{sin:Kt,cos:kn,abs:Vi,hypot:Ei,max:on,min:Ar,round:ai,floor:rp,PI:Er}=Math,ap={...Bf,...Vf},Wu=[.42,0],Ia=[.3,0],op=[.08,0],bv=[.62,0],Xu=[1,0,0],qu=[0,1,0],Mn=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],Ls=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],wr=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function Tr(n){let e=Ei(...n)||1;return n.map(t=>t/e)}function Yu([n,e,t,i],s,r,a,o){return s<=n||s>=n+t||r>=e||r<=e-i?null:[(s-a/2-n)/t,(r-o/2-e+i)/i,a/t,o/i]}function wv(n,e){if(n.length>N.adet)throw new Error(`Nesneye ${n.length} par\xE7a s\u0131\u011Fm\u0131yor.`);let t=Array(3).fill(N.nesne.sakli);for(;n.length<N.adet;)n.push({p:e,x:Xu,y:qu,s:t,c:"#000000",k:[0,0],m:Wu});return n}function lp(n,{yer:e,w:t,h:i,a:s,b:r=s,kal:a=.07,c:o,m:l=Wu,ek:c,et:h}){let d=on(1,ai(t/s)),u=on(1,ai(i/r)),f=t/d,m=i/u;for(let x=0;x<u;x++)for(let p=0;p<d;p++){let g=-t/2+(p+.5)*f,S=i/2-(x+.5)*m,b=c?c(g,S,p,x,d,u):{};if(b===null)continue;let{p:M,x:A,y:v,k:y}=e(g,S);n.push({p:Mn(M,Ls(A,v),b.z??0),x:A,y:v,s:[f*1.004,m*1.004,b.kal??a],c:b.c??o,k:b.k??y??[0,0],m:b.m??l,e:b.e,b:b.b,d:b.d??(h&&Yu(h,g,S,f,m))})}}function Ds(n,e,t){let i=0,s=e.length-1;for(;s-i>1;){let a=i+s>>1;e[a]<=t?i=a:s=a}let r=(t-e[i])/on(1e-9,e[s]-e[i]);return n[i].map((a,o)=>Pe(a,n[s][o],r))}function Av(n,{prof:e,adim:t,us:i=2,c:s,m:r=Ia,kal:a=.06,ek:o,yer:l,adet:c,us2:h,et:d}){let m=[],x=[0];for(let M=0;M<=600;M++){let A=e(M/600);M&&x.push(x[M-1]+Ei(A[0]-m[M-1][0],A[1]-m[M-1][1])),m.push(A)}let p=x[600],g=on(1,ai(p/t)),S=p/g,b=(M,A=1)=>{let v=Ds(m,x,on(0,M-.012)),y=Ds(m,x,Ar(p,M+.012));return Math.atan2(y[A]-v[A],v[0]-y[0])};for(let M=0;M<g;M++){let A=(M+.5)*S,[v,y,_]=Ds(m,x,A),F=h?h(A/p):i;if(y<.001)continue;let C=[],X=[0];for(let U=0;U<=900;U++){let P=U/900*an+1e-5,I=kn(P),H=Kt(P),B=(Vi(I)**F+Vi(H)**F)**(-1/F),O=[I*B*y,H*B*_];U&&X.push(X[U-1]+Ei(O[0]-C[U-1][0],O[1]-C[U-1][1])),C.push(O)}let E=X[900],q=c?c(E,M,g):on(4,ai(E/t)),G=E/q,V=U=>Ds(C,X,(U%E+E)%E),K=U=>{let P=V(U-G*.12),I=V(U+G*.12);return Math.atan2(I[1]-P[1],I[0]-P[0])},k=on(.013,A-S/2),z=Ar(p-.013,A+S/2),L=[1,2].map(U=>[b(k,U)-b(z,U),b(A,U)]);for(let U=0;U<q;U++){let P=(U+.5)*G,[I,H]=V(P),B=K(P),O=[-kn(B),0,-Kt(B)],J=K(P+G/2)-K(P-G/2),le=Vi(J-an*ai(J/an)),ne=Pe(L[0][0],L[1][0],O[0]**2),ye=Pe(L[0][1],L[1][1],O[0]**2),be=Tr([O[2]*Kt(ye),kn(ye),-O[0]*Kt(ye)]),ge=o?.({u:(U+.5)/q,t:A/p,x:I,y:v,z:H,i:U,j:M,cev:q,ny:g})??{},Ee={p:Mn([I,v,H],Ls(O,be),ge.z??0),x:O,y:be,s:[G*1.02,S*1.02,ge.kal??a],c:ge.c??s,k:ge.k??[le,ne],m:ge.m??r,e:ge.e,d:d&&H>0&&Yu(d,I,v,G,S)};n.push(l?l(Ee):Ee)}}}function cp(n,{R:e,adim:t,bol:i=1,z:s=0,c:r,m:a=Wu,kal:o=.12,ek:l,yer:c,ic:h=0}){let d=ai((e-h)/t),u=(e-h)/d;for(let f=0;f<d;f++){let m=h+(f+.5)*u,x=on(i,ai(an*m/u/i)*i);for(let p=0;p<x;p++){let g=(p+.5)/x*an,S=l?.(g,m,f,d,p,x)??{},b={p:[Kt(g)*m,kn(g)*m,s+(S.z??0)],x:[kn(g),-Kt(g),0],y:[Kt(g),kn(g),0],s:[an*(m+u*.42)/x,u*1.01,S.kal??o],c:S.c??r,k:S.k??[0,0],m:S.m??a,e:S.e,d:S.d};n.push(c?c(b):b)}}}function Ev(n,{egri:e,T:t,cev:i,r:s,c:r,m:a=Ia,kal:o=.03,bindirme:l=1.05}){for(let c=0;c<t;c++){let h=(c+.5)/t,d=.001,u=e(h),f=Tr(Mn(e(h+d),e(h-d),-1)),m=Ei(...Mn(e(h+.5/t),e(h-.5/t),-1)),x=Vi(f[1])<.9?qu:Xu,p=Tr(Mn(x,f,-wr(x,f))),g=Ls(f,p);for(let S=0;S<i;S++){let b=S/i*an,M=Mn(p.map(A=>A*kn(b)),g,Kt(b));n.push({p:Mn(u,M,s*kn(Er/i)),x:Ls(f,M),y:f,s:[2*s*Kt(Er/i)*1.06,m*l,o],c:r,k:[an/i,0],m:a})}}}function Tv(n,{cizgi:e,T:t,us:i=3,adim:s,c:r,m:a=Ia,kal:o=.06}){let c=[],h=[],d=[],u=[],f=e.reduce((M,A)=>M+Ei(...A),0)/e.length;for(let M=0;M<=400;M++){let A=M/400*Er/2,v=[Kt(A)**(2/i),t*kn(A)**(2/i)];h.push(M?h[M-1]+Ei((v[0]-c[M-1][0])*f,v[1]-c[M-1][1]):0),c.push(v)}for(let M=0;M<=e.length;M++){let A=e[M%e.length];u.push(M?u[M-1]+Ei(A[0]-d[M-1][0],A[1]-d[M-1][1]):0),d.push(A)}let m=h[400],x=u.at(-1),p=.001,g=(M,A)=>{let[v,y]=Ds(d,u,(M-rp(M))*x),[_,F]=Ds(c,h,De(A)*m),C=Pe(f*.86/(Ei(v,y)||1),1,_**1.6)*_;return[v*C,y*C,F]},S=(M,A)=>{let v=Tr(Mn(g(M+p,A),g(M-p,A),-1)),y=Mn(g(M,A-p),g(M,A+p),-1),_=Tr(Ls(v,y)),F=wr(_,g(M,A))<0?-1:1;return[v.map(C=>C*F),_.map(C=>C*F)]},b=ai(m/s);for(let M=0;M<b;M++){let A=(M+.5)/b,v=on(2*p,M/b),y=Ar(1-2*p,(M+1)/b),_=2*on(2,ai(Ds(c,h,A*m)[0]*x/s/2));for(let F=0;F<_;F++){let C=F/_,X=.5/_-2*p/_,E=g(C,A),[q,G]=S(C,A),V=Ls(G,q),K=wr(Mn(g(C,(M+1)/b),g(C,M/b),-1),V),k=Ei(...Mn(g(C+.5/_,A),g(C-.5/_,A),-1)),z=[wr(Mn(S(C+X,A)[1],S(C-X,A)[1],-1),q)*(wr(Mn(g(C+X,A),g(C-X,A),-1),q)<0?-1:1),wr(Mn(S(C,y)[1],S(C,v)[1],-1),V)*Math.sign(K)],L=[k*(F%(_/2)?1.05:1.5),Vi(K)*1.05,o];n.push({p:E,x:q,y:V,s:L,c:r,k:z,m:a}),n.push({p:[E[0],E[1],-E[2]],x:[-q[0],-q[1],q[2]],y:[V[0],V[1],-V[2]],s:L,c:r,k:z,m:a})}}}function Cv(n,e,t,i,s,r="#D3D8DE"){cp(n,{R:s,adim:.072,z:i,kal:.2,ek:(a,o)=>o<s*.52?{c:r,m:[.24,.9],z:o<s*.16?.05:0}:{c:"#191B1F",m:bv,z:.04},yer:a=>({...a,p:Mn(a.p,[e,t,0])})})}function kv(n,{W:e,H:t,D:i,rk:s,a:r,yuz:a,bant:o,kal:l=.07}){let c=(g,S)=>{let b=Vi(g)-(e-s),M=Vi(S)-(t-s);return Ei(on(b,0),on(M,0))+Ar(on(b,M),0)-s};lp(n,{yer:(g,S)=>({p:[g,S,i],x:Xu,y:qu}),w:2*e,h:2*t,a:r,kal:l,ek:(g,S)=>c(g,S)>-.045?null:a(g,S)});let h=Er/2*s,d=2*(e-s),u=2*(t-s),f=[u,h,d,h,u,h,d,h],m=2*(u+d)+4*h,x=ai(m/r),p=ai(2*i/r);for(let g=0;g<x;g++){let S=(g+.5)/x*m,b=0;for(;S>f[b];)S-=f[b++];let M=b>>1,A=b%2,v=M*Er/2+(A?S/s:0),y=S-f[b]/2,_=[e-s,-(e-s),-(e-s),e-s][M],F=[t-s,t-s,-(t-s),-(t-s)][M],[C,X]=A?[_+kn(v)*s,F+Kt(v)*s]:[[e,y],[-y,t],[-e,-y],[y,-t]][M];if(A){let E=r*1.25,q=a(C-kn(v)*E*.5,X-Kt(v)*E*.5);n.push({p:[C-kn(v)*E*.48,X-Kt(v)*E*.48,i+.006],x:[-kn(v),-Kt(v),0],y:[Kt(v),-kn(v),0],s:[E,m/x*(1-E*.3/s)*1.06,l],c:q.m===op?o(C,X,i).c:q.c,k:[0,0],m:Ia})}for(let E=0;E<p;E++){let q=-i+(E+.5)/p*2*i,G=o(C,X,q);n.push({p:[C,X,q],x:[0,0,-1],y:[-Kt(v),kn(v),0],s:[2*i/p*1.01,m/x*1.02,l],c:G.c,k:[0,A?m/x/s:0],m:G.m??Ia,e:G.e,d:G.d})}}}var Gu=Gf({gizle:wv,levha:lp,govde:Av,disk:cp,boru:Ev,yastik:Tv,teker:Cv,arac:kv,kes:Yu,birim:Tr,capraz:Ls,top3:Mn,cam:op,kar:Pe,yum:Qe}),Rv={},Hu=new Map,ip=new Map;function Iv(n){let e=new Map,t=new Map,{isKoku:i,liste:s}=ci[n];for(let[r,a]of Object.entries(gn(n))){if(r===s||!r.startsWith(i))continue;e.set(a.slug,a),t.set(a.nesne,a);let o=a.nesne.split(":")[1];o&&e.set(o,a)}return{isAdlari:e,isTurleri:t}}var up=Object.keys(Gu);function Ku(n,e="tr"){let{isAdlari:t,isTurleri:i}=Rv[e]??=Iv(e);return(i.get(n)??t.get(n.split(":")[1])??(n==="kod"?i.get("telefon"):null))?.renk??N.sayfa.renkler[0]}var Pa=(n,e)=>{let t=Ar(n.w,n.wOran*e);return{w:t,x:on(n.xOran*e,n.sol*e+t/2)}};function Yn(n,e,t=N.nesne.genis){let i=N.dunya.gorunenYukseklik,s=n*i/2,{dar:r}=N.nesne;if(n<N.darOran)return{w:2*s-r.kenar,h:r.h,x:r.x,y:r.y,zemin:r.zemin};let{kunye:a,menu:o}=N.liste,l=i/e,c=e>a.enAlcak?on(t.zemin,(a.pay-.5)*i+(a.boy+a.ara)*l):t.zemin,h=c+t.ayak,d=Ar(i/2-o*l,h+t.h);return{...Pa(t,s),h:d-h,y:(d+h)/2,zemin:c}}function Zl(n,e,t,i=n.y-n.h/2){let s=(.5-e/t)*N.dunya.gorunenYukseklik+N.nesne.dar.metinPay,r=on(0,s-i);return{...n,h:n.h-r,y:n.y+r/2,zemin:n.zemin+r}}function Cr(n,e=new Uint16Array(N.adet),t=new Float64Array(N.adet)){let{taban:i,bant:s,agirlik:r}=N.nesne.sira;for(let a=0,o=0;a<N.adet;a++,o+=Z.adim){let l=rp((n[o+1]+i)/s);t[a]=l*r[0]+(l%2?-1:1)*n[o]*r[1]-n[o+2]*r[2],e[a]=a}return e.sort((a,o)=>t[a]-t[o])}function Pv(n,e,t,i){let s=De(t[0]),r=De(t[1]),a=De(t[0]+t[2]),o=De(t[1]+t[3]);a<=s||o<=r||(n[e+Z.d1]=4,n[e+Z.uv]=i[0]+i[2]*s,n[e+Z.uv+1]=i[1]+i[3]*r,n[e+Z.uv+2]=i[2]*(a-s),n[e+Z.uv+3]=i[3]*(o-r))}function Dv(n,e){let t=Pn(),i=new Uint8Array(N.adet),s=new se,r=new se,a=new se,o=new _t,l=new pt,c=new Map,h=e.hareket??[];for(let d=0,u=0;d<N.adet;d++,u+=Z.adim){let f=e[d];s.fromArray(f.x).normalize(),r.fromArray(f.y).normalize(),a.crossVectors(s,r).normalize();let m=s.dot(r);r.crossVectors(a,s),o.setFromRotationMatrix(l.makeBasis(s,r,a)).normalize().toArray(t,u+Z.q),t.set(f.p,u),t.set(f.s,u+Z.s),t[u+Z.s+1]*=Math.sqrt(on(0,1-m*m));let x=m*f.s[1]/(2*f.s[0]);t.set([-x,0,-x,0,x,0,x,0],u+Z.k),c.has(f.c)||c.set(f.c,un(f.c));let p=c.get(f.c),g=f.m[1];for(let b=0;b<3;b++){let M=p[b]*(g>0?N.nesne.metalCarpan:1);t[u+Z.on+b]=t[u+Z.arka+b]=t[u+Z.yan+b]=M}t[u+Z.r]=f.m[0],t[u+Z.metal]=g,t[u+Z.e]=-(f.e??0),t[u+Z.b]=1,t[u+Z.kx]=f.k[0],t[u+Z.ky]=f.k[1],t.set([Bv(f.m),1,1,0],u+Z.uv);let S=f.d&&ap[f.b??n];S&&Pv(t,u,f.d,S);for(let b=0;b<h.length;b+=2)d>=h[b]&&d<h[b+1]&&(i[d]=1)}for(let[d,u,f]of e.gruplar??[])i.fill(f,d,u);return{ev:t,isaret:i,gruplu:!!e.gruplar,kordon:e.kordon}}function Lv(n,e,t=1/0){let i=new Wn,s=new se,r=new se,a=new _t,o=Pn();for(let l=0,c=0;l<N.adet;l++,c+=Z.adim){if(s.fromArray(n,c).applyQuaternion(e).toArray(o,c),n[c+Z.s]<=Math.fround(N.nesne.sakli)||l>=t)continue;a.fromArray(n,c+Z.q).premultiply(e);let h=n[c+Z.d1]!==3?1+N.telefon.bindirme:1;for(let d=0;d<8;d++){let u=d&3;r.set(((d&1?.5:-.5)+n[c+Z.k+2*u])*n[c+Z.s]*h,((d&2?.5:-.5)+n[c+Z.k+2*u+1])*n[c+Z.s+1]*h,((d&4?.5:-.5)+n[c+Z.kz+u])*n[c+Z.s+2]),i.expandByPoint(r.applyQuaternion(a).add(s))}}return{sinir:i,sira:Cr(o)}}function Fv(n,e,t,i,s,r,a,o){let l=e==="panel"?N.nesne.panel:N[i]??N.telefon,c=new _t().setFromEuler(t?new sn(...t.don):new sn(l.pitch??0,l.yaw??0,l.roll??0,"YXZ")),h;if(t)h=Dv(n,t.kur());else if(s){let m=r?N.nesne.ornekYan:Ku(n,o)[2];if(h=Gl({...N.telefon,...l,arka:m,yan:m},n,5,0),e==="panel")for(let x=0,p=0;x<N.adet;x++,p+=Z.adim)h.ev[p+Z.e]=0,!(x<l.sutun*l.satir)&&(h.ev[p+Z.q+3]=1,h.ev.fill(N.nesne.sakli,p+Z.s,p+Z.s+3))}else h=Ff(i,a);let{ev:d}=h,{sinir:u,sira:f}=Lv(d,c,h.kordon);return{ev:d,don:c,sinir:u,sira:f,isaret:h.isaret,gruplu:h.gruplu,kordon:h.kordon??1/0}}function Jl(n,e=!1,t="tr"){let i=e&&n==="pano"?"dar:pano":n;if(Hu.has(i))return Hu.get(i);let s=n==="kod"?"telefon":n,r=N.sahneler.includes(s),[a,o]=n.split(":"),l=Object.hasOwn(Gu,n)?Gu[n]:null,c=!l&&!r&&(a==="ekran"||a==="panel")&&/^[a-z0-9-]+$/.test(o??"")&&n===a+":"+o;if(!l&&!r&&!c)throw new RangeError(`Bilinmeyen nesne: ${n}`);let h=c&&o.startsWith("ornek-"),d=h&&ip.get(a);if(!d&&(d=Fv(n,a,l,s,c,h,e,t),h)){let{sutun:S,satir:b}=a==="panel"?N.nesne.panel:N.telefon;d.cevirYeri=Float64Array.from({length:S*b},(M,A)=>{let v=A%S/(S-1),y=1-Math.floor(A/S)/(b-1);return a==="panel"?.8*v+.2*y:.2*v+.8*y}),ip.set(a,d)}let u=c?N.doku[a+"Klasoru"]+o+".webp":l&&(l.doku||ap[n])?N.dokular[l.doku??3]:null,[f,m,x]=N.dokular,g={ad:n,...d,dar:e,anaAd:r?s:null,adres:u,dokular:u?[u]:n==="telefon"?[f,m]:n==="kod"?[m,f]:n==="hali"?[x]:[],ornekTuru:h?a:null,kat:N.nesne.kat[a]??1,ayakta:N.nesne.ayakta.includes(n)};return Hu.set(i,g),g}function Nv(n,e,t){let{min:i,max:s}=n.sinir,r=Math.min(e.w/(s.x-i.x),e.h/(s.y-i.y))*n.kat;t.s=r;let a=e.x+(n.dar&&n.ad==="ampul"?N.nesne.ampul.darX:0);t.konum.set(a-(i.x+s.x)*r/2,n.ayakta?e.zemin-i.y*r:e.y-(i.y+s.y)*r/2,0)}function Zu(n,e,t,i,s){let{en:r,boy:a,kalinlik:o}=n==="panel"?N.nesne.panel:N.telefon,{tasma:l,[n]:[c,h,d,u,f,m]}=N.donusum.one,x=r/c,p=a/h,g=(c-2*d)*x,S=(f-u)*p,b=Math.max(e/g,i/S),M=C=>{let X=Math.max(0,m-(g-e/C)/(2*x));return(m-Math.sqrt(Math.max(0,m*m-X*X)))*p*C},A=b,v=b*(1+2*l);for(let C=0;C<24;C++){let X=(A+v)/2,E=M(X);E>l*i||S*X<i+2*E?A=X:v=X}let y=v,_=t*s/N.dunya.gorunenYukseklik,F=s*y/(_+y*o/2);return{s:F,y:(t/2+M(y))*F/y-(a/2-u*p)*F}}var Uv=new se(0,1,0),sp=new se(0,0,1),zv=new _t;function Ov(n,e,t){let i=N.nesne,s=n.ad;return s==="cark"?t+i.cark.bos*e:s==="direk"?e*i.direk:s==="bilezik"?e*i.bilezik:s==="ampul"?i.ampul.salinim*Kt(e*i.ampul.hiz):0}function Bv([n,e]){let{derz:t,camPuruz:i,boyaPuruz:s}=N.nesne;return e>.5?t.metal:n<i?t.cam:n<s?t.boya:t.mat}function Ju(n,e,t){let{ev:i,ad:s,anaAd:r,isaret:a}=n,o=N.nesne,l=o.hareket,c=Pn(),h=new Float32Array(N.adet),d={s:1,konum:new se,q:new _t},u=new _t,f=new _t,m=new sn(0,0,0,"YXZ"),x=new se,p=new se,g=new se,S=[],b=[];if(n.gruplu)for(let L of new Set(a)){if(!L)continue;let U=Xf(s,L),P={no:L,oyna:U,kay:new se,eksen:new se,mil:new se,q:new _t,don:null};S.push(P),b[L]=P}let M=r?Kl(t):null;M&&M.olc(n.dar?N.darOran/2:1);let A=s==="ampul"?{yer:new se,r:0,guc:0}:null,v=0,y=0,_=0,F=0,C=0,X=!1,E=(n.sinir.max.x-n.sinir.min.x)/2,q=(n.sinir.max.y-n.sinir.min.y)/2;function G(L){if(!L)return!1;let U=-L.origin.z/L.direction.z,P=L.origin.x+U*L.direction.x-e.x,I=L.origin.y+U*L.direction.y,H=n.ayakta?e.zemin:e.y-q*d.s;return Vi(P)<=E*d.s&&I>=H&&I<=H+2*q*d.s}function V(L,U,P,I=e){let{ray:H,nx:B,ny:O,surukleX:J,surukleY:le,hareket:ne,diri:ye=1}=P,be=U*ne,ge=L*ne,Ee=-Math.expm1(-U/l.yonSure);e=I,Nv(n,e,d);let we=G(H);if(v=Pe(v,s==="qr"?0:B*l.yat[0]*ne,Ee),y=Pe(y,s==="qr"?0:O*l.yat[1]*ne,Ee),_=Pe(_,we?1:0,Ee),d.q.copy(n.don),s==="qr")d.q.slerp(u.identity(),_);else{let He=l.salinim*Kt(ge*l.salinimHiz),Ae=s==="vazo"?ge*N.vazo.donus:0,Te=s==="sise"?o.sise[0]*Kt(ge*o.sise[1]):0;u.setFromEuler(m.set(y+le*ne,v+J*ne+He+Ae+Te,0)),d.q.premultiply(u)}let Ne=P.one&&P.tamlar?.[n.ornekTuru];if(Ne&&(d.s=Pe(d.s,Ne.s,P.one),d.konum.x*=1-P.one,d.konum.y=Pe(d.konum.y,Ne.y,P.one),d.q.slerp(zv,P.one)),s==="cark"&&F){let He=Math.exp(-o.cark.sonum*be);C+=F*(1-He)/o.cark.sonum,F*=He,Vi(F)<1e-5&&(F=0)}if(M)c.set(M.pozla(r,d,ge,U,H&&(s!=="pano"||ye===1)?P.isin:null,ne,s==="kod"));else{c.set(i),f.setFromAxisAngle(s==="direk"?Uv:sp,Ov(n,ge,C));let He=s==="bavul"||s==="mektup"?o[s][0]*(Mi(De(ge/o[s][1]))-1):0,Te=(s==="karavan"||s==="otobus")&&ge<o.arac[1]?o.arac[0]*Kt(Er*ge/o.arac[1]):0,Ie=o.ampul.esik,Ze=s==="ev"?Qe(0,o.ev,ge):s!=="ampul"||ge>=Ie[0]&&ge<Ie[1]||ge>=Ie[2]?1:0;A&&(A.yer.fromArray(o.ampul.merkez),A.yer.y-=l.ampulAski,A.yer.applyQuaternion(f),A.yer.y+=l.ampulAski,A.yer.multiplyScalar(d.s).applyQuaternion(d.q).add(d.konum),A.r=o.ampul.hale*d.s,A.guc=Ze);for(let Ve of S)Ve.oyna(ge,Ve),Ve.don!==null&&Ve.q.setFromAxisAngle(Ve.eksen,Ve.don);for(let Ve=0,nt=0;Ve<N.adet;Ve++,nt+=Z.adim){x.fromArray(i,nt),u.fromArray(i,nt+Z.q);let St=b[a?.[Ve]];St?(St.don!==null&&(x.sub(St.mil).applyQuaternion(St.q).add(St.mil),u.premultiply(St.q)),x.add(St.kay)):a?.[Ve]&&(x.y+=He+Te,x.applyQuaternion(f),u.premultiply(f)),s==="ampul"&&(x.y-=l.ampulAski,x.applyQuaternion(f),x.y+=l.ampulAski,u.premultiply(f)),x.multiplyScalar(d.s).applyQuaternion(d.q).add(d.konum).toArray(c,nt),u.premultiply(d.q).toArray(c,nt+Z.q);for(let xt=0;xt<3;xt++)c[nt+Z.s+xt]*=d.s;c[nt+Z.e]*=s==="sunucu"&&c[nt+Z.e]?Wf(ge,Ve):Ze}}if(s!=="vazo"&&(H||X)){let He=-Math.expm1(-U/l.kalkSure),Ae=-Math.expm1(-U/l.inSure);X=!1;for(let Te=0,Ie=0;Te<N.adet;Te++,Ie+=Z.adim){if(i[Ie+Z.s]<=Math.fround(o.sakli))continue;x.fromArray(c,Ie),p.copy(sp).applyQuaternion(u.fromArray(c,Ie+Z.q));let Ze=0;if(H&&p.dot(H.direction)<0){g.copy(x).sub(H.origin);let nt=on(0,g.dot(H.direction));g.addScaledVector(H.direction,-nt),Ze=l.kalkis*ne*ye*(1-Qe(l.yakin,l.uzak,g.length()))}let Ve=Pe(h[Te],Ze,Ze>h[Te]?He:Ae);h[Te]=Ve>1e-5?Ve:0,h[Te]&&(X=!0,x.addScaledVector(p,Ne?h[Te]*(1-P.one):h[Te]).toArray(c,Ie))}}return c}function K(L){s==="cark"&&(F=De(F+L,-o.cark.enHiz,o.cark.enHiz))}function k(L){L.devral(v,y,h,X)}function z(L,U,P,I){v=L,y=U,h.set(P),X=I}return{veri:n,poz:c,isik:A,hesapla:V,ustunde:G,cevir:K,devret:k,devral:z}}function $u(){let n=new _t,e=new pt,t=new Float64Array(4),i=new se,s=new se,r=new se,a=N.donusum;function o(l,c,h,d,u,f,m=!1,x=null,p=!1,g=null){let S=m?a.kesikPay:a.pay,b=N.adet-1,M=x?-a.hizSure*Math.expm1(-u/a.hizSure):0,A=De(d),v=p?Mi(A):0,y=an*a.tur,_=c.poz,F=h.poz,C=c.sira,X=h.sira,E=c.renk,q=h.renk;for(let G=0;G<=b;G++){let V=C[G],K=X[G],k=V*Z.adim,z=K*Z.adim,L=g?De(.5-g[k+1]/N.telefon.boy):0,U=g?De((A-L*(1-a.kodDalgaPay))/a.kodDalgaPay):p?A:De((A-G/b*(1-S))/S);if(U===0||U===1){if(wi(l,k,U===0?_:F,U===0?k:z),U===0&&M)for(let Oe=0;Oe<3;Oe++)l[k+Oe]+=x[3*V+Oe]*M;continue}let P=_[k],I=_[k+1],H=_[k+2];M&&(P+=x[3*V]*M,I+=x[3*V+1]*M,H+=x[3*V+2]*M);let B=p&&!g?v:Mi(U),O=F[z],J=F[z+1],le=F[z+2],ne=U<.5?_:F,ye=U<.5?k:z;if(wi(l,k,ne,ye),p){l[k]=Pe(P,O,B),l[k+1]=Pe(I,J,B),l[k+2]=Pe(H,le,B),_t.slerpFlat(l,k+Z.q,_,k+Z.q,F,z+Z.q,B);for(let Oe=0;Oe<3;Oe++)l[k+Z.s+Oe]=Pe(_[k+Z.s+Oe],F[z+Z.s+Oe],B);if(g)for(let Oe=0;Oe<8;Oe++)l[k+Z.k+Oe]=Pe(_[k+Z.k+Oe],F[z+Z.k+Oe],B);continue}let be=U*y,ge=Math.cos(be),Ee=Math.sin(be),we=Math.sin(Math.PI*U)*f,Ne=Math.PI*Math.cos(Math.PI*U)*f,He=a.yol[0]*ge,Ae=a.yol[1]*Ee,Te=a.yol[2]+Ee;l[k]=Pe(P,O,B)+we*He,l[k+1]=Pe(I,J,B)+we*Ae,l[k+2]=Pe(H,le,B)+we*Te;let Ie=Qe(0,a.ucus,U)*Qe(0,a.ucus,1-U),Ze=1-Ie,Ve=30*U*U*(1-U)*(1-U);i.set((O-P)*Ve+Ne*He-we*y*a.yol[0]*Ee,(J-I)*Ve+Ne*Ae+we*y*a.yol[1]*ge,(le-H)*Ve+Ne*Te+we*y*ge),i.lengthSq()<1e-9&&i.set(0,1,0),i.normalize(),s.set(-i.x*i.z,-i.y*i.z,1-i.z*i.z),s.lengthSq()<1e-9&&s.set(0,1,0).addScaledVector(i,-i.y),s.normalize(),r.crossVectors(i,s),n.setFromRotationMatrix(e.makeBasis(r,i,s)).toArray(t),_t.slerpFlat(l,k+Z.q,ne,ye+Z.q,t,0,Ie);let nt=Qe(a.renk[0],a.renk[1],U),St=Qe(0,1,U);for(let Oe=0;Oe<3;Oe++)l[k+Z.s+Oe]=Pe(Pe(_[k+Z.s+Oe],F[z+Z.s+Oe],St),a.boy[Oe],Ie);let xt=_[k+Z.d1]?0:_[k+Z.d2]?3:-1,Q=F[z+Z.d1]?0:F[z+Z.d2]?3:-1;for(let Oe=0;Oe<9;Oe++){let at=Z.on+Oe,ut=E&&(Oe<6||xt>=0)?E[V*6+(Oe<6?Oe:Oe-6+xt)]:_[k+at],Ce=q&&(Oe<6||Q>=0)?q[K*6+(Oe<6?Oe:Oe-6+Q)]:F[z+at],ot=Pe(ut,Ce,nt);l[k+at]=Pe(Pe(_[k+at],F[z+at],nt),ot,Ie)}for(let Oe=0;Oe<8;Oe++)l[k+Z.k+Oe]*=Ze;for(let Oe=0;Oe<4;Oe++)l[k+Z.kz+Oe]*=Ze;l[k+Z.b]*=Ze,l[k+Z.e]<0&&(l[k+Z.e]*=Ze),l[k+Z.kx]*=Ze,l[k+Z.ky]*=Ze,l[k+Z.r]=Pe(Pe(_[k+Z.r],F[z+Z.r],nt),a.puruz,Ie),l[k+Z.metal]=Pe(_[k+Z.metal],F[z+Z.metal],nt)*Ze}}return o}function hp(){let{pay:n,kalkis:e}=N.donusum.cevir,t=new _t,i=new _t,s=new se,r=new se(1,0,0);return function(o,l,c,h,d){let u=l.poz,f=c.poz,{sira:m,cevirYeri:x}=l.veri,p=Mi(h);t.fromArray(u,Z.q).slerp(i.fromArray(f,Z.q),p),s.set(0,0,1).applyQuaternion(t);for(let g=0;g<m.length;g++){let S=m[g],b=d[g]*Z.adim,M=S*Z.adim,A=h===0||h===1?h:De((h-(x[S]??0)*(1-n))/n),v=Mi(A);if(wi(o,b,v<.5?u:f,M),A===0||A===1||S>=x.length)continue;let y=Math.sin(Math.PI*A)*e;o[b]=Pe(u[M],f[M],p)+s.x*y,o[b+1]=Pe(u[M+1],f[M+1],p)+s.y*y,o[b+2]=Pe(u[M+2],f[M+2],p)+s.z*y,i.setFromAxisAngle(r,Math.PI*(v<.5?v:v-1)).premultiply(t).toArray(o,b+Z.q);for(let _=0;_<3;_++)o[b+Z.s+_]=Pe(u[M+Z.s+_],f[M+Z.s+_],p)}}}function dp(n,e,t,i){if(i<=0){n.fill(0);return}let s=N.donusum.hiz;for(let r=0,a=0;a<e.length;a+=Z.adim,r+=3){let o=(e[a]-t[r])/i,l=(e[a+1]-t[r+1])/i,c=(e[a+2]-t[r+2])/i,h=o*o+l*l+c*c,d=h>s*s?s/Math.sqrt(h):1;n[r]=o*d,n[r+1]=l*d,n[r+2]=c*d}}function fp(n,e){for(let t=0,i=0;i<e.length;i+=Z.adim,t+=3)n[t]=e[i],n[t+1]=e[i+1],n[t+2]=e[i+2]}function Vv(n,e){return n+(N.doku.yenidenDene[e]??1/0)}function pp(n,e,t){let i=Array.from({length:N.doku.yuvaAdedi},(f,m)=>({no:m+1,adres:N.dokular[m]??null,doku:null,ort:null,an:-1/0,son:0,deneme:0,yeniden:1/0})),s=0,r=0,a=0,o=0;function l(f,m){f.doku?.dispose(),f.doku=f.ort=null,f.adres=m,f.an=-1/0,f.yeniden=1/0;let x=f.son=++r,p=()=>f.son===x;e(f.no,null);let g=()=>{p()&&(f.yeniden=Vv(a,f.deneme++))};n(m,S=>{if(!p()){S.dispose();return}try{f.ort=t(S.image,S.userData?.tersBitmap)}catch(b){console.warn("Par\xE7a dokusunun ortalamas\u0131 okunamad\u0131.",m,b),S.dispose(),g();return}f.doku=S,f.deneme=0,f.an=a,s++,e(f.no,S)},g,p),s++}function c(f){if(!f)return null;for(let m of i)if(m.adres===f)return m;return null}function h(f){if(typeof f!="string"||!f)throw new TypeError("Doku adresi bo\u015F olamaz.");let m=c(f);if(m)return m.son||l(m,f),m.sonKullanim=++r,m.no;for(let x=N.dokular.length;x<i.length;x++){let p=i[x];if(!(o&1<<p.no)&&((!p.adres||!m||p.sonKullanim<m.sonKullanim)&&(m=p),!p.adres))break}return m?(m.deneme=0,l(m,f),m.sonKullanim=++r,m.no):0}function d(f,m){a=f;for(let x=0;x<i.length;x++){let p=i[x];f>=p.yeniden&&l(p,p.adres),m[x]=p.doku?De((f-p.an)/N.doku.sure):0}}function u(f,m){for(let x=0,p=0;p<m.length;x+=6,p+=Z.adim)for(let g=0;g<2;g++){let S=p+(g?Z.arka:Z.on),b=i[m[p+Z.d1+g]-1];f[x+3*g]=m[S],f[x+3*g+1]=m[S+1],f[x+3*g+2]=m[S+2],!(!b?.ort||!m[p+Z.b])&&Gv(b.ort,m,p,f,x+3*g,m[p+Z.b])}return f}return{iste:h,zaman:d,renkler:u,bul:f=>1<<(c(f)?.no??0),koru:f=>{o=f},hazir:f=>!!i[f-1].doku,adresHazir:f=>!!c(f)?.doku,adet:()=>i.filter(f=>f.doku).length,surum:()=>s}}function mp(n,e){let t=document.createElement("canvas"),i=Math.min(1,N.doku.ornek/Math.max(n.width,n.height));t.width=Math.max(1,Math.round(n.width*i)),t.height=Math.max(1,Math.round(n.height*i));let s=t.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("Doku ortalamas\u0131 i\xE7in 2D tuval a\xE7\u0131lamad\u0131.");return e&&(s.translate(0,t.height),s.scale(1,-1)),s.drawImage(n,0,0,t.width,t.height),Hv(t.width,t.height,s.getImageData(0,0,t.width,t.height).data)}function Hv(n,e,t){let i=(n+1)*3,s=new Float64Array((e+1)*i),r=Float64Array.from({length:256},(a,o)=>wa(o/255));for(let a=1;a<=e;a++){let o=(a-1)*i,l=a*i,c=0,h=0,d=0;for(let u=1;u<=n;u++){let f=((a-1)*n+u-1)*4,m=3*u;c+=r[t[f]],h+=r[t[f+1]],d+=r[t[f+2]],s[l+m]=s[o+m]+c,s[l+m+1]=s[o+m+1]+h,s[l+m+2]=s[o+m+2]+d}}return{w:n,h:e,satir:i,toplam:s}}function Gv({w:n,h:e,satir:t,toplam:i},s,r,a,o,l){let c=s[r+Z.uv],h=s[r+Z.uv+1],d=s[r+Z.uv+2],u=s[r+Z.uv+3],f=Math.min(n-1,Math.floor(De(c)*n)),m=Math.max(f+1,Math.ceil(De(c+d)*n)),x=Math.min(e-1,Math.floor(De(1-h-u)*e)),p=Math.max(x+1,Math.ceil(De(1-h)*e)),g=x*t+3*f,S=x*t+3*m,b=p*t+3*f,M=p*t+3*m,A=(m-f)*(p-x);for(let v=0;v<3;v++)a[o+v]=Pe(a[o+v],(i[M+v]-i[b+v]-i[S+v]+i[g+v])/A,l)}function gp(n){let e=0;for(let t=0;t<n.length;t+=Z.adim)n[t+Z.b]&&(e|=1<<n[t+Z.d1]|1<<n[t+Z.d2]);return e}var $l={ray:null,isin:null,nx:0,ny:0,surukleX:0,surukleY:0,hareket:1},Wv=14,en=N.donusum,kr=()=>new Uint16Array(N.adet),Ql=()=>new Float32Array(N.adet*6);function hs(n,e){return n===e||!!(n&&e&&n.w===e.w&&n.h===e.h&&n.x===e.x&&n.y===e.y&&n.zemin===e.zemin)}function jl(n){if(n==null)return null;let{w:e,h:t,x:i,y:s,zemin:r}=n;if(![e,t,i,s,r].every(Number.isFinite)||e<=0||t<=0)throw new TypeError("Vitrin kutusu ge\xE7ersiz.");return{w:e,h:t,x:i,y:s,zemin:r}}function yp({anaPozu:n,doku:e=null,dil:t,degisti:i=()=>{},beklet:s=(o,l)=>l(),anaEv:r,beklemeSaati:a}){let o=Pn(),l={poz:Pn(),sira:kr(),renk:Ql()},c={poz:null,sira:kr(),renk:Ql()},h={poz:Pn(),sira:kr(),renk:Ql()},d=new Float32Array(N.adet*3),u=new Float32Array(d.length),f=new Float32Array(d.length),m=new Float64Array(N.adet),x=kr(),p=kr(),g=$u(),S=$u(),b=hp(),M=1,A=Yn(M,1/0),v=!1,y=null,_=null,F=null,C=null,X="ana",E=null,q=1,G=!0,V=!1,K=!1,k=N.dunya.kavis.y,z=$l,L=0,U=0,P=-1,I=0,H=null,B=null,O=null,J=0;function le(te,de){M=te,A=Yn(M,de),v=M<N.darOran}function ne({ad:te,kutu:de},ie=null){let re=jl(de),pe=Jl(te,v,t),D=ie?.veri===pe?ie.oynatici:Ju(pe,re??A,t);return{ad:te,veri:pe,alan:re,oynatici:D,poz:D.poz,sira:pe.sira,renk:e?Ql():null,s:ie?.s??0,yuva:0,surum:-1,sonKare:-1}}let ye=te=>te.alan??A,be=()=>a?.()??L;function ge(te){let de=Jl(te.ad,v,t);te.veri!==de&&(te.veri=de,te.oynatici=Ju(de,ye(te),t),te.poz=te.oynatici.poz,te.sira=de.sira,te.surum=-1)}function Ee(te){if(!e||!te)return;let{adres:de,dokular:ie}=te.veri;for(let re=ie.length-1;re>=0;re--){let pe=e.iste(ie[re]);e.oneAl?.(ie[re]),ie[re]===de&&(te.yuva=pe,pe&&(I|=1<<pe,e.koru(I)))}}function we(te,de,ie,re=z){if(ge(te),te.sonKare!==U&&(ie>=en.hareketBas&&(te.s+=de),te.oynatici.hesapla(te.s,de,re,ye(te)),te.sonKare=U,te.veri.adres&&te.veri.adres!==N.dokular[3]))for(let D=0;D<te.poz.length;D+=Z.adim)te.poz[D+Z.d1]&&(te.poz[D+Z.d1]=te.yuva||N.doku.yuvaAdedi+1);let pe=e?.surum();return e&&te.surum!==pe&&(e.renkler(te.renk,te.poz),te.surum=pe),te}function Ne(te){X!==te&&(X=te,i(X))}function He(te,de=!0){for(let ie of te)s("nesne:"+ie,()=>{let{adres:re}=Jl(ie,v,t);re&&de&&e?.iste(re)})}function Ae(te,de){if(!F&&!C&&!O)return!1;let ie=C??F;return O=te(ie?ie.hedef:y)?null:de,!0}function Te(te,{sure:de=en.sure,gecikme:ie=0,kayma:re=en.kayma,anaAd:pe,sirali:D=!1,cevir:w=0,basla:Y}={}){if(!Number.isFinite(de)||!Number.isFinite(ie)||de<0||ie<0)throw new RangeError("Vitrin s\xFCresi ge\xE7ersiz.");if(F?.cevir&&(F.hedef.ad===te.ad&&hs(F.hedef.alan,jl(te.kutu))&&D||(F=null,y.ad===te.ad&&hs(y.alan,jl(te.kutu))))||D&&Ae(Re=>Re?.ad===te.ad&&hs(Re.alan,jl(te.kutu)),()=>Te(te,{sure:de,gecikme:ie,kayma:re,anaAd:pe,cevir:w,basla:Y})))return;O=null,w||Y?.();let $=_&&(_.t===0?_.sol:_.t===1?_.sag:null),j=F?.hedef??C?.hedef??y??($||null),ae=ne(te,j);if(w&&de&&!C&&!_&&!H&&y?.veri.ev===ae.veri.ev&&ae.veri.cevirYeri&&y.ad!==ae.ad&&hs(ye(y),ye(ae))){F={hedef:ae,cevir:!0,basla:Y,bekleBas:be(),sure:(v?en.cevir.darSure:en.cevir.sure)*w,gecikme:0};return}w&&Y?.(),!(!C&&!F&&!_&&!H&&y?.ad===ae.ad&&hs(y.alan,ae.alan))&&(F={hedef:ae,sure:de,gecikme:ie,kayma:re,anaAd:pe,ciftSira:$&&_.sira,ciftHedef:$||null,kesik:!!(_&&!$)},_=null,H=null)}function Ie({sure:te=en.anaSure,kayma:de=en.kayma,ad:ie,sirali:re=!1,basla:pe}={}){if(!Number.isFinite(te)||te<0)throw new RangeError("Ana sahne d\xF6n\xFC\u015F s\xFCresi ge\xE7ersiz.");if(X==="ana"&&!F){_=O=null,pe?.();return}if(re&&Ae(w=>!w,()=>Ie({sure:te,kayma:de,ad:ie,basla:pe})))return;O=null,pe?.();let D=_&&(_.t===0?_.sol:_.t===1?_.sag:null);F={hedef:null,sure:te,gecikme:0,kayma:de,anaHedefAd:ie,ciftSira:D&&_.sira,ciftHedef:D||null,kesik:!!(_&&!D)},_=null,H=null}function Ze(te,de,ie){if(!Number.isFinite(ie))throw new TypeError("\u0130kili ilerleme sonlu olmal\u0131.");if(O=null,!(_&&te.ad===_.sol.ad&&de.ad===_.sag.ad&&hs(te.kutu,_.sol.alan)&&hs(de.kutu,_.sag.alan))){let pe=_,D=ne(te,pe?.sol??y),w=ne(de,pe?.sag?.oynatici!==D.oynatici?pe?.sag:null);_={sol:D,sag:w,t:0,sira:pe?.sira??kr()},pe||_.sira.set(D.sira)}y=null,_.t=De((ie-en.ikili[0])/(en.ikili[1]-en.ikili[0])),H=null}function Ve(te,de){let{sol:ie,sag:re,t:pe}=_;return we(ie,te,pe===0?de:1),we(re,te,pe>=en.hareketBas?de:0),ie.veri.anaAd==="telefon"&&re.veri.anaAd==="telefon"&&ie.ad!==re.ad?S(h.poz,ie,re,pe,0,1,!1,null,!0,ie.veri.ev):ie.ad===re.ad&&hs(ie.alan,re.alan)?h.poz.set(ie.poz):S(h.poz,ie,re,pe,0,v?en.dar:1,!1,null,ie.ad===re.ad),h.sira.set(ie.sira),e&&e.renkler(h.renk,h.poz),h}function nt(){return c.poz=n(),K||(Cr(c.poz,c.sira,m),K=!0),c}function St(){let{hedef:te,sure:de,gecikme:ie}=F;if(F.cevir){if(e&&(I|=e.bul(y.veri.adres)|e.bul(te.veri.adres),e.koru(I),Ee(y),Ee(te),!e.adresHazir(te.veri.adres)&&be()-F.bekleBas<en.cevir.bekle))return;te.s=y.s,y.oynatici.devret(te.oynatici),C={hedef:te,giden:y,sure:de,gecikme:ie,bas:L,cevir:!0,hiz:1},F.basla?.(de),F=y=null,q=0,G=!1,E=te.ad;return}let re=!!(F.kesik||C&&!G),pe=y??F.ciftHedef,D=!re&&te&&te.ad===F.anaAd?r?.(te.ad):null,w=!re&&pe&&pe.ad===F.anaHedefAd?r?.(pe.ad):null,Y=!!(!re&&(te&&te.ad===pe?.ad||D||w));if(l.poz.set(o),Y&&D){for(let j=0;j<D.length;j++)p[D[j]]=j;te.sira.forEach((j,ae)=>{l.sira[ae]=p[j]})}else Y?l.sira.set(F.ciftSira??p):Cr(l.poz,l.sira,m);if(K=!!w,w){for(let j=0;j<w.length;j++)x[w[j]]=j;pe.sira.forEach((j,ae)=>{c.sira[ae]=x[j]})}P=-1,u.set(d);let $=!re&&!Y&&!_?y:null;$&&$.sira.forEach((j,ae)=>{x[p[ae]]=j}),C={hedef:te,sure:Y&&de!==0?F.kayma:de,gecikme:ie,bas:L,kesik:re,kayma:Y,giden:$,hiz:1},F=null,y=null,q=0,G=!1,E=te?.ad??null,Ne("vitrin")}function xt(te,de){for(let ie=0;ie<N.adet;ie++)wi(o,de[ie]*Z.adim,te.poz,te.sira[ie]*Z.adim)}function Q(te,de,ie=$l){if(L=te,U++,z=ie,O&&!C&&!F&&L>=J){let re=O;O=null,re()}if(X==="ana"&&!F&&!_)return B=n(),V=!0,B;if(B&&(o.set(B),B=null),e&&(I=gp(o)|Wv,e.koru(I)),F&&!V&&(o.set(n()),V=!0),F&&St(),e&&(I|=e.bul(C?.giden?.veri.adres)|e.bul((C?.hedef??y)?.veri.adres)|e.bul(_?.sol.veri.adres)|e.bul(_?.sag.veri.adres)|e.bul(H?.sol.veri.adres)|e.bul(H?.sag?.veri.adres),e.koru(I),Ee(C?.giden),Ee(C?.hedef??y),_&&(Ee(_.sol),Ee(_.sag)),H&&(Ee(H.sol),Ee(H.sag))),H){let{sol:re,sag:pe,t:D}=H;we(re,0,1,$l),pe?g(o,re,we(pe,0,1,$l),D,0,v?en.dar:1):o.set(re.poz),k=pe?Pe(ye(re).zemin,ye(pe).zemin,D):ye(re).zemin}else if(C){(O||C.cevir&&z.one)&&(C.hiz=Math.min(en.siraHiz,C.hiz+de*en.siraIvme),C.bas-=de*(C.hiz-1));let re=Math.max(0,L-C.bas-C.gecikme),pe=L<C.bas+C.gecikme?0:C.sure?De(re/C.sure):1,D=C.hedef?_?Ve(de,pe):we(C.hedef,de,C.cevir?1:pe):nt();if(C.cevir)b(o,we(C.giden,de,1),D,pe,p);else{if(C.giden){let w=we(C.giden,de,1);for(let Y=0;Y<N.adet;Y++)wi(l.poz,Y*Z.adim,w.poz,x[Y]*Z.adim)}e&&P!==e.surum()&&(e.renkler(l.renk,l.poz),P=e.surum()),e&&D===c&&e.renkler(c.renk,c.poz),g(o,l,D,pe,re,v?en.dar:1,C.kesik,C.kesik?u:null,C.kayma&&!_)}q=pe,k=C.hedef?_?Pe(ye(_.sol).zemin,ye(_.sag).zemin,_.t):ye(C.hedef).zemin:N.dunya.kavis.y,q===1&&(G=!0,C.hedef?_?_.sira.set(l.sira):(y=C.hedef,C.cevir||p.set(l.sira)):(o.set(D.poz),B=D.poz,_=null,Ne("ana")),C=null,J=L+en.siraAra)}else if(_){Ne("vitrin");let re=Ve(de,1);xt(re,_.sira),q=_.t,E=q<.5?_.sol.ad:_.sag.ad,G=q===0||q===1,k=Pe(ye(_.sol).zemin,ye(_.sag).zemin,q)}else y?(we(y,de,1),xt(y,p),k=ye(y).zemin):(o.set(n()),k=N.dunya.kavis.y);return V&&dp(d,o,f,de),fp(f,o),V=!0,o}function Oe(te,de=null,ie=1){let re=ne(te),pe=de?ne(de):null;pe&&(re.s=1),pe&&(pe.s=1),F=C=_=y=O=null,pe?H={sol:re,sag:pe,t:De(ie)}:(H=null,y=re,p.set(re.sira)),E=pe&&ie>=.5?pe.ad:re.ad,q=H?.t??1,G=!de||q===0||q===1,Ne("vitrin")}function at(){return(_?_.t<.5?_.sol:_.sag:C?.hedef??y??H?.sol)?.oynatici}function ut(te){at()?.cevir(te)}function Ce(te){return at()?.ustunde(te)??!1}function ot(){return F?.cevir?{kip:"vitrin",ad:F.hedef.ad,t:0,bitti:!1,bekliyor:!0}:F?{kip:"vitrin",ad:F.hedef?.ad??null,t:0,bitti:!1}:_&&!C?{kip:"vitrin",ad:_.t<.5?_.sol.ad:_.sag.ad,t:_.t,bitti:_.t===0||_.t===1}:{kip:X,ad:E,t:q,bitti:G&&!O}}let Ue={yer:null,r:0,guc:0};function Xe(te,de){let ie=te?.oynatici.isik;return!ie||de<=0?null:(Ue.yer=ie.yer,Ue.r=ie.r,Ue.guc=ie.guc*de,Ue)}function W(){let[te,de]=en.isik,ie=_??H,re=ie?.t??q,pe=1-Qe(te[0],te[1],re),D=Qe(de[0],de[1],re);return ie?Xe(ie.sol,pe)??Xe(ie.sag,D):C?Xe(C.giden,pe)??Xe(C.hedef,D):Xe(y,1)}function T(te,de){return te?.ad===de&&!!(te.veri.ornekTuru&&e?.adresHazir(te.veri.adres))}function oe(te){return T(C?.cevir?C.hedef:y,te)}function Se(){F?.cevir&&(F=null),O=null}return{arayuz:{hazirla:He,goster:Te,ikili:Ze,ana:Ie,durum:ot,oneHazir:oe,oneBaslat:Se,oturdu:te=>!F&&!C&&!O&&T(y,te)},kare:Q,olc:le,aninda:Oe,ustunde:Ce,cevir:ut,isik:W,kip:()=>X,zemin:()=>k}}function xp(){let n=N.kalite,e=new Float64Array(n.pencere),t=new Float64Array(n.pencere),i=new Float64Array(1+Math.ceil((n.max-n.min)/n.adim)),s=new Float64Array(i.length).fill(n.tavanSure),r=0,a=0,o=0,l=0,c=n.tabanMax,h=0,d=0,u=0,f=n.isinma,m=0,x=!1,p=0,g=0,S={oncekiDpr:0,oncekiMs:0,toplam:0,adet:0,olcumBasi:0,oncekiSure:0};function b(){f=u+n.isinma,r=a=o=l=h=d=p=S.oncekiDpr=0,x=!1,e.fill(0)}function M(A,v){if(A<=0||(u+=A,u<f))return v;let y=Math.min(A*1e3,n.uzunKare),_=e.length;if(a+=y-e[l],e[l]=y,l=(l+1)%_,o=Math.min(_,o+1),r=a/o,S.oncekiDpr&&u>=S.olcumBasi&&(S.toplam+=y,S.adet++),o<_)return v;if(!l){t.set(e),t.sort();let E=t[Math.ceil(_*n.yuzdelik)-1];c=x?E:Math.min(n.tabanMax,E)}if(h=r>c*n.dusurOran?h+A:0,d=r<c*n.yukseltOran?d+A:0,u<m)return v;if(S.oncekiDpr){let E=S.oncekiDpr,q=S.toplam/S.adet,G=Math.ceil((E-n.min)/n.adim),V=q>S.oncekiMs*n.denemePay;if(S.oncekiDpr=0,V)return x=!0,p=u+n.tavanSure,g=E,i[G]=0,s[G]=S.oncekiSure,h=d=0,m=u+n.bekleme,E}let F=h>=n.dusurSure&&(u>=p||v>g),C=De(v+(F?-n.adim:d>=n.yukseltSure?n.adim:0),n.min,n.max),X=Math.ceil((C-n.min)/n.adim);if(C===v||C>v&&u<i[X])return v;if(C<v){let E=Math.ceil((v-n.min)/n.adim);S.oncekiSure=s[E],i[E]=u+S.oncekiSure,s[E]=Math.min(n.tavanSureMax,2*S.oncekiSure),S.oncekiDpr=v,S.oncekiMs=r,S.toplam=S.adet=0,S.olcumBasi=u+n.denemeBos}return h=d=0,m=u+n.bekleme,C}return{olc:M,sifirla:b,ortalama:()=>r}}function _p(n,e,t,i){let{dokuRect:s,koseAlt:r,koseUst:a,koseDerinlik:o,renkOn:l,renkArka:c,renkYan:h,gorunum:d}=t;for(let u=0,f=0,m=0;u<n.length;u+=Z.adim,f+=16,m+=4){let x=n[u+Z.q],p=n[u+Z.q+1],g=n[u+Z.q+2],S=n[u+Z.q+3],b=2*x*x,M=2*x*p,A=2*x*g,v=2*p*p,y=2*p*g,_=2*g*g,F=2*S*x,C=2*S*p,X=2*S*g,E=Math.max(1e-6,n[u+Z.s]),q=Math.max(1e-6,n[u+Z.s+1]),G=Math.max(1e-6,n[u+Z.s+2]);if(e[f]=(1-v-_)*E,e[f+1]=(M+X)*E,e[f+2]=(A-C)*E,e[f+4]=(M-X)*q,e[f+5]=(1-b-_)*q,e[f+6]=(y+F)*q,e[f+8]=(A+C)*G,e[f+9]=(y-F)*G,e[f+10]=(1-b-v)*G,e[f+12]=n[u],e[f+13]=n[u+1],e[f+14]=n[u+2],e[f+15]=1,!!i){for(let V=0;V<4;V++)s[m+V]=n[u+Z.uv+V],r[m+V]=n[u+Z.k+V],a[m+V]=n[u+Z.k+4+V],o[m+V]=n[u+Z.kz+V];for(let V=0;V<3;V++)l[m+V]=n[u+Z.on+V],c[m+V]=n[u+Z.arka+V],h[m+V]=n[u+Z.yan+V],d[m+V]=n[u+Z.d1+V];d[m+3]=Math.floor(Math.fround(n[u+Z.metal]*10))+n[u+Z.r]*.99,l[m+3]=n[u+Z.kx],c[m+3]=n[u+Z.ky],h[m+3]=n[u+Z.e]}}}function vp(){let n=new Map,e=new Set,t=!1,i=null;function s(){let[h,d]=n.entries().next().value;n.delete(h),e.delete(h);try{d()}finally{t=!1,a()}}function r(){let h=i={},d=()=>{i===h&&(i=null,s())};globalThis.requestIdleCallback?h.no=requestIdleCallback(d,{timeout:N.bosZamanSiniri}):setTimeout(d)}function a(){t||!n.size||(t=!0,requestAnimationFrame(()=>{e.has(n.keys().next().value)?s():r()}))}function o(h){if(n.keys().next().value===h)return;let d=n.get(h);n.delete(h);let u=[...n];n.clear(),n.set(h,d);for(let[f,m]of u)n.set(f,m)}function l(h){n.has(h)&&(e.add(h),o(h),i&&(globalThis.cancelIdleCallback?.(i.no),i=null,t=!1,a()))}function c(h,d,u=!1){n.set(h,d),u&&l(h),a()}return{ekle:c,oneAl:l}}function Xv(n,e,t,i){n.aspect=e/t,i>t?n.setViewOffset(e,t,0,0,e,i):n.clearViewOffset()}function qv(n,e,t,i){return-n/e*t*i}function Yv(n,e,t,i,s,r,a){if(n.position.set(i,s+a,r),n.lookAt(0,a,0),n.updateMatrixWorld(),n.projectionMatrix.copy(e),a){let o=n.matrixWorldInverse.elements,l=t.elements;for(let c=0;c<3;c++)for(let h=0;h<3;h++)l[c*4+h]=+(h===c)+qv(a,r,o[4+h],o[8+c]);n.projectionMatrix.multiply(t)}n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}function Kv(){let n=2,e=2,t=-1/0;return(i,s,r,a)=>(s&&(r!==n||a!==e)&&(n=r,e=a,t=i),1-Qe(...N.isaretci.dinlen,i-t))}var Zv={dokuRect:4,koseAlt:4,koseUst:4,koseDerinlik:4,renkOn:4,renkArka:4,renkYan:4,gorunum:4},Da=Array.from({length:N.doku.yuvaAdedi},(n,e)=>"parcaDoku"+(e+1));function Jv(){let n=[],e=[],t=[],i=[0,1,2],s=[-1,1],r=(l,c)=>[l,l.map((h,d)=>d===c?0:h)];function a(l,c){let h=([p,g])=>new se(p[0]*.5-g[0]*.125,p[1]*.5-g[1]*.125,p[2]*.5-g[2]*.125),d=h(l[0]),u=h(l[1]),f=h(l[2]),m=new se(...c).normalize();u.sub(d).cross(f.sub(d)).dot(m)<0&&l.reverse();let x=l.length===4?[0,1,2,0,2,3]:[0,1,2];for(let p of x){let[g,S]=l[p];n.push(g[0]*.5,g[1]*.5,g[2]*.5),t.push(...S),e.push(m.x,m.y,m.z)}}for(let l of i)for(let c of s){let h=(l+1)%3,d=(l+2)%3,u=[0,0,0];u[l]=c,a([[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,m])=>{let x=u.slice();return x[h]=f,x[d]=m,r(x,l)}),u)}for(let l of i)for(let c of s)for(let h of s){let d=(l+1)%3,u=(l+2)%3,f=[0,0,0];f[d]=c,f[u]=h;let m=f.slice(),x=f.slice();m[l]=-1,x[l]=1,a([r(m,d),r(x,d),r(x,u),r(m,u)],f)}for(let l of s)for(let c of s)for(let h of s){let d=[l,c,h];a(i.map(u=>r(d,u)),d)}let o=new Xn;return o.setAttribute("position",new vn(new Float32Array(n),3)),o.setAttribute("normal",new vn(new Float32Array(e),3)),o.setAttribute("pahYonu",new vn(new Float32Array(t),3)),o}var $v=`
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
`,Qv=`
attribute vec4 dokuRect, renkOn, renkArka, renkYan;
varying vec2 parcaUV, parcaYer;
flat varying vec3 parcaRenk;
flat varying vec4 parcaYuz;
flat varying float panoIsima, nesneIsima;
flat varying vec3 parcaDerz;
`,jv=`
flat varying vec3 parcaRenk;
flat varying vec4 parcaYuz;
flat varying float panoIsima, nesneIsima;
flat varying vec3 parcaDerz;
varying vec2 parcaUV, parcaYer;
uniform sampler2D ${Da.join(", ")};
uniform float dokuHazir[${Da.length}];
uniform vec2 derzAyar;
uniform vec3 ekranAyar;
vec3 parcaDoku(float yuva) {
  float keskinlik = yuva == 3.0 ? 1.0 : ekranAyar.y;
  vec2 dx = dFdx(parcaUV) * keskinlik, dy = dFdy(parcaUV) * keskinlik;
  vec3 sonuc = parcaRenk;
  ${Da.map((n,e)=>`if (yuva == ${e+1}.0 && dokuHazir[${e}] > 0.0) sonuc = mix(parcaRenk,textureGrad(${n},parcaUV,dx,dy).rgb,dokuHazir[${e}]);`).join(`
  else `)}
  return sonuc;
}
`;function Dn(n,e,t){if(n.split(e).length!==2)throw new Error(`Shader hedefi bir kez bulunmal\u0131: ${e}`);return n.replace(e,t)}function Sp(n,e,t=!1){Object.assign(n.uniforms,e);let i="#include <common>",s="#include <begin_vertex>";n.vertexShader=Dn(n.vertexShader,i,`${i}
${$v}${t?"":Qv}`);let r="vec3 transformed = parcaSekli(parcaBoyu());";if(t){n.vertexShader=Dn(n.vertexShader,s,r);return}n.vertexShader=Dn(n.vertexShader,"#include <beginnormal_vertex>",`
    #include <beginnormal_vertex>
    bool on = normal.z > 0.99, arka = normal.z < -0.99;
    if (on || arka) objectNormal = normalize(vec3(renkOn.w*position.x,renkArka.w*position.y,normal.z));
    objectNormal *= parcaBoyu();
  `),n.vertexShader=Dn(n.vertexShader,s,`${r}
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
  `),n.fragmentShader=Dn(n.fragmentShader,i,`${i}
${jv}`),n.fragmentShader=Dn(n.fragmentShader,"#include <map_fragment>",`
    vec3 piksel = parcaDoku(parcaYuz.x);
    float isima = parcaYuz.y * (parcaYuz.w + panoIsima);
    diffuseColor.rgb = mix(parcaRenk,piksel,parcaYuz.y);
    diffuseColor.rgb *= mix(1.0,ekranAyar.x,parcaYuz.y*step(0.001,parcaYuz.w));
    vec2 kenar = min(parcaYer,1.0-parcaYer)/max(fwidth(parcaYer),vec2(0.00001));
    vec2 cizgi = (1.0-smoothstep(vec2(derzAyar.x),vec2(derzAyar.y),kenar))*parcaDerz.yz;
    float derz = 1.0-parcaDerz.x*max(cizgi.x,cizgi.y)*parcaYuz.y;
    diffuseColor.rgb *= derz;
    isima *= derz;
  `),n.fragmentShader=Dn(n.fragmentShader,"#include <roughnessmap_fragment>","float roughnessFactor = fract(parcaYuz.z)/0.99;"),n.fragmentShader=Dn(n.fragmentShader,"#include <metalnessmap_fragment>","float metalnessFactor = floor(parcaYuz.z)*0.1;"),n.fragmentShader=Dn(n.fragmentShader,"#include <emissivemap_fragment>",`
    vec3 bakis = normalize(vViewPosition);
    float sicak = step(1.001,nesneIsima)*smoothstep(0.25,0.95,abs(dot(normal,bakis)));
    totalEmissiveRadiance += piksel * isima + mix(parcaRenk,vec3(1.0,0.93,0.78),sicak) * min(nesneIsima,1.0) * derz;
    if (parcaYuz.x == 0.0 && parcaYuz.z < ${N.nesne.camPuruz}) {
      vec3 yansi = reflect(-bakis,normal);
      float yer = fract((yansi.x*0.86+yansi.y*0.5)/${N.nesne.camYansima.aralik});
      float serit = smoothstep(0.20,0.22,yer)*(1.0-smoothstep(0.22,0.66,yer))+0.35*smoothstep(0.11,0.125,yer)*(1.0-smoothstep(0.145,0.16,yer));
      totalEmissiveRadiance += vec3(0.62,0.78,1.0)*${N.nesne.camYansima.gok}+serit*${N.nesne.camYansima.serit};
    }
  `),n.fragmentShader=Dn(n.fragmentShader,"#include <lights_physical_fragment>",`
    #include <lights_physical_fragment>
    float cam = parcaYuz.x == 1.0 || (parcaYuz.x >= 5.0 && parcaYuz.w > 0.0) ? parcaYuz.y : 0.0;
    material.specularColor = mix(material.specularColor,vec3(ekranAyar.z),cam);
    material.specularColorBlended = mix(material.specularColorBlended,vec3(ekranAyar.z),cam);
  `)}function e1(n,e){Object.assign(n.uniforms,e),n.vertexShader=Dn(n.vertexShader,"#include <common>",`#include <common>
varying float kavisZ;`),n.vertexShader=Dn(n.vertexShader,"#include <worldpos_vertex>",`#include <worldpos_vertex>
kavisZ = (modelMatrix * vec4(transformed, 1.0)).z;`);let t="#include <shadowmask_pars_fragment>";n.fragmentShader=Dn(n.fragmentShader,t,`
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
  `),n.fragmentShader=Dn(n.fragmentShader,"opacity * ( 1.0 - getShadowMask() )",`
    opacity * mix(kavisGolge.z,kavisGolge.w,smoothstep(kavisMenzil.y,kavisMenzil.x,-kavisZ)) *
    kavisGolgeOku(mix(kavisGolge.x,kavisGolge.y,smoothstep(kavisMenzil.y,kavisMenzil.x,-kavisZ))*kavisMenzil.z)
  `)}function Mp(){let n=N.dunya.kavis,e=[],t=[];function i(r,a){e.push(-n.x,r,a,n.x,r,a)}i(n.y,n.on);for(let r=0;r<=n.adim;r++){let a=r/n.adim*Math.PI/2;i(n.y+n.r*(1-Math.cos(a)),n.z+n.r*(1-Math.sin(a)))}i(n.ust,n.z);for(let r=0;r<e.length/3-2;r+=2)t.push(r,r+1,r+2,r+1,r+3,r+2);let s=new Xn;return s.setAttribute("position",new vn(new Float32Array(e),3)),s.setIndex(t),s.computeVertexNormals(),s}function bp(){let n=N.vazo.uc,e=new Di;for(let[t,i]of[[n.govdeProfil,n.govde],[n.pirincProfil,n.pirinc]]){let s=new na(t.map(o=>new je(o[0],o[1])),n.dilim),r=new cr({color:i,metalness:n.metal,roughness:n.roughness}),a=new rn(s,r);a.castShadow=!0,e.add(a)}return e.visible=!1,e}function t1(){let n=new qn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{guc:{value:0}},vertexShader:"varying vec2 yer; void main() { yer = position.xy*2.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 yer; uniform float guc;
      void main() {
        float r = length(yer), sonum = pow(max(0.0,1.0-r),2.2);
        gl_FragColor = vec4(mix(vec3(1.0,0.80,0.42),vec3(1.0,0.96,0.84),pow(sonum,0.7)),sonum*guc);
      }`}),e=new rn(new ss(1,1),n);return e.renderOrder=3,e.visible=!1,e}function wp(n){let e=new xr(n),t=new or,i=N.dunya,s=i.studyo,{oda:[r,a,o]}=s,l=(d,u=gi)=>new lr({color:new rt().setScalar(d),side:u,toneMapped:!1}),c=new rn(new is(s.kenar,s.kenar,s.kenar),[l(a,Bt),l(a,Bt),l(r,Bt),l(o,Bt),l(a,Bt),l(a,Bt)]);t.add(c);for(let[d,u,f,m]of s.levhalar){let x=new rn(new ss(u,f),l(m));x.position.fromArray(d),x.lookAt(0,0,0),t.add(x)}let h=e.fromScene(t,i.ortamBulanikligi);for(let d of t.children)d.geometry.dispose(),Array.isArray(d.material)?d.material.forEach(u=>u.dispose()):d.material.dispose();return e.dispose(),h}function Ap(n,e,t,i){let s=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)return null;let r=new zl({canvas:n,context:s,alpha:!0});r.outputColorSpace=_n,r.toneMapping=ha,r.shadowMap.enabled=!0,r.shadowMap.type=Es,r.setClearColor(0,0);let a=new or,o=new En,l=Kl(i),c=new je,h=new je,d=new je,u=new ua,f=new pt,m=new pt,x=Kv(),p=new dr,g=new dr,S=new oa;p.castShadow=!0;let b=new ia({depthWrite:!1});b.toneMapped=!1;let M=new rn(Mp(),b),A={kavisGolge:{value:new Tt},kavisMenzil:{value:new se},kavisOrnek:{value:0},golgeKutu:{value:new Tt(0,0,1,1)}};b.onBeforeCompile=D=>e1(D,A),M.receiveShadow=!0;let v=bp(),y=wp(r);a.environment=y.texture,a.add(p,g,S,M,v);let _={parcaAyar:{value:new je},ekranAyar:{value:new se},derzAyar:{value:new je(...N.parca.derz)},dokuHazir:{value:new Float32Array(Da.length)},...Object.fromEntries(Da.map(D=>[D,{value:null}]))},F={parcaAyar:_.parcaAyar},C=Jv(),X={},E={};for(let[D,w]of Object.entries(Zv))X[D]=new As(new Float32Array(N.adet*w),w).setUsage(Pl),C.setAttribute(D,X[D]),E[D]=X[D].array;let q=new cr,G=new ur({depthPacking:xu});q.onBeforeCompile=D=>Sp(D,_),G.onBeforeCompile=D=>Sp(D,F,!0);let V=new Qr(C,q,N.adet);V.customDepthMaterial=G,V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,V.instanceMatrix.setUsage(Pl),a.add(V);let K=t1();a.add(K);let k=!0,z=!1,L=0;r.debug.onShaderError=(D,w,Y,$)=>{console.error("WebGL shader derlenemedi.",D.getProgramInfoLog(w),D.getShaderInfoLog(Y),D.getShaderInfoLog($)),k=!1,e(!1)};let U=vp(),P=new ra,I=new Map,H=Math.min(N.dunya.anisotropy,r.capabilities.getMaxAnisotropy()),B=pp((D,w,Y,$)=>{let j=I.has(D);if(I.set(D,{teslim:w,basarisiz:Y,gecerli:$}),j)return;let ae=()=>{let ce=I.get(D);if(ce?.gecerli())return ce;I.delete(D)},fe=ce=>{let ve=ae();ve&&(I.delete(D),console.warn("Par\xE7a dokusu y\xFCklenemedi.",D,ce),ve.basarisiz())},Re=ce=>U.ekle("gpu:"+D,()=>{let ve=ae();if(!ve){ce.dispose();return}ce.colorSpace=_n,ce.minFilter=zi,ce.anisotropy=H;try{k&&r.initTexture(ce)}catch(Me){ce.dispose(),fe(Me);return}I.delete(D),ve.teslim(ce)});U.ekle("doku:"+D,()=>{if(!ae())return;let ce=N.dokuDosyalari[i]?.[D]??D;if(!globalThis.createImageBitmap){P.load(ce,Re,void 0,fe);return}fetch(ce).then(ve=>{if(!ve.ok)throw new Error("Doku al\u0131namad\u0131: "+ve.status);return ve.blob()}).then(ve=>ae()?createImageBitmap(ve,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}):null).then(ve=>{if(!ve)return;let Me=new cn(ve);Me.flipY=!1,Me.userData.tersBitmap=!0,Me.needsUpdate=!0,Me.addEventListener("dispose",()=>ve.close()),Re(Me)}).catch(fe)})},(D,w)=>{_["parcaDoku"+D].value=w},mp);B.oneAl=D=>{U.oneAl("doku:"+D),U.oneAl("gpu:"+D)},B.iste(N.dokular[0]),B.iste(N.dokular[1]);let O=Object.values(X),J=new se,le=xp(),ne=new rt,ye=new rt(16777215),be=new Float64Array(4),ge=0,Ee=0,we=0,Ne=1,He=1,Ae=0,Te=!1,Ie=1,Ze=-1/0,Ve=0,nt="",St=-1,xt=-1,Q,Oe=-1/0,at,ut=!1,Ce=!1,ot={isin:u,ray:null,nx:0,ny:0,surukleX:0,surukleY:0,hareket:1},Ue=yp({anaPozu:oe,doku:B,dil:i,degisti:t,beklet:U.ekle,anaEv:D=>l.siralar()[D]?.ev,beklemeSaati:()=>performance.now()/1e3}),Xe=0,W=null,T;function oe(){if(ut)return l.cikti;let{ad:D,hedef:w,m:Y,t:$,bekleme:j,acilis:ae,tau:fe,etkilesimDt:Re,aninda:ce,yaw:ve,pitch:Me,yenileme:xe}=at;if(l.hesapla(D,w,Y,$,Re,j,fe,ae,Te&&(D!=="pano"||ot.diri===1)?u:null,Ie,ve+d.x,Me+d.y,ot.hareket,ce),xe<1)for(let ke=0;ke<l.cikti.length;ke+=Z.adim)for(let qe=0;qe<3;qe++)l.cikti[ke+Z.s+qe]*=xe;return ut=!0,l.cikti}function Se(){let D=N.dunya,w=D.golge;r.toneMappingExposure=D.pozlama,a.environmentIntensity=D.ortam,p.position.fromArray(D.ana),g.position.fromArray(D.kenar),p.intensity=D.anaGuc,g.intensity=D.kenarGuc,S.intensity=D.yarimkure,p.shadow.radius=w.yayilma,p.shadow.bias=w.bias,p.shadow.normalBias=w.normalBias;let Y=p.shadow.camera;Y.left=Y.bottom=-w.yariAlan,Y.right=Y.top=w.yariAlan,Y.far=w.uzak,Y.updateProjectionMatrix(),A.kavisGolge.value.set(...w.disk,...w.opaklik),A.kavisMenzil.value.set(-w.derinlik[1],-w.derinlik[0],1/(2*w.yariAlan)),A.kavisOrnek.value=w.ornek,_.parcaAyar.value.set(N.parca.pah,N.telefon.bindirme),_.ekranAyar.value.set(N.parca.ekranYayinik,N.telefon.dokuKeskinlik,N.telefon.cam)}function _e(D,w,Y,$=w){let j=N.kalite;ge||(He=De(Math.max(j.bas,Y),j.min,j.max)),ge=Math.max(1,D),Ee=Math.max(1,w),we=Math.max(Ee,$),Q=null,Ne=ge/Ee,l.olc(Ne),Ue.olc(Ne,Ee),o.fov=N.dunya.fov,Ae=N.dunya.gorunenYukseklik/(2*Math.tan(Math.PI*o.fov/360)),o.near=N.dunya.yakin,o.far=N.dunya.uzak,Xv(o,ge,Ee,we),f.copy(o.projectionMatrix);let ae=Ne<N.darOran?N.dunya.golge.mobilHarita:N.dunya.golge.harita;p.shadow.mapSize.x!==ae&&(p.shadow.mapSize.setScalar(ae),p.shadow.map?.dispose(),p.shadow.map=null),k&&r.setDrawingBufferSize(ge,we,He),nt=""}function te(){if(nt="",l.olc(Ne,!0),Se(),!!k){y.dispose(),y=wp(r),a.environment=y.texture,M.geometry.dispose(),M.geometry=Mp();for(let D of v.children)D.geometry.dispose(),D.material.dispose();a.remove(v),v=bp(),a.add(v)}}function de(D,w,Y,$){h.set(D/ge*2-1,1-w/we*2),Te=Y,Ie=$||Ie}function ie(){let[D,w]=Ta(Ne<N.darOran),Y=l.pano,$=N.pano.adim,j=D*$/2,ae=w*$/2;be[0]=be[1]=1/0,be[2]=be[3]=-1/0;for(let fe=0;fe<4;fe++){J.set(fe&1?j:-j,fe&2?ae:-ae,0).multiplyScalar(Y.s).applyQuaternion(Y.q).add(Y.konum).project(o);let Re=(J.x+1)*ge/2,ce=(1-J.y)*we/2;be[0]=Math.min(be[0],Re),be[1]=Math.min(be[1],ce),be[2]=Math.max(be[2],Re),be[3]=Math.max(be[3],ce)}return be}function re(D){let w=p.shadow.matrix.elements,Y=N.dunya.golge.pay/(2*N.dunya.golge.yariAlan),$=1/0,j=1/0,ae=-1/0,fe=-1/0,Re=(ce,ve,Me)=>{let xe=w[0]*ce+w[4]*ve+w[8]*Me+w[12],ke=w[1]*ce+w[5]*ve+w[9]*Me+w[13];xe<$&&($=xe),xe>ae&&(ae=xe),ke<j&&(j=ke),ke>fe&&(fe=ke)};for(let ce=0;ce<D.length;ce+=Z.adim)Re(D[ce],D[ce+1],D[ce+2]);if(v.visible){let{x:ce,y:ve,z:Me}=v.position,[xe,ke]=N.vazo.uc.golgePay;Re(ce,ve+ke,Me),Re(ce-xe,ve,Me),Re(ce+xe,ve,Me)}A.golgeKutu.value.set($-Y,j-Y,ae+Y,fe+Y)}function pe(D){let{ad:w,m:Y,t:$,dt:j,palet:ae,yaw:fe,pitch:Re,azHareket:ce,acilis:ve,etkilesimDt:Me,aninda:xe,one:ke=0}=D;if(!k)return;let qe=le.olc(j,He);He!==qe&&(He=qe,r.setDrawingBufferSize(ge,we,He)),L+=Me,B.zaman(L,_.dokuHazir.value),at=D,ut=!1;let dt=ce?N.isaretci.azHareket:1,zt=N.dunya,Nt=xe?1:1-Math.exp(-Me/zt.kameraSure),bt=zt.kameraSiniri*dt,Ct=N.isaretci.yat,Ke=Te?De(h.x,-1,1):0,st=Te?De(h.y,-1,1):0;c.x=Pe(c.x,Ke*bt,Nt),c.y=Pe(c.y,st*bt,Nt),d.x=Pe(d.x,Ke*Ct[0]*dt,Nt),d.y=Pe(d.y,st*Ct[1]*dt,Nt);let Jt=Ne<N.darOran?M.position.y*zt.darGoz:0,tn=1-ke;Yv(o,f,m,c.x*tn,c.y*tn,Ae,Jt*tn),ke&&!Q&&(Q={panel:Zu("panel",ge,Ee,we,Ae),ekran:Zu("ekran",ge,Ee,we,Ae)}),ot.one=ke,ot.tamlar=Q,b.opacity=Math.max(0,1-ke/N.donusum.one.golge),M.visible=b.opacity>0,Te&&u.setFromCamera(h,o),ot.ray=Te?u.ray:null,ot.nx=Ke,ot.ny=st,ot.diri=x(L,Te,h.x,h.y),ot.surukleX=fe,ot.surukleY=Re,ot.hareket=dt,(w==="hali"||D.hedef==="hali"&&Y>N.iplik.dinlenme)&&(B.iste(N.dokular[2]),B.oneAl(N.dokular[2])),w==="telefon"&&!Ce&&(B.oneAl(N.dokular[1]),B.oneAl(N.dokular[0]));let fn=Ue.kare(L,Me,ot),Gt=Ue.kip()==="vitrin",Pt=Gt?Ue.isik():null;if(K.visible=!!Pt,Pt&&(K.position.copy(Pt.yer),K.quaternion.copy(o.quaternion),K.scale.setScalar(Pt.r*2),K.material.uniforms.guc.value=Pt.guc*N.nesne.ampul.guc),ke&&(Xe=0),Gt&&Xe){W??=L;let Bn=De((L-W)/Xe);Bn===1?Xe=0:(T??=Cr(fn).reverse(),fn=l.seritten(fn,T,Bn,$))}Gt&&!Ce&&(Oe=L,Ve=v.position.y);let ln=Ue.zemin()-zt.kavis.y;M.position.y=Pe(M.position.y,ln,xe?1:-Math.expm1(-Me/N.donusum.zeminSure));let At=N.vazo.uc,On=N.iplik,oi=l.yol.yol;v.scale.setScalar(Ne<N.darOran?At.darOlcek:1),Gt?(v.visible=v.visible&&L-Oe<N.donusum.ucSure,v.visible&&(v.position.y=Ve+Qe(0,N.donusum.ucSure,L-Oe)*At.kaybolma)):w==="telefon"&&Y>On.dinlenme+On.salinim&&Y<1&&ve===1?(v.position.fromArray(oi.tablo,oi.tablo.length-3),Ve=v.position.y,v.position.y+=(1-Qe(On.dinlenme,At.giris,Y))*At.kaybolma,Ze=$,v.visible=!0):w==="vazo"&&$>=Ze&&$-Ze<At.cikis?(v.position.y=Ve+Qe(0,At.cikis,$-Ze)*At.kaybolma,v.visible=!0):v.visible=!1;let gs=!z;if(gs){v.visible=!0,v.position.set(0,At.isinY,0);for(let Bn of v.children)Bn.frustumCulled=!1}let ys=Gt||Ce||nt!==w||St!==Y||xt!==ve;if(Ce=Gt,_p(fn,V.instanceMatrix.array,E,ys),re(fn),V.instanceMatrix.needsUpdate=!0,ys){nt=w,St=Y,xt=ve;for(let Bn=0;Bn<O.length;Bn++)O[Bn].needsUpdate=!0}b.color.fromArray(ae[2]),g.color.copy(ne.fromArray(ae[1])).lerp(ye,1-zt.kenarTon);try{r.render(a,o)}finally{if(gs){v.visible=!1;for(let Bn of v.children)Bn.frustumCulled=!0}}z=!0}return n.addEventListener("webglcontextlost",D=>{D.preventDefault(),k=!1,e(!1)}),n.addEventListener("webglcontextrestored",()=>{try{k=!0,te(),_e(ge,Ee,He,we),e(!0)}catch(D){k=!1,e(!1),console.error("WebGL ba\u011Flam\u0131 yeniden kurulamad\u0131.",D)}}),Se(),r.compile(a,o),{boyut:_e,yenile:te,isaretci:de,ciz:pe,panoKutusu:ie,panoYeri:l.panoYeri,telefonYeri:l.telefonYeri,yaz:l.yaz,vitrin:Ue.arayuz,acilis(D){Xe=D,W=null,T=null},isin(D){for(let w of N.dokular)B.iste(w);Ue.arayuz.hazirla(D,!1)},deneme:Ue.aninda,kaliteSifirla:le.sifirla,carkTik:()=>Ue.cevir(N.nesne.cark.tik),carkSurukle:D=>Ue.cevir(D*N.nesne.cark.surukleme),telefonHazir:()=>B.hazir(1)&&B.hazir(2),ustunde:()=>!k||!z||!Te?!1:(u.setFromCamera(h,o),Ue.kip()==="vitrin"?Ue.ustunde(u.ray):l.ustunde(u)),nesnede:()=>k&&(Ue.kip()==="vitrin"?Te&&Ue.ustunde(u.ray):l.nesnede()),durum:()=>({ortalamaKareMs:le.ortalama(),pikselOrani:He,cagri:r.info.render.calls,ucgen:r.info.render.triangles,dokuSayisi:B.adet(),hazir:k})}}function ct(n,e){let t=n.querySelector(e);if(!t)throw new Error(`Sayfada gerekli \xF6\u011Fe bulunamad\u0131: ${e}`);return t}var hn=N.sayfa,n1=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function i1(n,e,t){let i=Math.floor(n),s=n-i,r=hn.otur;if(t(i)&&i+1<e)return s<=hn.zamanli.oturBas||s>=1-hn.zamanli.giris?null:i+1+hn.dinlenmeBas;let a=t(i);return s<=(a?hn.zamanli.cikis:r.bas)||s>=r.son?null:s<r.esik?i+hn.dinlenmeSon:Math.min(i+1+hn.dinlenmeSon,e)}function ec(n,e,{odak:t=()=>!1,zamanli:i=()=>!1}={}){let s=[...n.querySelectorAll("[data-sahne]")];if(!s.length)throw new Error("Sayfada data-sahne ile i\u015Faretlenmi\u015F b\xF6l\xFCm bulunamad\u0131.");let r=s.map(z=>ct(z,".kap")),a=r.length-1,o=ka(),l=new AbortController,{signal:c}=l,{lenis:h}=e,d,u=-1,f=null,m,x,p,g=!1,S=!1,b=!0,M=(z,L)=>window.addEventListener(z,L,{signal:c,passive:!0,capture:!0});function A(){d=Jf(s.map(z=>z.offsetTop),s.map(z=>z.offsetHeight),r[0].offsetHeight,i)}function v(){return f??$f(h.scroll,d,h.limit)}let y=z=>(i(z-1)?hn.zamanli:hn.metin).giris,_=z=>(i(z)?hn.zamanli:hn.metin).cikis;function F(z,L){let{tampon:U}=hn.metin,P=Math.round(z),I=u>=0&&z>=u-y(u)-U&&z<=u+_(u)+U?u:z>=P-y(P)&&z<=P+_(P)?P:-1;I===u&&!L||(r[u]?.classList.remove("etkin","metin-oturdu"),u=I,!(u<0)&&(r[u].classList.toggle("metin-oturdu",L),r[u].classList.add("etkin")))}function C(){clearTimeout(p),g&&(g=!1,h.reset())}function X(){if(!e.canli||e.gecis||S||h.isTouching||e.surukleniyor)return;let z=hn.otur,L=i1(v(),a,i);if(L===null)return;let U=Vu(L,d,h.limit);g=!0,h.scrollTo(U,{lerp:0,duration:De(Math.abs(U-h.scroll)/z.hiz,...z.sure),easing:n1,onComplete:()=>{g=!1}})}function E(){!e.canli||e.gecis||g||S||(clearTimeout(p),p=setTimeout(X,hn.otur.bekleme))}function q(z,L=!0,U){C(),z=De(z,0,a);let P=Vu(z,d,h.limit);if(!L){f=null,h.scrollTo(P,U&&{onComplete:U});return}m=P,e.kaydir(P),f=o.deger=z,o.hiz=0,e.yenidenCiz()}let G=h.on("scroll",()=>{let z=h.scroll;f!==null&&Math.abs(z-m)>hn.sonTolerans&&(f=null),z!==x&&(x=z,E())});for(let z of["wheel","touchstart","touchmove","pointerdown"])M(z,C);for(let z of["touchend","touchcancel","pointerup","pointercancel"])M(z,E);M("keydown",z=>{["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"," ","PageUp","PageDown","Home","End"].includes(z.key)&&C()}),n.addEventListener("focusin",z=>{if(!e.canli||e.gecis||!z.target.matches?.("a,button,textarea,input"))return;let L=r.indexOf(z.target.closest(".kap"));L>=0&&(L!==u||t(z.target))&&q(L===a?a:L+hn.dinlenmeSon)},{signal:c});function V(z,L=!1){let U=v();return L||b?(o.deger=U,o.hiz=0,b=!1):Ra(o,U,hn.yay,z),De(o.deger,0,a)}function K(z,L=h.scroll){let U=d[z];return U?De((L-U.bekleme)/(U.bas-U.bekleme)):0}function k(z,L){let U=d[z];return Pe(U.bekleme,U.bas,L)}return{kaplar:r,olc:A,kare:V,metin:F,git:q,ilerleme:K,yeri:k,konum:v,oturmayiKes:C,kilitle(z){S=z,z&&C()},sil(){l.abort(),G(),C()}}}function tc(n,e){n.classList.add("metin-giris"),e!=null&&n.style.setProperty("--gecikme",e+"ms")}var{listeBolum:La,hizmetBolum:ju,otur:nc,zamanli:Ep,renkler:s1,dinlenmeBas:Tp,dinlenmeSon:r1}=N.sayfa,ic=La-1,a1=N.sahneler.length-1;function eh(n){return n<ic+nc.esik?"ana":n<La+nc.esik?"liste":n<ju+nc.esik?"hizmet":"son"}var Cp=n=>n>=ic&&n<=ju,kp=n=>n>=La-Ep.giris&&n<=La+Ep.cikis,Rr=n=>n<=ic?n:n<La+nc.esik?ic:a1;function th({oran:n,boy:e}){let t=Yn(n,e,N.secki.genis),{dar:i}=N.secki;return n<N.darOran?Zl(t,e*(1-i.alt)-i.boy,e,t.zemin):t}function nh({oran:n,boy:e}){if(n<N.darOran)return Yn(n,e);let{h:t,y:i,zemin:s}=N.hizmet.genis,{w:r,x:a}=Pa(N.hizmet.genis,N.dunya.gorunenYukseklik*n/2);return{w:r,h:t,x:-a,y:i,zemin:s}}var Qu=Object.keys(N.hizmet.renkler);function o1(n){let e=De((n-ju-Tp)/(r1-Tp));return Qu[Math.min(Qu.length-1,Math.floor(e*Qu.length))]}function sc(n,e,t){let i=eh(n),s=Rr(n);if(i==="liste"){let{dil:r}=t,a=gn(r),o=a[Ji(e,r)]??a[Ji(N.secki.ilkIs,r)];return{m:s,nesne:o.nesne,kutu:th(t),renk:o.renk}}if(i==="hizmet"){let r=o1(n);return{m:s,nesne:r,kutu:nh(t),renk:N.hizmet.renkler[r]}}return{m:s,nesne:N.sahneler[Math.floor(s)],renk:s1[Math.round(s)]}}function rc(n,e,{easing:t,opakligiOlc:i=!1}){let s;function r(){s&&(s.onfinish=null,s.cancel(),s=null)}function a(o,l=!1){let c=s||i?getComputedStyle(n).opacity:1;if(r(),l){o();return}let{kunyeCikis:h,kunyeGiris:d}=N.liste,u=s=n.animate([{opacity:c},{opacity:0}],{duration:h*e.hareket,easing:t,fill:"forwards"});u.onfinish=()=>{s===u&&(o(),r(),s=n.animate([{opacity:0},{opacity:1}],{duration:d*e.hareket,easing:t}))}}return{degistir:a,sil:r}}var Fa=n=>n.isScrolling==="smooth"?n.targetScroll:n.scroll;function ac(n){let e=N.liste.nesne,t=-1,i=-1,s=0,r=0;function a(l){clearTimeout(s),s=0,t=i=l}function o(l,c){a(l),n(l,c)}return{iste(l){if(l===i)return;let c=performance.now();s||(r=c),clearTimeout(s),s=0,i=l,l!==t&&(s=setTimeout(o,Math.max(0,Math.min(e.bekle,r+e.enCok-c)),l))},uygula:o,isaretle:a,sil(){a(-1)}}}var{listeBolum:Na,hizmetBolum:ih,renkler:Rp}=N.sayfa,Ip=N.gecis,l1=(n,e)=>Math.min(e-1,Math.floor(n*e));function Pp(n,e,t,i){let s=new AbortController,{signal:r}=s,a=ct(n,".secki"),o=ct(n,".hizmetler"),l=[...a.querySelectorAll(".adlar a")],c=[...o.querySelectorAll(".hizmet")];if(!l.length||!c.length)throw new Error("Ana sayfada k\u0131sa liste veya hizmet gruplar\u0131 bo\u015F.");let h=gn(e.dil),d=l.map(I=>{let H=I.getAttribute("href"),B=h[H];if(!B)throw new Error("K\u0131sa listedeki i\u015Fin adresi bulunamad\u0131: "+H);return{...B,tur:ct(I,".tur").textContent,kisa:ct(I,".kisa").textContent}});for(let I of c){if(!N.hizmet.renkler[I.dataset.nesne])throw new Error("Hizmetin nesnesi tan\u0131ms\u0131z: "+I.dataset.nesne);[...I.querySelectorAll("li")].forEach((H,B)=>H.style.setProperty("--sira",B))}let u=ct(a,".kunye"),f=ct(u,".kunye-tur"),m=ct(u,".kunye-kisa"),x=rc(u,e,{opakligiOlc:!0}),p=null,g=-1,S=-1,b=null,M,A,v,y=()=>(e.dar?Ip.darNesne:Ip.nesne)*e.hareket,_=()=>!e.gecis&&!e.deneme,F=(I,H,B)=>l1(t.ilerleme(I,B),H),C=()=>b??F(Na,l.length,Fa(e.lenis)),X=()=>F(ih,c.length,Fa(e.lenis)),E=I=>l.findIndex(H=>H.dataset.slug===I);function q(I){l[g]?.classList.remove("etkin-ad"),g=I,l[I].classList.add("etkin-ad")}let G=(I,H)=>ac((B,{aninda:O=!1,anaAd:J=null,kes:le=!1}={})=>{if(!_())return;let{nesne:ne,renk:ye}=I[B],be=N.liste.nesne,ge=O?0:(e.dar?be.darSure:be.sure)*e.hareket,Ee=()=>e.rengeGit(ye,ge);e.vitrin?e.vitrin.goster({ad:ne,kutu:H(e)},{sure:ge/1e3,anaAd:J,sirali:!O&&!le,basla:Ee}):Ee(),e.vitrin?.hazirla([I[B-1],I[B+1]].filter(Boolean).map(we=>we.nesne))}),V=G(d,th),K=G(c.map(I=>({nesne:I.dataset.nesne,renk:N.hizmet.renkler[I.dataset.nesne]})),nh);function k(I){if(I===g)return;let H=d[I];q(I),x.degistir(()=>{f.textContent=H.tur,m.textContent=H.kisa}),e.kaydet()}function z(I,H=!1){I!==S&&(H||n.style.setProperty("--bolge-bekle","0ms"),c[S]?.classList.remove("etkin-hizmet"),S=I,c[I].classList.add("etkin-hizmet"))}function L(I,H,B,O){let J=()=>e.rengeGit(H,I);e.vitrin?e.vitrin.ana({sure:I/1e3,sirali:B,basla:J,ad:O}):J()}function U(I){_()&&(p==="liste"&&V.uygula(g,I),p==="hizmet"&&K.uygula(S,I))}function P(I,H){let B=p,O=B===null;p=I,n.style.setProperty("--bolge-bekle",H||O?"0ms":N.sayfa.zamanli.bekle*e.hareket+"ms");let J=H||O?0:y();if(I==="son"&&i(),I!=="hizmet"&&K.sil(),I==="liste"){k(b??F(Na,l.length)),V.uygula(C(),{aninda:H||O,anaAd:B==="ana"?"hali":null});return}if(V.sil(),I==="hizmet"){z(F(ih,c.length),!0),K.uygula(X(),{aninda:H||O});return}!_()||O&&I==="ana"||L(J,I==="ana"?Rp[Na-1]:Rp.at(-1),J>0,I==="son"?"pano":"hali")}return n.addEventListener("pointermove",I=>{if(I.pointerType==="touch"||p!=="liste"||e.gecis||I.clientX===A&&I.clientY===v)return;A=I.clientX,v=I.clientY;let H=l.indexOf(I.target.closest(".secki .adlar a"));H>=0&&(b=H,k(H),V.iste(H))},{signal:r,passive:!0}),n.addEventListener("focusin",I=>{let H=l.indexOf(I.target);H<0||e.gecis||!I.target.matches(":focus-visible")||e.kaydir(t.yeri(Na,(H+.5)/l.length))},{signal:r}),{kare(I,H){let B=e.lenis.scroll;B!==M&&(M!==void 0&&_()&&(b=null),M=B),I!==p?P(I,H):I==="liste"?(k(b??F(Na,l.length)),H?V.uygula(C(),{aninda:H}):V.iste(C())):I==="hizmet"&&(z(F(ih,c.length)),H?K.uygula(X(),{aninda:H}):K.iste(X()))},get bolge(){return p},get secilen(){return l[g]},olc(){U({aninda:!0})},geriDon(I,H){p==="ana"||p==="son"?L(y(),I,!1,H):U({kes:!0})},etkin(I){let H=E(I);return H<0?!1:(b=H,k(H),V.uygula(H),!0)},isaretle(I){let H=E(I);H<0||p!=="liste"||(b=H,q(H),V.isaretle(H))},sil(){s.abort(),V.sil(),K.sil(),x.sil()}}}var Vt=N.sayfa,Dp="";function c1(n){return n.toWellFormed?.()??n.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,e=>e.length===1?"\uFFFD":e)}function u1(n,e){let{mobil:[,t,,i],darYer:s}=N.telefon,r=Math.min(i,(n-e-s.ust[1]-s.alt[1])/(s.ust[0]+s.alt[0]));return{s:r/i,y:De(t,e+s.alt[1]+s.alt[0]*r,n-s.ust[1]-s.ust[0]*r)-t}}function oc(n,e,t,i,s,r,a){let o=Math.floor(e),l=Qf(e,t),c=r||a||s?1/0:i,[h,d,u]=N.telefon.kodDalga;n.ad=N.sahneler[o],n.hedef=N.sahneler[o+1]??null,n.m=o===0&&e<Vt.otur.bas&&Number.isFinite(c)?l*Qe(Vt.acilis,h+d+u,c):l,n.bekleme=De((e-Vt.dinlenmeBas)/(Vt.dinlenmeSon-Vt.dinlenmeBas)),n.acilis=r||a||s?1:De(i/Vt.acilis),n.tau=c,n.yenileme=r&&!s?Qe(0,Vt.yenileme,i):1}function Lp(n,e){let t=document.documentElement,i=ct(n,".iletisim"),s=ct(i,"#is"),r=ct(i,".whatsapp"),a=ct(i,"button"),o=r.href,l=ct(n,".pano-yuva"),c=ct(n,"h1"),h=ct(n,".acilis-alt .giris"),d=new AbortController,{signal:u}=d,f=new Float64Array(4).fill(1/0),m=["left","top","width","height"],x=ec(n,e,{odak:G=>G===s&&!g,zamanli:Cp}),p=jf(),g=!1,S=0,b=0,M=!0,A=!1,v=!1,y=performance.now(),_=Pp(n,e,x,C);for(let G of x.kaplar)for(let V of G.querySelectorAll(".kopya p, .portly > a, .baglar, .kapanis-alt p, .soz"))tc(V,V.classList.contains("baglar")?Vt.metin.baglar:V.classList.contains("ipucu")?Vt.metin.ipucu:null);function F(G){let V=_.bolge==="son"&&G>=Vt.sonBolum-1+N.pano.tamam&&e.vitrin?.durum().kip==="ana";if(V!==g&&(g=V,t.classList.toggle("pano-hazir",V)),!V)return;let K=e.motor.panoKutusu(),k=K[0],z=K[1],L=K[2]-k,U=K[3]-z;for(let P=0;P<4;P++){let I=P===0?k:P===1?z:P===2?L:U;Math.abs(f[P]-I)<.25||(f[P]=I,s.style[m[P]]=I+"px")}}function C(G=!0){/[\r\n]/.test(s.value)&&(s.value=s.value.replace(/[\r\n]+/g," ")),Dp=s.value;let V=s.value.trim();r.textContent=Ps(V?"WhatsApp\u2019tan g\xF6nderin":"WhatsApp\u2019tan yaz\u0131n",e.dil),r.href=V?o+"?text="+encodeURIComponent(c1(V)):o,_.bolge==="son"&&e.motor?.yaz(V,document.activeElement===s),G&&e.yenidenCiz()}s.addEventListener("input",C,{signal:u}),s.addEventListener("focus",C,{signal:u}),s.addEventListener("blur",C,{signal:u}),s.addEventListener("keydown",G=>{G.key!=="Enter"||G.isComposing||(G.preventDefault(),G.shiftKey||i.requestSubmit())},{signal:u}),i.addEventListener("submit",G=>{G.preventDefault(),C();let V=window.open("about:blank","_blank");V?(V.opener=null,V.location.replace(r.href)):location.assign(r.href)},{signal:u}),a.hidden=!0,r.hidden=!1,s.value=Dp,C(!1);function X(){let G=Vt.renkAdim,V=Rr(S),K=Math.floor(V),k=Math.min(p.length-1,K*G+Math.round(De((V-K-Vt.dinlenmeSon)/(1-Vt.dinlenmeSon))*G));return p[k]}function E(G){S=x.kare(G.etkilesimDt,G.aninda||M),M&&(A=e.lenis.scroll>Vt.yenilemeEsigi||e.gecis,M=!1),!A&&e.lenis.scroll>Vt.yenilemeEsigi&&(v=!0),(b||A||e.motor?.telefonHazir()||performance.now()-y>=1e3*Vt.dokuBekle)&&(!b&&!A&&(b=Vt.acilisBas),b+=G.etkilesimDt*(v&&b<Vt.acilis?Vt.acilisHiz:1)),_.kare(eh(S),G.aninda),oc(G,Rr(S),G.t,b,G.aninda,A,v),e.canli&&!e.deneme&&e.metinAcik&&x.metin(S,G.aninda),!e.gecis&&!e.deneme&&_.bolge==="ana"&&e.renk(X())}function q(G=!1){if(x.olc(),!e.canli||!e.motor)return;G&&_.olc();let V=l.getBoundingClientRect();if(!V.width||!V.height)return;let K=N.dunya.gorunenYukseklik/e.boy,k=e.boy/2;e.dar&&e.motor.telefonYeri(u1((k-c.offsetTop-c.offsetHeight)*K,(k-h.offsetTop)*K)),e.motor.panoYeri({w:V.width*K,h:V.height*K,x:(V.left+V.width/2-e.en/2)*K,y:(e.boy/2-V.top-V.height/2)*K})}return{...x,olc:q,kare:E,sonKare(){e.canli&&!e.deneme&&F(S)},acilisBitti:()=>b>=Vt.acilis,durum:()=>({M:S,sahne:N.sahneler[Math.floor(Rr(S))],bolge:_.bolge,etkin:_.secilen?.dataset.slug}),slug:()=>_.bolge==="liste"?_.secilen?.dataset.slug:null,adres:()=>_.bolge==="liste"?_.secilen?.href:null,etkin:_.etkin,isaretle:_.isaretle,geriDon(){let G=Rr(S),V=G%1<=Vt.metin.cikis?N.sahneler[Math.floor(G)]:null;_.geriDon(X().css,V)},git(G,V=!0,K){V&&(b=Math.max(b,Vt.acilis,N.telefon.kodDalga.reduce((k,z)=>k+z,0))),x.git(G,V,K)},yaz(G){s.value=String(G).slice(0,s.maxLength),C()},sil(){x.sil(),d.abort(),_.sil(),e.motor?.yaz("",!1),t.classList.remove("pano-hazir")}}}var Wt=N.liste,Np=(n,e)=>e?Wt.darKilavuz[0]*n:Math.max(Wt.kilavuz[0]*n,Wt.ilkSatir),Up=(n,e,t)=>(e?Wt.darKilavuz:Wt.kilavuz)[1]*n+t-n,h1=(n,e,t=n)=>[Np(n,e),Up(n,e,t)],d1=(n,e,t,i,s=t)=>Pe(Np(t,i),Up(t,i,s),e?De(n/e):0);function Fp(n,e,t,i,s,r=-1/0,a=i){let o=e+d1(e,t,i,s,a),l=0;for(let c=1;c<n.length&&!(c===n.length-1&&o<r);c++)Math.abs(n[c]-o)<Math.abs(n[l]-o)&&(l=c);return l}function lc(n,e,t){return t?De((n/e-Wt.darUst)/(Wt.darKilavuz[0]-Wt.darUst)):De(Math.min((n-Wt.kenar.ust)/(e*Wt.kenar.solma),(e-n)/(e*Wt.kenar.alt)))}function zp(n,e,t,i,s){let[r,a]=h1(t,i,s);return Math.max(0,Math.min(e,(n-r)/(1+(a-r)/Math.max(e,1))))}function Op(n,e){let t=n.getBoundingClientRect().top,i=[...n.querySelectorAll(".adlar a[data-slug]")],s=Math.max(0,n.offsetHeight-e),r=i.map(o=>{let l=ct(o,".ad").getBoundingClientRect();return{ust:l.top-t,orta:(l.top+l.bottom)/2-t}}),a=n.querySelector(".digerleri")?.getBoundingClientRect();return{ust:t,baglar:i,sinir:s,adlar:r,ortalar:r.map(o=>o.orta),digerUst:(a?.top??-1/0)-t,digerSon:(a?.bottom??-1/0)-t}}function Ua(n,e,{boy:t,dar:i,tam:s}){let{baglar:r,ortalar:a,sinir:o}=Op(n,s);return zp(a[r.findIndex(l=>l.dataset.slug===e)]??a[0],o,t,i,s)}function Bp(n,{ortak:e,veri:t,goster:i,dokulu:s=!0}){let r=new AbortController,{signal:a}=r,o=n.querySelector(".kunye"),l=o&&rc(o,e,{easing:"ease-out"}),c=o&&ct(o,".kunye-tur"),h=o&&ct(o,".kunye-kisa"),d=o&&ct(o,"a"),u=d&&ct(d,"span"),f=n.querySelector(".digerleri"),m,x=-1,p=-1,g=null,S=null,b,M=!1,A,v,y=[],_=[],F,C,X,E;function q(){m=Op(n,e.tam),X=n.querySelector("[data-kenar]")?[...n.querySelectorAll("[data-kenar]")].map(P=>{let{top:I,bottom:H}=P.getBoundingClientRect();return{el:P,ust:I-m.ust,orta:(I+H)/2-m.ust}}):[],E=X.length?n.ownerDocument?.querySelector("header")?.getBoundingClientRect().bottom??Wt.kenar.ust:0,y=[],_=[],F=C=void 0,S=null,M=!1}function G(P){let I=ct(P,".ad").textContent,H=P.dataset.slug==="sizin-isiniz";c.textContent=P.querySelector(".tur")?.textContent??"",h.textContent=ct(P,".kisa").textContent,d.href=P.href,d.dataset.slug=P.dataset.slug,u.textContent=P.dataset.ac??Ps(H?"\u0130\u015Finizi yaz\u0131n":"\u0130\u015Fi a\xE7",e.dil),d.setAttribute("aria-label",P.dataset.acEtiket??(H?u.textContent:Ps("{ad}, i\u015Fi a\xE7",e.dil).replace("{ad}",()=>I)));for(let B of["target","rel"]){let O=P.getAttribute(B);O===null?d.removeAttribute(B):d.setAttribute(B,O)}}let V=ac((P,{aninda:I=!1,kes:H=!1}={})=>{let B=m.baglar[P];!B||e.gecis&&!I||(i(t(B),I?0:(e.dar?Wt.nesne.darSure:Wt.nesne.sure)*e.hareket,H),e.vitrin?.hazirla(m.baglar.slice(Math.max(0,P-1),P+2).filter(O=>O!==B).map(O=>t(O).nesne),s))});function K(P,I=!1){let H=m.baglar[P];!H||x===P&&!I||(m.baglar[x]?.classList.remove("etkin-ad"),x=P,H.classList.add("etkin-ad"),l?.degistir(()=>G(H),I||e.dar),e.kaydet())}function k(P){P!==p&&(clearTimeout(b),p=P,P!==x&&(b=setTimeout(()=>{e.gecis?p=-1:K(P)},Wt.bekleme)))}function z(P){let{boy:I,dar:H}=e,B=Wt.darUst*I;m.baglar.forEach((O,J)=>{let le=Math.round(100*lc(m.ortalar[J]-P,I,H))/100;if(le!==y[J]&&(y[J]=le,O.parentElement.style.setProperty("--kenar",le),O.classList.toggle("sonuk",le===0)),H&&le>0){let ne=Math.max(0,Math.ceil(B+P-m.adlar[J].ust));ne!==_[J]&&(_[J]=ne,O.parentElement.style.setProperty("--ad-kirp",ne+"px"))}});for(let O of X){let{el:J,ust:le,orta:ne}=O,ye=Math.round(100*Math.min(lc(ne-P,I,H),De((I-ne+P)/(I*Wt.kenar.alt))))/100,be=Math.max(0,Math.ceil(Math.max(E,H?B:0)+P-le));ye!==O.kenar&&J.style.setProperty("--kenar",O.kenar=ye),be!==O.kirp&&J.style.setProperty("--ad-kirp",(O.kirp=be)+"px")}if(f){let O=H?Wt.darUst*I:Wt.digerUst,J=Math.max(-Wt.digerSolma*I,Math.round(O+P-m.digerUst));J!==C&&(C=J,f.style.setProperty("--diger-kirp",J+"px"));let le=H?Math.round(100*lc(m.digerSon-P,I,!0))/100:1;le!==F&&(F=le,f.classList.toggle("sonuk",le===0))}}function L(P){if(!m||e.oneAcik||e.gecis&&!e.metinAcik)return;let I=e.lenis.scroll,{boy:H,dar:B,tam:O}=e;if(I===S&&M)return;S!==null&&(g=null),S=I;let J=g??Fp(m.ortalar,I,m.sinir,H,B,m.digerSon,O);!M||P?(clearTimeout(b),p=J,K(J,!0),V.uygula(J,{aninda:!0}),M=!0):(k(J),V.iste(g??Fp(m.ortalar,Fa(e.lenis),m.sinir,H,B,m.digerSon,O))),z(I)}function U(P,I=!1){if(e.gecis||e.oneAcik)return;let H=P.closest(".adlar [data-slug]"),B=m?.baglar.indexOf(H)??-1;if(!(B<0||!I&&H.classList.contains("sonuk"))){if(I){let O=ct(H,".ad").getBoundingClientRect();lc((O.top+O.bottom)/2,e.boy,e.dar)!==1&&e.kaydir(zp(m.ortalar[B],m.sinir,e.boy,e.dar,e.tam)),S=null}g=B,k(B),V.iste(B)}}return n.addEventListener("pointermove",P=>{if(P.pointerType==="touch"||P.clientX===A&&P.clientY===v)return;let I=A!==void 0||P.movementX||P.movementY;A=P.clientX,v=P.clientY,I&&U(P.target)},{signal:a,passive:!0}),n.addEventListener("focusin",P=>{if(e.oneAcik)return;let I=P.target.matches(":focus-visible");if(!e.gecis&&e.dar&&f?.contains(P.target)){if(!I)return;let H=P.target.getBoundingClientRect().top,B=Wt.darKilavuz[0]*e.boy;H<B&&e.kaydir(window.scrollY+H-B)}else U(P.target,I)},{signal:a}),{olc:q,kare:L,yerlestir:()=>z(e.lenis.scroll),geriDon(){x<0||(clearTimeout(b),p=x,S=e.lenis.scroll,M=!0,V.uygula(x,{kes:!0}))},adres:()=>m?.baglar[x]?.href,slug:()=>m?.baglar[x]?.dataset.slug,bag:()=>m?.baglar[x],komsular(){let P=m.baglar,I=P.slice(x+1,x+3);return x>0&&I.push(P[x-1]),I},etkin(P,I=!1,H=!1){if(!m)return!1;let B=m.baglar.findIndex(O=>O.dataset.slug===P);return B<0?!1:(clearTimeout(b),p=g=B,S=null,K(B,I),H?(S=e.lenis.scroll,M=!0,V.isaretle(B)):V.uygula(B,{aninda:I}),!0)},isaretle(P){let I=m?.baglar.findIndex(H=>H.dataset.slug===P)??-1;I<0||(clearTimeout(b),m.baglar[x]?.classList.remove("etkin-ad"),x=p=g=I,V.isaretle(I),m.baglar[I].classList.add("etkin-ad"))},sil(){r.abort(),clearTimeout(b),V.sil(),l?.sil()}}}function Vp(n,e){let t=gn(e.dil);return sh(n,e,i=>{let s=new URL(i.href);return t[s.pathname+s.hash]})}function sh(n,e,t,{dokulu:i=!0,cevir:s=!1}={}){let r=Bp(n,{ortak:e,veri:t,dokulu:i,goster(a,o,l){if(e.gecis||e.deneme)return;let c=h=>e.rengeGit(a.renk,h==null?o:h*1e3);e.vitrin?e.vitrin.goster({ad:a.nesne,kutu:Yn(e.oran,e.boy)},{sure:o/1e3,sirali:o>0&&!l,basla:c,...s&&!l?{cevir:e.hareket}:{}}):c()}});return{...r,kare:a=>r.kare(a.aninda),durum:()=>({etkin:r.slug()})}}var Ir=N.donusum.one;function f1(n,e){let{nesne:t,nesneDar:i,renk:s}=n.dataset;return{nesne:e&&i||t,renk:s.split(" ")}}function za(n,e,t){return e?.y>0&&e.slug&&(e.en!=null&&e.en!==t.en||e.boy!=null&&e.boy!==t.boy)?Ua(n,e.slug,t):e?.y}function p1(n=fetch,e=()=>navigator.connection?.saveData){let t=new Set,i=[],s;async function r(){if(s||e())return;let a=i.shift();if(!a)return;let o=new AbortController;s={dosya:a,iptal:o};try{let l=await n(a,{priority:"low",signal:o.signal});l.ok&&!o.signal.aborted&&(await l.arrayBuffer(),o.signal.aborted||t.add(a))}catch{}finally{s=null,r()}}return{komsular(a){if(!e()){i=[];for(let o of a){let l=/^(panel|ekran):(ornek-.+)$/.exec(o);if(!l)continue;let c=N.doku[l[1]+"Klasoru"]+l[2]+".webp";s?.dosya===c&&!s.iptal.signal.aborted||!t.has(c)&&!i.includes(c)&&i.push(c)}r()}},iptal(){i=[],s?.iptal.abort()}}}function m1(n,e,t=()=>performance.now()){let i="kapali",s=!1,r,a,o,l;function c(u=!1){n(!1,u),s=!1}function h(){return i==="kapali"?!1:(i="kapali",clearTimeout(a),clearTimeout(o),clearTimeout(l),c(),!0)}function d(){i="kapaniyor",r=null,l=setTimeout(c,Ir.kilit,!0)}return{basla(u){return i!=="kapali"?!1:(i="acik",r=t(),s=!0,n(!0),a=setTimeout(e,Ir.git,u),o=setTimeout(d,Ir.don),!0)},etkin:()=>i!=="kapali",kilitli:()=>s,katsayi(){if(i==="kapali")return 0;if(i==="askida")return 1;let u=t();if(i==="acik")return Mi(De((u-r)/Ir.sure));r??=u;let f=u-r;return f>=Ir.kapanis?(h(),0):1-Mi(f/Ir.kapanis)},gizle(){return i==="kapaniyor"?h():(i==="acik"&&(clearTimeout(a),clearTimeout(o),i="askida"),!1)},don(){i==="askida"&&d()},boyut(){(i==="askida"||i==="kapaniyor")&&h()},sifirla:h}}function Hp(n,e){let t=sh(n,e,u=>f1(u,e.dar),{dokulu:!1,cevir:!0}),i=p1(),s=m1(h,u=>location.assign(u)),r=e.dar,a,o,l=!1,c;function h(u,f){u&&(c=document.activeElement),e.oneKilidi(u,f),u||(c?.isConnected&&document.activeElement===document.body&&c.focus({preventScroll:!0}),c=null)}function d(u=!1){return l=!0,i.iptal(),a=null,u?s.gizle():s.sifirla()}return{...t,olc(){let u=r!==e.dar,f=t.slug();r=e.dar,t.olc(),u&&s.boyut(),!(!u||!f||!e.canli||e.gecis||s.etkin())&&(e.lenis.scroll>0&&e.kaydir(Ua(n,f,e)),t.etkin(f,!0))},sonKare(){if(l||s.etkin()||e.gecis||document.hidden)return;let u=t.bag();if(!u||u===a&&r===o)return;let f=r?"nesneDar":"nesne";e.vitrin?.oturdu?.(u.dataset[f]??u.dataset.nesne)&&(a=u,o=r,i.komsular(t.komsular().map(m=>m.dataset[f]??m.dataset.nesne)))},oneGel(u,f){let m=t.bag();if(!e.canli||e.gecis||e.deneme||s.etkin()||document.hidden||!m||u!==m.dataset.slug||f.origin!==location.origin||!/^\/(ornek\/[^/]|whatsapp-siparis\/$|docs-assistant\/)/.test(f.pathname))return!1;let x=r&&m.dataset.nesneDar||m.dataset.nesne;return e.vitrin?.oneHazir(x)?(i.iptal(),a=null,e.vitrin.oneBaslat(),s.basla(f.href)):!1},oneAcik:s.kilitli,one:s.katsayi,ayril:d,don(){l=!1,s.don()},geriYukle(u){let f=za(n,u,e);f!=null&&e.kaydir(f),u?.slug&&t.etkin(u.slug,!0)},sil(){d(),t.sil()}}}function cc(n,e,t){let i=N.isSayfasi;if(n<N.darOran)return{...Yn(n,e),...i.darBoy.find(([l])=>e<=l)?.[1]};let s=e>i.kadrajBoy?i.kadraj[t]??i.genis:i.genis,r=N.dunya.gorunenYukseklik,a=s.y-s.h/2,o=Math.min(s.y+s.h/2,r*(.5-N.liste.menu/e));return{...Pa(s,r*n/2),h:o-a,y:(o+a)/2,zemin:s.zemin}}function Gp(n,e){let t=ec(n,e),{dil:i}=e,s=gn(i),r=s[Ji(n.dataset.slug,i)],a=s[r.siradaki],o=bi(r.renk),l=bi(a.renk),{metin:c,dinlenmeSon:h}=N.sayfa,[d,u]=N.donusum.ikili,f,m,x,p,g=0,S=-1,b=n.querySelector(".is-maddeler")??ct(n,".is-ozellik > p"),M=[...n.querySelectorAll(".is-ad")].map(y=>[...y.querySelectorAll(".kelime")]);for(let y of t.kaplar)[...y.querySelectorAll("[data-giris]")].forEach((_,F)=>tc(_,F*c.satirAra));function A(){t.olc(),f=cc(e.oran,e.boy),m={ad:r.nesne,kutu:cc(e.oran,e.boy,r.slug)},x={ad:(e.dar?r.ekranDar:r.ekran)||r.nesne,kutu:e.dar?Zl(f,b.offsetTop,e.boy):f},p={ad:a.nesne,kutu:f};let y=M.map(_=>_.map(F=>F.offsetTop));M.forEach((_,F)=>{let C=[...new Set(y[F])];_.forEach((X,E)=>X.style.setProperty("--sira",C.indexOf(y[F][E])))})}function v(y){if(g=t.kare(y.etkilesimDt,y.aninda),!e.deneme&&e.metinAcik&&e.canli&&t.metin(g,y.aninda),e.gecis||e.deneme){S=-1;return}let _=Math.min(1,Math.floor(g)),F=De((g-_-h)/(1-h));e.vitrin?.ikili(_?x:m,_?p:x,F);let C=_?De((F-d)/(u-d)):0,X=Math.round(C*N.sayfa.renkAdim);X!==S&&(S=X,e.renk(Is(o,l,X/N.sayfa.renkAdim)))}return{...t,olc:A,kare:v,durum:()=>({M:g,sahne:g<.5?"nesne":g<1.5?"ekran":"siradaki"}),adres:()=>g>=2-c.giris?r.siradaki:null}}var Zt=N.gecis;function Kp(n,e){let t=n.state;!!t?.webglsiz!==e&&n.replaceState({...t,webglsiz:e},"")}function Hi(n,e=gn()){let t=n.pathname+n.hash;return Object.hasOwn(e,t)?t:n.pathname}function g1(n,e,t){return n.origin===e.origin&&n.pathname===e.pathname&&n.search===e.search&&n.hash!==e.hash&&Hi(n,t)===Hi(e,t)}function uc(n,e){return n.pathname===ci[e].ornekler&&!!n.hash&&n.hash!=="#icerik"}function ah(n,e){return n&&!e.defaultPrevented&&(e.button==null||e.button===0)&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey&&!n.hasAttribute("target")&&!n.hasAttribute("download")}function Zp(n,e,t){if(!ah(n,e))return null;let i=new URL(n.href,t);return i.origin===new URL(t).origin&&!i.search?i:null}function y1(n,e,t,i=gn()){let s=Zp(n,e,t);return s&&Object.hasOwn(i,s.pathname+s.hash)?s:null}function Wp(n,e,t,i="tr"){let{iletisimEki:s}=ci[i];if(e===s){let r=n.querySelector(s+" h2");if(r)return r}if(t){for(let r of n.querySelectorAll(".adlar a[data-slug]"))if(r.dataset.slug===t)return r}return ct(n,"h1")}function rh(n){n.matches("a[href]")||(n.tabIndex=-1),n.focus({preventScroll:!0})}function x1(n,e){return{x:e.left-n.left,y:e.top-n.top,sx:e.width/n.width,sy:e.height/n.height}}function _1(n=globalThis){let e;return t=>{e?.();let i=new AbortController,{signal:s}=i,r=[],a,o=new Promise(c=>{a=c});function l(c=!1){if(!s.aborted){e=null,i.abort();for(let h of r)h();try{t(c)}finally{a(c)}}}return e=l,{signal:s,soz:o,bitir:l,sonra(c,h){if(s.aborted)return;let d=n.setTimeout(()=>{s.aborted||c()},h);return r.push(()=>n.clearTimeout(d)),()=>n.clearTimeout(d)}}}}function Xp(n){return n.matches(".kelime")?[n]:[...n.querySelectorAll(".kelime")]}function v1(n,e,t){let i=Xp(n),s=Xp(e);if(!i.length||i.length!==s.length||i.some((h,d)=>h.textContent!==s[d].textContent))return null;let r=i.map((h,d)=>{let u=h.getBoundingClientRect(),f=s[d].getBoundingClientRect(),m=getComputedStyle(h),x=getComputedStyle(s[d]),p=parseFloat(m.fontSize)>parseFloat(x.fontSize)?m:x;return{a:u,b:f,buyuk:p,taban:p===m?u:f}});if(r.some(({a:h,b:d})=>!h.width||!d.width||!h.height||!d.height))return null;let a=h=>Math.sign(Math.round((r[h].a.top-r[0].a.top)/r[0].a.height))!==Math.sign(Math.round((r[h].b.top-r[0].b.top)/r[0].b.height)),o=document.createElement("div");o.className="ucan-ad"+(n.closest(".kadraj-arka")||e.closest(".kadraj-arka")?" arkada":""),o.setAttribute("aria-hidden","true");let l=[];return r.forEach(({a:h,b:d,buyuk:u,taban:f},m)=>{let x=document.createElement("span");x.textContent=i[m].textContent;for(let g of["fontFamily","fontSize","fontWeight","fontStretch","lineHeight","letterSpacing","color"])x.style[g]=u[g];x.style.left=f.left+"px",x.style.top=f.top+"px",x.style.lineHeight=f.height+"px",o.append(x);let p=g=>{let{x:S,y:b,sx:M,sy:A}=x1(f,g);return"translate("+S+"px,"+b+"px) scale("+M+","+A+")"};a(m)&&l.push(x.animate([{opacity:1},{opacity:0,offset:Zt.adSatir[0]},{opacity:0,offset:Zt.adSatir[1]},{opacity:1}],{duration:t,fill:"both"})),l.push(x.animate([{transform:p(h),color:getComputedStyle(i[m]).color},{transform:p(d),color:getComputedStyle(s[m]).color}],{duration:t,easing:Zt.egri,fill:"both"}))}),document.body.append(o),n.classList.add("ucus-gizle"),e.classList.add("ucus-gizle","ucus-oturdu"),{temizle:()=>{for(let h of l)h.cancel();o.remove(),n.classList.remove("ucus-gizle"),e.classList.remove("ucus-gizle")},hedef:e}}function qp(n,e,t=!1){return e?[...n.querySelectorAll('[data-ucus="'+CSS.escape(e)+'"]')].find(i=>{if(!t)return!0;let s=i.getBoundingClientRect();return s.bottom>0&&s.top<innerHeight&&!i.closest(".sonuk,.kap:not(.etkin)")&&getComputedStyle(i).visibility==="visible"})??null:null}function Yp(n,e){let t=document.head.querySelector('meta[name="'+n+'"]');if(e==null){t?.remove();return}t||(t=document.createElement("meta"),t.name=n,document.head.append(t)),t.content=e}var S1=[...["title","description","url","image"].map(n=>`meta[property="og:${n}"]`),...["tr","en","x-default"].map(n=>`link[rel="alternate"][hreflang="${n}"]`),'meta[name="google-site-verification"]','script[type="application/ld+json"]'];function M1(n){for(let e of S1){let t=n.querySelector(e),i=document.head.querySelector(e);t?i?i.replaceWith(document.importNode(t,!0)):document.head.append(document.importNode(t,!0)):i?.remove()}}function Jp(n,e){let t=new Map,i=new Map,s=new AbortController,r=_1(),{signal:a}=s,o=ct(document,"header"),l=document.documentElement,{dil:c="tr"}=n,{ana:h,liste:d,ornekler:u,iletisim:f,iletisimEki:m}=ci[c],x=gn(c),[p]=o.querySelectorAll("a[data-dil-bagi]"),g=ct(document,"#sayfa-duyuru"),S=new URL(location.href),b,M=0,A=0,v,y=!1;function _(K){let k=x[Hi(K,x)]?.oteki;k&&p?.setAttribute("href",k)}function F(K){let k=K.pathname,z=t.get(k);if(z)return t.delete(k),t.set(k,z),z;let L=new AbortController,U={belge:null,soz:null,iptal:L},P=setTimeout(()=>L.abort(new Error("HTML alma s\xFCresi doldu.")),Zt.zamanAsimi);if(U.soz=fetch(k,{signal:L.signal}).then(async I=>{if(!I.ok)throw new Error("HTML al\u0131namad\u0131: "+I.status+" "+k);let H=new DOMParser().parseFromString(await I.text(),"text/html");if(!H.querySelector("main[data-sayfa]"))throw new Error("Sayfa i\xE7eri\u011Fi bulunamad\u0131: "+k);return U.belge=H}).catch(I=>(t.get(k)===U&&t.delete(k),(!L.signal.aborted||L.signal.reason instanceof Error)&&console.warn(I),null)).finally(()=>clearTimeout(P)),t.set(k,U),t.size>Zt.onbellek){let[I,H]=t.entries().next().value;t.delete(I),H!==b?.kayit&&H.iptal.abort()}return U}function C(K=!1){if(!n.canli||b||location.href!==S.href)return;let k=n.lenis.scroll,z=n.sayfa.slug?.()??null,L=n.sayfa.konum?.(),U=S.pathname===u,P=U?n.en:void 0,I=U?n.boy:void 0,H=i.get(M);if(!H||H.y!==k||H.slug!==z||H.m!==L||H.en!==P||H.boy!==I){let O={y:k,slug:z,m:L,sira:M};if(U){O.en=P,O.boy=I;let J=n.sayfa.bag?.()?.dataset;J?.nesne&&(O.nesne=J.nesne,J.nesneDar&&(O.nesneDar=J.nesneDar),O.renk=H?.slug===z&&H.renk||J.renk.split(" "))}else if(S.pathname===d&&z){let J=x[z===x[f].slug?f:Ji(z,c)];J&&(O.nesne=J.nesne,O.renk=J.renk)}i.set(M,O)}if(!K&&v!=null)return;let B=()=>{if(v=null,!n.canli||b||location.href!==S.href)return;let O=i.get(M),J=history.state?.parca;O&&(!J||J.sira!==O.sira||J.y!==O.y||J.slug!==O.slug||J.m!==O.m||J.en!==O.en||J.boy!==O.boy||J.nesne!==O.nesne||J.nesneDar!==O.nesneDar||J.renk?.length!==O.renk?.length||O.renk?.some((le,ne)=>le!==J.renk[ne]))&&history.replaceState({...history.state,parca:O},"")};K?(clearTimeout(v),B()):v=setTimeout(B,Zt.kayitAra)}function X(K,k,z){k?(M=z?.sira??++A,A=Math.max(A,M)):history.pushState({parca:{sira:M=++A}},"",K.href),S=K,_(K)}function E(K,{e:k,bag:z,pop:L=!1,durum:U}={}){if(y)return Promise.resolve(!1);let P=new URL(K,location.href),I=Hi(P,x),H=x[I],B=P.pathname===S.pathname&&P.search===S.search&&P.origin===S.origin;if(!n.canli&&B)return L&&P.href!==S.href?(X(P,L,U?.parca),!U?.parca&&uc(P,c)&&n.kaydir(0)):(S=P,_(P)),P.href!==location.href&&location.assign(P.href),Promise.resolve(!0);if(!Object.hasOwn(x,I)||P.origin!==location.origin||P.search||!n.canli)return P.href!==location.href?location.assign(P.href):!n.canli&&L&&!B&&(y=!0,location.reload()),Promise.resolve(!1);L||(n.sayfa.isaretle?.(z?.dataset.slug),C(!0));let O=i.get(U?.parca?.sira)??U?.parca,J=g1(S,P,x),le=L&&P.href===S.href&&(O?.sira==null||O.sira===M);if(J||le||B&&!L){let D=!!b;if(b?.bitir(),D&&n.sayfa.geriDon?.(),L&&n.sayfa.oneAcik?.()&&(n.sayfa.ayril(),n.sayfa.don()),(P.href!==S.href||L&&!le)&&X(P,L,O),J&&L&&O?.y!=null)n.kaydir(O.y),O.slug&&n.sayfa.etkin?.(O.slug);else if((J||!L)&&uc(P,c))n.kaydir(0);else if(J&&P.hash){let w=document.getElementById(P.hash.slice(1));w&&(n.kaydir(n.lenis.scroll+w.getBoundingClientRect().top),rh(w))}else if(!L&&P.hash===m){let w=document.activeElement;n.sayfa.git?.(N.sayfa.sonBolum,!1,()=>{!b&&S.href===P.href&&document.activeElement===w&&rh(Wp(n.main,P.hash,null,c))})}else!L&&(!D||J)&&n.sayfa.git?.(0,!1);return C(!0),Promise.resolve(!0)}let ne=n.main,ye=ne.dataset.slug,be=getComputedStyle(ne).opacity,ge=P.pathname===d,Ee=P.pathname===u,we=ge||Ee,Ne=ne.dataset.sayfa==="isler"||ne.dataset.sayfa==="ornekler",He=ge?O?.slug??(L||z?.closest("main")?ye:null):Ee?O?.slug:null,Ae=He===x[f].slug?x[f]:x[Ji(He,c)],Te=Ee&&L&&O?.renk&&O.nesne,Ie=ge&&Ae?Ae:H;Te?Ie={...H,nesne:n.dar&&O.nesneDar||Te,renk:O.renk}:Ee&&n.dar&&(Ie={...H,nesne:H.ekranDar}),H.siradaki&&!we&&O?.m>=1-N.sayfa.metin.giris&&(Ie=O.m>=2-N.sayfa.metin.giris?x[H.siradaki]:{...H,nesne:(n.dar?H.ekranDar:H.ekran)||H.nesne}),I===h&&O?.m&&(Ie={...H,renk:sc(O.m,O.slug,n).renk});let Ze=k?.detail?[k.clientX,k.clientY]:[n.en/2,n.boy/2],Ve=D=>D*n.hareket,nt=performance.now(),St,xt,Q,Oe,at,ut,Ce,ot=!1,Ue=0,Xe=!1,W=[],T=r(D=>{try{Oe?.temizle(),Oe?.hedef.classList.remove("ucus-oturdu"),St?.bitir(D),xt?.remove(),at?.cancel();for(let w of W)w.cancel();Q?.classList.remove("gecis-metin-bekle"),Q?.style.removeProperty("--ust"),Q?.style.removeProperty("--yazi"),D&&(rh(Wp(n.main,P.hash,L?O?.slug:null,c)),g.textContent=document.title)}finally{b=null,n.gecisBitir()}if(D){if(Ee&&He){let w=n.dar&&O.nesneDar||Te;Te&&w===Ie.nesne?n.sayfa.etkin?.(He,!0,!0):n.sayfa.etkin?.(He,!0)}C(!0),L||e?.()}});b=T;function oe(D){if(D&&console.error("Sayfa ge\xE7i\u015Fi tamamlanamad\u0131.",D),!T.signal.aborted){y=!0;try{T.bitir()}finally{P.href===location.href?location.reload():location.assign(P.href)}}}let Se=D=>(...w)=>{if(!T.signal.aborted)try{D(...w)}catch(Y){oe(Y)}},_e=I===h&&!!O?.slug&&kp(O.m),te=we?He:_e?O.slug:H.slug,de=()=>{if(!(!ot||Xe)&&(Xe=!0,n.gecisMetin(),we)){let D=[...Q.querySelectorAll(".adlar li,.digerleri,.kunye"+(Ee?",[data-kenar]":""))].filter(w=>{let Y=w.getBoundingClientRect();return Y.height&&Y.bottom>0&&Y.top<n.boy&&(!Oe||!w.contains(Oe.hedef))});Q.classList.remove("gecis-metin-bekle"),D.forEach((w,Y)=>{let $=Ve(Math.min(Zt.metin/2,Y*N.sayfa.metin.satirAra));W.push(w.animate([{opacity:0,transform:"translateY(var(--metin-mesafe))"},{opacity:getComputedStyle(w).opacity,transform:"none"}],{delay:$,duration:Ve(Zt.metin)-$,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}};function ie(D){if(T.signal.aborted)return;ne.replaceWith(Q),xt?.remove(),Q.id="icerik",we&&Q.classList.add("gecis-metin-bekle"),Q.removeAttribute("inert"),Q.classList.remove("sahne-olc"),Q.style.removeProperty("--olcu-yazi"),Q.style.setProperty("--ust",Ie.renk[0]),Q.style.setProperty("--yazi",Ie.renk[2]),X(P,L,O),document.title=D?.title??document.title,Yp("description",D?D.querySelector('meta[name="description"]')?.content:document.querySelector('meta[name="description"]')?.content);let w=D?.querySelector('link[rel="canonical"]');if(w){let j=document.head.querySelector('link[rel="canonical"]');j||(j=document.createElement("link"),j.rel="canonical",document.head.append(j)),j.href=w.href}M1(D),Yp("theme-color",Ie.renk[0]);let Y=kh(P.pathname,c);for(let j of o.querySelectorAll("a"))j.getAttribute("href")===Y?j.setAttribute("aria-current","page"):j.removeAttribute("aria-current");n.takas(Q,Ue,He??(I===h?O?.slug:null),O?.y==null?P.hash:""),ot=!0,performance.now()-nt>=Ve(Zt.giris)&&de()}function re(D){if(T.signal.aborted)return;if(ut?.(),!D){oe();return}Q=document.importNode(D.querySelector("main"),!0),Q.removeAttribute("id"),Q.querySelector(".kap.ilk")?.classList.remove("ilk"),xt=document.createElement("div"),xt.className="sayfa-olcu",Q.classList.add("sahne-olc"),Q.style.setProperty("--olcu-yazi",Ie.renk[2]),Q.setAttribute("inert",""),xt.append(Q),document.body.append(xt),Ue=(Ee?za(Q,O,n):O?.y)??(I===f?Math.max(0,Q.offsetHeight-n.tam):we&&He?Ua(Q,He,n):0),xt.style.top=-Ue+"px";let w=we||_e?qp(Q,te):Q.querySelector('h1[data-ucus="'+CSS.escape(te)+'"]'),Y=performance.now()-nt;Ce&&w&&(Oe=v1(Ce,w,Ve(Zt.ad)),Oe&&T.sonra(Oe.temizle,Ve(Zt.ad)));let $=performance.now()-nt,j=Math.max(0,Ve(Zt.takas)-$),ae=Math.max(j,Ve(Zt.giris)-$),fe=Se(()=>{n.canli&&n.vitrin?.durum().bitti===!1?requestAnimationFrame(fe):T.bitir(!0)});T.sonra(Se(()=>ie(D)),j),T.sonra(Se(de),ae),T.sonra(fe,Math.max(0,ae+Ve(Zt.metin),Oe?Y+Ve(Zt.ad)-$:0))}return Se(()=>{n.gecisBaslat(Ie,we,I,O?.m,O?.slug),l.style.setProperty("--menu-sure",Ve(Zt.menu)+"ms"),St=n.daire(Ie.renk,Ze,Ve(Zt.zemin)),T.sonra(Se(()=>St?.bitir(!0)),Ve(Zt.zemin)),Ce=Ne||z?.closest("main")||L?qp(ne,te,!0):null,at=ne.animate([{opacity:be},{opacity:0}],{duration:Ve(Zt.cikis),easing:"ease-out",fill:"forwards"});let D=T.kayit=F(P);D.belge?re(D.belge):(ut=T.sonra(()=>oe(),Zt.zamanAsimi),D.soz.then(Se(re)))})(),T.soz}function q(K,k){if(k.defaultPrevented)return;let z=new URL(K.href,location.href);if(ah(K,k)&&z.origin===location.origin&&!z.search&&Object.hasOwn(x,Hi(z,x)))return E(z.href,{bag:K,e:{detail:1,clientX:k.clientX,clientY:k.clientY}});k.ctrlKey||k.altKey||k.metaKey||k.shiftKey?K.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:k.ctrlKey,altKey:k.altKey,metaKey:k.metaKey,shiftKey:k.shiftKey,clientX:k.clientX,clientY:k.clientY})):K.click()}let G=K=>K.target.closest?.("a[href]");document.addEventListener("click",K=>{let k=G(K);if(n.sayfa.oneAcik?.()){K.preventDefault();return}if(!n.canli)return;let z=Zp(k,K,location.href);if(!z||!Object.hasOwn(x,Hi(z,x))){if(S.pathname===u&&ah(k,K)&&k.dataset.slug&&k.closest("main")===n.main){let L=k.dataset.slug,U=z??new URL(k.href,location.href);n.sayfa.oneGel?.(L,U)&&K.preventDefault(),n.sayfa.isaretle?.(L),C(!0)}return}K.preventDefault(),E(z.href,{e:K,bag:k})},{signal:a});let V=K=>{let k=y1(G(K),K,location.href,x);if(k&&k.pathname!==S.pathname&&n.canli){F(k);let{nesne:z,ekran:L,ekranDar:U}=x[Hi(k,x)],P=n.dar?U:L;k.pathname===u?n.vitrin?.hazirla([P??z],!1):n.vitrin?.hazirla(P&&P!==z?[z,P]:[z])}};for(let K of["pointerover","focusin","touchstart"])document.addEventListener(K,V,{signal:a,passive:!0});return window.addEventListener("popstate",K=>{E(location.href,{pop:!0,durum:K.state})},{signal:a}),window.addEventListener("pageshow",K=>{K.persisted&&(y=!1)},{signal:a}),A=M=history.state?.parca?.sira??0,_(S),{gec:E,kaydet:C,panoTikla:q}}function $p(n,e,t,i){let s=0,r=!1;return(a,o)=>{if(r)return!1;try{n(o)}catch(l){return console.error("Lenis kayd\u0131rmas\u0131 durdu.",l),r=!0,i(),!1}if(s<N.sayfa.hataSiniri)try{e(a,o),s=0}catch(l){s||console.error("Sahne \xE7izilemedi.",l),++s===N.sayfa.hataSiniri&&t()}return!0}}var Qp="https://keremcanarslan.github.io";function jp(){let n=document.createElement("script");n.async=!0,n.dataset.goatcounter="https://keremcanarslan.goatcounter.com/count",n.src="https://gc.zgo.at/count.js",document.head.append(n)}function em(){try{globalThis.goatcounter?.count?.({path:location.pathname,title:document.title})}catch{}}var hh=location.hostname===new URL(Qp).hostname;hh&&jp();var Ft=document.documentElement,dh=ct(document,".dunya"),Dr=Ft.lang==="en"?"en":"tr",Pr=ci[Dr],oh=gn(Dr),tm=ct(document,".zemin"),nm=ct(document.head,'meta[name="theme-color"]'),b1=ct(document,"header"),om=matchMedia("(prefers-reduced-motion: reduce)"),Zn=new Eh({autoRaf:!1,autoResize:!1,lerp:N.sayfa.lenis,respectReducedMotion:!1}),Wi=ka(),Xi=ka(),Ht={x:0,y:0,etkin:!1,yon:0,testSon:0},vt={id:-1,x:0,y:0,ilkX:0,ilkY:0,zaman:0,yatay:!1,bas:0,mesafe:0},Oa=["--ust","--alt","--yazi"],fs=N.sayfa,ds=N.gecis,dn={en:0,boy:0,tam:0,dpr:0},fh=document.createElement("div");fh.className="ekran-olcer";document.body.append(fh);var w1={ortalamaKareMs:0,pikselOrani:0,cagri:0,ucgen:0,dokuSayisi:0,hazir:!1},Fs={},qt=ct(document,"main[data-sayfa]"),mt,Rt,ps,Jn=!1,lh=!1,Ba=0,ms=0,im=0,dc=0,bn=null,Kn=null,sm=!0,Yi=!1,lm=!1,wn=null,fc=!0,ch=0,rm=!1,uh,A1=qt.dataset.sayfa==="isler"||qt.dataset.sayfa==="ornekler",Ti=bi(A1?Oa.map(n=>Ft.style.getPropertyValue(n)):(oh[Hi(location,oh)]??oh[Pr.ana]).renk),qi,pc,cm={ana:Lp,isler:Vp,ornekler:Hp,is:Gp};function Lr(n,e=!0){Ti=n;for(let t=0;t<Oa.length;t++)Ft.style.getPropertyValue(Oa[t])!==n.css[t]&&Ft.style.setProperty(Oa[t],n.css[t]);e&&ph(n)}function ph(n){for(let e of[0,2]){let t="--menu"+Oa[e];Ft.style.getPropertyValue(t)!==n.css[e]&&Ft.style.setProperty(t,n.css[e])}}function xc(){qt.dataset.sayfa!=="ana"||!Jn||wn||Kn||qi||nm.content!==Ti.css[0]&&(nm.content=Ti.css[0])}function mh(n){if(!qi)return;let{ilk:e,son:t,bas:i,sure:s}=qi,r=De((n-i)/s);Lr(Is(e,t,r)),r===1&&(qi=null,xc())}function E1(n,e){clearTimeout(pc);let t=performance.now();mh(t);let i=bi(n);qi=e&&Ti.css.join()!==i.css.join()?{ilk:Ti,son:i,bas:t,sure:e}:null,qi||(Lr(i),xc())}function T1(n,[e,t],i){let s=bi(n),r=Ti;if(s.css.join()===r.css.join())return null;let a=tm.cloneNode();a.classList.add("zemin-gecis"),a.style.background="linear-gradient("+n[0]+","+n[1]+")",tm.after(a);let o=Math.hypot(Math.max(e,innerWidth-e),Math.max(t,innerHeight-t)),l=d=>"circle("+d+"px at "+e+"px "+t+"px)",c=a.animate([{clipPath:l(0)},{clipPath:l(o)}],{duration:i,easing:ds.egri,fill:"both"});uh=()=>Is(r,s,c.effect.getComputedTiming().progress??0);let h=!1;return{bitir(d){if(h)return;h=!0;let u=c.effect.getComputedTiming().progress??0;Lr(d?s:Is(r,s,u),!1),uh=null,c.cancel(),a.remove()}}}function mc(n){Yi?window.scrollTo(0,n):Zn.scrollTo(n,{immediate:!0,force:!0})}function um(){let n=Ft.clientWidth,e=fh.offsetHeight,t=Math.max(e,dh.clientHeight),i=devicePixelRatio,s=n!==dn.en||e!==dn.boy||t!==dn.tam||i!==dn.dpr;return dn.en=n,dn.boy=e,dn.tam=t,dn.dpr=i,s}function Ns(n=!1){n||um(),Yi||Zn.resize(),Jn&&Rt?.boyut(dn.en,dn.boy,dn.dpr,dn.tam),mt.olc(n)}function C1(n,e,t,i){mt.sil(),qt=n,mt=cm[qt.dataset.sayfa](qt,Xt),Ns(),mc(e),mt.yerlestir?.(),i===Pr.iletisimEki&&qt.dataset.sayfa==="ana"&&mt.git?.(fs.sonBolum),t&&mt.etkin?.(t),wn&&ph(bi(wn.veri.renk))}function k1(n,e,t,i,s){bn!==null&&(ms=bn,bn=null,Us()),clearTimeout(pc),mh(performance.now()),qi=null,Kn=null,Ft.classList.remove("deneme-vitrin"),mt.ayril?.()&&Gi(0,0),mt.oturmayiKes?.();let r=mt.durum(),a=t===Pr.iletisim||t===Pr.ana?sc(i??(t===Pr.ana?0:fs.sonBolum),s,Xt):null;if(wn={veri:n,m:a&&!a.kutu?a.m:null},Yi||Zn.stop(),Fr(),Rt?.acilis(0),fc=!1,Ft.classList.add("gecis"),wn.m!==null)Rt?.vitrin.ana({sure:(Xt.dar?ds.darNesne:ds.nesne)*Xt.hareket/1e3,kayma:ds.kayma*Xt.hareket/1e3,ad:wn.m%1<=fs.metin.cikis?a.nesne:null});else{let o=a?.kutu??(e?Yn(Xt.oran,Xt.boy):cc(Xt.oran,Xt.boy,n.slug)),l=qt.dataset.sayfa==="ana"&&r.M%1<=fs.metin.cikis?r.sahne:null;Rt?.vitrin.goster({ad:a?.nesne??n.nesne,kutu:o},{sure:(Xt.dar?ds.darNesne:ds.nesne)*Xt.hareket/1e3,kayma:ds.kayma*Xt.hareket/1e3,anaAd:l})}}function R1(){wn&&(wn=null,fc=!0,Ft.classList.remove("gecis"),mt.don?.(),ph(Ti),xc(),Yi||Zn.start())}var Xt={dil:Dr,lenis:Zn,kaydir:mc,takas:C1,gecisBaslat:k1,gecisBitir:R1,daire:T1,rengeGit:E1,gecisMetin(){fc=!0},kaydet(){ps?.kaydet()},yenidenCiz(){bn!==null&&mt&&Gi(0,0,!0)},oneKilidi(n,e=!1){Ft.classList.toggle("ornek-one",n),Ft.classList.toggle("ornek-donus",e),e&&Ft.style.setProperty("--ornek-belir",N.donusum.one.belir+"ms"),qt.inert!==n&&(qt.inert=b1.inert=n,n?(Fr(),Zn.stop()):!Yi&&!wn&&Zn.start())},renk(n){wn||Kn||(qi?qi.son=n:n!==Ti&&(Lr(n),clearTimeout(pc),pc=setTimeout(xc,fs.otur.bekleme)))},get motor(){return Rt},get vitrin(){return Rt?.vitrin},get main(){return qt},get sayfa(){return mt},get canli(){return Jn},get gecis(){return wn!==null},get metinAcik(){return fc},get oneAcik(){return mt?.oneAcik?.()??!1},get deneme(){return Kn!==null},get surukleniyor(){return vt.id>=0},get en(){return dn.en},get boy(){return dn.boy},get tam(){return dn.tam},get oran(){return dn.en/dn.boy},get dar(){return Xt.oran<N.darOran},get hareket(){return om.matches?N.isaretci.azHareket:1}};function gc(n){n=n&&!lm&&!Yi,Jn=n,history.scrollRestoration=n?"manual":"auto",Kp(history,!n),Ft.classList.toggle("canli",n),Ft.classList.toggle("webglsiz",!n),dh.hidden=!n,n||(Fr(),lh=!1,Ft.classList.remove("nesne-ustu"),mt?.oturmayiKes?.()),mt&&Ns()}await new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0)));try{Rt=Ap(dh,gc,n=>{n==="ana"&&(Kn=null,Ft.classList.remove("deneme-vitrin"))},Dr)}catch(n){console.error("WebGL sahnesi kurulamad\u0131.",n)}gc(Rt?.durum().hazir===!0);function Gi(n,e=n,t=!1){if(!Jn)return;let i=bn??ms;if(wn||mh(performance.now()),oc(Fs,0,i,1/0,!0,!0,!1),Object.assign(Fs,{t:i,dt:n,etkilesimDt:e,aninda:t,azHareket:om.matches,yaw:Wi.deger,pitch:Xi.deger}),mt.kare(Fs),wn?.m!=null&&oc(Fs,wn.m,i,1/0,!0,!0,!1),Fs.palet=(Kn??uh?.()??Ti).lineer,Fs.one=mt.one?.()??0,Rt.isaretci(Ht.x,Ht.y,Ht.etkin,Ht.yon),Rt.ciz(Fs),!Jn)return;sm&&(sm=!1,Ft.classList.add("hazir")),mt.sonKare?.();let s=!wn&&!Xt.oneAcik&&Ht.etkin&&Rt.nesnede();s!==lh&&(lh=s,Ft.classList.toggle("nesne-ustu",s)),!rm&&(mt.acilisBitti?.()||ms>=ch&&!mt.acilisBitti)&&(rm=!0,Rt.isin(up))}function hm(){cancelAnimationFrame(Ba),Ba=dc=0}function Us(){!Ba&&!Yi&&!document.hidden&&bn===null&&(Ba=requestAnimationFrame(P1))}var I1=$p(n=>{im+=n,Zn.raf(im*1e3)},(n,e)=>{Jn&&(Ht.testSon&&ms>=Ht.testSon&&(Ht.etkin=!1,Ht.testSon=0),vt.id<0&&(Ra(Wi,0,N.isaretci.geri,e),Ra(Xi,0,N.isaretci.geri,e)),Gi(n,e))},()=>{lm=!0,gc(!1)},()=>{Yi=!0,Zn.destroy(),gc(!1)});function P1(n){if(Ba=0,document.hidden||bn!==null)return;let e=dc?(n-dc)/1e3:0,t=Math.min(e,fs.enUzunAdim);dc=n,ms+=t,I1(e,t)&&Us()}function gh(n){Ht.yon=Math.sign(n.clientX-Ht.x)||Ht.yon,Ht.x=n.clientX,Ht.y=n.clientY,Ht.etkin=!0,Ht.testSon=0}function Fr(){vt.id<0||(vt.id=-1,performance.now()-vt.zaman>N.isaretci.birakma*1e3&&(Wi.hiz=Xi.hiz=0),Ft.classList.remove("surukleniyor"))}window.addEventListener("pointerdown",n=>{!n.isPrimary||n.button!==0||Xt.oneAcik||(gh(n),!(wn||!Ft.classList.contains("canli")||n.target.closest("a, button, h1, h2, p, input, textarea"))&&(Rt.isaretci(Ht.x,Ht.y,!0,Ht.yon),Rt.ustunde()&&(mt.oturmayiKes?.(),vt.id=n.pointerId,vt.ilkX=vt.x=n.clientX,vt.ilkY=vt.y=n.clientY,vt.bas=vt.zaman=performance.now(),vt.mesafe=0,vt.yatay=n.pointerType!=="touch",Wi.hiz=Xi.hiz=0,vt.yatay&&(n.preventDefault(),Ft.classList.add("surukleniyor")))))});window.addEventListener("pointermove",n=>{if(!n.isPrimary||((n.pointerType!=="touch"||n.buttons)&&gh(n),vt.id!==n.pointerId))return;let e=N.isaretci;if(vt.mesafe=Math.max(vt.mesafe,Math.hypot(n.clientX-vt.ilkX,n.clientY-vt.ilkY)),!vt.yatay){let a=Math.abs(n.clientX-vt.ilkX),o=Math.abs(n.clientY-vt.ilkY);if(o>e.dokunmaEsik&&o>a)return Fr();if(a<=e.dokunmaEsik||o>=a)return;vt.yatay=!0,Ft.classList.add("surukleniyor")}let t=performance.now(),i=Math.max(.008,(t-vt.zaman)/1e3),s=(n.clientX-vt.x)*e.surukleme,r=(n.clientY-vt.y)*e.surukleme;Wi.deger=De(Wi.deger+s,-e.sinir,e.sinir),Wi.hiz=De(s/i,-1,1)*e.atalet/e.geri,n.pointerType!=="touch"&&(Xi.deger=De(Xi.deger+r,-e.sinir,e.sinir),Xi.hiz=De(r/i,-1,1)*e.atalet/e.geri),Rt.carkSurukle(s/i),vt.x=n.clientX,vt.y=n.clientY,vt.zaman=t});function dm(n){if(n.isPrimary){if(n.pointerId===vt.id){let e=Math.max(vt.mesafe,Math.hypot(n.clientX-vt.ilkX,n.clientY-vt.ilkY)),{tikMesafe:t,tikSure:i}=N.gecis,r=n.type==="pointerup"&&e<t&&performance.now()-vt.bas<i&&mt.adres?.();if(r&&!Kn)if(qt.dataset.sayfa==="ornekler")ps.panoTikla(mt.bag(),n);else{let a=[...qt.querySelectorAll("a[href]")].find(o=>o.href===new URL(r,location.href).href);ps.gec(r,{e:{detail:1,clientX:n.clientX,clientY:n.clientY},bag:a})}else n.type==="pointerup"&&e<=N.isaretci.dokunmaEsik&&Rt.carkTik();Fr()}(n.pointerType==="touch"||n.type==="pointercancel")&&(Ht.etkin=!1)}}function fm(){Fr(),Ht.etkin=!1}window.addEventListener("pointerup",dm);window.addEventListener("pointercancel",dm);window.addEventListener("pointerout",n=>{n.relatedTarget||fm()});window.addEventListener("blur",fm);window.addEventListener("resize",()=>{if(!um()){Yi||Zn.resize();return}Ns(!0),Xt.yenidenCiz()});window.addEventListener("pagehide",()=>{qt.dataset.sayfa==="ornekler"&&ps.kaydet(!0),mt.ayril?.(!0)&&Gi(0,0)});window.addEventListener("pageshow",n=>{let e=history.state?.parca;mt.don?.(),Ns(),n.persisted&&Jn&&mt.geriYukle?.(e),Us()});document.fonts.ready.then(()=>Ns());document.addEventListener("visibilitychange",()=>{document.hidden?hm():(Rt?.kaliteSifirla(),Us())});function D1(){Zn.options.lerp=fs.lenis,Rt?.yenile(),Ns(),Xt.yenidenCiz()}function hc(n){if(!Rt)throw new Error("Vitrin i\xE7in WebGL 2 gerekiyor.");bn!==null&&(ms=bn),bn=null,mt.kilitle?.(!0),Kn=n?bi(Ku(n,Dr)):Kn,Kn&&Lr(Kn),n&&Ft.classList.add("deneme-vitrin"),Us()}mt=cm[qt.dataset.sayfa](qt,Xt);Ns();ps=Jp(Xt,hh?em:void 0);var yc=history.state?.parca,am=qt.dataset.sayfa==="ornekler"?za(qt,yc,Xt):yc?.y;am!=null&&Jn?mc(am):uc(location,Dr)&&mc(0);yc?.slug&&Jn&&mt.etkin?.(yc.slug,qt.dataset.sayfa==="ornekler");qt.dataset.sayfa==="ana"&&location.hash===Pr.iletisimEki&&Jn&&mt.git(fs.sonBolum);qt.dataset.sayfa!=="ana"&&Jn&&(ch=ds.acilis*Xt.hareket/1e3,Rt.acilis(ch));Zn.on("scroll",()=>ps.kaydet());ps.kaydet(!0);Lr(Ti);hh||(window.__parca={ayar:N,nesne(n,e){hc(n),Rt.deneme({ad:n,kutu:e}),Gi(0,0,!0)},goster(n,e){hc(n),Rt.vitrin.goster({ad:n,kutu:e})},donustur(n,e,t){if(!Number.isFinite(t))throw new TypeError("Sonlu bir ilerleme de\u011Feri girin.");hc(t<.5?n:e),Rt.deneme({ad:n},{ad:e},t),Gi(0,0,!0)},anaya(){hc(),Rt.vitrin.ana()},vitrin:Rt?.vitrin,yenile:D1,gec:ps.gec,etkin:n=>mt.etkin?.(n)??!1,git(n){if(!Number.isFinite(n))throw new TypeError("Sonlu bir M de\u011Feri girin.");mt.kilitle?.(!0),Rt?.acilis(0),Kn=null,Ft.classList.remove("deneme-vitrin"),mt.git?.(n),Gi(0,0,!0)},yaz:n=>mt.yaz?.(n),dondur(n){if(!Number.isFinite(n))throw new TypeError("Sonlu bir saniye de\u011Feri girin.");bn=n,mt.oturmayiKes?.(),hm(),Wi.deger=Xi.deger=Wi.hiz=Xi.hiz=0,Gi(0,1,!0)},coz(){bn!==null&&(ms=bn),bn=null,mt.kilitle?.(!1),Us()},isaretci(n,e){if(!Number.isFinite(n)||!Number.isFinite(e))throw new TypeError("Piksel koordinatlar\u0131 sonlu olmal\u0131.");gh({clientX:n,clientY:e}),Ht.testSon=(bn??ms)+N.isaretci.denemeSure,bn!==null&&Gi(0,N.isaretci.denemeSure,!0)},durum:()=>({...mt.durum(),...Rt?.durum()??w1})});Us();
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
