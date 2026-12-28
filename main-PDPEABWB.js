import{a as J}from"./chunk-OM3MAN7X.js";import{g as $}from"./chunk-KHCF3LT3.js";import"./chunk-4QQBYR3G.js";import{a as c,b as W}from"./chunk-BM4TB6JK.js";import{a as G,b as m,e as U,f as Z}from"./chunk-FCNZ4UXC.js";import{$a as u,$b as V,A,D as w,Fa as d,Ib as O,Ob as N,Qb as C,R,Sa as D,Ta as g,U as T,Ua as f,W as e,_a as y,ab as b,bb as s,bc as H,cc as L,ga as x,ha as X,jc as j,ka as I,la as B,m as k,qa as P,sb as v,tb as F,ua as p,ub as S,ya as z}from"./chunk-2E4RCVYD.js";function tr(r,t){r&1&&s(0,"div",2)}var ar=new T("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var Y=(()=>{class r{_elementRef=e(P);_ngZone=e(X);_changeDetectorRef=e(N);_renderer=e(z);_cleanupTransitionEnd;constructor(){let n=j(),a=e(ar,{optional:!0});this._isNoopAnimation=n==="di-disabled",n==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),a&&(a.color&&(this.color=this._defaultColor=a.color),this.mode=a.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(n){this._color=n}_color;_defaultColor="primary";get value(){return this._value}set value(n){this._value=K(n||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(n){this._bufferValue=K(n||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new x;get mode(){return this._mode}set mode(n){this._mode=n,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=n=>{this.animationEnd.observers.length===0||!n.target||!n.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(a){return new(a||r)};static \u0275cmp=d({type:r,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(a,i){a&2&&(D("aria-valuenow",i._isIndeterminate()?null:i.value)("mode",i.mode),S("mat-"+i.color),F("_mat-animation-noopable",i._isNoopAnimation)("mdc-linear-progress--animation-ready",!i._isNoopAnimation)("mdc-linear-progress--indeterminate",i._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",C],bufferValue:[2,"bufferValue","bufferValue",C],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(a,i){a&1&&(u(0,"div",0),s(1,"div",1),g(2,tr,1,0,"div",2),b(),u(3,"div",3),s(4,"span",4),b(),u(5,"div",5),s(6,"span",4),b()),a&2&&(p(),v("flex-basis",i._getBufferBarFlexBasis()),p(),f(i.mode==="buffer"?2:-1),p(),v("transform",i._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--mat-progress-bar-track-height, 4px), var(--mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--mat-progress-bar-track-height, 4px);
  border-radius: var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2,changeDetection:0})}return r})();function K(r,t=0,n=100){return Math.max(t,Math.min(n,r))}var o=class r{#r=B(0);active=O(()=>this.#r()>0);start(){this.#r.update(t=>t+1)}stop(){this.#r.update(t=>t-1)}static \u0275fac=function(n){return new(n||r)};static \u0275prov=R({token:r,factory:r.\u0275fac,providedIn:"root"})};function ir(r,t){r&1&&y(0,"mat-progress-bar",0)}var _=class r{loading=e(o);static \u0275fac=function(n){return new(n||r)};static \u0275cmp=d({type:r,selectors:[["app-root"]],decls:2,vars:1,consts:[["mode","indeterminate","aria-label","Loading"]],template:function(n,a){n&1&&(g(0,ir,1,0,"mat-progress-bar",0),y(1,"router-outlet")),n&2&&f(a.loading.active()?0:-1)},dependencies:[G,Y],styles:["mat-progress-bar[_ngcontent-%COMP%]{position:fixed;inset:0 0 auto;z-index:2000}"]})};var q=()=>e(c).signedIn()||e(m).createUrlTree(["/login"]),E=()=>!e(c).signedIn()||e(m).createUrlTree(["/home"]);var rr=[{path:"",pathMatch:"full",redirectTo:"home"},{path:"login",title:"Sign in \xB7 Money",canActivate:[E],loadComponent:()=>import("./chunk-EDEPMNVF.js").then(r=>r.Login)},{path:"registration",title:"Create account \xB7 Money",canActivate:[E],loadComponent:()=>import("./chunk-HNZOAVWP.js").then(r=>r.Registration)},{path:"wait-email/:reason",title:"Check your email \xB7 Money",loadComponent:()=>import("./chunk-JILBQ6MT.js").then(r=>r.WaitEmail)},{path:"verification",title:"Confirm email \xB7 Money",loadComponent:()=>import("./chunk-PEDZ4GVK.js").then(r=>r.Verification)},{path:"forget-password",title:"Forgot password \xB7 Money",loadComponent:()=>import("./chunk-B3ECWLAO.js").then(r=>r.ForgetPassword)},{path:"reset-password",title:"New password \xB7 Money",loadComponent:()=>import("./chunk-XD5XWNPY.js").then(r=>r.ResetPassword)},{path:"home",canActivate:[q],loadComponent:()=>import("./chunk-3OEPAJ3C.js").then(r=>r.Shell),children:[{path:"",pathMatch:"full",redirectTo:"payment"},{path:"payment",title:"Send money \xB7 Money",loadComponent:()=>import("./chunk-FKB5JVFY.js").then(r=>r.Payment)},{path:"transfers",title:"Transfers \xB7 Money",loadComponent:()=>import("./chunk-HA5HID62.js").then(r=>r.Transfers)},{path:"history",title:"History \xB7 Money",loadComponent:()=>import("./chunk-KQZPMLPW.js").then(r=>r.History)},{path:"chat",title:"Chat \xB7 Money",loadComponent:()=>import("./chunk-EILCIEQM.js").then(r=>r.Chat)}]},{path:"**",redirectTo:"home"}];var nr=(r,t)=>{if(!r.url.startsWith(W.apiUrl))return t(r);let n=e(c),a=e(m),i=e(J),M=e(o),l=n.token();return M.start(),t(l?r.clone({setHeaders:{Authorization:`Bearer ${l}`}}):r).pipe(A(h=>(h.status===401&&l&&n.token()===l&&(n.end(),a.navigate(["/login"])),i.error(or(h)),k(()=>h))),w(()=>M.stop()))};function or(r){if(r.status===0)return"The server cannot be reached. Check your connection and try again";let t=r.error?.message;return typeof t=="string"?t:"Something went wrong. Please try again"}var er={providers:[I(),U(rr,Z()),H(L([nr])),{provide:$,useValue:{appearance:"outline"}}]};V(_,er).catch(r=>console.error(r));
