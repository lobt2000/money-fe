import{a as Je}from"./chunk-7RYI4ZBG.js";import{g as et}from"./chunk-BTV52PR3.js";import{c as Ke,g as Ge,h as qe,k as Ze,m as $e}from"./chunk-4QQBYR3G.js";import{a as Qe}from"./chunk-WKVTL3CV.js";import{a as Ve}from"./chunk-BM4TB6JK.js";import{a as Ue}from"./chunk-UA2JX7CD.js";import{a as Oe,b as Ee,c as Ae,d as Fe}from"./chunk-FCNZ4UXC.js";import{$ as M,$a as q,Aa as ge,Ac as je,Ba as fe,C as re,Fa as C,Ha as G,Ic as ze,Jc as Xe,K as E,Ka as be,Kc as We,L as v,M as se,Ma as ve,Ob as j,Pb as _,Sa as k,Ta as L,U as y,Ua as N,Va as ye,W as o,Wa as Me,Xa as w,Ya as s,Za as l,_a as P,a as U,aa as x,ab as xe,b as ae,ba as le,ca as A,d as S,da as me,db as Ce,eb as ke,fb as p,g as R,ga as F,gb as we,ha as ce,hb as h,ib as Z,jb as H,kb as Pe,kc as J,l as K,la as ue,lb as De,lc as Re,mb as D,mc as Be,nb as I,nc as Le,qa as B,ra as de,rb as Ie,sc as ee,tb as $,tc as Ne,ua as m,ub as Te,va as pe,vb as c,wa as he,wb as Y,x as O,y as oe,ya as _e,yc as He,zb as Se,zc as Ye}from"./chunk-2E4RCVYD.js";var ut=["mat-menu-item",""],dt=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],pt=["mat-icon, [matMenuItemIcon]","*"];function ht(a,u){a&1&&(le(),s(0,"svg",2),P(1,"polygon",3),l())}var _t=["*"];function gt(a,u){if(a&1){let e=Ce();q(0,"div",0),we("click",function(){M(e);let n=h();return x(n.closed.emit("click"))})("animationstart",function(n){M(e);let i=h();return x(i._onAnimationStart(n.animationName))})("animationend",function(n){M(e);let i=h();return x(i._onAnimationDone(n.animationName))})("animationcancel",function(n){M(e);let i=h();return x(i._onAnimationDone(n.animationName))}),q(1,"div",1),H(2),xe()()}if(a&2){let e=h();Te(e._classList),$("mat-menu-panel-animations-disabled",e._animationsDisabled)("mat-menu-panel-exit-animation",e._panelAnimationState==="void")("mat-menu-panel-animating",e._isAnimating()),ke("id",e.panelId),k("aria-label",e.ariaLabel||null)("aria-labelledby",e.ariaLabelledby||null)("aria-describedby",e.ariaDescribedby||null)}}var ne=new y("MAT_MENU_PANEL"),T=(()=>{class a{_elementRef=o(B);_document=o(me);_focusMonitor=o(ee);_parentMenu=o(ne,{optional:!0});_changeDetectorRef=o(j);role="menuitem";disabled=!1;disableRipple=!1;_hovered=new R;_focused=new R;_highlighted=!1;_triggersSubmenu=!1;constructor(){o(Ne).load(Xe),this._parentMenu?.addItem?.(this)}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll("mat-icon, .material-icons");for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=C({type:a,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:8,hostBindings:function(t,n){t&1&&p("click",function(r){return n._checkDisabled(r)})("mouseenter",function(){return n._handleMouseEnter()}),t&2&&(k("role",n.role)("tabindex",n._getTabIndex())("aria-disabled",n.disabled)("disabled",n.disabled||null),$("mat-mdc-menu-item-highlighted",n._highlighted)("mat-mdc-menu-item-submenu-trigger",n._triggersSubmenu))},inputs:{role:"role",disabled:[2,"disabled","disabled",_],disableRipple:[2,"disableRipple","disableRipple",_]},exportAs:["matMenuItem"],attrs:ut,ngContentSelectors:pt,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(t,n){t&1&&(Z(dt),H(0),s(1,"span",0),H(2,1),l(),P(3,"div",1),L(4,ht,2,0,":svg:svg",2)),t&2&&(m(3),w("matRippleDisabled",n.disableRipple||n.disabled)("matRippleTrigger",n._getHostElement()),m(),N(n._triggersSubmenu?4:-1))},dependencies:[ze],encapsulation:2,changeDetection:0})}return a})();var ft=new y("MatMenuContent");var bt=new y("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),te="_mat-menu-enter",V="_mat-menu-exit",f=(()=>{class a{_elementRef=o(B);_changeDetectorRef=o(j);_injector=o(A);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=J();_allItems;_directDescendantItems=new de;_classList={};_panelAnimationState="void";_animationDone=new R;_isAnimating=ue(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;set panelClass(e){let t=this._previousPanelClass,n=U({},this._classList);t&&t.length&&t.split(" ").forEach(i=>{n[i]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(i=>{n[i]=!0}),this._elementRef.nativeElement.className=""),this._classList=n}_previousPanelClass;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new F;close=this.closed;panelId=o(je).getId("mat-menu-panel-");constructor(){let e=o(bt);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Ye(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd(),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(E(this._directDescendantItems),v(e=>O(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState==="enter"&&t.activeItem?._hasFocus()){let n=e.toArray(),i=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[i]&&!n[i].disabled?t.setActiveItem(i):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(E(this._directDescendantItems),v(t=>O(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:He(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(t===38||t===40)&&n.setFocusOrigin("keyboard"),n.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=pe(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=ae(U({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":t==="above","mat-menu-below":t==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===V;(t||e===te)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===te||e===V)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(V),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?te:V)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(E(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=C({type:a,selectors:[["mat-menu"]],contentQueries:function(t,n,i){if(t&1&&Pe(i,ft,5)(i,T,5)(i,T,4),t&2){let r;D(r=I())&&(n.lazyContent=r.first),D(r=I())&&(n._allItems=r),D(r=I())&&(n.items=r)}},viewQuery:function(t,n){if(t&1&&De(he,5),t&2){let i;D(i=I())&&(n.templateRef=i.first)}},hostVars:3,hostBindings:function(t,n){t&2&&k("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",_],hasBackdrop:[2,"hasBackdrop","hasBackdrop",e=>e==null?null:_(e)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[Se([{provide:ne,useExisting:a}])],ngContentSelectors:_t,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(t,n){t&1&&(Z(),ve(0,gt,3,12,"ng-template"))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));
  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));
  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--mat-menu-item-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled] {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--mat-menu-item-spacing, 12px);
  height: var(--mat-menu-item-icon-size, 24px);
  width: var(--mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2,changeDetection:0})}return a})(),vt=new y("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let a=o(A);return()=>Ge(a)}});var g=new WeakMap,yt=(()=>{class a{_canHaveBackdrop;_element=o(B);_viewContainerRef=o(fe);_menuItemInstance=o(T,{optional:!0,self:!0});_dir=o(Re,{optional:!0});_focusMonitor=o(ee);_ngZone=o(ce);_injector=o(A);_scrollStrategy=o(vt);_changeDetectorRef=o(j);_animationsDisabled=J();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=S.EMPTY;_menuCloseSubscription=S.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e&&(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t==="click"||t==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=o(ne,{optional:!0});this._parentMaterialMenu=t instanceof f?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&g.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=g.get(t);g.set(t,this),n&&n!==this&&n._closeMenu();let i=this._createOverlay(t),r=i.getConfig(),d=r.positionStrategy;this._setPosition(t,d),this._canHaveBackdrop?r.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:r.hasBackdrop=t.hasBackdrop??!1,i.hasAttached()||(i.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),t instanceof f&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(se(t.close)).subscribe(()=>{d.withLockedPosition(!1).reapplyLastPosition(),d.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof f&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(re(1)).subscribe(()=>{t.detach(),g.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&g.delete(n),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=$e(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof f&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new qe({positionStrategy:Ze(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let i=n.connectionPair.overlayX==="start"?"after":"before",r=n.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(i,r)})})}_setPosition(e,t){let[n,i]=e.xPosition==="before"?["end","start"]:["start","end"],[r,d]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[z,X]=[r,d],[W,Q]=[n,i],b=0;if(this._triggersSubmenu()){if(Q=n=e.xPosition==="before"?"start":"end",i=W=n==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let ie=this._parentMaterialMenu.items.first;this._parentInnerPadding=ie?ie._getHostElement().offsetTop:0}b=r==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(z=r==="top"?"bottom":"top",X=d==="top"?"bottom":"top");t.withPositions([{originX:n,originY:z,overlayX:W,overlayY:r,offsetY:b},{originX:i,originY:z,overlayX:Q,overlayY:r,offsetY:b},{originX:n,originY:X,overlayX:W,overlayY:d,offsetY:-b},{originX:i,originY:X,overlayX:Q,overlayY:d,offsetY:-b}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:K(),i=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(oe(r=>this._menuOpen&&r!==this._menuItemInstance)):K();return O(e,n,i,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new Ke(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return g.get(e)===this}_triggerIsAriaDisabled(){return _(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(t){ge()};static \u0275dir=G({type:a})}return a})(),it=(()=>{class a extends yt{_cleanupTouchstart;_hoverSubscription=S.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new F;onMenuOpen=this.menuOpened;menuClosed=new F;onMenuClose=this.menuClosed;constructor(){super(!0);let e=o(_e);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",t=>{Le(t)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Be(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(t===39&&this.dir==="ltr"||t===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(t){return new(t||a)};static \u0275dir=G({type:a,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(t,n){t&1&&p("click",function(r){return n._handleClick(r)})("mousedown",function(r){return n._handleMousedown(r)})("keydown",function(r){return n._handleKeydown(r)}),t&2&&k("aria-haspopup",n.menu?"menu":null)("aria-expanded",n.menuOpen)("aria-controls",n.menuOpen?n.menu==null?null:n.menu.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[be]})}return a})();var Mt=(a,u)=>u.path;function xt(a,u){if(a&1&&(s(0,"a",2)(1,"mat-icon",6),c(2),l(),s(3,"span"),c(4),l()()),a&2){let e=u.$implicit;w("routerLink",e.path),m(2),Y(e.icon),m(2),Y(e.label)}}function Ct(a,u){a&1&&P(0,"router-outlet")}var at=class a{#t=o(Qe);#e=o(Ee);#n=o(et);session=o(Ve);links=[{path:"/home/payment",icon:"payments",label:"Pay"},{path:"/home/transfers",icon:"currency_exchange",label:"Transfers"},{path:"/home/history",icon:"history",label:"History"},{path:"/home/chat",icon:"chat",label:"Chat"}];constructor(){o(Je).loadUser().subscribe({error:()=>{}})}signOut(){this.session.end(),this.#e.navigate(["/login"])}deleteAccount(){this.#n.ask({title:"Delete your account?",text:"Your wallet, its balance and your chats will be gone. This cannot be undone.",action:"Delete account"}).pipe(v(()=>this.#t.deleteAccount())).subscribe({next:()=>{this.#e.navigate(["/login"])},error:()=>{}})}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=C({type:a,selectors:[["app-shell"]],decls:20,vars:3,consts:[["account","matMenu"],["aria-label","Main"],["routerLinkActive","active","ariaCurrentWhenActive","page",3,"routerLink"],["mat-icon-button","","aria-label","Account",1,"account",3,"matMenuTriggerFor"],[1,"email"],["mat-menu-item","",3,"click"],["aria-hidden","true"]],template:function(e,t){if(e&1&&(s(0,"nav",1),ye(1,xt,5,3,"a",2,Mt),s(3,"button",3)(4,"mat-icon"),c(5,"account_circle"),l()(),s(6,"mat-menu",null,0)(8,"p",4),c(9),l(),s(10,"button",5),p("click",function(){return t.signOut()}),s(11,"mat-icon"),c(12,"logout"),l(),c(13,"Sign out"),l(),s(14,"button",5),p("click",function(){return t.deleteAccount()}),s(15,"mat-icon"),c(16,"delete"),l(),c(17,"Delete account"),l()()(),s(18,"main"),L(19,Ct,1,0,"router-outlet"),l()),e&2){let n,i=Ie(7);m(),Me(t.links),m(2),w("matMenuTriggerFor",i),m(6),Y((n=t.session.user())==null?null:n.email),m(10),N(t.session.user()?19:-1)}},dependencies:[Oe,Ae,Fe,Ue,We,f,T,it],styles:["[_nghost-%COMP%]{display:grid;grid-template-columns:96px minmax(0,1fr);height:100dvh}main[_ngcontent-%COMP%]{min-height:0;overflow-y:auto}nav[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--space-2);padding:var(--space-4) var(--space-2);border-right:1px solid var(--line);background:var(--surface)}a[_ngcontent-%COMP%]{display:grid;justify-items:center;gap:2px;padding:var(--space-2);border-radius:12px;color:var(--text-muted);font-size:.75rem;font-weight:500;text-decoration:none}a[_ngcontent-%COMP%]:hover{background:var(--surface-raised);color:var(--text)}a.active[_ngcontent-%COMP%]{background:var(--mat-sys-primary-container);color:var(--mat-sys-on-primary-container)}.account[_ngcontent-%COMP%]{align-self:center;margin-top:auto}.email[_ngcontent-%COMP%]{padding:var(--space-2) var(--space-4);color:var(--text-muted);font-size:.875rem;overflow-wrap:anywhere}@media(max-width:700px){[_nghost-%COMP%]{grid-template:minmax(0,1fr) auto/minmax(0,1fr)}nav[_ngcontent-%COMP%]{grid-row:2;flex-direction:row;justify-content:space-around;padding:var(--space-1) var(--space-2);border-top:1px solid var(--line);border-right:0}.account[_ngcontent-%COMP%]{margin-top:0}}"]})};export{at as Shell};
