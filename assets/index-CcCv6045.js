function Hc(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in e)){const i=Object.getOwnPropertyDescriptor(r,l);i&&Object.defineProperty(e,l,i.get?i:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();function Qc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var xs={exports:{}},pl={},ws={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rr=Symbol.for("react.element"),Kc=Symbol.for("react.portal"),Yc=Symbol.for("react.fragment"),Xc=Symbol.for("react.strict_mode"),Gc=Symbol.for("react.profiler"),Zc=Symbol.for("react.provider"),Jc=Symbol.for("react.context"),qc=Symbol.for("react.forward_ref"),bc=Symbol.for("react.suspense"),ed=Symbol.for("react.memo"),td=Symbol.for("react.lazy"),ta=Symbol.iterator;function nd(e){return e===null||typeof e!="object"?null:(e=ta&&e[ta]||e["@@iterator"],typeof e=="function"?e:null)}var ks={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ss=Object.assign,js={};function dn(e,t,n){this.props=e,this.context=t,this.refs=js,this.updater=n||ks}dn.prototype.isReactComponent={};dn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};dn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Es(){}Es.prototype=dn.prototype;function no(e,t,n){this.props=e,this.context=t,this.refs=js,this.updater=n||ks}var ro=no.prototype=new Es;ro.constructor=no;Ss(ro,dn.prototype);ro.isPureReactComponent=!0;var na=Array.isArray,Ns=Object.prototype.hasOwnProperty,lo={current:null},Cs={key:!0,ref:!0,__self:!0,__source:!0};function zs(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)Ns.call(t,r)&&!Cs.hasOwnProperty(r)&&(l[r]=t[r]);var a=arguments.length-2;if(a===1)l.children=n;else if(1<a){for(var s=Array(a),c=0;c<a;c++)s[c]=arguments[c+2];l.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)l[r]===void 0&&(l[r]=a[r]);return{$$typeof:rr,type:e,key:i,ref:o,props:l,_owner:lo.current}}function rd(e,t){return{$$typeof:rr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function io(e){return typeof e=="object"&&e!==null&&e.$$typeof===rr}function ld(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ra=/\/+/g;function Ml(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ld(""+e.key):t.toString(36)}function Pr(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case rr:case Kc:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+Ml(o,0):r,na(l)?(n="",e!=null&&(n=e.replace(ra,"$&/")+"/"),Pr(l,t,n,"",function(c){return c})):l!=null&&(io(l)&&(l=rd(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(ra,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",na(e))for(var a=0;a<e.length;a++){i=e[a];var s=r+Ml(i,a);o+=Pr(i,t,n,s,l)}else if(s=nd(e),typeof s=="function")for(e=s.call(e),a=0;!(i=e.next()).done;)i=i.value,s=r+Ml(i,a++),o+=Pr(i,t,n,s,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function fr(e,t,n){if(e==null)return e;var r=[],l=0;return Pr(e,r,"","",function(i){return t.call(n,i,l++)}),r}function id(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Lr={transition:null},od={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Lr,ReactCurrentOwner:lo};function _s(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:fr,forEach:function(e,t,n){fr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fr(e,function(){t++}),t},toArray:function(e){return fr(e,function(t){return t})||[]},only:function(e){if(!io(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=dn;T.Fragment=Yc;T.Profiler=Gc;T.PureComponent=no;T.StrictMode=Xc;T.Suspense=bc;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=od;T.act=_s;T.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Ss({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=lo.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in t)Ns.call(t,s)&&!Cs.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&a!==void 0?a[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){a=Array(s);for(var c=0;c<s;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:rr,type:e.type,key:l,ref:i,props:r,_owner:o}};T.createContext=function(e){return e={$$typeof:Jc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Zc,_context:e},e.Consumer=e};T.createElement=zs;T.createFactory=function(e){var t=zs.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:qc,render:e}};T.isValidElement=io;T.lazy=function(e){return{$$typeof:td,_payload:{_status:-1,_result:e},_init:id}};T.memo=function(e,t){return{$$typeof:ed,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=Lr.transition;Lr.transition={};try{e()}finally{Lr.transition=t}};T.unstable_act=_s;T.useCallback=function(e,t){return ce.current.useCallback(e,t)};T.useContext=function(e){return ce.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};T.useEffect=function(e,t){return ce.current.useEffect(e,t)};T.useId=function(){return ce.current.useId()};T.useImperativeHandle=function(e,t,n){return ce.current.useImperativeHandle(e,t,n)};T.useInsertionEffect=function(e,t){return ce.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return ce.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return ce.current.useMemo(e,t)};T.useReducer=function(e,t,n){return ce.current.useReducer(e,t,n)};T.useRef=function(e){return ce.current.useRef(e)};T.useState=function(e){return ce.current.useState(e)};T.useSyncExternalStore=function(e,t,n){return ce.current.useSyncExternalStore(e,t,n)};T.useTransition=function(){return ce.current.useTransition()};T.version="18.3.1";ws.exports=T;var S=ws.exports;const Ps=Qc(S),ad=Hc({__proto__:null,default:Ps},[S]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sd=S,ud=Symbol.for("react.element"),cd=Symbol.for("react.fragment"),dd=Object.prototype.hasOwnProperty,fd=sd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,pd={key:!0,ref:!0,__self:!0,__source:!0};function Ls(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)dd.call(t,r)&&!pd.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:ud,type:e,key:i,ref:o,props:l,_owner:fd.current}}pl.Fragment=cd;pl.jsx=Ls;pl.jsxs=Ls;xs.exports=pl;var u=xs.exports,oi={},Rs={exports:{}},ke={},Ts={exports:{}},Ms={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,L){var R=C.length;C.push(L);e:for(;0<R;){var Q=R-1>>>1,J=C[Q];if(0<l(J,L))C[Q]=L,C[R]=J,R=Q;else break e}}function n(C){return C.length===0?null:C[0]}function r(C){if(C.length===0)return null;var L=C[0],R=C.pop();if(R!==L){C[0]=R;e:for(var Q=0,J=C.length,cr=J>>>1;Q<cr;){var wt=2*(Q+1)-1,Tl=C[wt],kt=wt+1,dr=C[kt];if(0>l(Tl,R))kt<J&&0>l(dr,Tl)?(C[Q]=dr,C[kt]=R,Q=kt):(C[Q]=Tl,C[wt]=R,Q=wt);else if(kt<J&&0>l(dr,R))C[Q]=dr,C[kt]=R,Q=kt;else break e}}return L}function l(C,L){var R=C.sortIndex-L.sortIndex;return R!==0?R:C.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var s=[],c=[],m=1,p=null,v=3,y=!1,x=!1,w=!1,E=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(C){for(var L=n(c);L!==null;){if(L.callback===null)r(c);else if(L.startTime<=C)r(c),L.sortIndex=L.expirationTime,t(s,L);else break;L=n(c)}}function g(C){if(w=!1,h(C),!x)if(n(s)!==null)x=!0,Ll(j);else{var L=n(c);L!==null&&Rl(g,L.startTime-C)}}function j(C,L){x=!1,w&&(w=!1,f(P),P=-1),y=!0;var R=v;try{for(h(L),p=n(s);p!==null&&(!(p.expirationTime>L)||C&&!Pe());){var Q=p.callback;if(typeof Q=="function"){p.callback=null,v=p.priorityLevel;var J=Q(p.expirationTime<=L);L=e.unstable_now(),typeof J=="function"?p.callback=J:p===n(s)&&r(s),h(L)}else r(s);p=n(s)}if(p!==null)var cr=!0;else{var wt=n(c);wt!==null&&Rl(g,wt.startTime-L),cr=!1}return cr}finally{p=null,v=R,y=!1}}var z=!1,_=null,P=-1,H=5,M=-1;function Pe(){return!(e.unstable_now()-M<H)}function mn(){if(_!==null){var C=e.unstable_now();M=C;var L=!0;try{L=_(!0,C)}finally{L?vn():(z=!1,_=null)}}else z=!1}var vn;if(typeof d=="function")vn=function(){d(mn)};else if(typeof MessageChannel<"u"){var ea=new MessageChannel,Wc=ea.port2;ea.port1.onmessage=mn,vn=function(){Wc.postMessage(null)}}else vn=function(){E(mn,0)};function Ll(C){_=C,z||(z=!0,vn())}function Rl(C,L){P=E(function(){C(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){x||y||(x=!0,Ll(j))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_getFirstCallbackNode=function(){return n(s)},e.unstable_next=function(C){switch(v){case 1:case 2:case 3:var L=3;break;default:L=v}var R=v;v=L;try{return C()}finally{v=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,L){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var R=v;v=C;try{return L()}finally{v=R}},e.unstable_scheduleCallback=function(C,L,R){var Q=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?Q+R:Q):R=Q,C){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=R+J,C={id:m++,callback:L,priorityLevel:C,startTime:R,expirationTime:J,sortIndex:-1},R>Q?(C.sortIndex=R,t(c,C),n(s)===null&&C===n(c)&&(w?(f(P),P=-1):w=!0,Rl(g,R-Q))):(C.sortIndex=J,t(s,C),x||y||(x=!0,Ll(j))),C},e.unstable_shouldYield=Pe,e.unstable_wrapCallback=function(C){var L=v;return function(){var R=v;v=L;try{return C.apply(this,arguments)}finally{v=R}}}})(Ms);Ts.exports=Ms;var hd=Ts.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var md=S,we=hd;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Os=new Set,Un={};function Ot(e,t){rn(e,t),rn(e+"Capture",t)}function rn(e,t){for(Un[e]=t,e=0;e<t.length;e++)Os.add(t[e])}var Ye=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ai=Object.prototype.hasOwnProperty,vd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,la={},ia={};function gd(e){return ai.call(ia,e)?!0:ai.call(la,e)?!1:vd.test(e)?ia[e]=!0:(la[e]=!0,!1)}function yd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function xd(e,t,n,r){if(t===null||typeof t>"u"||yd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function de(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ne[e]=new de(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ne[t]=new de(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ne[e]=new de(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ne[e]=new de(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ne[e]=new de(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ne[e]=new de(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ne[e]=new de(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ne[e]=new de(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ne[e]=new de(e,5,!1,e.toLowerCase(),null,!1,!1)});var oo=/[\-:]([a-z])/g;function ao(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(oo,ao);ne[t]=new de(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(oo,ao);ne[t]=new de(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(oo,ao);ne[t]=new de(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ne[e]=new de(e,1,!1,e.toLowerCase(),null,!1,!1)});ne.xlinkHref=new de("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ne[e]=new de(e,1,!1,e.toLowerCase(),null,!0,!0)});function so(e,t,n,r){var l=ne.hasOwnProperty(t)?ne[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(xd(t,n,l,r)&&(n=null),r||l===null?gd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Je=md.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pr=Symbol.for("react.element"),Bt=Symbol.for("react.portal"),At=Symbol.for("react.fragment"),uo=Symbol.for("react.strict_mode"),si=Symbol.for("react.profiler"),Is=Symbol.for("react.provider"),Fs=Symbol.for("react.context"),co=Symbol.for("react.forward_ref"),ui=Symbol.for("react.suspense"),ci=Symbol.for("react.suspense_list"),fo=Symbol.for("react.memo"),be=Symbol.for("react.lazy"),Ds=Symbol.for("react.offscreen"),oa=Symbol.iterator;function gn(e){return e===null||typeof e!="object"?null:(e=oa&&e[oa]||e["@@iterator"],typeof e=="function"?e:null)}var $=Object.assign,Ol;function Nn(e){if(Ol===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ol=t&&t[1]||""}return`
`+Ol+e}var Il=!1;function Fl(e,t){if(!e||Il)return"";Il=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,a=i.length-1;1<=o&&0<=a&&l[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(l[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||l[o]!==i[a]){var s=`
`+l[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=a);break}}}finally{Il=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Nn(e):""}function wd(e){switch(e.tag){case 5:return Nn(e.type);case 16:return Nn("Lazy");case 13:return Nn("Suspense");case 19:return Nn("SuspenseList");case 0:case 2:case 15:return e=Fl(e.type,!1),e;case 11:return e=Fl(e.type.render,!1),e;case 1:return e=Fl(e.type,!0),e;default:return""}}function di(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case At:return"Fragment";case Bt:return"Portal";case si:return"Profiler";case uo:return"StrictMode";case ui:return"Suspense";case ci:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Fs:return(e.displayName||"Context")+".Consumer";case Is:return(e._context.displayName||"Context")+".Provider";case co:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fo:return t=e.displayName||null,t!==null?t:di(e.type)||"Memo";case be:t=e._payload,e=e._init;try{return di(e(t))}catch{}}return null}function kd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return di(t);case 8:return t===uo?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Us(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Sd(e){var t=Us(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function hr(e){e._valueTracker||(e._valueTracker=Sd(e))}function Bs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Us(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function $r(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fi(e,t){var n=t.checked;return $({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function aa(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=mt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function As(e,t){t=t.checked,t!=null&&so(e,"checked",t,!1)}function pi(e,t){As(e,t);var n=mt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?hi(e,t.type,n):t.hasOwnProperty("defaultValue")&&hi(e,t.type,mt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function sa(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function hi(e,t,n){(t!=="number"||$r(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Cn=Array.isArray;function Jt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+mt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function mi(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return $({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ua(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(Cn(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:mt(n)}}function Vs(e,t){var n=mt(t.value),r=mt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ca(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function $s(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function vi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?$s(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var mr,Ws=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(mr=mr||document.createElement("div"),mr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=mr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Pn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},jd=["Webkit","ms","Moz","O"];Object.keys(Pn).forEach(function(e){jd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Pn[t]=Pn[e]})});function Hs(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Pn.hasOwnProperty(e)&&Pn[e]?(""+t).trim():t+"px"}function Qs(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Hs(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Ed=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gi(e,t){if(t){if(Ed[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function yi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xi=null;function po(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wi=null,qt=null,bt=null;function da(e){if(e=or(e)){if(typeof wi!="function")throw Error(k(280));var t=e.stateNode;t&&(t=yl(t),wi(e.stateNode,e.type,t))}}function Ks(e){qt?bt?bt.push(e):bt=[e]:qt=e}function Ys(){if(qt){var e=qt,t=bt;if(bt=qt=null,da(e),t)for(e=0;e<t.length;e++)da(t[e])}}function Xs(e,t){return e(t)}function Gs(){}var Dl=!1;function Zs(e,t,n){if(Dl)return e(t,n);Dl=!0;try{return Xs(e,t,n)}finally{Dl=!1,(qt!==null||bt!==null)&&(Gs(),Ys())}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=yl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var ki=!1;if(Ye)try{var yn={};Object.defineProperty(yn,"passive",{get:function(){ki=!0}}),window.addEventListener("test",yn,yn),window.removeEventListener("test",yn,yn)}catch{ki=!1}function Nd(e,t,n,r,l,i,o,a,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Ln=!1,Wr=null,Hr=!1,Si=null,Cd={onError:function(e){Ln=!0,Wr=e}};function zd(e,t,n,r,l,i,o,a,s){Ln=!1,Wr=null,Nd.apply(Cd,arguments)}function _d(e,t,n,r,l,i,o,a,s){if(zd.apply(this,arguments),Ln){if(Ln){var c=Wr;Ln=!1,Wr=null}else throw Error(k(198));Hr||(Hr=!0,Si=c)}}function It(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Js(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function fa(e){if(It(e)!==e)throw Error(k(188))}function Pd(e){var t=e.alternate;if(!t){if(t=It(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return fa(l),e;if(i===r)return fa(l),t;i=i.sibling}throw Error(k(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,a=l.child;a;){if(a===n){o=!0,n=l,r=i;break}if(a===r){o=!0,r=l,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=l;break}if(a===r){o=!0,r=i,n=l;break}a=a.sibling}if(!o)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function qs(e){return e=Pd(e),e!==null?bs(e):null}function bs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bs(e);if(t!==null)return t;e=e.sibling}return null}var eu=we.unstable_scheduleCallback,pa=we.unstable_cancelCallback,Ld=we.unstable_shouldYield,Rd=we.unstable_requestPaint,K=we.unstable_now,Td=we.unstable_getCurrentPriorityLevel,ho=we.unstable_ImmediatePriority,tu=we.unstable_UserBlockingPriority,Qr=we.unstable_NormalPriority,Md=we.unstable_LowPriority,nu=we.unstable_IdlePriority,hl=null,Ae=null;function Od(e){if(Ae&&typeof Ae.onCommitFiberRoot=="function")try{Ae.onCommitFiberRoot(hl,e,void 0,(e.current.flags&128)===128)}catch{}}var Oe=Math.clz32?Math.clz32:Dd,Id=Math.log,Fd=Math.LN2;function Dd(e){return e>>>=0,e===0?32:31-(Id(e)/Fd|0)|0}var vr=64,gr=4194304;function zn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Kr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var a=o&~l;a!==0?r=zn(a):(i&=o,i!==0&&(r=zn(i)))}else o=n&~l,o!==0?r=zn(o):i!==0&&(r=zn(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Oe(t),l=1<<n,r|=e[n],t&=~l;return r}function Ud(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Oe(i),a=1<<o,s=l[o];s===-1?(!(a&n)||a&r)&&(l[o]=Ud(a,t)):s<=t&&(e.expiredLanes|=a),i&=~a}}function ji(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ru(){var e=vr;return vr<<=1,!(vr&4194240)&&(vr=64),e}function Ul(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function lr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Oe(t),e[t]=n}function Ad(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Oe(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function mo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Oe(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var I=0;function lu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var iu,vo,ou,au,su,Ei=!1,yr=[],ot=null,at=null,st=null,Vn=new Map,$n=new Map,tt=[],Vd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ha(e,t){switch(e){case"focusin":case"focusout":ot=null;break;case"dragenter":case"dragleave":at=null;break;case"mouseover":case"mouseout":st=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":$n.delete(t.pointerId)}}function xn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=or(t),t!==null&&vo(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function $d(e,t,n,r,l){switch(t){case"focusin":return ot=xn(ot,e,t,n,r,l),!0;case"dragenter":return at=xn(at,e,t,n,r,l),!0;case"mouseover":return st=xn(st,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return Vn.set(i,xn(Vn.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,$n.set(i,xn($n.get(i)||null,e,t,n,r,l)),!0}return!1}function uu(e){var t=Et(e.target);if(t!==null){var n=It(t);if(n!==null){if(t=n.tag,t===13){if(t=Js(n),t!==null){e.blockedOn=t,su(e.priority,function(){ou(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ni(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xi=r,n.target.dispatchEvent(r),xi=null}else return t=or(n),t!==null&&vo(t),e.blockedOn=n,!1;t.shift()}return!0}function ma(e,t,n){Rr(e)&&n.delete(t)}function Wd(){Ei=!1,ot!==null&&Rr(ot)&&(ot=null),at!==null&&Rr(at)&&(at=null),st!==null&&Rr(st)&&(st=null),Vn.forEach(ma),$n.forEach(ma)}function wn(e,t){e.blockedOn===t&&(e.blockedOn=null,Ei||(Ei=!0,we.unstable_scheduleCallback(we.unstable_NormalPriority,Wd)))}function Wn(e){function t(l){return wn(l,e)}if(0<yr.length){wn(yr[0],e);for(var n=1;n<yr.length;n++){var r=yr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ot!==null&&wn(ot,e),at!==null&&wn(at,e),st!==null&&wn(st,e),Vn.forEach(t),$n.forEach(t),n=0;n<tt.length;n++)r=tt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<tt.length&&(n=tt[0],n.blockedOn===null);)uu(n),n.blockedOn===null&&tt.shift()}var en=Je.ReactCurrentBatchConfig,Yr=!0;function Hd(e,t,n,r){var l=I,i=en.transition;en.transition=null;try{I=1,go(e,t,n,r)}finally{I=l,en.transition=i}}function Qd(e,t,n,r){var l=I,i=en.transition;en.transition=null;try{I=4,go(e,t,n,r)}finally{I=l,en.transition=i}}function go(e,t,n,r){if(Yr){var l=Ni(e,t,n,r);if(l===null)Xl(e,t,r,Xr,n),ha(e,r);else if($d(l,e,t,n,r))r.stopPropagation();else if(ha(e,r),t&4&&-1<Vd.indexOf(e)){for(;l!==null;){var i=or(l);if(i!==null&&iu(i),i=Ni(e,t,n,r),i===null&&Xl(e,t,r,Xr,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else Xl(e,t,r,null,n)}}var Xr=null;function Ni(e,t,n,r){if(Xr=null,e=po(r),e=Et(e),e!==null)if(t=It(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Js(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Xr=e,null}function cu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Td()){case ho:return 1;case tu:return 4;case Qr:case Md:return 16;case nu:return 536870912;default:return 16}default:return 16}}var rt=null,yo=null,Tr=null;function du(){if(Tr)return Tr;var e,t=yo,n=t.length,r,l="value"in rt?rt.value:rt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return Tr=l.slice(e,1<r?1-r:void 0)}function Mr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xr(){return!0}function va(){return!1}function Se(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?xr:va,this.isPropagationStopped=va,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xr)},persist:function(){},isPersistent:xr}),t}var fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xo=Se(fn),ir=$({},fn,{view:0,detail:0}),Kd=Se(ir),Bl,Al,kn,ml=$({},ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kn&&(kn&&e.type==="mousemove"?(Bl=e.screenX-kn.screenX,Al=e.screenY-kn.screenY):Al=Bl=0,kn=e),Bl)},movementY:function(e){return"movementY"in e?e.movementY:Al}}),ga=Se(ml),Yd=$({},ml,{dataTransfer:0}),Xd=Se(Yd),Gd=$({},ir,{relatedTarget:0}),Vl=Se(Gd),Zd=$({},fn,{animationName:0,elapsedTime:0,pseudoElement:0}),Jd=Se(Zd),qd=$({},fn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),bd=Se(qd),ef=$({},fn,{data:0}),ya=Se(ef),tf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rf[e])?!!t[e]:!1}function wo(){return lf}var of=$({},ir,{key:function(e){if(e.key){var t=tf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Mr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wo,charCode:function(e){return e.type==="keypress"?Mr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Mr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),af=Se(of),sf=$({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xa=Se(sf),uf=$({},ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wo}),cf=Se(uf),df=$({},fn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ff=Se(df),pf=$({},ml,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hf=Se(pf),mf=[9,13,27,32],ko=Ye&&"CompositionEvent"in window,Rn=null;Ye&&"documentMode"in document&&(Rn=document.documentMode);var vf=Ye&&"TextEvent"in window&&!Rn,fu=Ye&&(!ko||Rn&&8<Rn&&11>=Rn),wa=" ",ka=!1;function pu(e,t){switch(e){case"keyup":return mf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vt=!1;function gf(e,t){switch(e){case"compositionend":return hu(t);case"keypress":return t.which!==32?null:(ka=!0,wa);case"textInput":return e=t.data,e===wa&&ka?null:e;default:return null}}function yf(e,t){if(Vt)return e==="compositionend"||!ko&&pu(e,t)?(e=du(),Tr=yo=rt=null,Vt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return fu&&t.locale!=="ko"?null:t.data;default:return null}}var xf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!xf[e.type]:t==="textarea"}function mu(e,t,n,r){Ks(r),t=Gr(t,"onChange"),0<t.length&&(n=new xo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Tn=null,Hn=null;function wf(e){Cu(e,0)}function vl(e){var t=Ht(e);if(Bs(t))return e}function kf(e,t){if(e==="change")return t}var vu=!1;if(Ye){var $l;if(Ye){var Wl="oninput"in document;if(!Wl){var ja=document.createElement("div");ja.setAttribute("oninput","return;"),Wl=typeof ja.oninput=="function"}$l=Wl}else $l=!1;vu=$l&&(!document.documentMode||9<document.documentMode)}function Ea(){Tn&&(Tn.detachEvent("onpropertychange",gu),Hn=Tn=null)}function gu(e){if(e.propertyName==="value"&&vl(Hn)){var t=[];mu(t,Hn,e,po(e)),Zs(wf,t)}}function Sf(e,t,n){e==="focusin"?(Ea(),Tn=t,Hn=n,Tn.attachEvent("onpropertychange",gu)):e==="focusout"&&Ea()}function jf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vl(Hn)}function Ef(e,t){if(e==="click")return vl(t)}function Nf(e,t){if(e==="input"||e==="change")return vl(t)}function Cf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Fe=typeof Object.is=="function"?Object.is:Cf;function Qn(e,t){if(Fe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!ai.call(t,l)||!Fe(e[l],t[l]))return!1}return!0}function Na(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ca(e,t){var n=Na(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Na(n)}}function yu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?yu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xu(){for(var e=window,t=$r();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=$r(e.document)}return t}function So(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function zf(e){var t=xu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&yu(n.ownerDocument.documentElement,n)){if(r!==null&&So(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Ca(n,i);var o=Ca(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var _f=Ye&&"documentMode"in document&&11>=document.documentMode,$t=null,Ci=null,Mn=null,zi=!1;function za(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zi||$t==null||$t!==$r(r)||(r=$t,"selectionStart"in r&&So(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mn&&Qn(Mn,r)||(Mn=r,r=Gr(Ci,"onSelect"),0<r.length&&(t=new xo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=$t)))}function wr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Wt={animationend:wr("Animation","AnimationEnd"),animationiteration:wr("Animation","AnimationIteration"),animationstart:wr("Animation","AnimationStart"),transitionend:wr("Transition","TransitionEnd")},Hl={},wu={};Ye&&(wu=document.createElement("div").style,"AnimationEvent"in window||(delete Wt.animationend.animation,delete Wt.animationiteration.animation,delete Wt.animationstart.animation),"TransitionEvent"in window||delete Wt.transitionend.transition);function gl(e){if(Hl[e])return Hl[e];if(!Wt[e])return e;var t=Wt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in wu)return Hl[e]=t[n];return e}var ku=gl("animationend"),Su=gl("animationiteration"),ju=gl("animationstart"),Eu=gl("transitionend"),Nu=new Map,_a="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function gt(e,t){Nu.set(e,t),Ot(t,[e])}for(var Ql=0;Ql<_a.length;Ql++){var Kl=_a[Ql],Pf=Kl.toLowerCase(),Lf=Kl[0].toUpperCase()+Kl.slice(1);gt(Pf,"on"+Lf)}gt(ku,"onAnimationEnd");gt(Su,"onAnimationIteration");gt(ju,"onAnimationStart");gt("dblclick","onDoubleClick");gt("focusin","onFocus");gt("focusout","onBlur");gt(Eu,"onTransitionEnd");rn("onMouseEnter",["mouseout","mouseover"]);rn("onMouseLeave",["mouseout","mouseover"]);rn("onPointerEnter",["pointerout","pointerover"]);rn("onPointerLeave",["pointerout","pointerover"]);Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _n="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rf=new Set("cancel close invalid load scroll toggle".split(" ").concat(_n));function Pa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,_d(r,t,void 0,e),e.currentTarget=null}function Cu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var a=r[o],s=a.instance,c=a.currentTarget;if(a=a.listener,s!==i&&l.isPropagationStopped())break e;Pa(l,a,c),i=s}else for(o=0;o<r.length;o++){if(a=r[o],s=a.instance,c=a.currentTarget,a=a.listener,s!==i&&l.isPropagationStopped())break e;Pa(l,a,c),i=s}}}if(Hr)throw e=Si,Hr=!1,Si=null,e}function D(e,t){var n=t[Ti];n===void 0&&(n=t[Ti]=new Set);var r=e+"__bubble";n.has(r)||(zu(t,e,2,!1),n.add(r))}function Yl(e,t,n){var r=0;t&&(r|=4),zu(n,e,r,t)}var kr="_reactListening"+Math.random().toString(36).slice(2);function Kn(e){if(!e[kr]){e[kr]=!0,Os.forEach(function(n){n!=="selectionchange"&&(Rf.has(n)||Yl(n,!1,e),Yl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[kr]||(t[kr]=!0,Yl("selectionchange",!1,t))}}function zu(e,t,n,r){switch(cu(t)){case 1:var l=Hd;break;case 4:l=Qd;break;default:l=go}n=l.bind(null,t,n,e),l=void 0,!ki||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Xl(e,t,n,r,l){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;o=o.return}for(;a!==null;){if(o=Et(a),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}a=a.parentNode}}r=r.return}Zs(function(){var c=i,m=po(n),p=[];e:{var v=Nu.get(e);if(v!==void 0){var y=xo,x=e;switch(e){case"keypress":if(Mr(n)===0)break e;case"keydown":case"keyup":y=af;break;case"focusin":x="focus",y=Vl;break;case"focusout":x="blur",y=Vl;break;case"beforeblur":case"afterblur":y=Vl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=ga;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Xd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=cf;break;case ku:case Su:case ju:y=Jd;break;case Eu:y=ff;break;case"scroll":y=Kd;break;case"wheel":y=hf;break;case"copy":case"cut":case"paste":y=bd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=xa}var w=(t&4)!==0,E=!w&&e==="scroll",f=w?v!==null?v+"Capture":null:v;w=[];for(var d=c,h;d!==null;){h=d;var g=h.stateNode;if(h.tag===5&&g!==null&&(h=g,f!==null&&(g=An(d,f),g!=null&&w.push(Yn(d,g,h)))),E)break;d=d.return}0<w.length&&(v=new y(v,x,null,n,m),p.push({event:v,listeners:w}))}}if(!(t&7)){e:{if(v=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",v&&n!==xi&&(x=n.relatedTarget||n.fromElement)&&(Et(x)||x[Xe]))break e;if((y||v)&&(v=m.window===m?m:(v=m.ownerDocument)?v.defaultView||v.parentWindow:window,y?(x=n.relatedTarget||n.toElement,y=c,x=x?Et(x):null,x!==null&&(E=It(x),x!==E||x.tag!==5&&x.tag!==6)&&(x=null)):(y=null,x=c),y!==x)){if(w=ga,g="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(w=xa,g="onPointerLeave",f="onPointerEnter",d="pointer"),E=y==null?v:Ht(y),h=x==null?v:Ht(x),v=new w(g,d+"leave",y,n,m),v.target=E,v.relatedTarget=h,g=null,Et(m)===c&&(w=new w(f,d+"enter",x,n,m),w.target=h,w.relatedTarget=E,g=w),E=g,y&&x)t:{for(w=y,f=x,d=0,h=w;h;h=Ut(h))d++;for(h=0,g=f;g;g=Ut(g))h++;for(;0<d-h;)w=Ut(w),d--;for(;0<h-d;)f=Ut(f),h--;for(;d--;){if(w===f||f!==null&&w===f.alternate)break t;w=Ut(w),f=Ut(f)}w=null}else w=null;y!==null&&La(p,v,y,w,!1),x!==null&&E!==null&&La(p,E,x,w,!0)}}e:{if(v=c?Ht(c):window,y=v.nodeName&&v.nodeName.toLowerCase(),y==="select"||y==="input"&&v.type==="file")var j=kf;else if(Sa(v))if(vu)j=Nf;else{j=jf;var z=Sf}else(y=v.nodeName)&&y.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(j=Ef);if(j&&(j=j(e,c))){mu(p,j,n,m);break e}z&&z(e,v,c),e==="focusout"&&(z=v._wrapperState)&&z.controlled&&v.type==="number"&&hi(v,"number",v.value)}switch(z=c?Ht(c):window,e){case"focusin":(Sa(z)||z.contentEditable==="true")&&($t=z,Ci=c,Mn=null);break;case"focusout":Mn=Ci=$t=null;break;case"mousedown":zi=!0;break;case"contextmenu":case"mouseup":case"dragend":zi=!1,za(p,n,m);break;case"selectionchange":if(_f)break;case"keydown":case"keyup":za(p,n,m)}var _;if(ko)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Vt?pu(e,n)&&(P="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(fu&&n.locale!=="ko"&&(Vt||P!=="onCompositionStart"?P==="onCompositionEnd"&&Vt&&(_=du()):(rt=m,yo="value"in rt?rt.value:rt.textContent,Vt=!0)),z=Gr(c,P),0<z.length&&(P=new ya(P,e,null,n,m),p.push({event:P,listeners:z}),_?P.data=_:(_=hu(n),_!==null&&(P.data=_)))),(_=vf?gf(e,n):yf(e,n))&&(c=Gr(c,"onBeforeInput"),0<c.length&&(m=new ya("onBeforeInput","beforeinput",null,n,m),p.push({event:m,listeners:c}),m.data=_))}Cu(p,t)})}function Yn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=An(e,n),i!=null&&r.unshift(Yn(e,i,l)),i=An(e,t),i!=null&&r.push(Yn(e,i,l))),e=e.return}return r}function Ut(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function La(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var a=n,s=a.alternate,c=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&c!==null&&(a=c,l?(s=An(n,i),s!=null&&o.unshift(Yn(n,s,a))):l||(s=An(n,i),s!=null&&o.push(Yn(n,s,a)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Tf=/\r\n?/g,Mf=/\u0000|\uFFFD/g;function Ra(e){return(typeof e=="string"?e:""+e).replace(Tf,`
`).replace(Mf,"")}function Sr(e,t,n){if(t=Ra(t),Ra(e)!==t&&n)throw Error(k(425))}function Zr(){}var _i=null,Pi=null;function Li(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ri=typeof setTimeout=="function"?setTimeout:void 0,Of=typeof clearTimeout=="function"?clearTimeout:void 0,Ta=typeof Promise=="function"?Promise:void 0,If=typeof queueMicrotask=="function"?queueMicrotask:typeof Ta<"u"?function(e){return Ta.resolve(null).then(e).catch(Ff)}:Ri;function Ff(e){setTimeout(function(){throw e})}function Gl(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Wn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Wn(t)}function ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ma(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var pn=Math.random().toString(36).slice(2),Be="__reactFiber$"+pn,Xn="__reactProps$"+pn,Xe="__reactContainer$"+pn,Ti="__reactEvents$"+pn,Df="__reactListeners$"+pn,Uf="__reactHandles$"+pn;function Et(e){var t=e[Be];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Xe]||n[Be]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ma(e);e!==null;){if(n=e[Be])return n;e=Ma(e)}return t}e=n,n=e.parentNode}return null}function or(e){return e=e[Be]||e[Xe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ht(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function yl(e){return e[Xn]||null}var Mi=[],Qt=-1;function yt(e){return{current:e}}function U(e){0>Qt||(e.current=Mi[Qt],Mi[Qt]=null,Qt--)}function F(e,t){Qt++,Mi[Qt]=e.current,e.current=t}var vt={},ae=yt(vt),he=yt(!1),Pt=vt;function ln(e,t){var n=e.type.contextTypes;if(!n)return vt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function me(e){return e=e.childContextTypes,e!=null}function Jr(){U(he),U(ae)}function Oa(e,t,n){if(ae.current!==vt)throw Error(k(168));F(ae,t),F(he,n)}function _u(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(k(108,kd(e)||"Unknown",l));return $({},n,r)}function qr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vt,Pt=ae.current,F(ae,e),F(he,he.current),!0}function Ia(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=_u(e,t,Pt),r.__reactInternalMemoizedMergedChildContext=e,U(he),U(ae),F(ae,e)):U(he),F(he,n)}var We=null,xl=!1,Zl=!1;function Pu(e){We===null?We=[e]:We.push(e)}function Bf(e){xl=!0,Pu(e)}function xt(){if(!Zl&&We!==null){Zl=!0;var e=0,t=I;try{var n=We;for(I=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}We=null,xl=!1}catch(l){throw We!==null&&(We=We.slice(e+1)),eu(ho,xt),l}finally{I=t,Zl=!1}}return null}var Kt=[],Yt=0,br=null,el=0,je=[],Ee=0,Lt=null,He=1,Qe="";function St(e,t){Kt[Yt++]=el,Kt[Yt++]=br,br=e,el=t}function Lu(e,t,n){je[Ee++]=He,je[Ee++]=Qe,je[Ee++]=Lt,Lt=e;var r=He;e=Qe;var l=32-Oe(r)-1;r&=~(1<<l),n+=1;var i=32-Oe(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,He=1<<32-Oe(t)+l|n<<l|r,Qe=i+e}else He=1<<i|n<<l|r,Qe=e}function jo(e){e.return!==null&&(St(e,1),Lu(e,1,0))}function Eo(e){for(;e===br;)br=Kt[--Yt],Kt[Yt]=null,el=Kt[--Yt],Kt[Yt]=null;for(;e===Lt;)Lt=je[--Ee],je[Ee]=null,Qe=je[--Ee],je[Ee]=null,He=je[--Ee],je[Ee]=null}var xe=null,ye=null,B=!1,Me=null;function Ru(e,t){var n=Ne(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Fa(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,xe=e,ye=ut(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,xe=e,ye=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Lt!==null?{id:He,overflow:Qe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ne(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,xe=e,ye=null,!0):!1;default:return!1}}function Oi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ii(e){if(B){var t=ye;if(t){var n=t;if(!Fa(e,t)){if(Oi(e))throw Error(k(418));t=ut(n.nextSibling);var r=xe;t&&Fa(e,t)?Ru(r,n):(e.flags=e.flags&-4097|2,B=!1,xe=e)}}else{if(Oi(e))throw Error(k(418));e.flags=e.flags&-4097|2,B=!1,xe=e}}}function Da(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xe=e}function jr(e){if(e!==xe)return!1;if(!B)return Da(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Li(e.type,e.memoizedProps)),t&&(t=ye)){if(Oi(e))throw Tu(),Error(k(418));for(;t;)Ru(e,t),t=ut(t.nextSibling)}if(Da(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ye=ut(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ye=null}}else ye=xe?ut(e.stateNode.nextSibling):null;return!0}function Tu(){for(var e=ye;e;)e=ut(e.nextSibling)}function on(){ye=xe=null,B=!1}function No(e){Me===null?Me=[e]:Me.push(e)}var Af=Je.ReactCurrentBatchConfig;function Sn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var a=l.refs;o===null?delete a[i]:a[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function Er(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ua(e){var t=e._init;return t(e._payload)}function Mu(e){function t(f,d){if(e){var h=f.deletions;h===null?(f.deletions=[d],f.flags|=16):h.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function l(f,d){return f=pt(f,d),f.index=0,f.sibling=null,f}function i(f,d,h){return f.index=h,e?(h=f.alternate,h!==null?(h=h.index,h<d?(f.flags|=2,d):h):(f.flags|=2,d)):(f.flags|=1048576,d)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function a(f,d,h,g){return d===null||d.tag!==6?(d=ri(h,f.mode,g),d.return=f,d):(d=l(d,h),d.return=f,d)}function s(f,d,h,g){var j=h.type;return j===At?m(f,d,h.props.children,g,h.key):d!==null&&(d.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===be&&Ua(j)===d.type)?(g=l(d,h.props),g.ref=Sn(f,d,h),g.return=f,g):(g=Ar(h.type,h.key,h.props,null,f.mode,g),g.ref=Sn(f,d,h),g.return=f,g)}function c(f,d,h,g){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=li(h,f.mode,g),d.return=f,d):(d=l(d,h.children||[]),d.return=f,d)}function m(f,d,h,g,j){return d===null||d.tag!==7?(d=_t(h,f.mode,g,j),d.return=f,d):(d=l(d,h),d.return=f,d)}function p(f,d,h){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ri(""+d,f.mode,h),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case pr:return h=Ar(d.type,d.key,d.props,null,f.mode,h),h.ref=Sn(f,null,d),h.return=f,h;case Bt:return d=li(d,f.mode,h),d.return=f,d;case be:var g=d._init;return p(f,g(d._payload),h)}if(Cn(d)||gn(d))return d=_t(d,f.mode,h,null),d.return=f,d;Er(f,d)}return null}function v(f,d,h,g){var j=d!==null?d.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return j!==null?null:a(f,d,""+h,g);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case pr:return h.key===j?s(f,d,h,g):null;case Bt:return h.key===j?c(f,d,h,g):null;case be:return j=h._init,v(f,d,j(h._payload),g)}if(Cn(h)||gn(h))return j!==null?null:m(f,d,h,g,null);Er(f,h)}return null}function y(f,d,h,g,j){if(typeof g=="string"&&g!==""||typeof g=="number")return f=f.get(h)||null,a(d,f,""+g,j);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case pr:return f=f.get(g.key===null?h:g.key)||null,s(d,f,g,j);case Bt:return f=f.get(g.key===null?h:g.key)||null,c(d,f,g,j);case be:var z=g._init;return y(f,d,h,z(g._payload),j)}if(Cn(g)||gn(g))return f=f.get(h)||null,m(d,f,g,j,null);Er(d,g)}return null}function x(f,d,h,g){for(var j=null,z=null,_=d,P=d=0,H=null;_!==null&&P<h.length;P++){_.index>P?(H=_,_=null):H=_.sibling;var M=v(f,_,h[P],g);if(M===null){_===null&&(_=H);break}e&&_&&M.alternate===null&&t(f,_),d=i(M,d,P),z===null?j=M:z.sibling=M,z=M,_=H}if(P===h.length)return n(f,_),B&&St(f,P),j;if(_===null){for(;P<h.length;P++)_=p(f,h[P],g),_!==null&&(d=i(_,d,P),z===null?j=_:z.sibling=_,z=_);return B&&St(f,P),j}for(_=r(f,_);P<h.length;P++)H=y(_,f,P,h[P],g),H!==null&&(e&&H.alternate!==null&&_.delete(H.key===null?P:H.key),d=i(H,d,P),z===null?j=H:z.sibling=H,z=H);return e&&_.forEach(function(Pe){return t(f,Pe)}),B&&St(f,P),j}function w(f,d,h,g){var j=gn(h);if(typeof j!="function")throw Error(k(150));if(h=j.call(h),h==null)throw Error(k(151));for(var z=j=null,_=d,P=d=0,H=null,M=h.next();_!==null&&!M.done;P++,M=h.next()){_.index>P?(H=_,_=null):H=_.sibling;var Pe=v(f,_,M.value,g);if(Pe===null){_===null&&(_=H);break}e&&_&&Pe.alternate===null&&t(f,_),d=i(Pe,d,P),z===null?j=Pe:z.sibling=Pe,z=Pe,_=H}if(M.done)return n(f,_),B&&St(f,P),j;if(_===null){for(;!M.done;P++,M=h.next())M=p(f,M.value,g),M!==null&&(d=i(M,d,P),z===null?j=M:z.sibling=M,z=M);return B&&St(f,P),j}for(_=r(f,_);!M.done;P++,M=h.next())M=y(_,f,P,M.value,g),M!==null&&(e&&M.alternate!==null&&_.delete(M.key===null?P:M.key),d=i(M,d,P),z===null?j=M:z.sibling=M,z=M);return e&&_.forEach(function(mn){return t(f,mn)}),B&&St(f,P),j}function E(f,d,h,g){if(typeof h=="object"&&h!==null&&h.type===At&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case pr:e:{for(var j=h.key,z=d;z!==null;){if(z.key===j){if(j=h.type,j===At){if(z.tag===7){n(f,z.sibling),d=l(z,h.props.children),d.return=f,f=d;break e}}else if(z.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===be&&Ua(j)===z.type){n(f,z.sibling),d=l(z,h.props),d.ref=Sn(f,z,h),d.return=f,f=d;break e}n(f,z);break}else t(f,z);z=z.sibling}h.type===At?(d=_t(h.props.children,f.mode,g,h.key),d.return=f,f=d):(g=Ar(h.type,h.key,h.props,null,f.mode,g),g.ref=Sn(f,d,h),g.return=f,f=g)}return o(f);case Bt:e:{for(z=h.key;d!==null;){if(d.key===z)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){n(f,d.sibling),d=l(d,h.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=li(h,f.mode,g),d.return=f,f=d}return o(f);case be:return z=h._init,E(f,d,z(h._payload),g)}if(Cn(h))return x(f,d,h,g);if(gn(h))return w(f,d,h,g);Er(f,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,d!==null&&d.tag===6?(n(f,d.sibling),d=l(d,h),d.return=f,f=d):(n(f,d),d=ri(h,f.mode,g),d.return=f,f=d),o(f)):n(f,d)}return E}var an=Mu(!0),Ou=Mu(!1),tl=yt(null),nl=null,Xt=null,Co=null;function zo(){Co=Xt=nl=null}function _o(e){var t=tl.current;U(tl),e._currentValue=t}function Fi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function tn(e,t){nl=e,Co=Xt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function ze(e){var t=e._currentValue;if(Co!==e)if(e={context:e,memoizedValue:t,next:null},Xt===null){if(nl===null)throw Error(k(308));Xt=e,nl.dependencies={lanes:0,firstContext:e}}else Xt=Xt.next=e;return t}var Nt=null;function Po(e){Nt===null?Nt=[e]:Nt.push(e)}function Iu(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Po(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ge(e,r)}function Ge(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var et=!1;function Lo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ke(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ct(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,O&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ge(e,n)}return l=r.interleaved,l===null?(t.next=t,Po(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ge(e,n)}function Or(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,mo(e,n)}}function Ba(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function rl(e,t,n,r){var l=e.updateQueue;et=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var s=a,c=s.next;s.next=null,o===null?i=c:o.next=c,o=s;var m=e.alternate;m!==null&&(m=m.updateQueue,a=m.lastBaseUpdate,a!==o&&(a===null?m.firstBaseUpdate=c:a.next=c,m.lastBaseUpdate=s))}if(i!==null){var p=l.baseState;o=0,m=c=s=null,a=i;do{var v=a.lane,y=a.eventTime;if((r&v)===v){m!==null&&(m=m.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=e,w=a;switch(v=t,y=n,w.tag){case 1:if(x=w.payload,typeof x=="function"){p=x.call(y,p,v);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,v=typeof x=="function"?x.call(y,p,v):x,v==null)break e;p=$({},p,v);break e;case 2:et=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,v=l.effects,v===null?l.effects=[a]:v.push(a))}else y={eventTime:y,lane:v,tag:a.tag,payload:a.payload,callback:a.callback,next:null},m===null?(c=m=y,s=p):m=m.next=y,o|=v;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;v=a,a=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);if(m===null&&(s=p),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);Tt|=o,e.lanes=o,e.memoizedState=p}}function Aa(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(k(191,l));l.call(r)}}}var ar={},Ve=yt(ar),Gn=yt(ar),Zn=yt(ar);function Ct(e){if(e===ar)throw Error(k(174));return e}function Ro(e,t){switch(F(Zn,t),F(Gn,e),F(Ve,ar),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:vi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=vi(t,e)}U(Ve),F(Ve,t)}function sn(){U(Ve),U(Gn),U(Zn)}function Du(e){Ct(Zn.current);var t=Ct(Ve.current),n=vi(t,e.type);t!==n&&(F(Gn,e),F(Ve,n))}function To(e){Gn.current===e&&(U(Ve),U(Gn))}var A=yt(0);function ll(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jl=[];function Mo(){for(var e=0;e<Jl.length;e++)Jl[e]._workInProgressVersionPrimary=null;Jl.length=0}var Ir=Je.ReactCurrentDispatcher,ql=Je.ReactCurrentBatchConfig,Rt=0,V=null,G=null,q=null,il=!1,On=!1,Jn=0,Vf=0;function re(){throw Error(k(321))}function Oo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Fe(e[n],t[n]))return!1;return!0}function Io(e,t,n,r,l,i){if(Rt=i,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ir.current=e===null||e.memoizedState===null?Qf:Kf,e=n(r,l),On){i=0;do{if(On=!1,Jn=0,25<=i)throw Error(k(301));i+=1,q=G=null,t.updateQueue=null,Ir.current=Yf,e=n(r,l)}while(On)}if(Ir.current=ol,t=G!==null&&G.next!==null,Rt=0,q=G=V=null,il=!1,t)throw Error(k(300));return e}function Fo(){var e=Jn!==0;return Jn=0,e}function Ue(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return q===null?V.memoizedState=q=e:q=q.next=e,q}function _e(){if(G===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var t=q===null?V.memoizedState:q.next;if(t!==null)q=t,G=e;else{if(e===null)throw Error(k(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},q===null?V.memoizedState=q=e:q=q.next=e}return q}function qn(e,t){return typeof t=="function"?t(e):t}function bl(e){var t=_e(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=G,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var a=o=null,s=null,c=i;do{var m=c.lane;if((Rt&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var p={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(a=s=p,o=r):s=s.next=p,V.lanes|=m,Tt|=m}c=c.next}while(c!==null&&c!==i);s===null?o=r:s.next=a,Fe(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,V.lanes|=i,Tt|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ei(e){var t=_e(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Fe(i,t.memoizedState)||(pe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Uu(){}function Bu(e,t){var n=V,r=_e(),l=t(),i=!Fe(r.memoizedState,l);if(i&&(r.memoizedState=l,pe=!0),r=r.queue,Do($u.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||q!==null&&q.memoizedState.tag&1){if(n.flags|=2048,bn(9,Vu.bind(null,n,r,l,t),void 0,null),b===null)throw Error(k(349));Rt&30||Au(n,t,l)}return l}function Au(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vu(e,t,n,r){t.value=n,t.getSnapshot=r,Wu(t)&&Hu(e)}function $u(e,t,n){return n(function(){Wu(t)&&Hu(e)})}function Wu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Fe(e,n)}catch{return!0}}function Hu(e){var t=Ge(e,1);t!==null&&Ie(t,e,1,-1)}function Va(e){var t=Ue();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qn,lastRenderedState:e},t.queue=e,e=e.dispatch=Hf.bind(null,V,e),[t.memoizedState,e]}function bn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Qu(){return _e().memoizedState}function Fr(e,t,n,r){var l=Ue();V.flags|=e,l.memoizedState=bn(1|t,n,void 0,r===void 0?null:r)}function wl(e,t,n,r){var l=_e();r=r===void 0?null:r;var i=void 0;if(G!==null){var o=G.memoizedState;if(i=o.destroy,r!==null&&Oo(r,o.deps)){l.memoizedState=bn(t,n,i,r);return}}V.flags|=e,l.memoizedState=bn(1|t,n,i,r)}function $a(e,t){return Fr(8390656,8,e,t)}function Do(e,t){return wl(2048,8,e,t)}function Ku(e,t){return wl(4,2,e,t)}function Yu(e,t){return wl(4,4,e,t)}function Xu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gu(e,t,n){return n=n!=null?n.concat([e]):null,wl(4,4,Xu.bind(null,t,e),n)}function Uo(){}function Zu(e,t){var n=_e();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Oo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ju(e,t){var n=_e();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Oo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function qu(e,t,n){return Rt&21?(Fe(n,t)||(n=ru(),V.lanes|=n,Tt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function $f(e,t){var n=I;I=n!==0&&4>n?n:4,e(!0);var r=ql.transition;ql.transition={};try{e(!1),t()}finally{I=n,ql.transition=r}}function bu(){return _e().memoizedState}function Wf(e,t,n){var r=ft(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},ec(e))tc(t,n);else if(n=Iu(e,t,n,r),n!==null){var l=ue();Ie(n,e,r,l),nc(n,t,r)}}function Hf(e,t,n){var r=ft(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(ec(e))tc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,a=i(o,n);if(l.hasEagerState=!0,l.eagerState=a,Fe(a,o)){var s=t.interleaved;s===null?(l.next=l,Po(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}finally{}n=Iu(e,t,l,r),n!==null&&(l=ue(),Ie(n,e,r,l),nc(n,t,r))}}function ec(e){var t=e.alternate;return e===V||t!==null&&t===V}function tc(e,t){On=il=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function nc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,mo(e,n)}}var ol={readContext:ze,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useInsertionEffect:re,useLayoutEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useMutableSource:re,useSyncExternalStore:re,useId:re,unstable_isNewReconciler:!1},Qf={readContext:ze,useCallback:function(e,t){return Ue().memoizedState=[e,t===void 0?null:t],e},useContext:ze,useEffect:$a,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Fr(4194308,4,Xu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Fr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Fr(4,2,e,t)},useMemo:function(e,t){var n=Ue();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ue();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Wf.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=Ue();return e={current:e},t.memoizedState=e},useState:Va,useDebugValue:Uo,useDeferredValue:function(e){return Ue().memoizedState=e},useTransition:function(){var e=Va(!1),t=e[0];return e=$f.bind(null,e[1]),Ue().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=V,l=Ue();if(B){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),b===null)throw Error(k(349));Rt&30||Au(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,$a($u.bind(null,r,i,e),[e]),r.flags|=2048,bn(9,Vu.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Ue(),t=b.identifierPrefix;if(B){var n=Qe,r=He;n=(r&~(1<<32-Oe(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Jn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Vf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Kf={readContext:ze,useCallback:Zu,useContext:ze,useEffect:Do,useImperativeHandle:Gu,useInsertionEffect:Ku,useLayoutEffect:Yu,useMemo:Ju,useReducer:bl,useRef:Qu,useState:function(){return bl(qn)},useDebugValue:Uo,useDeferredValue:function(e){var t=_e();return qu(t,G.memoizedState,e)},useTransition:function(){var e=bl(qn)[0],t=_e().memoizedState;return[e,t]},useMutableSource:Uu,useSyncExternalStore:Bu,useId:bu,unstable_isNewReconciler:!1},Yf={readContext:ze,useCallback:Zu,useContext:ze,useEffect:Do,useImperativeHandle:Gu,useInsertionEffect:Ku,useLayoutEffect:Yu,useMemo:Ju,useReducer:ei,useRef:Qu,useState:function(){return ei(qn)},useDebugValue:Uo,useDeferredValue:function(e){var t=_e();return G===null?t.memoizedState=e:qu(t,G.memoizedState,e)},useTransition:function(){var e=ei(qn)[0],t=_e().memoizedState;return[e,t]},useMutableSource:Uu,useSyncExternalStore:Bu,useId:bu,unstable_isNewReconciler:!1};function Re(e,t){if(e&&e.defaultProps){t=$({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Di(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:$({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var kl={isMounted:function(e){return(e=e._reactInternals)?It(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ue(),l=ft(e),i=Ke(r,l);i.payload=t,n!=null&&(i.callback=n),t=ct(e,i,l),t!==null&&(Ie(t,e,l,r),Or(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ue(),l=ft(e),i=Ke(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=ct(e,i,l),t!==null&&(Ie(t,e,l,r),Or(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ue(),r=ft(e),l=Ke(n,r);l.tag=2,t!=null&&(l.callback=t),t=ct(e,l,r),t!==null&&(Ie(t,e,r,n),Or(t,e,r))}};function Wa(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!Qn(n,r)||!Qn(l,i):!0}function rc(e,t,n){var r=!1,l=vt,i=t.contextType;return typeof i=="object"&&i!==null?i=ze(i):(l=me(t)?Pt:ae.current,r=t.contextTypes,i=(r=r!=null)?ln(e,l):vt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=kl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function Ha(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&kl.enqueueReplaceState(t,t.state,null)}function Ui(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Lo(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=ze(i):(i=me(t)?Pt:ae.current,l.context=ln(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Di(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&kl.enqueueReplaceState(l,l.state,null),rl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function un(e,t){try{var n="",r=t;do n+=wd(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function ti(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Bi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Xf=typeof WeakMap=="function"?WeakMap:Map;function lc(e,t,n){n=Ke(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){sl||(sl=!0,Gi=r),Bi(e,t)},n}function ic(e,t,n){n=Ke(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Bi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Bi(e,t),typeof r!="function"&&(dt===null?dt=new Set([this]):dt.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Qa(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Xf;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=sp.bind(null,e,t,n),t.then(e,e))}function Ka(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ya(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ke(-1,1),t.tag=2,ct(n,t,1))),n.lanes|=1),e)}var Gf=Je.ReactCurrentOwner,pe=!1;function se(e,t,n,r){t.child=e===null?Ou(t,null,n,r):an(t,e.child,n,r)}function Xa(e,t,n,r,l){n=n.render;var i=t.ref;return tn(t,l),r=Io(e,t,n,r,i,l),n=Fo(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ze(e,t,l)):(B&&n&&jo(t),t.flags|=1,se(e,t,r,l),t.child)}function Ga(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!Ko(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,oc(e,t,i,r,l)):(e=Ar(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Qn,n(o,r)&&e.ref===t.ref)return Ze(e,t,l)}return t.flags|=1,e=pt(i,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(Qn(i,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,Ze(e,t,l)}return Ai(e,t,n,r,l)}function ac(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(Zt,ge),ge|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,F(Zt,ge),ge|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,F(Zt,ge),ge|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,F(Zt,ge),ge|=r;return se(e,t,l,n),t.child}function sc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ai(e,t,n,r,l){var i=me(n)?Pt:ae.current;return i=ln(t,i),tn(t,l),n=Io(e,t,n,r,i,l),r=Fo(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ze(e,t,l)):(B&&r&&jo(t),t.flags|=1,se(e,t,n,l),t.child)}function Za(e,t,n,r,l){if(me(n)){var i=!0;qr(t)}else i=!1;if(tn(t,l),t.stateNode===null)Dr(e,t),rc(t,n,r),Ui(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,a=t.memoizedProps;o.props=a;var s=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=ze(c):(c=me(n)?Pt:ae.current,c=ln(t,c));var m=n.getDerivedStateFromProps,p=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||s!==c)&&Ha(t,o,r,c),et=!1;var v=t.memoizedState;o.state=v,rl(t,r,o,l),s=t.memoizedState,a!==r||v!==s||he.current||et?(typeof m=="function"&&(Di(t,n,m,r),s=t.memoizedState),(a=et||Wa(t,n,a,r,v,s,c))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),o.props=r,o.state=s,o.context=c,r=a):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Fu(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:Re(t.type,a),o.props=c,p=t.pendingProps,v=o.context,s=n.contextType,typeof s=="object"&&s!==null?s=ze(s):(s=me(n)?Pt:ae.current,s=ln(t,s));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||v!==s)&&Ha(t,o,r,s),et=!1,v=t.memoizedState,o.state=v,rl(t,r,o,l);var x=t.memoizedState;a!==p||v!==x||he.current||et?(typeof y=="function"&&(Di(t,n,y,r),x=t.memoizedState),(c=et||Wa(t,n,c,r,v,x,s)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,x,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,x,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),o.props=r,o.state=x,o.context=s,r=c):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),r=!1)}return Vi(e,t,n,r,i,l)}function Vi(e,t,n,r,l,i){sc(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&Ia(t,n,!1),Ze(e,t,i);r=t.stateNode,Gf.current=t;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=an(t,e.child,null,i),t.child=an(t,null,a,i)):se(e,t,a,i),t.memoizedState=r.state,l&&Ia(t,n,!0),t.child}function uc(e){var t=e.stateNode;t.pendingContext?Oa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Oa(e,t.context,!1),Ro(e,t.containerInfo)}function Ja(e,t,n,r,l){return on(),No(l),t.flags|=256,se(e,t,n,r),t.child}var $i={dehydrated:null,treeContext:null,retryLane:0};function Wi(e){return{baseLanes:e,cachePool:null,transitions:null}}function cc(e,t,n){var r=t.pendingProps,l=A.current,i=!1,o=(t.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),F(A,l&1),e===null)return Ii(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=El(o,r,0,null),e=_t(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Wi(n),t.memoizedState=$i,e):Bo(t,o));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return Zf(e,t,o,r,a,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,a=l.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=pt(l,s),r.subtreeFlags=l.subtreeFlags&14680064),a!==null?i=pt(a,i):(i=_t(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?Wi(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=$i,r}return i=e.child,e=i.sibling,r=pt(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Bo(e,t){return t=El({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Nr(e,t,n,r){return r!==null&&No(r),an(t,e.child,null,n),e=Bo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Zf(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=ti(Error(k(422))),Nr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=El({mode:"visible",children:r.children},l,0,null),i=_t(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&an(t,e.child,null,o),t.child.memoizedState=Wi(o),t.memoizedState=$i,i);if(!(t.mode&1))return Nr(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(k(419)),r=ti(i,r,void 0),Nr(e,t,o,r)}if(a=(o&e.childLanes)!==0,pe||a){if(r=b,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Ge(e,l),Ie(r,e,l,-1))}return Qo(),r=ti(Error(k(421))),Nr(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=up.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,ye=ut(l.nextSibling),xe=t,B=!0,Me=null,e!==null&&(je[Ee++]=He,je[Ee++]=Qe,je[Ee++]=Lt,He=e.id,Qe=e.overflow,Lt=t),t=Bo(t,r.children),t.flags|=4096,t)}function qa(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Fi(e.return,t,n)}function ni(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function dc(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(se(e,t,r.children,n),r=A.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qa(e,n,t);else if(e.tag===19)qa(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(F(A,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&ll(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ni(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&ll(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ni(t,!0,n,null,i);break;case"together":ni(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Dr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ze(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Tt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=pt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=pt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Jf(e,t,n){switch(t.tag){case 3:uc(t),on();break;case 5:Du(t);break;case 1:me(t.type)&&qr(t);break;case 4:Ro(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;F(tl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(F(A,A.current&1),t.flags|=128,null):n&t.child.childLanes?cc(e,t,n):(F(A,A.current&1),e=Ze(e,t,n),e!==null?e.sibling:null);F(A,A.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return dc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),F(A,A.current),r)break;return null;case 22:case 23:return t.lanes=0,ac(e,t,n)}return Ze(e,t,n)}var fc,Hi,pc,hc;fc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Hi=function(){};pc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Ct(Ve.current);var i=null;switch(n){case"input":l=fi(e,l),r=fi(e,r),i=[];break;case"select":l=$({},l,{value:void 0}),r=$({},r,{value:void 0}),i=[];break;case"textarea":l=mi(e,l),r=mi(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Zr)}gi(n,r);var o;n=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var a=l[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Un.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var s=r[c];if(a=l!=null?l[c]:void 0,r.hasOwnProperty(c)&&s!==a&&(s!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in s)s.hasOwnProperty(o)&&a[o]!==s[o]&&(n||(n={}),n[o]=s[o])}else n||(i||(i=[]),i.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(i=i||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Un.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&D("scroll",e),i||a===s||(i=[])):(i=i||[]).push(c,s))}n&&(i=i||[]).push("style",n);var c=i;(t.updateQueue=c)&&(t.flags|=4)}};hc=function(e,t,n,r){n!==r&&(t.flags|=4)};function jn(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function qf(e,t,n){var r=t.pendingProps;switch(Eo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return le(t),null;case 1:return me(t.type)&&Jr(),le(t),null;case 3:return r=t.stateNode,sn(),U(he),U(ae),Mo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(jr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Me!==null&&(qi(Me),Me=null))),Hi(e,t),le(t),null;case 5:To(t);var l=Ct(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)pc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return le(t),null}if(e=Ct(Ve.current),jr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Be]=t,r[Xn]=i,e=(t.mode&1)!==0,n){case"dialog":D("cancel",r),D("close",r);break;case"iframe":case"object":case"embed":D("load",r);break;case"video":case"audio":for(l=0;l<_n.length;l++)D(_n[l],r);break;case"source":D("error",r);break;case"img":case"image":case"link":D("error",r),D("load",r);break;case"details":D("toggle",r);break;case"input":aa(r,i),D("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},D("invalid",r);break;case"textarea":ua(r,i),D("invalid",r)}gi(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Sr(r.textContent,a,e),l=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Sr(r.textContent,a,e),l=["children",""+a]):Un.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&D("scroll",r)}switch(n){case"input":hr(r),sa(r,i,!0);break;case"textarea":hr(r),ca(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Zr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=$s(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Be]=t,e[Xn]=r,fc(e,t,!1,!1),t.stateNode=e;e:{switch(o=yi(n,r),n){case"dialog":D("cancel",e),D("close",e),l=r;break;case"iframe":case"object":case"embed":D("load",e),l=r;break;case"video":case"audio":for(l=0;l<_n.length;l++)D(_n[l],e);l=r;break;case"source":D("error",e),l=r;break;case"img":case"image":case"link":D("error",e),D("load",e),l=r;break;case"details":D("toggle",e),l=r;break;case"input":aa(e,r),l=fi(e,r),D("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=$({},r,{value:void 0}),D("invalid",e);break;case"textarea":ua(e,r),l=mi(e,r),D("invalid",e);break;default:l=r}gi(n,l),a=l;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="style"?Qs(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Ws(e,s)):i==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Bn(e,s):typeof s=="number"&&Bn(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Un.hasOwnProperty(i)?s!=null&&i==="onScroll"&&D("scroll",e):s!=null&&so(e,i,s,o))}switch(n){case"input":hr(e),sa(e,r,!1);break;case"textarea":hr(e),ca(e);break;case"option":r.value!=null&&e.setAttribute("value",""+mt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Jt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Jt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Zr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return le(t),null;case 6:if(e&&t.stateNode!=null)hc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=Ct(Zn.current),Ct(Ve.current),jr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Be]=t,(i=r.nodeValue!==n)&&(e=xe,e!==null))switch(e.tag){case 3:Sr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Sr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Be]=t,t.stateNode=r}return le(t),null;case 13:if(U(A),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&ye!==null&&t.mode&1&&!(t.flags&128))Tu(),on(),t.flags|=98560,i=!1;else if(i=jr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(k(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(k(317));i[Be]=t}else on(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;le(t),i=!1}else Me!==null&&(qi(Me),Me=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||A.current&1?Z===0&&(Z=3):Qo())),t.updateQueue!==null&&(t.flags|=4),le(t),null);case 4:return sn(),Hi(e,t),e===null&&Kn(t.stateNode.containerInfo),le(t),null;case 10:return _o(t.type._context),le(t),null;case 17:return me(t.type)&&Jr(),le(t),null;case 19:if(U(A),i=t.memoizedState,i===null)return le(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)jn(i,!1);else{if(Z!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=ll(e),o!==null){for(t.flags|=128,jn(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(A,A.current&1|2),t.child}e=e.sibling}i.tail!==null&&K()>cn&&(t.flags|=128,r=!0,jn(i,!1),t.lanes=4194304)}else{if(!r)if(e=ll(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),jn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!B)return le(t),null}else 2*K()-i.renderingStartTime>cn&&n!==1073741824&&(t.flags|=128,r=!0,jn(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=K(),t.sibling=null,n=A.current,F(A,r?n&1|2:n&1),t):(le(t),null);case 22:case 23:return Ho(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ge&1073741824&&(le(t),t.subtreeFlags&6&&(t.flags|=8192)):le(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function bf(e,t){switch(Eo(t),t.tag){case 1:return me(t.type)&&Jr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return sn(),U(he),U(ae),Mo(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return To(t),null;case 13:if(U(A),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));on()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return U(A),null;case 4:return sn(),null;case 10:return _o(t.type._context),null;case 22:case 23:return Ho(),null;case 24:return null;default:return null}}var Cr=!1,ie=!1,ep=typeof WeakSet=="function"?WeakSet:Set,N=null;function Gt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){W(e,t,r)}else n.current=null}function Qi(e,t,n){try{n()}catch(r){W(e,t,r)}}var ba=!1;function tp(e,t){if(_i=Yr,e=xu(),So(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,s=-1,c=0,m=0,p=e,v=null;t:for(;;){for(var y;p!==n||l!==0&&p.nodeType!==3||(a=o+l),p!==i||r!==0&&p.nodeType!==3||(s=o+r),p.nodeType===3&&(o+=p.nodeValue.length),(y=p.firstChild)!==null;)v=p,p=y;for(;;){if(p===e)break t;if(v===n&&++c===l&&(a=o),v===i&&++m===r&&(s=o),(y=p.nextSibling)!==null)break;p=v,v=p.parentNode}p=y}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Pi={focusedElem:e,selectionRange:n},Yr=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var w=x.memoizedProps,E=x.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?w:Re(t.type,w),E);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(g){W(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return x=ba,ba=!1,x}function In(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Qi(t,n,i)}l=l.next}while(l!==r)}}function Sl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ki(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function mc(e){var t=e.alternate;t!==null&&(e.alternate=null,mc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Be],delete t[Xn],delete t[Ti],delete t[Df],delete t[Uf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function vc(e){return e.tag===5||e.tag===3||e.tag===4}function es(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||vc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Zr));else if(r!==4&&(e=e.child,e!==null))for(Yi(e,t,n),e=e.sibling;e!==null;)Yi(e,t,n),e=e.sibling}function Xi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Xi(e,t,n),e=e.sibling;e!==null;)Xi(e,t,n),e=e.sibling}var ee=null,Te=!1;function qe(e,t,n){for(n=n.child;n!==null;)gc(e,t,n),n=n.sibling}function gc(e,t,n){if(Ae&&typeof Ae.onCommitFiberUnmount=="function")try{Ae.onCommitFiberUnmount(hl,n)}catch{}switch(n.tag){case 5:ie||Gt(n,t);case 6:var r=ee,l=Te;ee=null,qe(e,t,n),ee=r,Te=l,ee!==null&&(Te?(e=ee,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ee.removeChild(n.stateNode));break;case 18:ee!==null&&(Te?(e=ee,n=n.stateNode,e.nodeType===8?Gl(e.parentNode,n):e.nodeType===1&&Gl(e,n),Wn(e)):Gl(ee,n.stateNode));break;case 4:r=ee,l=Te,ee=n.stateNode.containerInfo,Te=!0,qe(e,t,n),ee=r,Te=l;break;case 0:case 11:case 14:case 15:if(!ie&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Qi(n,t,o),l=l.next}while(l!==r)}qe(e,t,n);break;case 1:if(!ie&&(Gt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){W(n,t,a)}qe(e,t,n);break;case 21:qe(e,t,n);break;case 22:n.mode&1?(ie=(r=ie)||n.memoizedState!==null,qe(e,t,n),ie=r):qe(e,t,n);break;default:qe(e,t,n)}}function ts(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new ep),t.forEach(function(r){var l=cp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Le(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,a=o;e:for(;a!==null;){switch(a.tag){case 5:ee=a.stateNode,Te=!1;break e;case 3:ee=a.stateNode.containerInfo,Te=!0;break e;case 4:ee=a.stateNode.containerInfo,Te=!0;break e}a=a.return}if(ee===null)throw Error(k(160));gc(i,o,l),ee=null,Te=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(c){W(l,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)yc(t,e),t=t.sibling}function yc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Le(t,e),De(e),r&4){try{In(3,e,e.return),Sl(3,e)}catch(w){W(e,e.return,w)}try{In(5,e,e.return)}catch(w){W(e,e.return,w)}}break;case 1:Le(t,e),De(e),r&512&&n!==null&&Gt(n,n.return);break;case 5:if(Le(t,e),De(e),r&512&&n!==null&&Gt(n,n.return),e.flags&32){var l=e.stateNode;try{Bn(l,"")}catch(w){W(e,e.return,w)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&As(l,i),yi(a,o);var c=yi(a,i);for(o=0;o<s.length;o+=2){var m=s[o],p=s[o+1];m==="style"?Qs(l,p):m==="dangerouslySetInnerHTML"?Ws(l,p):m==="children"?Bn(l,p):so(l,m,p,c)}switch(a){case"input":pi(l,i);break;case"textarea":Vs(l,i);break;case"select":var v=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?Jt(l,!!i.multiple,y,!1):v!==!!i.multiple&&(i.defaultValue!=null?Jt(l,!!i.multiple,i.defaultValue,!0):Jt(l,!!i.multiple,i.multiple?[]:"",!1))}l[Xn]=i}catch(w){W(e,e.return,w)}}break;case 6:if(Le(t,e),De(e),r&4){if(e.stateNode===null)throw Error(k(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(w){W(e,e.return,w)}}break;case 3:if(Le(t,e),De(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Wn(t.containerInfo)}catch(w){W(e,e.return,w)}break;case 4:Le(t,e),De(e);break;case 13:Le(t,e),De(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||($o=K())),r&4&&ts(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ie=(c=ie)||m,Le(t,e),ie=c):Le(t,e),De(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(N=e,m=e.child;m!==null;){for(p=N=m;N!==null;){switch(v=N,y=v.child,v.tag){case 0:case 11:case 14:case 15:In(4,v,v.return);break;case 1:Gt(v,v.return);var x=v.stateNode;if(typeof x.componentWillUnmount=="function"){r=v,n=v.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(w){W(r,n,w)}}break;case 5:Gt(v,v.return);break;case 22:if(v.memoizedState!==null){rs(p);continue}}y!==null?(y.return=v,N=y):rs(p)}m=m.sibling}e:for(m=null,p=e;;){if(p.tag===5){if(m===null){m=p;try{l=p.stateNode,c?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=p.stateNode,s=p.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=Hs("display",o))}catch(w){W(e,e.return,w)}}}else if(p.tag===6){if(m===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(w){W(e,e.return,w)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;m===p&&(m=null),p=p.return}m===p&&(m=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Le(t,e),De(e),r&4&&ts(e);break;case 21:break;default:Le(t,e),De(e)}}function De(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(vc(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Bn(l,""),r.flags&=-33);var i=es(e);Xi(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,a=es(e);Yi(e,a,o);break;default:throw Error(k(161))}}catch(s){W(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function np(e,t,n){N=e,xc(e)}function xc(e,t,n){for(var r=(e.mode&1)!==0;N!==null;){var l=N,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||Cr;if(!o){var a=l.alternate,s=a!==null&&a.memoizedState!==null||ie;a=Cr;var c=ie;if(Cr=o,(ie=s)&&!c)for(N=l;N!==null;)o=N,s=o.child,o.tag===22&&o.memoizedState!==null?ls(l):s!==null?(s.return=o,N=s):ls(l);for(;i!==null;)N=i,xc(i),i=i.sibling;N=l,Cr=a,ie=c}ns(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,N=i):ns(e)}}function ns(e){for(;N!==null;){var t=N;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||Sl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ie)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Re(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Aa(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Aa(t,o,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var p=m.dehydrated;p!==null&&Wn(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}ie||t.flags&512&&Ki(t)}catch(v){W(t,t.return,v)}}if(t===e){N=null;break}if(n=t.sibling,n!==null){n.return=t.return,N=n;break}N=t.return}}function rs(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var n=t.sibling;if(n!==null){n.return=t.return,N=n;break}N=t.return}}function ls(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Sl(4,t)}catch(s){W(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){W(t,l,s)}}var i=t.return;try{Ki(t)}catch(s){W(t,i,s)}break;case 5:var o=t.return;try{Ki(t)}catch(s){W(t,o,s)}}}catch(s){W(t,t.return,s)}if(t===e){N=null;break}var a=t.sibling;if(a!==null){a.return=t.return,N=a;break}N=t.return}}var rp=Math.ceil,al=Je.ReactCurrentDispatcher,Ao=Je.ReactCurrentOwner,Ce=Je.ReactCurrentBatchConfig,O=0,b=null,Y=null,te=0,ge=0,Zt=yt(0),Z=0,er=null,Tt=0,jl=0,Vo=0,Fn=null,fe=null,$o=0,cn=1/0,$e=null,sl=!1,Gi=null,dt=null,zr=!1,lt=null,ul=0,Dn=0,Zi=null,Ur=-1,Br=0;function ue(){return O&6?K():Ur!==-1?Ur:Ur=K()}function ft(e){return e.mode&1?O&2&&te!==0?te&-te:Af.transition!==null?(Br===0&&(Br=ru()),Br):(e=I,e!==0||(e=window.event,e=e===void 0?16:cu(e.type)),e):1}function Ie(e,t,n,r){if(50<Dn)throw Dn=0,Zi=null,Error(k(185));lr(e,n,r),(!(O&2)||e!==b)&&(e===b&&(!(O&2)&&(jl|=n),Z===4&&nt(e,te)),ve(e,r),n===1&&O===0&&!(t.mode&1)&&(cn=K()+500,xl&&xt()))}function ve(e,t){var n=e.callbackNode;Bd(e,t);var r=Kr(e,e===b?te:0);if(r===0)n!==null&&pa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&pa(n),t===1)e.tag===0?Bf(is.bind(null,e)):Pu(is.bind(null,e)),If(function(){!(O&6)&&xt()}),n=null;else{switch(lu(r)){case 1:n=ho;break;case 4:n=tu;break;case 16:n=Qr;break;case 536870912:n=nu;break;default:n=Qr}n=zc(n,wc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function wc(e,t){if(Ur=-1,Br=0,O&6)throw Error(k(327));var n=e.callbackNode;if(nn()&&e.callbackNode!==n)return null;var r=Kr(e,e===b?te:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=cl(e,r);else{t=r;var l=O;O|=2;var i=Sc();(b!==e||te!==t)&&($e=null,cn=K()+500,zt(e,t));do try{op();break}catch(a){kc(e,a)}while(!0);zo(),al.current=i,O=l,Y!==null?t=0:(b=null,te=0,t=Z)}if(t!==0){if(t===2&&(l=ji(e),l!==0&&(r=l,t=Ji(e,l))),t===1)throw n=er,zt(e,0),nt(e,r),ve(e,K()),n;if(t===6)nt(e,r);else{if(l=e.current.alternate,!(r&30)&&!lp(l)&&(t=cl(e,r),t===2&&(i=ji(e),i!==0&&(r=i,t=Ji(e,i))),t===1))throw n=er,zt(e,0),nt(e,r),ve(e,K()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:jt(e,fe,$e);break;case 3:if(nt(e,r),(r&130023424)===r&&(t=$o+500-K(),10<t)){if(Kr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ue(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ri(jt.bind(null,e,fe,$e),t);break}jt(e,fe,$e);break;case 4:if(nt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-Oe(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*rp(r/1960))-r,10<r){e.timeoutHandle=Ri(jt.bind(null,e,fe,$e),r);break}jt(e,fe,$e);break;case 5:jt(e,fe,$e);break;default:throw Error(k(329))}}}return ve(e,K()),e.callbackNode===n?wc.bind(null,e):null}function Ji(e,t){var n=Fn;return e.current.memoizedState.isDehydrated&&(zt(e,t).flags|=256),e=cl(e,t),e!==2&&(t=fe,fe=n,t!==null&&qi(t)),e}function qi(e){fe===null?fe=e:fe.push.apply(fe,e)}function lp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Fe(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function nt(e,t){for(t&=~Vo,t&=~jl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Oe(t),r=1<<n;e[n]=-1,t&=~r}}function is(e){if(O&6)throw Error(k(327));nn();var t=Kr(e,0);if(!(t&1))return ve(e,K()),null;var n=cl(e,t);if(e.tag!==0&&n===2){var r=ji(e);r!==0&&(t=r,n=Ji(e,r))}if(n===1)throw n=er,zt(e,0),nt(e,t),ve(e,K()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,jt(e,fe,$e),ve(e,K()),null}function Wo(e,t){var n=O;O|=1;try{return e(t)}finally{O=n,O===0&&(cn=K()+500,xl&&xt())}}function Mt(e){lt!==null&&lt.tag===0&&!(O&6)&&nn();var t=O;O|=1;var n=Ce.transition,r=I;try{if(Ce.transition=null,I=1,e)return e()}finally{I=r,Ce.transition=n,O=t,!(O&6)&&xt()}}function Ho(){ge=Zt.current,U(Zt)}function zt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Of(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(Eo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Jr();break;case 3:sn(),U(he),U(ae),Mo();break;case 5:To(r);break;case 4:sn();break;case 13:U(A);break;case 19:U(A);break;case 10:_o(r.type._context);break;case 22:case 23:Ho()}n=n.return}if(b=e,Y=e=pt(e.current,null),te=ge=t,Z=0,er=null,Vo=jl=Tt=0,fe=Fn=null,Nt!==null){for(t=0;t<Nt.length;t++)if(n=Nt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}Nt=null}return e}function kc(e,t){do{var n=Y;try{if(zo(),Ir.current=ol,il){for(var r=V.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}il=!1}if(Rt=0,q=G=V=null,On=!1,Jn=0,Ao.current=null,n===null||n.return===null){Z=1,er=t,Y=null;break}e:{var i=e,o=n.return,a=n,s=t;if(t=te,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=a,p=m.tag;if(!(m.mode&1)&&(p===0||p===11||p===15)){var v=m.alternate;v?(m.updateQueue=v.updateQueue,m.memoizedState=v.memoizedState,m.lanes=v.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Ka(o);if(y!==null){y.flags&=-257,Ya(y,o,a,i,t),y.mode&1&&Qa(i,c,t),t=y,s=c;var x=t.updateQueue;if(x===null){var w=new Set;w.add(s),t.updateQueue=w}else x.add(s);break e}else{if(!(t&1)){Qa(i,c,t),Qo();break e}s=Error(k(426))}}else if(B&&a.mode&1){var E=Ka(o);if(E!==null){!(E.flags&65536)&&(E.flags|=256),Ya(E,o,a,i,t),No(un(s,a));break e}}i=s=un(s,a),Z!==4&&(Z=2),Fn===null?Fn=[i]:Fn.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var f=lc(i,s,t);Ba(i,f);break e;case 1:a=s;var d=i.type,h=i.stateNode;if(!(i.flags&128)&&(typeof d.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(dt===null||!dt.has(h)))){i.flags|=65536,t&=-t,i.lanes|=t;var g=ic(i,a,t);Ba(i,g);break e}}i=i.return}while(i!==null)}Ec(n)}catch(j){t=j,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function Sc(){var e=al.current;return al.current=ol,e===null?ol:e}function Qo(){(Z===0||Z===3||Z===2)&&(Z=4),b===null||!(Tt&268435455)&&!(jl&268435455)||nt(b,te)}function cl(e,t){var n=O;O|=2;var r=Sc();(b!==e||te!==t)&&($e=null,zt(e,t));do try{ip();break}catch(l){kc(e,l)}while(!0);if(zo(),O=n,al.current=r,Y!==null)throw Error(k(261));return b=null,te=0,Z}function ip(){for(;Y!==null;)jc(Y)}function op(){for(;Y!==null&&!Ld();)jc(Y)}function jc(e){var t=Cc(e.alternate,e,ge);e.memoizedProps=e.pendingProps,t===null?Ec(e):Y=t,Ao.current=null}function Ec(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=bf(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Z=6,Y=null;return}}else if(n=qf(n,t,ge),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);Z===0&&(Z=5)}function jt(e,t,n){var r=I,l=Ce.transition;try{Ce.transition=null,I=1,ap(e,t,n,r)}finally{Ce.transition=l,I=r}return null}function ap(e,t,n,r){do nn();while(lt!==null);if(O&6)throw Error(k(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Ad(e,i),e===b&&(Y=b=null,te=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||zr||(zr=!0,zc(Qr,function(){return nn(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Ce.transition,Ce.transition=null;var o=I;I=1;var a=O;O|=4,Ao.current=null,tp(e,n),yc(n,e),zf(Pi),Yr=!!_i,Pi=_i=null,e.current=n,np(n),Rd(),O=a,I=o,Ce.transition=i}else e.current=n;if(zr&&(zr=!1,lt=e,ul=l),i=e.pendingLanes,i===0&&(dt=null),Od(n.stateNode),ve(e,K()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(sl)throw sl=!1,e=Gi,Gi=null,e;return ul&1&&e.tag!==0&&nn(),i=e.pendingLanes,i&1?e===Zi?Dn++:(Dn=0,Zi=e):Dn=0,xt(),null}function nn(){if(lt!==null){var e=lu(ul),t=Ce.transition,n=I;try{if(Ce.transition=null,I=16>e?16:e,lt===null)var r=!1;else{if(e=lt,lt=null,ul=0,O&6)throw Error(k(331));var l=O;for(O|=4,N=e.current;N!==null;){var i=N,o=i.child;if(N.flags&16){var a=i.deletions;if(a!==null){for(var s=0;s<a.length;s++){var c=a[s];for(N=c;N!==null;){var m=N;switch(m.tag){case 0:case 11:case 15:In(8,m,i)}var p=m.child;if(p!==null)p.return=m,N=p;else for(;N!==null;){m=N;var v=m.sibling,y=m.return;if(mc(m),m===c){N=null;break}if(v!==null){v.return=y,N=v;break}N=y}}}var x=i.alternate;if(x!==null){var w=x.child;if(w!==null){x.child=null;do{var E=w.sibling;w.sibling=null,w=E}while(w!==null)}}N=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,N=o;else e:for(;N!==null;){if(i=N,i.flags&2048)switch(i.tag){case 0:case 11:case 15:In(9,i,i.return)}var f=i.sibling;if(f!==null){f.return=i.return,N=f;break e}N=i.return}}var d=e.current;for(N=d;N!==null;){o=N;var h=o.child;if(o.subtreeFlags&2064&&h!==null)h.return=o,N=h;else e:for(o=d;N!==null;){if(a=N,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Sl(9,a)}}catch(j){W(a,a.return,j)}if(a===o){N=null;break e}var g=a.sibling;if(g!==null){g.return=a.return,N=g;break e}N=a.return}}if(O=l,xt(),Ae&&typeof Ae.onPostCommitFiberRoot=="function")try{Ae.onPostCommitFiberRoot(hl,e)}catch{}r=!0}return r}finally{I=n,Ce.transition=t}}return!1}function os(e,t,n){t=un(n,t),t=lc(e,t,1),e=ct(e,t,1),t=ue(),e!==null&&(lr(e,1,t),ve(e,t))}function W(e,t,n){if(e.tag===3)os(e,e,n);else for(;t!==null;){if(t.tag===3){os(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(dt===null||!dt.has(r))){e=un(n,e),e=ic(t,e,1),t=ct(t,e,1),e=ue(),t!==null&&(lr(t,1,e),ve(t,e));break}}t=t.return}}function sp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ue(),e.pingedLanes|=e.suspendedLanes&n,b===e&&(te&n)===n&&(Z===4||Z===3&&(te&130023424)===te&&500>K()-$o?zt(e,0):Vo|=n),ve(e,t)}function Nc(e,t){t===0&&(e.mode&1?(t=gr,gr<<=1,!(gr&130023424)&&(gr=4194304)):t=1);var n=ue();e=Ge(e,t),e!==null&&(lr(e,t,n),ve(e,n))}function up(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nc(e,n)}function cp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),Nc(e,n)}var Cc;Cc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||he.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,Jf(e,t,n);pe=!!(e.flags&131072)}else pe=!1,B&&t.flags&1048576&&Lu(t,el,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Dr(e,t),e=t.pendingProps;var l=ln(t,ae.current);tn(t,n),l=Io(null,t,r,e,l,n);var i=Fo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,me(r)?(i=!0,qr(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Lo(t),l.updater=kl,t.stateNode=l,l._reactInternals=t,Ui(t,r,e,n),t=Vi(null,t,r,!0,i,n)):(t.tag=0,B&&i&&jo(t),se(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Dr(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=fp(r),e=Re(r,e),l){case 0:t=Ai(null,t,r,e,n);break e;case 1:t=Za(null,t,r,e,n);break e;case 11:t=Xa(null,t,r,e,n);break e;case 14:t=Ga(null,t,r,Re(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),Ai(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),Za(e,t,r,l,n);case 3:e:{if(uc(t),e===null)throw Error(k(387));r=t.pendingProps,i=t.memoizedState,l=i.element,Fu(e,t),rl(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=un(Error(k(423)),t),t=Ja(e,t,r,n,l);break e}else if(r!==l){l=un(Error(k(424)),t),t=Ja(e,t,r,n,l);break e}else for(ye=ut(t.stateNode.containerInfo.firstChild),xe=t,B=!0,Me=null,n=Ou(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(on(),r===l){t=Ze(e,t,n);break e}se(e,t,r,n)}t=t.child}return t;case 5:return Du(t),e===null&&Ii(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,Li(r,l)?o=null:i!==null&&Li(r,i)&&(t.flags|=32),sc(e,t),se(e,t,o,n),t.child;case 6:return e===null&&Ii(t),null;case 13:return cc(e,t,n);case 4:return Ro(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=an(t,null,r,n):se(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),Xa(e,t,r,l,n);case 7:return se(e,t,t.pendingProps,n),t.child;case 8:return se(e,t,t.pendingProps.children,n),t.child;case 12:return se(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,F(tl,r._currentValue),r._currentValue=o,i!==null)if(Fe(i.value,o)){if(i.children===l.children&&!he.current){t=Ze(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=Ke(-1,n&-n),s.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Fi(i.return,n,t),a.lanes|=n;break}s=s.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(k(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Fi(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}se(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,tn(t,n),l=ze(l),r=r(l),t.flags|=1,se(e,t,r,n),t.child;case 14:return r=t.type,l=Re(r,t.pendingProps),l=Re(r.type,l),Ga(e,t,r,l,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),Dr(e,t),t.tag=1,me(r)?(e=!0,qr(t)):e=!1,tn(t,n),rc(t,r,l),Ui(t,r,l,n),Vi(null,t,r,!0,e,n);case 19:return dc(e,t,n);case 22:return ac(e,t,n)}throw Error(k(156,t.tag))};function zc(e,t){return eu(e,t)}function dp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ne(e,t,n,r){return new dp(e,t,n,r)}function Ko(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fp(e){if(typeof e=="function")return Ko(e)?1:0;if(e!=null){if(e=e.$$typeof,e===co)return 11;if(e===fo)return 14}return 2}function pt(e,t){var n=e.alternate;return n===null?(n=Ne(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ar(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")Ko(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case At:return _t(n.children,l,i,t);case uo:o=8,l|=8;break;case si:return e=Ne(12,n,t,l|2),e.elementType=si,e.lanes=i,e;case ui:return e=Ne(13,n,t,l),e.elementType=ui,e.lanes=i,e;case ci:return e=Ne(19,n,t,l),e.elementType=ci,e.lanes=i,e;case Ds:return El(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Is:o=10;break e;case Fs:o=9;break e;case co:o=11;break e;case fo:o=14;break e;case be:o=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=Ne(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function _t(e,t,n,r){return e=Ne(7,e,r,t),e.lanes=n,e}function El(e,t,n,r){return e=Ne(22,e,r,t),e.elementType=Ds,e.lanes=n,e.stateNode={isHidden:!1},e}function ri(e,t,n){return e=Ne(6,e,null,t),e.lanes=n,e}function li(e,t,n){return t=Ne(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function pp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ul(0),this.expirationTimes=Ul(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ul(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Yo(e,t,n,r,l,i,o,a,s){return e=new pp(e,t,n,a,s),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Ne(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lo(i),e}function hp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Bt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function _c(e){if(!e)return vt;e=e._reactInternals;e:{if(It(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(me(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(me(n))return _u(e,n,t)}return t}function Pc(e,t,n,r,l,i,o,a,s){return e=Yo(n,r,!0,e,l,i,o,a,s),e.context=_c(null),n=e.current,r=ue(),l=ft(n),i=Ke(r,l),i.callback=t??null,ct(n,i,l),e.current.lanes=l,lr(e,l,r),ve(e,r),e}function Nl(e,t,n,r){var l=t.current,i=ue(),o=ft(l);return n=_c(n),t.context===null?t.context=n:t.pendingContext=n,t=Ke(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ct(l,t,o),e!==null&&(Ie(e,l,o,i),Or(e,l,o)),o}function dl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function as(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Xo(e,t){as(e,t),(e=e.alternate)&&as(e,t)}function mp(){return null}var Lc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Go(e){this._internalRoot=e}Cl.prototype.render=Go.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));Nl(e,t,null,null)};Cl.prototype.unmount=Go.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mt(function(){Nl(null,e,null,null)}),t[Xe]=null}};function Cl(e){this._internalRoot=e}Cl.prototype.unstable_scheduleHydration=function(e){if(e){var t=au();e={blockedOn:null,target:e,priority:t};for(var n=0;n<tt.length&&t!==0&&t<tt[n].priority;n++);tt.splice(n,0,e),n===0&&uu(e)}};function Zo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ss(){}function vp(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var c=dl(o);i.call(c)}}var o=Pc(t,r,e,0,null,!1,!1,"",ss);return e._reactRootContainer=o,e[Xe]=o.current,Kn(e.nodeType===8?e.parentNode:e),Mt(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var a=r;r=function(){var c=dl(s);a.call(c)}}var s=Yo(e,0,!1,null,null,!1,!1,"",ss);return e._reactRootContainer=s,e[Xe]=s.current,Kn(e.nodeType===8?e.parentNode:e),Mt(function(){Nl(t,s,n,r)}),s}function _l(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var a=l;l=function(){var s=dl(o);a.call(s)}}Nl(t,o,e,l)}else o=vp(n,t,e,l,r);return dl(o)}iu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=zn(t.pendingLanes);n!==0&&(mo(t,n|1),ve(t,K()),!(O&6)&&(cn=K()+500,xt()))}break;case 13:Mt(function(){var r=Ge(e,1);if(r!==null){var l=ue();Ie(r,e,1,l)}}),Xo(e,1)}};vo=function(e){if(e.tag===13){var t=Ge(e,134217728);if(t!==null){var n=ue();Ie(t,e,134217728,n)}Xo(e,134217728)}};ou=function(e){if(e.tag===13){var t=ft(e),n=Ge(e,t);if(n!==null){var r=ue();Ie(n,e,t,r)}Xo(e,t)}};au=function(){return I};su=function(e,t){var n=I;try{return I=e,t()}finally{I=n}};wi=function(e,t,n){switch(t){case"input":if(pi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=yl(r);if(!l)throw Error(k(90));Bs(r),pi(r,l)}}}break;case"textarea":Vs(e,n);break;case"select":t=n.value,t!=null&&Jt(e,!!n.multiple,t,!1)}};Xs=Wo;Gs=Mt;var gp={usingClientEntryPoint:!1,Events:[or,Ht,yl,Ks,Ys,Wo]},En={findFiberByHostInstance:Et,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yp={bundleType:En.bundleType,version:En.version,rendererPackageName:En.rendererPackageName,rendererConfig:En.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Je.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=qs(e),e===null?null:e.stateNode},findFiberByHostInstance:En.findFiberByHostInstance||mp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _r=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_r.isDisabled&&_r.supportsFiber)try{hl=_r.inject(yp),Ae=_r}catch{}}ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gp;ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zo(t))throw Error(k(200));return hp(e,t,null,n)};ke.createRoot=function(e,t){if(!Zo(e))throw Error(k(299));var n=!1,r="",l=Lc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Yo(e,1,!1,null,null,n,!1,r,l),e[Xe]=t.current,Kn(e.nodeType===8?e.parentNode:e),new Go(t)};ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=qs(t),e=e===null?null:e.stateNode,e};ke.flushSync=function(e){return Mt(e)};ke.hydrate=function(e,t,n){if(!zl(t))throw Error(k(200));return _l(null,e,t,!0,n)};ke.hydrateRoot=function(e,t,n){if(!Zo(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=Lc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=Pc(t,null,e,1,n??null,l,!1,i,o),e[Xe]=t.current,Kn(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Cl(t)};ke.render=function(e,t,n){if(!zl(t))throw Error(k(200));return _l(null,e,t,!1,n)};ke.unmountComponentAtNode=function(e){if(!zl(e))throw Error(k(40));return e._reactRootContainer?(Mt(function(){_l(null,null,e,!1,function(){e._reactRootContainer=null,e[Xe]=null})}),!0):!1};ke.unstable_batchedUpdates=Wo;ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!zl(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return _l(e,t,n,!1,r)};ke.version="18.3.1-next-f1338f8080-20240426";function Rc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rc)}catch(e){console.error(e)}}Rc(),Rs.exports=ke;var xp=Rs.exports,us=xp;oi.createRoot=us.createRoot,oi.hydrateRoot=us.hydrateRoot;/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function tr(){return tr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},tr.apply(this,arguments)}var it;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(it||(it={}));const cs="popstate";function wp(e){e===void 0&&(e={});function t(r,l){let{pathname:i,search:o,hash:a}=r.location;return bi("",{pathname:i,search:o,hash:a},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function n(r,l){return typeof l=="string"?l:fl(l)}return Sp(t,n,null,e)}function X(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Jo(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function kp(){return Math.random().toString(36).substr(2,8)}function ds(e,t){return{usr:e.state,key:e.key,idx:t}}function bi(e,t,n,r){return n===void 0&&(n=null),tr({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?hn(t):t,{state:n,key:t&&t.key||r||kp()})}function fl(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function hn(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Sp(e,t,n,r){r===void 0&&(r={});let{window:l=document.defaultView,v5Compat:i=!1}=r,o=l.history,a=it.Pop,s=null,c=m();c==null&&(c=0,o.replaceState(tr({},o.state,{idx:c}),""));function m(){return(o.state||{idx:null}).idx}function p(){a=it.Pop;let E=m(),f=E==null?null:E-c;c=E,s&&s({action:a,location:w.location,delta:f})}function v(E,f){a=it.Push;let d=bi(w.location,E,f);c=m()+1;let h=ds(d,c),g=w.createHref(d);try{o.pushState(h,"",g)}catch(j){if(j instanceof DOMException&&j.name==="DataCloneError")throw j;l.location.assign(g)}i&&s&&s({action:a,location:w.location,delta:1})}function y(E,f){a=it.Replace;let d=bi(w.location,E,f);c=m();let h=ds(d,c),g=w.createHref(d);o.replaceState(h,"",g),i&&s&&s({action:a,location:w.location,delta:0})}function x(E){let f=l.location.origin!=="null"?l.location.origin:l.location.href,d=typeof E=="string"?E:fl(E);return d=d.replace(/ $/,"%20"),X(f,"No window.location.(origin|href) available to create URL for href: "+d),new URL(d,f)}let w={get action(){return a},get location(){return e(l,o)},listen(E){if(s)throw new Error("A history only accepts one active listener");return l.addEventListener(cs,p),s=E,()=>{l.removeEventListener(cs,p),s=null}},createHref(E){return t(l,E)},createURL:x,encodeLocation(E){let f=x(E);return{pathname:f.pathname,search:f.search,hash:f.hash}},push:v,replace:y,go(E){return o.go(E)}};return w}var fs;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(fs||(fs={}));function jp(e,t,n){return n===void 0&&(n="/"),Ep(e,t,n)}function Ep(e,t,n,r){let l=typeof t=="string"?hn(t):t,i=qo(l.pathname||"/",n);if(i==null)return null;let o=Tc(e);Np(o);let a=null;for(let s=0;a==null&&s<o.length;++s){let c=Dp(i);a=Op(o[s],c)}return a}function Tc(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let l=(i,o,a)=>{let s={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};s.relativePath.startsWith("/")&&(X(s.relativePath.startsWith(r),'Absolute route path "'+s.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),s.relativePath=s.relativePath.slice(r.length));let c=ht([r,s.relativePath]),m=n.concat(s);i.children&&i.children.length>0&&(X(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),Tc(i.children,t,m,c)),!(i.path==null&&!i.index)&&t.push({path:c,score:Tp(c,i.index),routesMeta:m})};return e.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))l(i,o);else for(let s of Mc(i.path))l(i,o,s)}),t}function Mc(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,l=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return l?[i,""]:[i];let o=Mc(r.join("/")),a=[];return a.push(...o.map(s=>s===""?i:[i,s].join("/"))),l&&a.push(...o),a.map(s=>e.startsWith("/")&&s===""?"/":s)}function Np(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:Mp(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const Cp=/^:[\w-]+$/,zp=3,_p=2,Pp=1,Lp=10,Rp=-2,ps=e=>e==="*";function Tp(e,t){let n=e.split("/"),r=n.length;return n.some(ps)&&(r+=Rp),t&&(r+=_p),n.filter(l=>!ps(l)).reduce((l,i)=>l+(Cp.test(i)?zp:i===""?Pp:Lp),r)}function Mp(e,t){return e.length===t.length&&e.slice(0,-1).every((r,l)=>r===t[l])?e[e.length-1]-t[t.length-1]:0}function Op(e,t,n){let{routesMeta:r}=e,l={},i="/",o=[];for(let a=0;a<r.length;++a){let s=r[a],c=a===r.length-1,m=i==="/"?t:t.slice(i.length)||"/",p=Ip({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},m),v=s.route;if(!p)return null;Object.assign(l,p.params),o.push({params:l,pathname:ht([i,p.pathname]),pathnameBase:$p(ht([i,p.pathnameBase])),route:v}),p.pathnameBase!=="/"&&(i=ht([i,p.pathnameBase]))}return o}function Ip(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Fp(e.path,e.caseSensitive,e.end),l=t.match(n);if(!l)return null;let i=l[0],o=i.replace(/(.)\/+$/,"$1"),a=l.slice(1);return{params:r.reduce((c,m,p)=>{let{paramName:v,isOptional:y}=m;if(v==="*"){let w=a[p]||"";o=i.slice(0,i.length-w.length).replace(/(.)\/+$/,"$1")}const x=a[p];return y&&!x?c[v]=void 0:c[v]=(x||"").replace(/%2F/g,"/"),c},{}),pathname:i,pathnameBase:o,pattern:e}}function Fp(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Jo(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],l="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,s)=>(r.push({paramName:a,isOptional:s!=null}),s?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),l+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?l+="\\/*$":e!==""&&e!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,t?void 0:"i"),r]}function Dp(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Jo(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function qo(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}const Up=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Bp=e=>Up.test(e);function Ap(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:l=""}=typeof e=="string"?hn(e):e,i;if(n)if(Bp(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Jo(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=hs(n.substring(1),"/"):i=hs(n,t)}else i=t;return{pathname:i,search:Wp(r),hash:Hp(l)}}function hs(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(l=>{l===".."?n.length>1&&n.pop():l!=="."&&n.push(l)}),n.length>1?n.join("/"):"/"}function ii(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Vp(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Oc(e,t){let n=Vp(e);return t?n.map((r,l)=>l===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Ic(e,t,n,r){r===void 0&&(r=!1);let l;typeof e=="string"?l=hn(e):(l=tr({},e),X(!l.pathname||!l.pathname.includes("?"),ii("?","pathname","search",l)),X(!l.pathname||!l.pathname.includes("#"),ii("#","pathname","hash",l)),X(!l.search||!l.search.includes("#"),ii("#","search","hash",l)));let i=e===""||l.pathname==="",o=i?"/":l.pathname,a;if(o==null)a=n;else{let p=t.length-1;if(!r&&o.startsWith("..")){let v=o.split("/");for(;v[0]==="..";)v.shift(),p-=1;l.pathname=v.join("/")}a=p>=0?t[p]:"/"}let s=Ap(l,a),c=o&&o!=="/"&&o.endsWith("/"),m=(i||o===".")&&n.endsWith("/");return!s.pathname.endsWith("/")&&(c||m)&&(s.pathname+="/"),s}const ht=e=>e.join("/").replace(/\/\/+/g,"/"),$p=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Wp=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Hp=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Qp(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Fc=["post","put","patch","delete"];new Set(Fc);const Kp=["get",...Fc];new Set(Kp);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function nr(){return nr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},nr.apply(this,arguments)}const bo=S.createContext(null),Yp=S.createContext(null),Ft=S.createContext(null),Pl=S.createContext(null),Dt=S.createContext({outlet:null,matches:[],isDataRoute:!1}),Dc=S.createContext(null);function Xp(e,t){let{relative:n}=t===void 0?{}:t;sr()||X(!1);let{basename:r,navigator:l}=S.useContext(Ft),{hash:i,pathname:o,search:a}=Bc(e,{relative:n}),s=o;return r!=="/"&&(s=o==="/"?r:ht([r,o])),l.createHref({pathname:s,search:a,hash:i})}function sr(){return S.useContext(Pl)!=null}function ur(){return sr()||X(!1),S.useContext(Pl).location}function Uc(e){S.useContext(Ft).static||S.useLayoutEffect(e)}function Gp(){let{isDataRoute:e}=S.useContext(Dt);return e?sh():Zp()}function Zp(){sr()||X(!1);let e=S.useContext(bo),{basename:t,future:n,navigator:r}=S.useContext(Ft),{matches:l}=S.useContext(Dt),{pathname:i}=ur(),o=JSON.stringify(Oc(l,n.v7_relativeSplatPath)),a=S.useRef(!1);return Uc(()=>{a.current=!0}),S.useCallback(function(c,m){if(m===void 0&&(m={}),!a.current)return;if(typeof c=="number"){r.go(c);return}let p=Ic(c,JSON.parse(o),i,m.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:ht([t,p.pathname])),(m.replace?r.replace:r.push)(p,m.state,m)},[t,r,o,i,e])}function Bc(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=S.useContext(Ft),{matches:l}=S.useContext(Dt),{pathname:i}=ur(),o=JSON.stringify(Oc(l,r.v7_relativeSplatPath));return S.useMemo(()=>Ic(e,JSON.parse(o),i,n==="path"),[e,o,i,n])}function Jp(e,t){return qp(e,t)}function qp(e,t,n,r){sr()||X(!1);let{navigator:l}=S.useContext(Ft),{matches:i}=S.useContext(Dt),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let s=o?o.pathnameBase:"/";o&&o.route;let c=ur(),m;if(t){var p;let E=typeof t=="string"?hn(t):t;s==="/"||(p=E.pathname)!=null&&p.startsWith(s)||X(!1),m=E}else m=c;let v=m.pathname||"/",y=v;if(s!=="/"){let E=s.replace(/^\//,"").split("/");y="/"+v.replace(/^\//,"").split("/").slice(E.length).join("/")}let x=jp(e,{pathname:y}),w=rh(x&&x.map(E=>Object.assign({},E,{params:Object.assign({},a,E.params),pathname:ht([s,l.encodeLocation?l.encodeLocation(E.pathname).pathname:E.pathname]),pathnameBase:E.pathnameBase==="/"?s:ht([s,l.encodeLocation?l.encodeLocation(E.pathnameBase).pathname:E.pathnameBase])})),i,n,r);return t&&w?S.createElement(Pl.Provider,{value:{location:nr({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:it.Pop}},w):w}function bp(){let e=ah(),t=Qp(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return S.createElement(S.Fragment,null,S.createElement("h2",null,"Unexpected Application Error!"),S.createElement("h3",{style:{fontStyle:"italic"}},t),n?S.createElement("pre",{style:l},n):null,null)}const eh=S.createElement(bp,null);class th extends S.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?S.createElement(Dt.Provider,{value:this.props.routeContext},S.createElement(Dc.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function nh(e){let{routeContext:t,match:n,children:r}=e,l=S.useContext(bo);return l&&l.static&&l.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=n.route.id),S.createElement(Dt.Provider,{value:t},r)}function rh(e,t,n,r){var l;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let o=e,a=(l=n)==null?void 0:l.errors;if(a!=null){let m=o.findIndex(p=>p.route.id&&(a==null?void 0:a[p.route.id])!==void 0);m>=0||X(!1),o=o.slice(0,Math.min(o.length,m+1))}let s=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let m=0;m<o.length;m++){let p=o[m];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(c=m),p.route.id){let{loaderData:v,errors:y}=n,x=p.route.loader&&v[p.route.id]===void 0&&(!y||y[p.route.id]===void 0);if(p.route.lazy||x){s=!0,c>=0?o=o.slice(0,c+1):o=[o[0]];break}}}return o.reduceRight((m,p,v)=>{let y,x=!1,w=null,E=null;n&&(y=a&&p.route.id?a[p.route.id]:void 0,w=p.route.errorElement||eh,s&&(c<0&&v===0?(uh("route-fallback"),x=!0,E=null):c===v&&(x=!0,E=p.route.hydrateFallbackElement||null)));let f=t.concat(o.slice(0,v+1)),d=()=>{let h;return y?h=w:x?h=E:p.route.Component?h=S.createElement(p.route.Component,null):p.route.element?h=p.route.element:h=m,S.createElement(nh,{match:p,routeContext:{outlet:m,matches:f,isDataRoute:n!=null},children:h})};return n&&(p.route.ErrorBoundary||p.route.errorElement||v===0)?S.createElement(th,{location:n.location,revalidation:n.revalidation,component:w,error:y,children:d(),routeContext:{outlet:null,matches:f,isDataRoute:!0}}):d()},null)}var Ac=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Ac||{}),Vc=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Vc||{});function lh(e){let t=S.useContext(bo);return t||X(!1),t}function ih(e){let t=S.useContext(Yp);return t||X(!1),t}function oh(e){let t=S.useContext(Dt);return t||X(!1),t}function $c(e){let t=oh(),n=t.matches[t.matches.length-1];return n.route.id||X(!1),n.route.id}function ah(){var e;let t=S.useContext(Dc),n=ih(),r=$c();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function sh(){let{router:e}=lh(Ac.UseNavigateStable),t=$c(Vc.UseNavigateStable),n=S.useRef(!1);return Uc(()=>{n.current=!0}),S.useCallback(function(l,i){i===void 0&&(i={}),n.current&&(typeof l=="number"?e.navigate(l):e.navigate(l,nr({fromRouteId:t},i)))},[e,t])}const ms={};function uh(e,t,n){ms[e]||(ms[e]=!0)}function ch(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Vr(e){X(!1)}function dh(e){let{basename:t="/",children:n=null,location:r,navigationType:l=it.Pop,navigator:i,static:o=!1,future:a}=e;sr()&&X(!1);let s=t.replace(/^\/*/,"/"),c=S.useMemo(()=>({basename:s,navigator:i,static:o,future:nr({v7_relativeSplatPath:!1},a)}),[s,a,i,o]);typeof r=="string"&&(r=hn(r));let{pathname:m="/",search:p="",hash:v="",state:y=null,key:x="default"}=r,w=S.useMemo(()=>{let E=qo(m,s);return E==null?null:{location:{pathname:E,search:p,hash:v,state:y,key:x},navigationType:l}},[s,m,p,v,y,x,l]);return w==null?null:S.createElement(Ft.Provider,{value:c},S.createElement(Pl.Provider,{children:n,value:w}))}function fh(e){let{children:t,location:n}=e;return Jp(eo(t),n)}new Promise(()=>{});function eo(e,t){t===void 0&&(t=[]);let n=[];return S.Children.forEach(e,(r,l)=>{if(!S.isValidElement(r))return;let i=[...t,l];if(r.type===S.Fragment){n.push.apply(n,eo(r.props.children,i));return}r.type!==Vr&&X(!1),!r.props.index||!r.props.children||X(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=eo(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function to(){return to=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},to.apply(this,arguments)}function ph(e,t){if(e==null)return{};var n={},r=Object.keys(e),l,i;for(i=0;i<r.length;i++)l=r[i],!(t.indexOf(l)>=0)&&(n[l]=e[l]);return n}function hh(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function mh(e,t){return e.button===0&&(!t||t==="_self")&&!hh(e)}const vh=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],gh="6";try{window.__reactRouterVersion=gh}catch{}const yh="startTransition",vs=ad[yh];function xh(e){let{basename:t,children:n,future:r,window:l}=e,i=S.useRef();i.current==null&&(i.current=wp({window:l,v5Compat:!0}));let o=i.current,[a,s]=S.useState({action:o.action,location:o.location}),{v7_startTransition:c}=r||{},m=S.useCallback(p=>{c&&vs?vs(()=>s(p)):s(p)},[s,c]);return S.useLayoutEffect(()=>o.listen(m),[o,m]),S.useEffect(()=>ch(r),[r]),S.createElement(dh,{basename:t,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const wh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",kh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,oe=S.forwardRef(function(t,n){let{onClick:r,relative:l,reloadDocument:i,replace:o,state:a,target:s,to:c,preventScrollReset:m,viewTransition:p}=t,v=ph(t,vh),{basename:y}=S.useContext(Ft),x,w=!1;if(typeof c=="string"&&kh.test(c)&&(x=c,wh))try{let h=new URL(window.location.href),g=c.startsWith("//")?new URL(h.protocol+c):new URL(c),j=qo(g.pathname,y);g.origin===h.origin&&j!=null?c=j+g.search+g.hash:w=!0}catch{}let E=Xp(c,{relative:l}),f=Sh(c,{replace:o,state:a,target:s,preventScrollReset:m,relative:l,viewTransition:p});function d(h){r&&r(h),h.defaultPrevented||f(h)}return S.createElement("a",to({},v,{href:x||E,onClick:w||i?r:d,ref:n,target:s}))});var gs;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(gs||(gs={}));var ys;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(ys||(ys={}));function Sh(e,t){let{target:n,replace:r,state:l,preventScrollReset:i,relative:o,viewTransition:a}=t===void 0?{}:t,s=Gp(),c=ur(),m=Bc(e,{relative:o});return S.useCallback(p=>{if(mh(p,n)){p.preventDefault();let v=r!==void 0?r:fl(c)===fl(m);s(e,{replace:v,state:l,preventScrollReset:i,relative:o,viewTransition:a})}},[c,s,m,r,l,n,e,i,o,a])}function jh(){const[e,t]=S.useState(!1),[n,r]=S.useState(!1),l=ur();S.useEffect(()=>{const a=()=>{t(window.scrollY>20)};return window.addEventListener("scroll",a),()=>window.removeEventListener("scroll",a)},[]);const i=[{path:"/",label:"首页"},{path:"/products",label:"产品"},{path:"/contact",label:"联系我们"}],o=a=>l.pathname===a;return u.jsxs("nav",{className:`navbar ${e?"scrolled":""}`,children:[u.jsxs("div",{className:"container navbar-container",children:[u.jsxs(oe,{to:"/",className:"logo",children:[u.jsx("div",{className:"logo-icon",children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:u.jsx("path",{d:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"})})}),u.jsx("span",{className:"logo-text",children:"智云科技"})]}),u.jsxs("div",{className:`nav-links ${n?"open":""}`,children:[i.map(a=>u.jsx(oe,{to:a.path,className:`nav-link ${o(a.path)?"active":""}`,onClick:()=>r(!1),children:a.label},a.path)),u.jsx(oe,{to:"/contact",className:"btn btn-primary nav-cta",onClick:()=>r(!1),children:"立即咨询"})]}),u.jsx("button",{className:"mobile-menu-btn",onClick:()=>r(!n),"aria-label":"Toggle menu",children:u.jsxs("span",{className:`hamburger ${n?"open":""}`,children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{})]})})]}),u.jsx("style",{children:`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          padding: 16px 0;
        }

        .navbar.scrolled {
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
          padding: 12px 0;
        }

        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: var(--gradient-primary);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .logo-icon svg {
          width: 20px;
          height: 20px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 40px;
        }

        .nav-link {
          color: var(--text-secondary);
          font-weight: 500;
          font-size: 15px;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--text-primary);
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--gradient-primary);
          border-radius: 2px;
        }

        .nav-cta {
          margin-left: 8px;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          padding: 8px;
          cursor: pointer;
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 24px;
        }

        .hamburger span {
          display: block;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 80%;
            max-width: 300px;
            height: 100vh;
            background: var(--bg-dark);
            flex-direction: column;
            padding: 80px 32px 32px;
            gap: 24px;
            transition: right 0.3s ease;
            border-left: 1px solid var(--border-color);
          }

          .nav-links.open {
            right: 0;
          }

          .nav-link {
            font-size: 18px;
            width: 100%;
            text-align: center;
            padding: 12px;
          }

          .nav-link.active::after {
            display: none;
          }

          .nav-cta {
            margin-left: 0;
            margin-top: 16px;
            width: 100%;
          }

          .mobile-menu-btn {
            display: block;
            z-index: 1001;
          }
        }
      `})]})}function Eh(){const e=new Date().getFullYear(),t={product:[{label:"智能云平台",href:"/products"},{label:"数据分析系统",href:"/products"},{label:"AI 解决方案",href:"/products"},{label:"企业定制服务",href:"/contact"}],company:[{label:"关于我们",href:"#"},{label:"新闻动态",href:"#"},{label:"加入我们",href:"#"},{label:"合作伙伴",href:"#"}],support:[{label:"帮助中心",href:"#"},{label:"技术文档",href:"#"},{label:"API 文档",href:"#"},{label:"联系我们",href:"/contact"}]};return u.jsxs("footer",{className:"footer",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"footer-content",children:[u.jsxs("div",{className:"footer-brand",children:[u.jsxs(oe,{to:"/",className:"footer-logo",children:[u.jsx("div",{className:"footer-logo-icon",children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:u.jsx("path",{d:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"})})}),u.jsx("span",{children:"智云科技"})]}),u.jsxs("p",{className:"footer-description",children:["专注于企业级智能解决方案，",u.jsx("br",{}),"助力数字化转型，驱动业务增长。"]}),u.jsxs("div",{className:"footer-social",children:[u.jsx("a",{href:"#",className:"social-link","aria-label":"WeChat",children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:u.jsx("path",{d:"M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"})})}),u.jsx("a",{href:"#",className:"social-link","aria-label":"Weibo",children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:u.jsx("path",{d:"M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.737 5.439l-.002.004zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.18.573h.014zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.579-.18-.405-.649.381-1.025.421-1.905.003-2.535-.786-1.19-2.937-1.127-5.399-.034 0 0-.772.34-.575-.275.381-1.217.324-2.229-.27-2.817-1.344-1.332-4.918.045-7.99 3.073C1.87 10.963.917 13.511.917 15.614c0 4.042 5.172 6.505 10.229 6.505 6.61 0 11.006-3.86 11.006-6.912 0-1.848-1.566-2.898-2.939-3.346l-.004-.002zm1.509-6.058c-.514-.585-1.273-.844-2.109-.754l.002-.002c-.282.031-.465.293-.429.576.035.284.296.469.578.438.524-.059 1.014.108 1.349.49.335.382.436.891.281 1.392-.074.243.062.499.304.573.242.074.497-.062.571-.305.253-.829.092-1.745-.547-2.408zm2.103.752c-.967-1.094-2.4-1.583-3.955-1.39-.283.037-.48.297-.442.581.038.283.298.479.581.442 1.176-.148 2.27.22 3.015 1.062.746.842.989 1.975.683 3.076-.073.243.063.499.306.573.243.074.498-.062.571-.305.396-1.397.073-2.898-.759-4.039z"})})}),u.jsx("a",{href:"#",className:"social-link","aria-label":"LinkedIn",children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:u.jsx("path",{d:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"})})})]})]}),u.jsxs("div",{className:"footer-links",children:[u.jsxs("div",{className:"footer-links-column",children:[u.jsx("h4",{children:"产品服务"}),u.jsx("ul",{children:t.product.map((n,r)=>u.jsx("li",{children:u.jsx(oe,{to:n.href,children:n.label})},r))})]}),u.jsxs("div",{className:"footer-links-column",children:[u.jsx("h4",{children:"关于公司"}),u.jsx("ul",{children:t.company.map((n,r)=>u.jsx("li",{children:u.jsx(oe,{to:n.href,children:n.label})},r))})]}),u.jsxs("div",{className:"footer-links-column",children:[u.jsx("h4",{children:"支持帮助"}),u.jsx("ul",{children:t.support.map((n,r)=>u.jsx("li",{children:u.jsx(oe,{to:n.href,children:n.label})},r))})]})]})]}),u.jsxs("div",{className:"footer-bottom",children:[u.jsxs("p",{children:["© ",e," 智云科技. 保留所有权利."]}),u.jsxs("div",{className:"footer-legal",children:[u.jsx("a",{href:"#",children:"隐私政策"}),u.jsx("a",{href:"#",children:"服务条款"}),u.jsx("a",{href:"#",children:"Cookie 设置"})]})]})]}),u.jsx("style",{children:`
        .footer {
          background: var(--bg-card);
          border-top: 1px solid var(--border-color);
          padding: 80px 0 32px;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1.5fr 2fr;
          gap: 80px;
          margin-bottom: 64px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 20px;
        }

        .footer-logo-icon {
          width: 36px;
          height: 36px;
          background: var(--gradient-primary);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .footer-logo-icon svg {
          width: 20px;
          height: 20px;
        }

        .footer-description {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 24px;
        }

        .footer-social {
          display: flex;
          gap: 16px;
        }

        .social-link {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: var(--primary-color);
          border-color: var(--primary-color);
          color: white;
          transform: translateY(-2px);
        }

        .social-link svg {
          width: 20px;
          height: 20px;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        .footer-links-column h4 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 20px;
        }

        .footer-links-column ul {
          list-style: none;
        }

        .footer-links-column li {
          margin-bottom: 12px;
        }

        .footer-links-column a {
          color: var(--text-secondary);
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .footer-links-column a:hover {
          color: var(--primary-light);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 32px;
          border-top: 1px solid var(--border-color);
        }

        .footer-bottom p {
          color: var(--text-secondary);
          font-size: 14px;
        }

        .footer-legal {
          display: flex;
          gap: 24px;
        }

        .footer-legal a {
          color: var(--text-secondary);
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .footer-legal a:hover {
          color: var(--primary-light);
        }

        @media (max-width: 968px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .footer-links {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .footer {
            padding: 60px 0 24px;
          }

          .footer-content {
            margin-bottom: 40px;
          }

          .footer-links {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }

          .footer-legal {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `})]})}function Nh(){const e=S.useRef(null);S.useEffect(()=>{const r=new IntersectionObserver(l=>{l.forEach(i=>{i.isIntersecting&&i.target.classList.add("animate-in")})},{threshold:.1});return document.querySelectorAll(".animate-on-scroll").forEach(l=>{r.observe(l)}),()=>r.disconnect()},[]);const t=[{icon:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:u.jsx("path",{d:"M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"})}),title:"智能数据分析",description:"基于 AI 的实时数据分析，帮助企业洞察业务趋势，做出数据驱动的决策。"},{icon:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:u.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),title:"企业级安全",description:"采用银行级加密技术，多重身份验证，确保企业数据安全无忧。"},{icon:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:u.jsx("path",{d:"M13 10V3L4 14h7v7l9-11h-7z"})}),title:"极速性能",description:"毫秒级响应速度，支持百万级并发，为业务增长提供强劲动力。"},{icon:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[u.jsx("path",{d:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}),u.jsx("circle",{cx:"9",cy:"7",r:"4"}),u.jsx("path",{d:"M23 21v-2a4 4 0 0 0-3-3.87"}),u.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]}),title:"团队协作",description:"支持多角色权限管理，实时协作编辑，提升团队工作效率。"}],n=[{title:"智云数据平台",description:"一站式大数据处理与分析平台",image:"📊"},{title:"AI 智能助手",description:"基于大语言模型的企业智能助手",image:"🤖"},{title:"云原生架构",description:"弹性可扩展的云端基础设施",image:"☁️"}];return u.jsxs("div",{className:"home",children:[u.jsxs("section",{className:"hero",ref:e,children:[u.jsx("div",{className:"grid-pattern"}),u.jsx("div",{className:"gradient-orb orb-1"}),u.jsx("div",{className:"gradient-orb orb-2"}),u.jsxs("div",{className:"container hero-container",children:[u.jsxs("div",{className:"hero-content",children:[u.jsxs("div",{className:"hero-badge animate-on-scroll",children:[u.jsx("span",{className:"badge-dot"}),"新一代企业智能平台"]}),u.jsxs("h1",{className:"hero-title animate-on-scroll",children:["数据驱动决策",u.jsx("br",{}),u.jsx("span",{className:"gradient-text",children:"智能引领未来"})]}),u.jsx("p",{className:"hero-description animate-on-scroll",children:"智云科技为企业提供全方位的数字化转型解决方案， 通过人工智能与大数据技术，助力企业实现智能化升级。"}),u.jsxs("div",{className:"hero-cta animate-on-scroll",children:[u.jsxs(oe,{to:"/contact",className:"btn btn-primary btn-large",children:["免费试用",u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:u.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})]}),u.jsx(oe,{to:"/products",className:"btn btn-secondary btn-large",children:"了解产品"})]}),u.jsxs("div",{className:"hero-stats animate-on-scroll",children:[u.jsxs("div",{className:"stat-item",children:[u.jsx("span",{className:"stat-number",children:"500+"}),u.jsx("span",{className:"stat-label",children:"企业客户"})]}),u.jsxs("div",{className:"stat-item",children:[u.jsx("span",{className:"stat-number",children:"99.9%"}),u.jsx("span",{className:"stat-label",children:"服务可用性"})]}),u.jsxs("div",{className:"stat-item",children:[u.jsx("span",{className:"stat-number",children:"24/7"}),u.jsx("span",{className:"stat-label",children:"技术支持"})]})]})]}),u.jsx("div",{className:"hero-visual animate-on-scroll",children:u.jsxs("div",{className:"hero-card",children:[u.jsxs("div",{className:"card-header",children:[u.jsxs("div",{className:"card-dots",children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{})]}),u.jsx("span",{className:"card-title",children:"实时数据监控"})]}),u.jsxs("div",{className:"card-content",children:[u.jsxs("div",{className:"chart-bar",children:[u.jsx("div",{className:"bar",style:{height:"60%"}}),u.jsx("div",{className:"bar",style:{height:"80%"}}),u.jsx("div",{className:"bar active",style:{height:"95%"}}),u.jsx("div",{className:"bar",style:{height:"70%"}}),u.jsx("div",{className:"bar",style:{height:"85%"}})]}),u.jsxs("div",{className:"metrics",children:[u.jsxs("div",{className:"metric",children:[u.jsx("span",{className:"metric-label",children:"处理速度"}),u.jsx("span",{className:"metric-value",children:"+128%"})]}),u.jsxs("div",{className:"metric",children:[u.jsx("span",{className:"metric-label",children:"效率提升"}),u.jsx("span",{className:"metric-value",children:"+85%"})]})]})]})]})})]})]}),u.jsx("section",{className:"features section",children:u.jsxs("div",{className:"container",children:[u.jsx("h2",{className:"section-title animate-on-scroll",children:"核心优势"}),u.jsx("p",{className:"section-subtitle animate-on-scroll",children:"我们提供全面的技术解决方案，帮助企业实现数字化转型"}),u.jsx("div",{className:"features-grid",children:t.map((r,l)=>u.jsxs("div",{className:"feature-card card animate-on-scroll",style:{animationDelay:`${l*.1}s`},children:[u.jsx("div",{className:"feature-icon",children:r.icon}),u.jsx("h3",{className:"feature-title",children:r.title}),u.jsx("p",{className:"feature-description",children:r.description})]},l))})]})}),u.jsx("section",{className:"products-preview section",children:u.jsxs("div",{className:"container",children:[u.jsx("h2",{className:"section-title animate-on-scroll",children:"产品服务"}),u.jsx("p",{className:"section-subtitle animate-on-scroll",children:"探索我们的核心产品，找到适合您业务的解决方案"}),u.jsx("div",{className:"products-grid",children:n.map((r,l)=>u.jsxs("div",{className:"product-card animate-on-scroll",style:{animationDelay:`${l*.1}s`},children:[u.jsx("div",{className:"product-image",children:r.image}),u.jsx("h3",{className:"product-title",children:r.title}),u.jsx("p",{className:"product-description",children:r.description}),u.jsxs(oe,{to:"/products",className:"product-link",children:["了解更多",u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:u.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})]})]},l))}),u.jsx("div",{className:"products-cta animate-on-scroll",children:u.jsx(oe,{to:"/products",className:"btn btn-primary",children:"查看全部产品"})})]})}),u.jsx("section",{className:"cta-section",children:u.jsx("div",{className:"container",children:u.jsxs("div",{className:"cta-content animate-on-scroll",children:[u.jsx("h2",{children:"准备好开始数字化转型了吗？"}),u.jsx("p",{children:"立即联系我们，获取专属解决方案和免费试用机会"}),u.jsxs("div",{className:"cta-buttons",children:[u.jsx(oe,{to:"/contact",className:"btn btn-primary btn-large",children:"免费咨询"}),u.jsx(oe,{to:"/contact",className:"btn btn-secondary btn-large",children:"预约演示"})]})]})})}),u.jsx("style",{children:`
        /* Hero Section */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0 80px;
          overflow: hidden;
        }

        .orb-1 {
          width: 600px;
          height: 600px;
          background: var(--primary-color);
          top: -200px;
          right: -200px;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: var(--secondary-color);
          bottom: -100px;
          left: -100px;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(37, 99, 235, 0.1);
          border: 1px solid rgba(37, 99, 235, 0.2);
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 14px;
          color: var(--primary-light);
          margin-bottom: 24px;
          width: fit-content;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: var(--primary-color);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 24px;
          color: var(--text-primary);
        }

        .gradient-text {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
          max-width: 520px;
          line-height: 1.7;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
        }

        .hero-cta svg {
          width: 18px;
          height: 18px;
        }

        .hero-stats {
          display: flex;
          gap: 48px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Hero Visual */
        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 28px;
          width: 100%;
          max-width: 400px;
          box-shadow: var(--shadow-lg);
          animation: float 6s ease-in-out infinite;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .card-dots {
          display: flex;
          gap: 6px;
        }

        .card-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .card-dots span:nth-child(1) { background: #ef4444; }
        .card-dots span:nth-child(2) { background: #f59e0b; }
        .card-dots span:nth-child(3) { background: #10b981; }

        .card-title {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .chart-bar {
          display: flex;
          align-items: flex-end;
          gap: 12px;
          height: 150px;
          padding: 20px;
          background: rgba(37, 99, 235, 0.05);
          border-radius: 12px;
        }

        .bar {
          flex: 1;
          background: var(--border-color);
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .bar.active {
          background: var(--gradient-primary);
        }

        .metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .metric {
          background: rgba(255, 255, 255, 0.03);
          padding: 16px;
          border-radius: 12px;
        }

        .metric-label {
          display: block;
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #10b981;
        }

        /* Features Section */
        .features {
          background: var(--bg-dark);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .feature-card {
          text-align: center;
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          background: var(--gradient-primary);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
        }

        .feature-icon svg {
          width: 28px;
          height: 28px;
        }

        .feature-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .feature-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Products Section */
        .products-preview {
          background: var(--bg-card);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          margin-bottom: 48px;
        }

        .product-card {
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 40px 32px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary-color);
          box-shadow: var(--shadow-glow);
        }

        .product-image {
          font-size: 4rem;
          margin-bottom: 24px;
        }

        .product-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .product-description {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 20px;
        }

        .product-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-light);
          font-weight: 500;
          font-size: 14px;
          transition: gap 0.3s ease;
        }

        .product-link:hover {
          gap: 10px;
        }

        .product-link svg {
          width: 16px;
          height: 16px;
        }

        .products-cta {
          text-align: center;
        }

        /* CTA Section */
        .cta-section {
          background: var(--gradient-primary);
          padding: 100px 0;
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.5;
        }

        .cta-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
        }

        .cta-content p {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 40px;
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .cta-buttons .btn-secondary {
          border-color: rgba(255, 255, 255, 0.3);
          color: white;
        }

        .cta-buttons .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
        }

        /* Animation */
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 60px;
            text-align: center;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-cta {
            justify-content: center;
          }

          .hero-stats {
            justify-content: center;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero {
            padding: 100px 0 60px;
          }

          .hero-title {
            font-size: 2.25rem;
          }

          .hero-description {
            font-size: 1rem;
          }

          .hero-cta {
            flex-direction: column;
            align-items: center;
          }

          .hero-stats {
            flex-direction: column;
            gap: 24px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }

          .cta-content h2 {
            font-size: 1.875rem;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
        }
      `})]})}function Ch(){S.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(l=>{l.isIntersecting&&l.target.classList.add("animate-in")})},{threshold:.1});return document.querySelectorAll(".animate-on-scroll").forEach(r=>{n.observe(r)}),()=>n.disconnect()},[]);const e=[{id:1,icon:"📊",title:"智云数据平台",subtitle:"DataCloud Platform",description:"一站式大数据处理与分析平台，支持海量数据实时处理，提供可视化数据洞察，助力企业数据驱动决策。",features:["实时数据处理","可视化报表","智能预警","多数据源接入"],price:"¥9,999",period:"/月起",popular:!0},{id:2,icon:"🤖",title:"AI 智能助手",subtitle:"AI Assistant Pro",description:"基于大语言模型的企业智能助手，支持智能客服、文档生成、代码辅助等多种场景，提升工作效率。",features:["智能对话","文档生成","代码辅助","知识库管理"],price:"¥4,999",period:"/月起",popular:!1},{id:3,icon:"☁️",title:"云原生架构",subtitle:"CloudNative Stack",description:"弹性可扩展的云端基础设施，支持容器化部署、自动扩缩容，为业务增长提供强劲动力。",features:["容器编排","自动扩缩容","微服务架构","DevOps集成"],price:"¥14,999",period:"/月起",popular:!1},{id:4,icon:"🔒",title:"企业安全网关",subtitle:"SecureGateway",description:"全方位企业网络安全解决方案，提供零信任架构、威胁检测、数据防泄漏等多重安全保障。",features:["零信任架构","威胁检测","数据防泄漏","访问控制"],price:"¥7,999",period:"/月起",popular:!1},{id:5,icon:"🔗",title:"API 开放平台",subtitle:"API Gateway",description:"统一的 API 管理与开放平台，支持 API 设计、发布、监控和 monetization，加速业务创新。",features:["API 设计","流量控制","监控分析","开发者门户"],price:"¥3,999",period:"/月起",popular:!1},{id:6,icon:"📱",title:"移动开发平台",subtitle:"MobileDev Suite",description:"跨平台移动应用开发解决方案，一套代码同时支持 iOS 和 Android，大幅降低开发成本。",features:["跨平台开发","热更新","性能监控","推送服务"],price:"¥5,999",period:"/月起",popular:!1}],t=[{title:"金融科技",description:"为金融机构提供安全合规的技术解决方案",image:"🏦"},{title:"智能制造",description:"助力制造业实现数字化转型和智能化升级",image:"🏭"},{title:"新零售",description:"全渠道零售解决方案，提升消费者体验",image:"🛒"},{title:"医疗健康",description:"医疗信息化解决方案，提高医疗服务质量",image:"🏥"}];return u.jsxs("div",{className:"products-page",children:[u.jsxs("section",{className:"products-hero",children:[u.jsx("div",{className:"grid-pattern"}),u.jsx("div",{className:"gradient-orb orb-1"}),u.jsx("div",{className:"container",children:u.jsxs("div",{className:"hero-content animate-on-scroll",children:[u.jsx("h1",{children:"产品与服务"}),u.jsx("p",{children:"为企业提供全方位的数字化解决方案，助力业务创新与增长"})]})})]}),u.jsx("section",{className:"products-list section",children:u.jsxs("div",{className:"container",children:[u.jsx("h2",{className:"section-title animate-on-scroll",children:"核心产品"}),u.jsx("p",{className:"section-subtitle animate-on-scroll",children:"选择适合您业务需求的产品，开启数字化转型之旅"}),u.jsx("div",{className:"products-grid",children:e.map((n,r)=>u.jsxs("div",{className:`product-detail-card animate-on-scroll ${n.popular?"popular":""}`,style:{animationDelay:`${r*.1}s`},children:[n.popular&&u.jsx("span",{className:"popular-badge",children:"热门推荐"}),u.jsxs("div",{className:"product-header",children:[u.jsx("div",{className:"product-icon",children:n.icon}),u.jsxs("div",{className:"product-titles",children:[u.jsx("h3",{children:n.title}),u.jsx("span",{className:"product-subtitle",children:n.subtitle})]})]}),u.jsx("p",{className:"product-desc",children:n.description}),u.jsx("ul",{className:"product-features",children:n.features.map((l,i)=>u.jsxs("li",{children:[u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:u.jsx("polyline",{points:"20 6 9 17 4 12"})}),l]},i))}),u.jsxs("div",{className:"product-footer",children:[u.jsxs("div",{className:"product-price",children:[u.jsx("span",{className:"price",children:n.price}),u.jsx("span",{className:"period",children:n.period})]}),u.jsx(oe,{to:"/contact",className:"btn btn-primary",children:"立即咨询"})]})]},n.id))})]})}),u.jsx("section",{className:"solutions section",children:u.jsxs("div",{className:"container",children:[u.jsx("h2",{className:"section-title animate-on-scroll",children:"行业解决方案"}),u.jsx("p",{className:"section-subtitle animate-on-scroll",children:"深耕行业场景，为不同领域提供专业的数字化解决方案"}),u.jsx("div",{className:"solutions-grid",children:t.map((n,r)=>u.jsxs("div",{className:"solution-card animate-on-scroll",style:{animationDelay:`${r*.1}s`},children:[u.jsx("div",{className:"solution-image",children:n.image}),u.jsx("h3",{children:n.title}),u.jsx("p",{children:n.description}),u.jsxs(oe,{to:"/contact",className:"solution-link",children:["了解详情",u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:u.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})]})]},r))})]})}),u.jsx("section",{className:"products-cta",children:u.jsx("div",{className:"container",children:u.jsxs("div",{className:"cta-box animate-on-scroll",children:[u.jsxs("div",{className:"cta-text",children:[u.jsx("h3",{children:"需要定制化解决方案？"}),u.jsx("p",{children:"我们的专家团队将为您量身定制最适合的技术方案"})]}),u.jsx(oe,{to:"/contact",className:"btn btn-primary btn-large",children:"联系我们"})]})})}),u.jsx("style",{children:`
        /* Products Hero */
        .products-hero {
          position: relative;
          padding: 160px 0 100px;
          background: var(--bg-dark);
          overflow: hidden;
        }

        .products-hero .orb-1 {
          width: 500px;
          height: 500px;
          background: var(--primary-color);
          top: -200px;
          right: -100px;
        }

        .products-hero .hero-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .products-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .products-hero p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Products List */
        .products-list {
          background: var(--bg-dark);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .product-detail-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 32px;
          position: relative;
          transition: all 0.3s ease;
        }

        .product-detail-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
          box-shadow: var(--shadow-glow);
        }

        .product-detail-card.popular {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 1px var(--primary-color);
        }

        .popular-badge {
          position: absolute;
          top: -1px;
          right: 24px;
          background: var(--gradient-primary);
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 6px 16px;
          border-radius: 0 0 8px 8px;
        }

        .product-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .product-icon {
          font-size: 2.5rem;
          width: 64px;
          height: 64px;
          background: rgba(37, 99, 235, 0.1);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-titles h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .product-subtitle {
          font-size: 13px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .product-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .product-features {
          list-style: none;
          margin-bottom: 24px;
        }

        .product-features li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: var(--text-primary);
          margin-bottom: 10px;
        }

        .product-features svg {
          width: 18px;
          height: 18px;
          color: #10b981;
          flex-shrink: 0;
        }

        .product-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 20px;
          border-top: 1px solid var(--border-color);
        }

        .product-price {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .product-price .price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .product-price .period {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Solutions Section */
        .solutions {
          background: var(--bg-card);
        }

        .solutions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .solution-card {
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 32px 24px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .solution-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
        }

        .solution-image {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .solution-card h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .solution-card p {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .solution-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-light);
          font-weight: 500;
          font-size: 14px;
          transition: gap 0.3s ease;
        }

        .solution-link:hover {
          gap: 10px;
        }

        .solution-link svg {
          width: 16px;
          height: 16px;
        }

        /* Products CTA */
        .products-cta {
          background: var(--bg-dark);
          padding: 60px 0 100px;
        }

        .cta-box {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .cta-text h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .cta-text p {
          color: var(--text-secondary);
        }

        /* Animation */
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .solutions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .products-hero {
            padding: 120px 0 60px;
          }

          .products-hero h1 {
            font-size: 2.25rem;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }

          .solutions-grid {
            grid-template-columns: 1fr;
          }

          .cta-box {
            flex-direction: column;
            text-align: center;
            padding: 32px;
          }

          .product-footer {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .product-footer .btn {
            width: 100%;
          }
        }
      `})]})}function zh(){const[e,t]=S.useState({name:"",phone:"",company:"",email:"",message:"",product:""}),[n,r]=S.useState(!1),[l,i]=S.useState(null);S.useEffect(()=>{const m=new IntersectionObserver(p=>{p.forEach(v=>{v.isIntersecting&&v.target.classList.add("animate-in")})},{threshold:.1});return document.querySelectorAll(".animate-on-scroll").forEach(p=>{m.observe(p)}),()=>m.disconnect()},[]);const o=m=>{const{name:p,value:v}=m.target;t(y=>({...y,[p]:v}))},a=async m=>{m.preventDefault(),r(!0),await new Promise(p=>setTimeout(p,1500)),i("success"),r(!1),t({name:"",phone:"",company:"",email:"",message:"",product:""}),setTimeout(()=>i(null),5e3)},s=[{icon:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:u.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),title:"电话咨询",content:"400-888-9999",description:"工作日 9:00-18:00"},{icon:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[u.jsx("path",{d:"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"}),u.jsx("polyline",{points:"22,6 12,13 2,6"})]}),title:"邮件联系",content:"contact@zhiyun.com",description:"24小时内回复"},{icon:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[u.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),u.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),title:"公司地址",content:"北京市朝阳区科技园区",description:"A座 18 层"}],c=[{value:"",label:"请选择感兴趣的产品"},{value:"datacloud",label:"智云数据平台"},{value:"ai-assistant",label:"AI 智能助手"},{value:"cloudnative",label:"云原生架构"},{value:"security",label:"企业安全网关"},{value:"api",label:"API 开放平台"},{value:"mobile",label:"移动开发平台"},{value:"other",label:"其他/定制需求"}];return u.jsxs("div",{className:"contact-page",children:[u.jsxs("section",{className:"contact-hero",children:[u.jsx("div",{className:"grid-pattern"}),u.jsx("div",{className:"gradient-orb orb-1"}),u.jsx("div",{className:"container",children:u.jsxs("div",{className:"hero-content animate-on-scroll",children:[u.jsx("h1",{children:"联系我们"}),u.jsx("p",{children:"期待与您的合作，让我们一起探讨如何助力您的业务发展"})]})})]}),u.jsx("section",{className:"contact-info section",children:u.jsx("div",{className:"container",children:u.jsx("div",{className:"info-grid",children:s.map((m,p)=>u.jsxs("div",{className:"info-card animate-on-scroll",style:{animationDelay:`${p*.1}s`},children:[u.jsx("div",{className:"info-icon",children:m.icon}),u.jsx("h3",{children:m.title}),u.jsx("p",{className:"info-content",children:m.content}),u.jsx("p",{className:"info-desc",children:m.description})]},p))})})}),u.jsx("section",{className:"contact-form-section section",children:u.jsx("div",{className:"container",children:u.jsxs("div",{className:"form-wrapper animate-on-scroll",children:[u.jsxs("div",{className:"form-header",children:[u.jsx("h2",{children:"预约咨询"}),u.jsx("p",{children:"填写以下信息，我们的专业顾问将在24小时内与您联系"})]}),l==="success"&&u.jsxs("div",{className:"success-message",children:[u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[u.jsx("path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14"}),u.jsx("polyline",{points:"22 4 12 14.01 9 11.01"})]}),u.jsxs("div",{children:[u.jsx("h4",{children:"提交成功！"}),u.jsx("p",{children:"感谢您的咨询，我们将尽快与您联系。"})]})]}),u.jsxs("form",{onSubmit:a,className:"contact-form",children:[u.jsxs("div",{className:"form-row",children:[u.jsxs("div",{className:"form-group",children:[u.jsxs("label",{className:"form-label",htmlFor:"name",children:["姓名 ",u.jsx("span",{className:"required",children:"*"})]}),u.jsx("input",{type:"text",id:"name",name:"name",className:"form-input",placeholder:"请输入您的姓名",value:e.name,onChange:o,required:!0})]}),u.jsxs("div",{className:"form-group",children:[u.jsxs("label",{className:"form-label",htmlFor:"phone",children:["电话 ",u.jsx("span",{className:"required",children:"*"})]}),u.jsx("input",{type:"tel",id:"phone",name:"phone",className:"form-input",placeholder:"请输入您的联系电话",value:e.phone,onChange:o,required:!0})]})]}),u.jsxs("div",{className:"form-row",children:[u.jsxs("div",{className:"form-group",children:[u.jsxs("label",{className:"form-label",htmlFor:"company",children:["公司名称 ",u.jsx("span",{className:"required",children:"*"})]}),u.jsx("input",{type:"text",id:"company",name:"company",className:"form-input",placeholder:"请输入您的公司名称",value:e.company,onChange:o,required:!0})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{className:"form-label",htmlFor:"email",children:"邮箱"}),u.jsx("input",{type:"email",id:"email",name:"email",className:"form-input",placeholder:"请输入您的邮箱地址",value:e.email,onChange:o})]})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{className:"form-label",htmlFor:"product",children:"感兴趣的产品"}),u.jsx("select",{id:"product",name:"product",className:"form-input",value:e.product,onChange:o,children:c.map(m=>u.jsx("option",{value:m.value,children:m.label},m.value))})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{className:"form-label",htmlFor:"message",children:"咨询内容"}),u.jsx("textarea",{id:"message",name:"message",className:"form-input",rows:"4",placeholder:"请描述您的需求或问题...",value:e.message,onChange:o})]}),u.jsx("button",{type:"submit",className:"btn btn-primary btn-large submit-btn",disabled:n,children:n?u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"spinner"}),"提交中..."]}):"提交咨询"})]})]})})}),u.jsx("section",{className:"map-section",children:u.jsx("div",{className:"map-placeholder",children:u.jsxs("div",{className:"map-content",children:[u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[u.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),u.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),u.jsx("h3",{children:"智云科技总部"}),u.jsx("p",{children:"北京市朝阳区科技园区 A座 18 层"})]})})}),u.jsx("style",{children:`
        /* Contact Hero */
        .contact-hero {
          position: relative;
          padding: 160px 0 100px;
          background: var(--bg-dark);
          overflow: hidden;
        }

        .contact-hero .orb-1 {
          width: 500px;
          height: 500px;
          background: var(--secondary-color);
          top: -200px;
          left: -100px;
        }

        .contact-hero .hero-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .contact-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-hero p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Contact Info */
        .contact-info {
          background: var(--bg-dark);
          padding-top: 0;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .info-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 40px 32px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .info-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
          box-shadow: var(--shadow-glow);
        }

        .info-icon {
          width: 64px;
          height: 64px;
          background: var(--gradient-primary);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
        }

        .info-icon svg {
          width: 28px;
          height: 28px;
        }

        .info-card h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .info-content {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--primary-light);
          margin-bottom: 8px;
        }

        .info-desc {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Contact Form Section */
        .contact-form-section {
          background: var(--bg-card);
        }

        .form-wrapper {
          max-width: 800px;
          margin: 0 auto;
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 48px;
        }

        .form-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .form-header h2 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .form-header p {
          color: var(--text-secondary);
        }

        .success-message {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          padding: 20px 24px;
          margin-bottom: 32px;
        }

        .success-message svg {
          width: 32px;
          height: 32px;
          color: #10b981;
          flex-shrink: 0;
        }

        .success-message h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #10b981;
          margin-bottom: 4px;
        }

        .success-message p {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .required {
          color: #ef4444;
        }

        select.form-input {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          background-size: 20px;
          padding-right: 48px;
        }

        textarea.form-input {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          margin-top: 16px;
          width: 100%;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Map Section */
        .map-section {
          height: 400px;
        }

        .map-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .map-placeholder::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .map-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .map-content svg {
          width: 64px;
          height: 64px;
          color: var(--primary-color);
          margin-bottom: 16px;
        }

        .map-content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .map-content p {
          color: var(--text-secondary);
        }

        /* Animation */
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .contact-hero {
            padding: 120px 0 60px;
          }

          .contact-hero h1 {
            font-size: 2.25rem;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }

          .form-wrapper {
            padding: 32px 24px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .form-header h2 {
            font-size: 1.5rem;
          }
        }
      `})]})}function _h(){return u.jsx(xh,{basename:"/tech-company-website",children:u.jsxs("div",{className:"app",children:[u.jsx(jh,{}),u.jsx("main",{children:u.jsxs(fh,{children:[u.jsx(Vr,{path:"/",element:u.jsx(Nh,{})}),u.jsx(Vr,{path:"/products",element:u.jsx(Ch,{})}),u.jsx(Vr,{path:"/contact",element:u.jsx(zh,{})})]})}),u.jsx(Eh,{})]})})}oi.createRoot(document.getElementById("root")).render(u.jsx(Ps.StrictMode,{children:u.jsx(_h,{})}));
