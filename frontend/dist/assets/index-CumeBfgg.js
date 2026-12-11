(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function O_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Du={exports:{}},Bo={},Nu={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kp;function F_(){if(Kp)return _t;Kp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.iterator;function S(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function x(z,ie,Fe){this.props=z,this.context=ie,this.refs=w,this.updater=Fe||M}x.prototype.isReactComponent={},x.prototype.setState=function(z,ie){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ie,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function v(){}v.prototype=x.prototype;function N(z,ie,Fe){this.props=z,this.context=ie,this.refs=w,this.updater=Fe||M}var D=N.prototype=new v;D.constructor=N,E(D,x.prototype),D.isPureReactComponent=!0;var R=Array.isArray,q=Object.prototype.hasOwnProperty,O={current:null},B={key:!0,ref:!0,__self:!0,__source:!0};function I(z,ie,Fe){var ee,pe={},we=null,xe=null;if(ie!=null)for(ee in ie.ref!==void 0&&(xe=ie.ref),ie.key!==void 0&&(we=""+ie.key),ie)q.call(ie,ee)&&!B.hasOwnProperty(ee)&&(pe[ee]=ie[ee]);var Pe=arguments.length-2;if(Pe===1)pe.children=Fe;else if(1<Pe){for(var De=Array(Pe),me=0;me<Pe;me++)De[me]=arguments[me+2];pe.children=De}if(z&&z.defaultProps)for(ee in Pe=z.defaultProps,Pe)pe[ee]===void 0&&(pe[ee]=Pe[ee]);return{$$typeof:s,type:z,key:we,ref:xe,props:pe,_owner:O.current}}function P(z,ie){return{$$typeof:s,type:z.type,key:ie,ref:z.ref,props:z.props,_owner:z._owner}}function C(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function F(z){var ie={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Fe){return ie[Fe]})}var ne=/\/+/g;function K(z,ie){return typeof z=="object"&&z!==null&&z.key!=null?F(""+z.key):ie.toString(36)}function oe(z,ie,Fe,ee,pe){var we=typeof z;(we==="undefined"||we==="boolean")&&(z=null);var xe=!1;if(z===null)xe=!0;else switch(we){case"string":case"number":xe=!0;break;case"object":switch(z.$$typeof){case s:case e:xe=!0}}if(xe)return xe=z,pe=pe(xe),z=ee===""?"."+K(xe,0):ee,R(pe)?(Fe="",z!=null&&(Fe=z.replace(ne,"$&/")+"/"),oe(pe,ie,Fe,"",function(me){return me})):pe!=null&&(C(pe)&&(pe=P(pe,Fe+(!pe.key||xe&&xe.key===pe.key?"":(""+pe.key).replace(ne,"$&/")+"/")+z)),ie.push(pe)),1;if(xe=0,ee=ee===""?".":ee+":",R(z))for(var Pe=0;Pe<z.length;Pe++){we=z[Pe];var De=ee+K(we,Pe);xe+=oe(we,ie,Fe,De,pe)}else if(De=S(z),typeof De=="function")for(z=De.call(z),Pe=0;!(we=z.next()).done;)we=we.value,De=ee+K(we,Pe++),xe+=oe(we,ie,Fe,De,pe);else if(we==="object")throw ie=String(z),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return xe}function he(z,ie,Fe){if(z==null)return z;var ee=[],pe=0;return oe(z,ee,"","",function(we){return ie.call(Fe,we,pe++)}),ee}function te(z){if(z._status===-1){var ie=z._result;ie=ie(),ie.then(function(Fe){(z._status===0||z._status===-1)&&(z._status=1,z._result=Fe)},function(Fe){(z._status===0||z._status===-1)&&(z._status=2,z._result=Fe)}),z._status===-1&&(z._status=0,z._result=ie)}if(z._status===1)return z._result.default;throw z._result}var ce={current:null},k={transition:null},ue={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:k,ReactCurrentOwner:O};function le(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:he,forEach:function(z,ie,Fe){he(z,function(){ie.apply(this,arguments)},Fe)},count:function(z){var ie=0;return he(z,function(){ie++}),ie},toArray:function(z){return he(z,function(ie){return ie})||[]},only:function(z){if(!C(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},_t.Component=x,_t.Fragment=t,_t.Profiler=a,_t.PureComponent=N,_t.StrictMode=r,_t.Suspense=f,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,_t.act=le,_t.cloneElement=function(z,ie,Fe){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var ee=E({},z.props),pe=z.key,we=z.ref,xe=z._owner;if(ie!=null){if(ie.ref!==void 0&&(we=ie.ref,xe=O.current),ie.key!==void 0&&(pe=""+ie.key),z.type&&z.type.defaultProps)var Pe=z.type.defaultProps;for(De in ie)q.call(ie,De)&&!B.hasOwnProperty(De)&&(ee[De]=ie[De]===void 0&&Pe!==void 0?Pe[De]:ie[De])}var De=arguments.length-2;if(De===1)ee.children=Fe;else if(1<De){Pe=Array(De);for(var me=0;me<De;me++)Pe[me]=arguments[me+2];ee.children=Pe}return{$$typeof:s,type:z.type,key:pe,ref:we,props:ee,_owner:xe}},_t.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},_t.createElement=I,_t.createFactory=function(z){var ie=I.bind(null,z);return ie.type=z,ie},_t.createRef=function(){return{current:null}},_t.forwardRef=function(z){return{$$typeof:d,render:z}},_t.isValidElement=C,_t.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:te}},_t.memo=function(z,ie){return{$$typeof:m,type:z,compare:ie===void 0?null:ie}},_t.startTransition=function(z){var ie=k.transition;k.transition={};try{z()}finally{k.transition=ie}},_t.unstable_act=le,_t.useCallback=function(z,ie){return ce.current.useCallback(z,ie)},_t.useContext=function(z){return ce.current.useContext(z)},_t.useDebugValue=function(){},_t.useDeferredValue=function(z){return ce.current.useDeferredValue(z)},_t.useEffect=function(z,ie){return ce.current.useEffect(z,ie)},_t.useId=function(){return ce.current.useId()},_t.useImperativeHandle=function(z,ie,Fe){return ce.current.useImperativeHandle(z,ie,Fe)},_t.useInsertionEffect=function(z,ie){return ce.current.useInsertionEffect(z,ie)},_t.useLayoutEffect=function(z,ie){return ce.current.useLayoutEffect(z,ie)},_t.useMemo=function(z,ie){return ce.current.useMemo(z,ie)},_t.useReducer=function(z,ie,Fe){return ce.current.useReducer(z,ie,Fe)},_t.useRef=function(z){return ce.current.useRef(z)},_t.useState=function(z){return ce.current.useState(z)},_t.useSyncExternalStore=function(z,ie,Fe){return ce.current.useSyncExternalStore(z,ie,Fe)},_t.useTransition=function(){return ce.current.useTransition()},_t.version="18.3.1",_t}var Zp;function ch(){return Zp||(Zp=1,Nu.exports=F_()),Nu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function k_(){if(Jp)return Bo;Jp=1;var s=ch(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,m){var g,y={},S=null,M=null;m!==void 0&&(S=""+m),f.key!==void 0&&(S=""+f.key),f.ref!==void 0&&(M=f.ref);for(g in f)r.call(f,g)&&!l.hasOwnProperty(g)&&(y[g]=f[g]);if(d&&d.defaultProps)for(g in f=d.defaultProps,f)y[g]===void 0&&(y[g]=f[g]);return{$$typeof:e,type:d,key:S,ref:M,props:y,_owner:a.current}}return Bo.Fragment=t,Bo.jsx=u,Bo.jsxs=u,Bo}var Qp;function z_(){return Qp||(Qp=1,Du.exports=k_()),Du.exports}var _=z_(),it=ch();const B_=O_(it);var ll={},Iu={exports:{}},On={},Uu={exports:{}},Ou={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em;function H_(){return em||(em=1,(function(s){function e(k,ue){var le=k.length;k.push(ue);e:for(;0<le;){var z=le-1>>>1,ie=k[z];if(0<a(ie,ue))k[z]=ue,k[le]=ie,le=z;else break e}}function t(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var ue=k[0],le=k.pop();if(le!==ue){k[0]=le;e:for(var z=0,ie=k.length,Fe=ie>>>1;z<Fe;){var ee=2*(z+1)-1,pe=k[ee],we=ee+1,xe=k[we];if(0>a(pe,le))we<ie&&0>a(xe,pe)?(k[z]=xe,k[we]=le,z=we):(k[z]=pe,k[ee]=le,z=ee);else if(we<ie&&0>a(xe,le))k[z]=xe,k[we]=le,z=we;else break e}}return ue}function a(k,ue){var le=k.sortIndex-ue.sortIndex;return le!==0?le:k.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],m=[],g=1,y=null,S=3,M=!1,E=!1,w=!1,x=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(k){for(var ue=t(m);ue!==null;){if(ue.callback===null)r(m);else if(ue.startTime<=k)r(m),ue.sortIndex=ue.expirationTime,e(f,ue);else break;ue=t(m)}}function R(k){if(w=!1,D(k),!E)if(t(f)!==null)E=!0,te(q);else{var ue=t(m);ue!==null&&ce(R,ue.startTime-k)}}function q(k,ue){E=!1,w&&(w=!1,v(I),I=-1),M=!0;var le=S;try{for(D(ue),y=t(f);y!==null&&(!(y.expirationTime>ue)||k&&!F());){var z=y.callback;if(typeof z=="function"){y.callback=null,S=y.priorityLevel;var ie=z(y.expirationTime<=ue);ue=s.unstable_now(),typeof ie=="function"?y.callback=ie:y===t(f)&&r(f),D(ue)}else r(f);y=t(f)}if(y!==null)var Fe=!0;else{var ee=t(m);ee!==null&&ce(R,ee.startTime-ue),Fe=!1}return Fe}finally{y=null,S=le,M=!1}}var O=!1,B=null,I=-1,P=5,C=-1;function F(){return!(s.unstable_now()-C<P)}function ne(){if(B!==null){var k=s.unstable_now();C=k;var ue=!0;try{ue=B(!0,k)}finally{ue?K():(O=!1,B=null)}}else O=!1}var K;if(typeof N=="function")K=function(){N(ne)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,he=oe.port2;oe.port1.onmessage=ne,K=function(){he.postMessage(null)}}else K=function(){x(ne,0)};function te(k){B=k,O||(O=!0,K())}function ce(k,ue){I=x(function(){k(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(k){k.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,te(q))},s.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<k?Math.floor(1e3/k):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(k){switch(S){case 1:case 2:case 3:var ue=3;break;default:ue=S}var le=S;S=ue;try{return k()}finally{S=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(k,ue){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var le=S;S=k;try{return ue()}finally{S=le}},s.unstable_scheduleCallback=function(k,ue,le){var z=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?z+le:z):le=z,k){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=le+ie,k={id:g++,callback:ue,priorityLevel:k,startTime:le,expirationTime:ie,sortIndex:-1},le>z?(k.sortIndex=le,e(m,k),t(f)===null&&k===t(m)&&(w?(v(I),I=-1):w=!0,ce(R,le-z))):(k.sortIndex=ie,e(f,k),E||M||(E=!0,te(q))),k},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(k){var ue=S;return function(){var le=S;S=ue;try{return k.apply(this,arguments)}finally{S=le}}}})(Ou)),Ou}var tm;function V_(){return tm||(tm=1,Uu.exports=H_()),Uu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function G_(){if(nm)return On;nm=1;var s=ch(),e=V_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},y={};function S(n){return f.call(y,n)?!0:f.call(g,n)?!1:m.test(n)?y[n]=!0:(g[n]=!0,!1)}function M(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||M(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,h,p,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,N);x[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,N);x[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,N);x[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,o,c){var h=x.hasOwnProperty(i)?x[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,h,c)&&(o=null),c||h===null?S(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):h.mustUseProperty?n[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?n.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),O=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),F=Symbol.for("react.context"),ne=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),he=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),k=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=k&&n[k]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,z;function ie(n){if(z===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Fe=!1;function ee(n,i){if(!n||Fe)return"";Fe=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var h=re.stack.split(`
`),p=c.stack.split(`
`),T=h.length-1,U=p.length-1;1<=T&&0<=U&&h[T]!==p[U];)U--;for(;1<=T&&0<=U;T--,U--)if(h[T]!==p[U]){if(T!==1||U!==1)do if(T--,U--,0>U||h[T]!==p[U]){var V=`
`+h[T].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=T&&0<=U);break}}}finally{Fe=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ie(n):""}function pe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case B:return"Fragment";case O:return"Portal";case P:return"Profiler";case I:return"StrictMode";case K:return"Suspense";case oe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case ne:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case he:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case te:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===I?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Pe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function De(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function me(n){var i=De(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,p=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){c=""+T,p.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ne(n){n._valueTracker||(n._valueTracker=me(n))}function Ie(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=De(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function rt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function H(n,i){var o=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function wt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Pe(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function tt(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function nt(n,i){tt(n,i);var o=Pe(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Mt(n,i.type,o):i.hasOwnProperty("defaultValue")&&Mt(n,i.type,Pe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function et(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Mt(n,i,o){(i!=="number"||rt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ce=Array.isArray;function L(n,i,o,c){if(n=n.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<n.length;o++)h=i.hasOwnProperty("$"+n[o].value),n[o].selected!==h&&(n[o].selected=h),h&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Pe(o),i=null,h=0;h<n.length;h++){if(n[h].value===o){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ce(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Pe(o)}}function _e(n,i){var o=Pe(i.value),c=Pe(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ye(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function We(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function G(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var fe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},be=["Webkit","ms","Moz","O"];Object.keys(fe).forEach(function(n){be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),fe[i]=fe[n]})});function Xe(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||fe.hasOwnProperty(n)&&fe[n]?(""+i).trim():i+"px"}function lt(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=Xe(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,h):n[o]=h}}var Ge=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vt(n,i){if(i){if(Ge[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ht(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ue=null,de=null,ve=null;function ze(n){if(n=To(n)){if(typeof Ue!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ea(i),Ue(n.stateNode,n.type,i))}}function ke(n){de?ve?ve.push(n):ve=[n]:de=n}function ft(){if(de){var n=de,i=ve;if(ve=de=null,ze(n),i)for(n=0;n<i.length;n++)ze(i[n])}}function Ft(n,i){return n(i)}function Qt(){}var Tt=!1;function bn(n,i,o){if(Tt)return n(i,o);Tt=!0;try{return Ft(n,i,o)}finally{Tt=!1,(de!==null||ve!==null)&&(Qt(),ft())}}function wn(n,i){var o=n.stateNode;if(o===null)return null;var c=Ea(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var as=!1;if(d)try{var Qi={};Object.defineProperty(Qi,"passive",{get:function(){as=!0}}),window.addEventListener("test",Qi,Qi),window.removeEventListener("test",Qi,Qi)}catch{as=!1}function Pi(n,i,o,c,h,p,T,U,V){var re=Array.prototype.slice.call(arguments,3);try{i.apply(o,re)}catch(Me){this.onError(Me)}}var Li=!1,Dr=null,Nr=!1,er=null,ia={onError:function(n){Li=!0,Dr=n}};function ls(n,i,o,c,h,p,T,U,V){Li=!1,Dr=null,Pi.apply(ia,arguments)}function ra(n,i,o,c,h,p,T,U,V){if(ls.apply(this,arguments),Li){if(Li){var re=Dr;Li=!1,Dr=null}else throw Error(t(198));Nr||(Nr=!0,er=re)}}function xi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function sa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function oa(n){if(xi(n)!==n)throw Error(t(188))}function ec(n){var i=n.alternate;if(!i){if(i=xi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var h=o.return;if(h===null)break;var p=h.alternate;if(p===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===p.child){for(p=h.child;p;){if(p===o)return oa(h),n;if(p===c)return oa(h),i;p=p.sibling}throw Error(t(188))}if(o.return!==c.return)o=h,c=p;else{for(var T=!1,U=h.child;U;){if(U===o){T=!0,o=h,c=p;break}if(U===c){T=!0,c=h,o=p;break}U=U.sibling}if(!T){for(U=p.child;U;){if(U===o){T=!0,o=p,c=h;break}if(U===c){T=!0,c=p,o=h;break}U=U.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function b(n){return n=ec(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,ae=e.unstable_cancelCallback,$=e.unstable_shouldYield,Re=e.unstable_requestPaint,Te=e.unstable_now,Ke=e.unstable_getCurrentPriorityLevel,Ye=e.unstable_ImmediatePriority,ct=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,Ze=e.unstable_LowPriority,yt=e.unstable_IdlePriority,Pt=null,xt=null;function gn(n){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(Pt,n,void 0,(n.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Rt,Qe=Math.log,ri=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(Qe(n)/ri|0)|0}var vn=64,si=4194304;function en(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function yi(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,h=n.suspendedLanes,p=n.pingedLanes,T=o&268435455;if(T!==0){var U=T&~h;U!==0?c=en(U):(p&=T,p!==0&&(c=en(p)))}else T=o&~h,T!==0?c=en(T):p!==0&&(c=en(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,p=i&-i,h>=p||h===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-pt(i),h=1<<o,c|=n[o],i&=~h;return c}function Ut(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $n(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,p=n.pendingLanes;0<p;){var T=31-pt(p),U=1<<T,V=h[T];V===-1?((U&o)===0||(U&c)!==0)&&(h[T]=Ut(U,i)):V<=i&&(n.expiredLanes|=U),p&=~U}}function Di(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Tn(){var n=vn;return vn<<=1,(vn&4194240)===0&&(vn=64),n}function Kn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Pn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-pt(i),n[i]=o}function aa(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var h=31-pt(o),p=1<<h;i[h]=0,c[h]=-1,n[h]=-1,o&=~p}}function tc(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-pt(o),h=1<<c;h&i|n[c]&i&&(n[c]|=i),o&=~h}}var Dt=0;function Ch(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Rh,nc,bh,Ph,Lh,ic=!1,la=[],tr=null,nr=null,ir=null,lo=new Map,co=new Map,rr=[],rv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dh(n,i){switch(n){case"focusin":case"focusout":tr=null;break;case"dragenter":case"dragleave":nr=null;break;case"mouseover":case"mouseout":ir=null;break;case"pointerover":case"pointerout":lo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":co.delete(i.pointerId)}}function uo(n,i,o,c,h,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:p,targetContainers:[h]},i!==null&&(i=To(i),i!==null&&nc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function sv(n,i,o,c,h){switch(i){case"focusin":return tr=uo(tr,n,i,o,c,h),!0;case"dragenter":return nr=uo(nr,n,i,o,c,h),!0;case"mouseover":return ir=uo(ir,n,i,o,c,h),!0;case"pointerover":var p=h.pointerId;return lo.set(p,uo(lo.get(p)||null,n,i,o,c,h)),!0;case"gotpointercapture":return p=h.pointerId,co.set(p,uo(co.get(p)||null,n,i,o,c,h)),!0}return!1}function Nh(n){var i=Ir(n.target);if(i!==null){var o=xi(i);if(o!==null){if(i=o.tag,i===13){if(i=sa(o),i!==null){n.blockedOn=i,Lh(n.priority,function(){bh(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ca(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=sc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Lt=c,o.target.dispatchEvent(c),Lt=null}else return i=To(o),i!==null&&nc(i),n.blockedOn=o,!1;i.shift()}return!0}function Ih(n,i,o){ca(n)&&o.delete(i)}function ov(){ic=!1,tr!==null&&ca(tr)&&(tr=null),nr!==null&&ca(nr)&&(nr=null),ir!==null&&ca(ir)&&(ir=null),lo.forEach(Ih),co.forEach(Ih)}function ho(n,i){n.blockedOn===i&&(n.blockedOn=null,ic||(ic=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,ov)))}function fo(n){function i(h){return ho(h,n)}if(0<la.length){ho(la[0],n);for(var o=1;o<la.length;o++){var c=la[o];c.blockedOn===n&&(c.blockedOn=null)}}for(tr!==null&&ho(tr,n),nr!==null&&ho(nr,n),ir!==null&&ho(ir,n),lo.forEach(i),co.forEach(i),o=0;o<rr.length;o++)c=rr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<rr.length&&(o=rr[0],o.blockedOn===null);)Nh(o),o.blockedOn===null&&rr.shift()}var cs=R.ReactCurrentBatchConfig,ua=!0;function av(n,i,o,c){var h=Dt,p=cs.transition;cs.transition=null;try{Dt=1,rc(n,i,o,c)}finally{Dt=h,cs.transition=p}}function lv(n,i,o,c){var h=Dt,p=cs.transition;cs.transition=null;try{Dt=4,rc(n,i,o,c)}finally{Dt=h,cs.transition=p}}function rc(n,i,o,c){if(ua){var h=sc(n,i,o,c);if(h===null)Mc(n,i,c,da,o),Dh(n,c);else if(sv(h,n,i,o,c))c.stopPropagation();else if(Dh(n,c),i&4&&-1<rv.indexOf(n)){for(;h!==null;){var p=To(h);if(p!==null&&Rh(p),p=sc(n,i,o,c),p===null&&Mc(n,i,c,da,o),p===h)break;h=p}h!==null&&c.stopPropagation()}else Mc(n,i,c,null,o)}}var da=null;function sc(n,i,o,c){if(da=null,n=X(c),n=Ir(n),n!==null)if(i=xi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=sa(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return da=n,null}function Uh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ke()){case Ye:return 1;case ct:return 4;case dt:case Ze:return 16;case yt:return 536870912;default:return 16}default:return 16}}var sr=null,oc=null,ha=null;function Oh(){if(ha)return ha;var n,i=oc,o=i.length,c,h="value"in sr?sr.value:sr.textContent,p=h.length;for(n=0;n<o&&i[n]===h[n];n++);var T=o-n;for(c=1;c<=T&&i[o-c]===h[p-c];c++);return ha=h.slice(n,1<c?1-c:void 0)}function fa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function pa(){return!0}function Fh(){return!1}function Hn(n){function i(o,c,h,p,T){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=p,this.target=T,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(o=n[U],this[U]=o?o(p):p[U]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?pa:Fh,this.isPropagationStopped=Fh,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=pa)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=pa)},persist:function(){},isPersistent:pa}),i}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ac=Hn(us),po=le({},us,{view:0,detail:0}),cv=Hn(po),lc,cc,mo,ma=le({},po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==mo&&(mo&&n.type==="mousemove"?(lc=n.screenX-mo.screenX,cc=n.screenY-mo.screenY):cc=lc=0,mo=n),lc)},movementY:function(n){return"movementY"in n?n.movementY:cc}}),kh=Hn(ma),uv=le({},ma,{dataTransfer:0}),dv=Hn(uv),hv=le({},po,{relatedTarget:0}),uc=Hn(hv),fv=le({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),pv=Hn(fv),mv=le({},us,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),gv=Hn(mv),vv=le({},us,{data:0}),zh=Hn(vv),_v={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=yv[n])?!!i[n]:!1}function dc(){return Sv}var Mv=le({},po,{key:function(n){if(n.key){var i=_v[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=fa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?xv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dc,charCode:function(n){return n.type==="keypress"?fa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?fa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Ev=Hn(Mv),wv=le({},ma,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bh=Hn(wv),Tv=le({},po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dc}),Av=Hn(Tv),Cv=le({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rv=Hn(Cv),bv=le({},ma,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Pv=Hn(bv),Lv=[9,13,27,32],hc=d&&"CompositionEvent"in window,go=null;d&&"documentMode"in document&&(go=document.documentMode);var Dv=d&&"TextEvent"in window&&!go,Hh=d&&(!hc||go&&8<go&&11>=go),Vh=" ",Gh=!1;function jh(n,i){switch(n){case"keyup":return Lv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ds=!1;function Nv(n,i){switch(n){case"compositionend":return Wh(i);case"keypress":return i.which!==32?null:(Gh=!0,Vh);case"textInput":return n=i.data,n===Vh&&Gh?null:n;default:return null}}function Iv(n,i){if(ds)return n==="compositionend"||!hc&&jh(n,i)?(n=Oh(),ha=oc=sr=null,ds=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Hh&&i.locale!=="ko"?null:i.data;default:return null}}var Uv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Uv[n.type]:i==="textarea"}function Yh(n,i,o,c){ke(c),i=ya(i,"onChange"),0<i.length&&(o=new ac("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var vo=null,_o=null;function Ov(n){hf(n,0)}function ga(n){var i=gs(n);if(Ie(i))return n}function Fv(n,i){if(n==="change")return i}var qh=!1;if(d){var fc;if(d){var pc="oninput"in document;if(!pc){var $h=document.createElement("div");$h.setAttribute("oninput","return;"),pc=typeof $h.oninput=="function"}fc=pc}else fc=!1;qh=fc&&(!document.documentMode||9<document.documentMode)}function Kh(){vo&&(vo.detachEvent("onpropertychange",Zh),_o=vo=null)}function Zh(n){if(n.propertyName==="value"&&ga(_o)){var i=[];Yh(i,_o,n,X(n)),bn(Ov,i)}}function kv(n,i,o){n==="focusin"?(Kh(),vo=i,_o=o,vo.attachEvent("onpropertychange",Zh)):n==="focusout"&&Kh()}function zv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ga(_o)}function Bv(n,i){if(n==="click")return ga(i)}function Hv(n,i){if(n==="input"||n==="change")return ga(i)}function Vv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var oi=typeof Object.is=="function"?Object.is:Vv;function xo(n,i){if(oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!f.call(i,h)||!oi(n[h],i[h]))return!1}return!0}function Jh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Qh(n,i){var o=Jh(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Jh(o)}}function ef(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?ef(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function tf(){for(var n=window,i=rt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=rt(n.document)}return i}function mc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Gv(n){var i=tf(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&ef(o.ownerDocument.documentElement,o)){if(c!==null&&mc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=o.textContent.length,p=Math.min(c.start,h);c=c.end===void 0?p:Math.min(c.end,h),!n.extend&&p>c&&(h=c,c=p,p=h),h=Qh(o,p);var T=Qh(o,c);h&&T&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),p>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var jv=d&&"documentMode"in document&&11>=document.documentMode,hs=null,gc=null,yo=null,vc=!1;function nf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;vc||hs==null||hs!==rt(c)||(c=hs,"selectionStart"in c&&mc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),yo&&xo(yo,c)||(yo=c,c=ya(gc,"onSelect"),0<c.length&&(i=new ac("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=hs)))}function va(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var fs={animationend:va("Animation","AnimationEnd"),animationiteration:va("Animation","AnimationIteration"),animationstart:va("Animation","AnimationStart"),transitionend:va("Transition","TransitionEnd")},_c={},rf={};d&&(rf=document.createElement("div").style,"AnimationEvent"in window||(delete fs.animationend.animation,delete fs.animationiteration.animation,delete fs.animationstart.animation),"TransitionEvent"in window||delete fs.transitionend.transition);function _a(n){if(_c[n])return _c[n];if(!fs[n])return n;var i=fs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in rf)return _c[n]=i[o];return n}var sf=_a("animationend"),of=_a("animationiteration"),af=_a("animationstart"),lf=_a("transitionend"),cf=new Map,uf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function or(n,i){cf.set(n,i),l(i,[n])}for(var xc=0;xc<uf.length;xc++){var yc=uf[xc],Wv=yc.toLowerCase(),Xv=yc[0].toUpperCase()+yc.slice(1);or(Wv,"on"+Xv)}or(sf,"onAnimationEnd"),or(of,"onAnimationIteration"),or(af,"onAnimationStart"),or("dblclick","onDoubleClick"),or("focusin","onFocus"),or("focusout","onBlur"),or(lf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var So="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yv=new Set("cancel close invalid load scroll toggle".split(" ").concat(So));function df(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,ra(c,i,void 0,n),n.currentTarget=null}function hf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],h=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var T=c.length-1;0<=T;T--){var U=c[T],V=U.instance,re=U.currentTarget;if(U=U.listener,V!==p&&h.isPropagationStopped())break e;df(h,U,re),p=V}else for(T=0;T<c.length;T++){if(U=c[T],V=U.instance,re=U.currentTarget,U=U.listener,V!==p&&h.isPropagationStopped())break e;df(h,U,re),p=V}}}if(Nr)throw n=er,Nr=!1,er=null,n}function kt(n,i){var o=i[Rc];o===void 0&&(o=i[Rc]=new Set);var c=n+"__bubble";o.has(c)||(ff(i,n,2,!1),o.add(c))}function Sc(n,i,o){var c=0;i&&(c|=4),ff(o,n,c,i)}var xa="_reactListening"+Math.random().toString(36).slice(2);function Mo(n){if(!n[xa]){n[xa]=!0,r.forEach(function(o){o!=="selectionchange"&&(Yv.has(o)||Sc(o,!1,n),Sc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[xa]||(i[xa]=!0,Sc("selectionchange",!1,i))}}function ff(n,i,o,c){switch(Uh(i)){case 1:var h=av;break;case 4:h=lv;break;default:h=rc}o=h.bind(null,i,o,n),h=void 0,!as||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,o,{capture:!0,passive:h}):n.addEventListener(i,o,!0):h!==void 0?n.addEventListener(i,o,{passive:h}):n.addEventListener(i,o,!1)}function Mc(n,i,o,c,h){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var U=c.stateNode.containerInfo;if(U===h||U.nodeType===8&&U.parentNode===h)break;if(T===4)for(T=c.return;T!==null;){var V=T.tag;if((V===3||V===4)&&(V=T.stateNode.containerInfo,V===h||V.nodeType===8&&V.parentNode===h))return;T=T.return}for(;U!==null;){if(T=Ir(U),T===null)return;if(V=T.tag,V===5||V===6){c=p=T;continue e}U=U.parentNode}}c=c.return}bn(function(){var re=p,Me=X(o),Ee=[];e:{var Se=cf.get(n);if(Se!==void 0){var He=ac,je=n;switch(n){case"keypress":if(fa(o)===0)break e;case"keydown":case"keyup":He=Ev;break;case"focusin":je="focus",He=uc;break;case"focusout":je="blur",He=uc;break;case"beforeblur":case"afterblur":He=uc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=kh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=dv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=Av;break;case sf:case of:case af:He=pv;break;case lf:He=Rv;break;case"scroll":He=cv;break;case"wheel":He=Pv;break;case"copy":case"cut":case"paste":He=gv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Bh}var qe=(i&4)!==0,Yt=!qe&&n==="scroll",Z=qe?Se!==null?Se+"Capture":null:Se;qe=[];for(var W=re,J;W!==null;){J=W;var Ae=J.stateNode;if(J.tag===5&&Ae!==null&&(J=Ae,Z!==null&&(Ae=wn(W,Z),Ae!=null&&qe.push(Eo(W,Ae,J)))),Yt)break;W=W.return}0<qe.length&&(Se=new He(Se,je,null,o,Me),Ee.push({event:Se,listeners:qe}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Se&&o!==Lt&&(je=o.relatedTarget||o.fromElement)&&(Ir(je)||je[Ni]))break e;if((He||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,He?(je=o.relatedTarget||o.toElement,He=re,je=je?Ir(je):null,je!==null&&(Yt=xi(je),je!==Yt||je.tag!==5&&je.tag!==6)&&(je=null)):(He=null,je=re),He!==je)){if(qe=kh,Ae="onMouseLeave",Z="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(qe=Bh,Ae="onPointerLeave",Z="onPointerEnter",W="pointer"),Yt=He==null?Se:gs(He),J=je==null?Se:gs(je),Se=new qe(Ae,W+"leave",He,o,Me),Se.target=Yt,Se.relatedTarget=J,Ae=null,Ir(Me)===re&&(qe=new qe(Z,W+"enter",je,o,Me),qe.target=J,qe.relatedTarget=Yt,Ae=qe),Yt=Ae,He&&je)t:{for(qe=He,Z=je,W=0,J=qe;J;J=ps(J))W++;for(J=0,Ae=Z;Ae;Ae=ps(Ae))J++;for(;0<W-J;)qe=ps(qe),W--;for(;0<J-W;)Z=ps(Z),J--;for(;W--;){if(qe===Z||Z!==null&&qe===Z.alternate)break t;qe=ps(qe),Z=ps(Z)}qe=null}else qe=null;He!==null&&pf(Ee,Se,He,qe,!1),je!==null&&Yt!==null&&pf(Ee,Yt,je,qe,!0)}}e:{if(Se=re?gs(re):window,He=Se.nodeName&&Se.nodeName.toLowerCase(),He==="select"||He==="input"&&Se.type==="file")var Je=Fv;else if(Xh(Se))if(qh)Je=Hv;else{Je=zv;var st=kv}else(He=Se.nodeName)&&He.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(Je=Bv);if(Je&&(Je=Je(n,re))){Yh(Ee,Je,o,Me);break e}st&&st(n,Se,re),n==="focusout"&&(st=Se._wrapperState)&&st.controlled&&Se.type==="number"&&Mt(Se,"number",Se.value)}switch(st=re?gs(re):window,n){case"focusin":(Xh(st)||st.contentEditable==="true")&&(hs=st,gc=re,yo=null);break;case"focusout":yo=gc=hs=null;break;case"mousedown":vc=!0;break;case"contextmenu":case"mouseup":case"dragend":vc=!1,nf(Ee,o,Me);break;case"selectionchange":if(jv)break;case"keydown":case"keyup":nf(Ee,o,Me)}var ot;if(hc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else ds?jh(n,o)&&(ut="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(ut="onCompositionStart");ut&&(Hh&&o.locale!=="ko"&&(ds||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&ds&&(ot=Oh()):(sr=Me,oc="value"in sr?sr.value:sr.textContent,ds=!0)),st=ya(re,ut),0<st.length&&(ut=new zh(ut,n,null,o,Me),Ee.push({event:ut,listeners:st}),ot?ut.data=ot:(ot=Wh(o),ot!==null&&(ut.data=ot)))),(ot=Dv?Nv(n,o):Iv(n,o))&&(re=ya(re,"onBeforeInput"),0<re.length&&(Me=new zh("onBeforeInput","beforeinput",null,o,Me),Ee.push({event:Me,listeners:re}),Me.data=ot))}hf(Ee,i)})}function Eo(n,i,o){return{instance:n,listener:i,currentTarget:o}}function ya(n,i){for(var o=i+"Capture",c=[];n!==null;){var h=n,p=h.stateNode;h.tag===5&&p!==null&&(h=p,p=wn(n,o),p!=null&&c.unshift(Eo(n,p,h)),p=wn(n,i),p!=null&&c.push(Eo(n,p,h))),n=n.return}return c}function ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function pf(n,i,o,c,h){for(var p=i._reactName,T=[];o!==null&&o!==c;){var U=o,V=U.alternate,re=U.stateNode;if(V!==null&&V===c)break;U.tag===5&&re!==null&&(U=re,h?(V=wn(o,p),V!=null&&T.unshift(Eo(o,V,U))):h||(V=wn(o,p),V!=null&&T.push(Eo(o,V,U)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var qv=/\r\n?/g,$v=/\u0000|\uFFFD/g;function mf(n){return(typeof n=="string"?n:""+n).replace(qv,`
`).replace($v,"")}function Sa(n,i,o){if(i=mf(i),mf(n)!==i&&o)throw Error(t(425))}function Ma(){}var Ec=null,wc=null;function Tc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Ac=typeof setTimeout=="function"?setTimeout:void 0,Kv=typeof clearTimeout=="function"?clearTimeout:void 0,gf=typeof Promise=="function"?Promise:void 0,Zv=typeof queueMicrotask=="function"?queueMicrotask:typeof gf<"u"?function(n){return gf.resolve(null).then(n).catch(Jv)}:Ac;function Jv(n){setTimeout(function(){throw n})}function Cc(n,i){var o=i,c=0;do{var h=o.nextSibling;if(n.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){n.removeChild(h),fo(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);fo(i)}function ar(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function vf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ms=Math.random().toString(36).slice(2),Si="__reactFiber$"+ms,wo="__reactProps$"+ms,Ni="__reactContainer$"+ms,Rc="__reactEvents$"+ms,Qv="__reactListeners$"+ms,e_="__reactHandles$"+ms;function Ir(n){var i=n[Si];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ni]||o[Si]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=vf(n);n!==null;){if(o=n[Si])return o;n=vf(n)}return i}n=o,o=n.parentNode}return null}function To(n){return n=n[Si]||n[Ni],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ea(n){return n[wo]||null}var bc=[],vs=-1;function lr(n){return{current:n}}function zt(n){0>vs||(n.current=bc[vs],bc[vs]=null,vs--)}function Ot(n,i){vs++,bc[vs]=n.current,n.current=i}var cr={},_n=lr(cr),Ln=lr(!1),Ur=cr;function _s(n,i){var o=n.type.contextTypes;if(!o)return cr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},p;for(p in o)h[p]=i[p];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function Dn(n){return n=n.childContextTypes,n!=null}function wa(){zt(Ln),zt(_n)}function _f(n,i,o){if(_n.current!==cr)throw Error(t(168));Ot(_n,i),Ot(Ln,o)}function xf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,xe(n)||"Unknown",h));return le({},o,c)}function Ta(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cr,Ur=_n.current,Ot(_n,n),Ot(Ln,Ln.current),!0}function yf(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=xf(n,i,Ur),c.__reactInternalMemoizedMergedChildContext=n,zt(Ln),zt(_n),Ot(_n,n)):zt(Ln),Ot(Ln,o)}var Ii=null,Aa=!1,Pc=!1;function Sf(n){Ii===null?Ii=[n]:Ii.push(n)}function t_(n){Aa=!0,Sf(n)}function ur(){if(!Pc&&Ii!==null){Pc=!0;var n=0,i=Dt;try{var o=Ii;for(Dt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Ii=null,Aa=!1}catch(h){throw Ii!==null&&(Ii=Ii.slice(n+1)),se(Ye,ur),h}finally{Dt=i,Pc=!1}}return null}var xs=[],ys=0,Ca=null,Ra=0,Zn=[],Jn=0,Or=null,Ui=1,Oi="";function Fr(n,i){xs[ys++]=Ra,xs[ys++]=Ca,Ca=n,Ra=i}function Mf(n,i,o){Zn[Jn++]=Ui,Zn[Jn++]=Oi,Zn[Jn++]=Or,Or=n;var c=Ui;n=Oi;var h=32-pt(c)-1;c&=~(1<<h),o+=1;var p=32-pt(i)+h;if(30<p){var T=h-h%5;p=(c&(1<<T)-1).toString(32),c>>=T,h-=T,Ui=1<<32-pt(i)+h|o<<h|c,Oi=p+n}else Ui=1<<p|o<<h|c,Oi=n}function Lc(n){n.return!==null&&(Fr(n,1),Mf(n,1,0))}function Dc(n){for(;n===Ca;)Ca=xs[--ys],xs[ys]=null,Ra=xs[--ys],xs[ys]=null;for(;n===Or;)Or=Zn[--Jn],Zn[Jn]=null,Oi=Zn[--Jn],Zn[Jn]=null,Ui=Zn[--Jn],Zn[Jn]=null}var Vn=null,Gn=null,Ht=!1,ai=null;function Ef(n,i){var o=ni(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function wf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Vn=n,Gn=ar(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Vn=n,Gn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Or!==null?{id:Ui,overflow:Oi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ni(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Vn=n,Gn=null,!0):!1;default:return!1}}function Nc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ic(n){if(Ht){var i=Gn;if(i){var o=i;if(!wf(n,i)){if(Nc(n))throw Error(t(418));i=ar(o.nextSibling);var c=Vn;i&&wf(n,i)?Ef(c,o):(n.flags=n.flags&-4097|2,Ht=!1,Vn=n)}}else{if(Nc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Ht=!1,Vn=n}}}function Tf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Vn=n}function ba(n){if(n!==Vn)return!1;if(!Ht)return Tf(n),Ht=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Tc(n.type,n.memoizedProps)),i&&(i=Gn)){if(Nc(n))throw Af(),Error(t(418));for(;i;)Ef(n,i),i=ar(i.nextSibling)}if(Tf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Gn=ar(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Gn=null}}else Gn=Vn?ar(n.stateNode.nextSibling):null;return!0}function Af(){for(var n=Gn;n;)n=ar(n.nextSibling)}function Ss(){Gn=Vn=null,Ht=!1}function Uc(n){ai===null?ai=[n]:ai.push(n)}var n_=R.ReactCurrentBatchConfig;function Ao(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var h=c,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(T){var U=h.refs;T===null?delete U[p]:U[p]=T},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Pa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Cf(n){var i=n._init;return i(n._payload)}function Rf(n){function i(Z,W){if(n){var J=Z.deletions;J===null?(Z.deletions=[W],Z.flags|=16):J.push(W)}}function o(Z,W){if(!n)return null;for(;W!==null;)i(Z,W),W=W.sibling;return null}function c(Z,W){for(Z=new Map;W!==null;)W.key!==null?Z.set(W.key,W):Z.set(W.index,W),W=W.sibling;return Z}function h(Z,W){return Z=_r(Z,W),Z.index=0,Z.sibling=null,Z}function p(Z,W,J){return Z.index=J,n?(J=Z.alternate,J!==null?(J=J.index,J<W?(Z.flags|=2,W):J):(Z.flags|=2,W)):(Z.flags|=1048576,W)}function T(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function U(Z,W,J,Ae){return W===null||W.tag!==6?(W=Au(J,Z.mode,Ae),W.return=Z,W):(W=h(W,J),W.return=Z,W)}function V(Z,W,J,Ae){var Je=J.type;return Je===B?Me(Z,W,J.props.children,Ae,J.key):W!==null&&(W.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===te&&Cf(Je)===W.type)?(Ae=h(W,J.props),Ae.ref=Ao(Z,W,J),Ae.return=Z,Ae):(Ae=el(J.type,J.key,J.props,null,Z.mode,Ae),Ae.ref=Ao(Z,W,J),Ae.return=Z,Ae)}function re(Z,W,J,Ae){return W===null||W.tag!==4||W.stateNode.containerInfo!==J.containerInfo||W.stateNode.implementation!==J.implementation?(W=Cu(J,Z.mode,Ae),W.return=Z,W):(W=h(W,J.children||[]),W.return=Z,W)}function Me(Z,W,J,Ae,Je){return W===null||W.tag!==7?(W=Wr(J,Z.mode,Ae,Je),W.return=Z,W):(W=h(W,J),W.return=Z,W)}function Ee(Z,W,J){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Au(""+W,Z.mode,J),W.return=Z,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case q:return J=el(W.type,W.key,W.props,null,Z.mode,J),J.ref=Ao(Z,null,W),J.return=Z,J;case O:return W=Cu(W,Z.mode,J),W.return=Z,W;case te:var Ae=W._init;return Ee(Z,Ae(W._payload),J)}if(Ce(W)||ue(W))return W=Wr(W,Z.mode,J,null),W.return=Z,W;Pa(Z,W)}return null}function Se(Z,W,J,Ae){var Je=W!==null?W.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return Je!==null?null:U(Z,W,""+J,Ae);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case q:return J.key===Je?V(Z,W,J,Ae):null;case O:return J.key===Je?re(Z,W,J,Ae):null;case te:return Je=J._init,Se(Z,W,Je(J._payload),Ae)}if(Ce(J)||ue(J))return Je!==null?null:Me(Z,W,J,Ae,null);Pa(Z,J)}return null}function He(Z,W,J,Ae,Je){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(J)||null,U(W,Z,""+Ae,Je);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case q:return Z=Z.get(Ae.key===null?J:Ae.key)||null,V(W,Z,Ae,Je);case O:return Z=Z.get(Ae.key===null?J:Ae.key)||null,re(W,Z,Ae,Je);case te:var st=Ae._init;return He(Z,W,J,st(Ae._payload),Je)}if(Ce(Ae)||ue(Ae))return Z=Z.get(J)||null,Me(W,Z,Ae,Je,null);Pa(W,Ae)}return null}function je(Z,W,J,Ae){for(var Je=null,st=null,ot=W,ut=W=0,un=null;ot!==null&&ut<J.length;ut++){ot.index>ut?(un=ot,ot=null):un=ot.sibling;var bt=Se(Z,ot,J[ut],Ae);if(bt===null){ot===null&&(ot=un);break}n&&ot&&bt.alternate===null&&i(Z,ot),W=p(bt,W,ut),st===null?Je=bt:st.sibling=bt,st=bt,ot=un}if(ut===J.length)return o(Z,ot),Ht&&Fr(Z,ut),Je;if(ot===null){for(;ut<J.length;ut++)ot=Ee(Z,J[ut],Ae),ot!==null&&(W=p(ot,W,ut),st===null?Je=ot:st.sibling=ot,st=ot);return Ht&&Fr(Z,ut),Je}for(ot=c(Z,ot);ut<J.length;ut++)un=He(ot,Z,ut,J[ut],Ae),un!==null&&(n&&un.alternate!==null&&ot.delete(un.key===null?ut:un.key),W=p(un,W,ut),st===null?Je=un:st.sibling=un,st=un);return n&&ot.forEach(function(xr){return i(Z,xr)}),Ht&&Fr(Z,ut),Je}function qe(Z,W,J,Ae){var Je=ue(J);if(typeof Je!="function")throw Error(t(150));if(J=Je.call(J),J==null)throw Error(t(151));for(var st=Je=null,ot=W,ut=W=0,un=null,bt=J.next();ot!==null&&!bt.done;ut++,bt=J.next()){ot.index>ut?(un=ot,ot=null):un=ot.sibling;var xr=Se(Z,ot,bt.value,Ae);if(xr===null){ot===null&&(ot=un);break}n&&ot&&xr.alternate===null&&i(Z,ot),W=p(xr,W,ut),st===null?Je=xr:st.sibling=xr,st=xr,ot=un}if(bt.done)return o(Z,ot),Ht&&Fr(Z,ut),Je;if(ot===null){for(;!bt.done;ut++,bt=J.next())bt=Ee(Z,bt.value,Ae),bt!==null&&(W=p(bt,W,ut),st===null?Je=bt:st.sibling=bt,st=bt);return Ht&&Fr(Z,ut),Je}for(ot=c(Z,ot);!bt.done;ut++,bt=J.next())bt=He(ot,Z,ut,bt.value,Ae),bt!==null&&(n&&bt.alternate!==null&&ot.delete(bt.key===null?ut:bt.key),W=p(bt,W,ut),st===null?Je=bt:st.sibling=bt,st=bt);return n&&ot.forEach(function(U_){return i(Z,U_)}),Ht&&Fr(Z,ut),Je}function Yt(Z,W,J,Ae){if(typeof J=="object"&&J!==null&&J.type===B&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case q:e:{for(var Je=J.key,st=W;st!==null;){if(st.key===Je){if(Je=J.type,Je===B){if(st.tag===7){o(Z,st.sibling),W=h(st,J.props.children),W.return=Z,Z=W;break e}}else if(st.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===te&&Cf(Je)===st.type){o(Z,st.sibling),W=h(st,J.props),W.ref=Ao(Z,st,J),W.return=Z,Z=W;break e}o(Z,st);break}else i(Z,st);st=st.sibling}J.type===B?(W=Wr(J.props.children,Z.mode,Ae,J.key),W.return=Z,Z=W):(Ae=el(J.type,J.key,J.props,null,Z.mode,Ae),Ae.ref=Ao(Z,W,J),Ae.return=Z,Z=Ae)}return T(Z);case O:e:{for(st=J.key;W!==null;){if(W.key===st)if(W.tag===4&&W.stateNode.containerInfo===J.containerInfo&&W.stateNode.implementation===J.implementation){o(Z,W.sibling),W=h(W,J.children||[]),W.return=Z,Z=W;break e}else{o(Z,W);break}else i(Z,W);W=W.sibling}W=Cu(J,Z.mode,Ae),W.return=Z,Z=W}return T(Z);case te:return st=J._init,Yt(Z,W,st(J._payload),Ae)}if(Ce(J))return je(Z,W,J,Ae);if(ue(J))return qe(Z,W,J,Ae);Pa(Z,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,W!==null&&W.tag===6?(o(Z,W.sibling),W=h(W,J),W.return=Z,Z=W):(o(Z,W),W=Au(J,Z.mode,Ae),W.return=Z,Z=W),T(Z)):o(Z,W)}return Yt}var Ms=Rf(!0),bf=Rf(!1),La=lr(null),Da=null,Es=null,Oc=null;function Fc(){Oc=Es=Da=null}function kc(n){var i=La.current;zt(La),n._currentValue=i}function zc(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function ws(n,i){Da=n,Oc=Es=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Nn=!0),n.firstContext=null)}function Qn(n){var i=n._currentValue;if(Oc!==n)if(n={context:n,memoizedValue:i,next:null},Es===null){if(Da===null)throw Error(t(308));Es=n,Da.dependencies={lanes:0,firstContext:n}}else Es=Es.next=n;return i}var kr=null;function Bc(n){kr===null?kr=[n]:kr.push(n)}function Pf(n,i,o,c){var h=i.interleaved;return h===null?(o.next=o,Bc(i)):(o.next=h.next,h.next=o),i.interleaved=o,Fi(n,c)}function Fi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var dr=!1;function Hc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ki(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function hr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(At&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Fi(n,o)}return h=c.interleaved,h===null?(i.next=i,Bc(c)):(i.next=h.next,h.next=i),c.interleaved=i,Fi(n,o)}function Na(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,tc(n,o)}}function Df(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,p=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};p===null?h=p=T:p=p.next=T,o=o.next}while(o!==null);p===null?h=p=i:p=p.next=i}else h=p=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:p,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Ia(n,i,o,c){var h=n.updateQueue;dr=!1;var p=h.firstBaseUpdate,T=h.lastBaseUpdate,U=h.shared.pending;if(U!==null){h.shared.pending=null;var V=U,re=V.next;V.next=null,T===null?p=re:T.next=re,T=V;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,U=Me.lastBaseUpdate,U!==T&&(U===null?Me.firstBaseUpdate=re:U.next=re,Me.lastBaseUpdate=V))}if(p!==null){var Ee=h.baseState;T=0,Me=re=V=null,U=p;do{var Se=U.lane,He=U.eventTime;if((c&Se)===Se){Me!==null&&(Me=Me.next={eventTime:He,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var je=n,qe=U;switch(Se=i,He=o,qe.tag){case 1:if(je=qe.payload,typeof je=="function"){Ee=je.call(He,Ee,Se);break e}Ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=qe.payload,Se=typeof je=="function"?je.call(He,Ee,Se):je,Se==null)break e;Ee=le({},Ee,Se);break e;case 2:dr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,Se=h.effects,Se===null?h.effects=[U]:Se.push(U))}else He={eventTime:He,lane:Se,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Me===null?(re=Me=He,V=Ee):Me=Me.next=He,T|=Se;if(U=U.next,U===null){if(U=h.shared.pending,U===null)break;Se=U,U=Se.next,Se.next=null,h.lastBaseUpdate=Se,h.shared.pending=null}}while(!0);if(Me===null&&(V=Ee),h.baseState=V,h.firstBaseUpdate=re,h.lastBaseUpdate=Me,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else p===null&&(h.shared.lanes=0);Hr|=T,n.lanes=T,n.memoizedState=Ee}}function Nf(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var Co={},Mi=lr(Co),Ro=lr(Co),bo=lr(Co);function zr(n){if(n===Co)throw Error(t(174));return n}function Vc(n,i){switch(Ot(bo,i),Ot(Ro,n),Ot(Mi,Co),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:We(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=We(i,n)}zt(Mi),Ot(Mi,i)}function Ts(){zt(Mi),zt(Ro),zt(bo)}function If(n){zr(bo.current);var i=zr(Mi.current),o=We(i,n.type);i!==o&&(Ot(Ro,n),Ot(Mi,o))}function Gc(n){Ro.current===n&&(zt(Mi),zt(Ro))}var Vt=lr(0);function Ua(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var jc=[];function Wc(){for(var n=0;n<jc.length;n++)jc[n]._workInProgressVersionPrimary=null;jc.length=0}var Oa=R.ReactCurrentDispatcher,Xc=R.ReactCurrentBatchConfig,Br=0,Gt=null,tn=null,ln=null,Fa=!1,Po=!1,Lo=0,i_=0;function xn(){throw Error(t(321))}function Yc(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!oi(n[o],i[o]))return!1;return!0}function qc(n,i,o,c,h,p){if(Br=p,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Oa.current=n===null||n.memoizedState===null?a_:l_,n=o(c,h),Po){p=0;do{if(Po=!1,Lo=0,25<=p)throw Error(t(301));p+=1,ln=tn=null,i.updateQueue=null,Oa.current=c_,n=o(c,h)}while(Po)}if(Oa.current=Ba,i=tn!==null&&tn.next!==null,Br=0,ln=tn=Gt=null,Fa=!1,i)throw Error(t(300));return n}function $c(){var n=Lo!==0;return Lo=0,n}function Ei(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Gt.memoizedState=ln=n:ln=ln.next=n,ln}function ei(){if(tn===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var i=ln===null?Gt.memoizedState:ln.next;if(i!==null)ln=i,tn=n;else{if(n===null)throw Error(t(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},ln===null?Gt.memoizedState=ln=n:ln=ln.next=n}return ln}function Do(n,i){return typeof i=="function"?i(n):i}function Kc(n){var i=ei(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=tn,h=c.baseQueue,p=o.pending;if(p!==null){if(h!==null){var T=h.next;h.next=p.next,p.next=T}c.baseQueue=h=p,o.pending=null}if(h!==null){p=h.next,c=c.baseState;var U=T=null,V=null,re=p;do{var Me=re.lane;if((Br&Me)===Me)V!==null&&(V=V.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Ee={lane:Me,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};V===null?(U=V=Ee,T=c):V=V.next=Ee,Gt.lanes|=Me,Hr|=Me}re=re.next}while(re!==null&&re!==p);V===null?T=c:V.next=U,oi(c,i.memoizedState)||(Nn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=V,o.lastRenderedState=c}if(n=o.interleaved,n!==null){h=n;do p=h.lane,Gt.lanes|=p,Hr|=p,h=h.next;while(h!==n)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Zc(n){var i=ei(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,h=o.pending,p=i.memoizedState;if(h!==null){o.pending=null;var T=h=h.next;do p=n(p,T.action),T=T.next;while(T!==h);oi(p,i.memoizedState)||(Nn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),o.lastRenderedState=p}return[p,c]}function Uf(){}function Of(n,i){var o=Gt,c=ei(),h=i(),p=!oi(c.memoizedState,h);if(p&&(c.memoizedState=h,Nn=!0),c=c.queue,Jc(zf.bind(null,o,c,n),[n]),c.getSnapshot!==i||p||ln!==null&&ln.memoizedState.tag&1){if(o.flags|=2048,No(9,kf.bind(null,o,c,h,i),void 0,null),cn===null)throw Error(t(349));(Br&30)!==0||Ff(o,i,h)}return h}function Ff(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function kf(n,i,o,c){i.value=o,i.getSnapshot=c,Bf(i)&&Hf(n)}function zf(n,i,o){return o(function(){Bf(i)&&Hf(n)})}function Bf(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!oi(n,o)}catch{return!0}}function Hf(n){var i=Fi(n,1);i!==null&&di(i,n,1,-1)}function Vf(n){var i=Ei();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Do,lastRenderedState:n},i.queue=n,n=n.dispatch=o_.bind(null,Gt,n),[i.memoizedState,n]}function No(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function Gf(){return ei().memoizedState}function ka(n,i,o,c){var h=Ei();Gt.flags|=n,h.memoizedState=No(1|i,o,void 0,c===void 0?null:c)}function za(n,i,o,c){var h=ei();c=c===void 0?null:c;var p=void 0;if(tn!==null){var T=tn.memoizedState;if(p=T.destroy,c!==null&&Yc(c,T.deps)){h.memoizedState=No(i,o,p,c);return}}Gt.flags|=n,h.memoizedState=No(1|i,o,p,c)}function jf(n,i){return ka(8390656,8,n,i)}function Jc(n,i){return za(2048,8,n,i)}function Wf(n,i){return za(4,2,n,i)}function Xf(n,i){return za(4,4,n,i)}function Yf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function qf(n,i,o){return o=o!=null?o.concat([n]):null,za(4,4,Yf.bind(null,i,n),o)}function Qc(){}function $f(n,i){var o=ei();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Yc(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Kf(n,i){var o=ei();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Yc(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Zf(n,i,o){return(Br&21)===0?(n.baseState&&(n.baseState=!1,Nn=!0),n.memoizedState=o):(oi(o,i)||(o=Tn(),Gt.lanes|=o,Hr|=o,n.baseState=!0),i)}function r_(n,i){var o=Dt;Dt=o!==0&&4>o?o:4,n(!0);var c=Xc.transition;Xc.transition={};try{n(!1),i()}finally{Dt=o,Xc.transition=c}}function Jf(){return ei().memoizedState}function s_(n,i,o){var c=gr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Qf(n))ep(i,o);else if(o=Pf(n,i,o,c),o!==null){var h=Cn();di(o,n,c,h),tp(o,i,c)}}function o_(n,i,o){var c=gr(n),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Qf(n))ep(i,h);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var T=i.lastRenderedState,U=p(T,o);if(h.hasEagerState=!0,h.eagerState=U,oi(U,T)){var V=i.interleaved;V===null?(h.next=h,Bc(i)):(h.next=V.next,V.next=h),i.interleaved=h;return}}catch{}finally{}o=Pf(n,i,h,c),o!==null&&(h=Cn(),di(o,n,c,h),tp(o,i,c))}}function Qf(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function ep(n,i){Po=Fa=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function tp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,tc(n,o)}}var Ba={readContext:Qn,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},a_={readContext:Qn,useCallback:function(n,i){return Ei().memoizedState=[n,i===void 0?null:i],n},useContext:Qn,useEffect:jf,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,ka(4194308,4,Yf.bind(null,i,n),o)},useLayoutEffect:function(n,i){return ka(4194308,4,n,i)},useInsertionEffect:function(n,i){return ka(4,2,n,i)},useMemo:function(n,i){var o=Ei();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ei();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=s_.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=Ei();return n={current:n},i.memoizedState=n},useState:Vf,useDebugValue:Qc,useDeferredValue:function(n){return Ei().memoizedState=n},useTransition:function(){var n=Vf(!1),i=n[0];return n=r_.bind(null,n[1]),Ei().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Gt,h=Ei();if(Ht){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),cn===null)throw Error(t(349));(Br&30)!==0||Ff(c,i,o)}h.memoizedState=o;var p={value:o,getSnapshot:i};return h.queue=p,jf(zf.bind(null,c,p,n),[n]),c.flags|=2048,No(9,kf.bind(null,c,p,o,i),void 0,null),o},useId:function(){var n=Ei(),i=cn.identifierPrefix;if(Ht){var o=Oi,c=Ui;o=(c&~(1<<32-pt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Lo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=i_++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},l_={readContext:Qn,useCallback:$f,useContext:Qn,useEffect:Jc,useImperativeHandle:qf,useInsertionEffect:Wf,useLayoutEffect:Xf,useMemo:Kf,useReducer:Kc,useRef:Gf,useState:function(){return Kc(Do)},useDebugValue:Qc,useDeferredValue:function(n){var i=ei();return Zf(i,tn.memoizedState,n)},useTransition:function(){var n=Kc(Do)[0],i=ei().memoizedState;return[n,i]},useMutableSource:Uf,useSyncExternalStore:Of,useId:Jf,unstable_isNewReconciler:!1},c_={readContext:Qn,useCallback:$f,useContext:Qn,useEffect:Jc,useImperativeHandle:qf,useInsertionEffect:Wf,useLayoutEffect:Xf,useMemo:Kf,useReducer:Zc,useRef:Gf,useState:function(){return Zc(Do)},useDebugValue:Qc,useDeferredValue:function(n){var i=ei();return tn===null?i.memoizedState=n:Zf(i,tn.memoizedState,n)},useTransition:function(){var n=Zc(Do)[0],i=ei().memoizedState;return[n,i]},useMutableSource:Uf,useSyncExternalStore:Of,useId:Jf,unstable_isNewReconciler:!1};function li(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function eu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:le({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Ha={isMounted:function(n){return(n=n._reactInternals)?xi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Cn(),h=gr(n),p=ki(c,h);p.payload=i,o!=null&&(p.callback=o),i=hr(n,p,h),i!==null&&(di(i,n,h,c),Na(i,n,h))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Cn(),h=gr(n),p=ki(c,h);p.tag=1,p.payload=i,o!=null&&(p.callback=o),i=hr(n,p,h),i!==null&&(di(i,n,h,c),Na(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Cn(),c=gr(n),h=ki(o,c);h.tag=2,i!=null&&(h.callback=i),i=hr(n,h,c),i!==null&&(di(i,n,c,o),Na(i,n,c))}};function np(n,i,o,c,h,p,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,p,T):i.prototype&&i.prototype.isPureReactComponent?!xo(o,c)||!xo(h,p):!0}function ip(n,i,o){var c=!1,h=cr,p=i.contextType;return typeof p=="object"&&p!==null?p=Qn(p):(h=Dn(i)?Ur:_n.current,c=i.contextTypes,p=(c=c!=null)?_s(n,h):cr),i=new i(o,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ha,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=p),i}function rp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Ha.enqueueReplaceState(i,i.state,null)}function tu(n,i,o,c){var h=n.stateNode;h.props=o,h.state=n.memoizedState,h.refs={},Hc(n);var p=i.contextType;typeof p=="object"&&p!==null?h.context=Qn(p):(p=Dn(i)?Ur:_n.current,h.context=_s(n,p)),h.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(eu(n,i,p,o),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Ha.enqueueReplaceState(h,h.state,null),Ia(n,o,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function As(n,i){try{var o="",c=i;do o+=pe(c),c=c.return;while(c);var h=o}catch(p){h=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:h,digest:null}}function nu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function iu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var u_=typeof WeakMap=="function"?WeakMap:Map;function sp(n,i,o){o=ki(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){qa||(qa=!0,_u=c),iu(n,i)},o}function op(n,i,o){o=ki(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){iu(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(o.callback=function(){iu(n,i),typeof c!="function"&&(pr===null?pr=new Set([this]):pr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function ap(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new u_;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),n=w_.bind(null,n,i,o),i.then(n,n))}function lp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function cp(n,i,o,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=ki(-1,1),i.tag=2,hr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var d_=R.ReactCurrentOwner,Nn=!1;function An(n,i,o,c){i.child=n===null?bf(i,null,o,c):Ms(i,n.child,o,c)}function up(n,i,o,c,h){o=o.render;var p=i.ref;return ws(i,h),c=qc(n,i,o,c,p,h),o=$c(),n!==null&&!Nn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,zi(n,i,h)):(Ht&&o&&Lc(i),i.flags|=1,An(n,i,c,h),i.child)}function dp(n,i,o,c,h){if(n===null){var p=o.type;return typeof p=="function"&&!Tu(p)&&p.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=p,hp(n,i,p,c,h)):(n=el(o.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&h)===0){var T=p.memoizedProps;if(o=o.compare,o=o!==null?o:xo,o(T,c)&&n.ref===i.ref)return zi(n,i,h)}return i.flags|=1,n=_r(p,c),n.ref=i.ref,n.return=i,i.child=n}function hp(n,i,o,c,h){if(n!==null){var p=n.memoizedProps;if(xo(p,c)&&n.ref===i.ref)if(Nn=!1,i.pendingProps=c=p,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Nn=!0);else return i.lanes=n.lanes,zi(n,i,h)}return ru(n,i,o,c,h)}function fp(n,i,o){var c=i.pendingProps,h=c.children,p=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Rs,jn),jn|=o;else{if((o&1073741824)===0)return n=p!==null?p.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(Rs,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:o,Ot(Rs,jn),jn|=c}else p!==null?(c=p.baseLanes|o,i.memoizedState=null):c=o,Ot(Rs,jn),jn|=c;return An(n,i,h,o),i.child}function pp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function ru(n,i,o,c,h){var p=Dn(o)?Ur:_n.current;return p=_s(i,p),ws(i,h),o=qc(n,i,o,c,p,h),c=$c(),n!==null&&!Nn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,zi(n,i,h)):(Ht&&c&&Lc(i),i.flags|=1,An(n,i,o,h),i.child)}function mp(n,i,o,c,h){if(Dn(o)){var p=!0;Ta(i)}else p=!1;if(ws(i,h),i.stateNode===null)Ga(n,i),ip(i,o,c),tu(i,o,c,h),c=!0;else if(n===null){var T=i.stateNode,U=i.memoizedProps;T.props=U;var V=T.context,re=o.contextType;typeof re=="object"&&re!==null?re=Qn(re):(re=Dn(o)?Ur:_n.current,re=_s(i,re));var Me=o.getDerivedStateFromProps,Ee=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==c||V!==re)&&rp(i,T,c,re),dr=!1;var Se=i.memoizedState;T.state=Se,Ia(i,c,T,h),V=i.memoizedState,U!==c||Se!==V||Ln.current||dr?(typeof Me=="function"&&(eu(i,o,Me,c),V=i.memoizedState),(U=dr||np(i,o,U,c,Se,V,re))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),T.props=c,T.state=V,T.context=re,c=U):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,Lf(n,i),U=i.memoizedProps,re=i.type===i.elementType?U:li(i.type,U),T.props=re,Ee=i.pendingProps,Se=T.context,V=o.contextType,typeof V=="object"&&V!==null?V=Qn(V):(V=Dn(o)?Ur:_n.current,V=_s(i,V));var He=o.getDerivedStateFromProps;(Me=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==Ee||Se!==V)&&rp(i,T,c,V),dr=!1,Se=i.memoizedState,T.state=Se,Ia(i,c,T,h);var je=i.memoizedState;U!==Ee||Se!==je||Ln.current||dr?(typeof He=="function"&&(eu(i,o,He,c),je=i.memoizedState),(re=dr||np(i,o,re,c,Se,je,V)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,je,V),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,je,V)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),T.props=c,T.state=je,T.context=V,c=re):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),c=!1)}return su(n,i,o,c,p,h)}function su(n,i,o,c,h,p){pp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return h&&yf(i,o,!1),zi(n,i,p);c=i.stateNode,d_.current=i;var U=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ms(i,n.child,null,p),i.child=Ms(i,null,U,p)):An(n,i,U,p),i.memoizedState=c.state,h&&yf(i,o,!0),i.child}function gp(n){var i=n.stateNode;i.pendingContext?_f(n,i.pendingContext,i.pendingContext!==i.context):i.context&&_f(n,i.context,!1),Vc(n,i.containerInfo)}function vp(n,i,o,c,h){return Ss(),Uc(h),i.flags|=256,An(n,i,o,c),i.child}var ou={dehydrated:null,treeContext:null,retryLane:0};function au(n){return{baseLanes:n,cachePool:null,transitions:null}}function _p(n,i,o){var c=i.pendingProps,h=Vt.current,p=!1,T=(i.flags&128)!==0,U;if((U=T)||(U=n!==null&&n.memoizedState===null?!1:(h&2)!==0),U?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ot(Vt,h&1),n===null)return Ic(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,p?(c=i.mode,p=i.child,T={mode:"hidden",children:T},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=T):p=tl(T,c,0,null),n=Wr(n,c,o,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=au(o),i.memoizedState=ou,n):lu(i,T));if(h=n.memoizedState,h!==null&&(U=h.dehydrated,U!==null))return h_(n,i,T,c,U,h,o);if(p){p=c.fallback,T=i.mode,h=n.child,U=h.sibling;var V={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=_r(h,V),c.subtreeFlags=h.subtreeFlags&14680064),U!==null?p=_r(U,p):(p=Wr(p,T,o,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,T=n.child.memoizedState,T=T===null?au(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},p.memoizedState=T,p.childLanes=n.childLanes&~o,i.memoizedState=ou,c}return p=n.child,n=p.sibling,c=_r(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function lu(n,i){return i=tl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Va(n,i,o,c){return c!==null&&Uc(c),Ms(i,n.child,null,o),n=lu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function h_(n,i,o,c,h,p,T){if(o)return i.flags&256?(i.flags&=-257,c=nu(Error(t(422))),Va(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=c.fallback,h=i.mode,c=tl({mode:"visible",children:c.children},h,0,null),p=Wr(p,h,T,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&Ms(i,n.child,null,T),i.child.memoizedState=au(T),i.memoizedState=ou,p);if((i.mode&1)===0)return Va(n,i,T,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var U=c.dgst;return c=U,p=Error(t(419)),c=nu(p,c,void 0),Va(n,i,T,c)}if(U=(T&n.childLanes)!==0,Nn||U){if(c=cn,c!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|T))!==0?0:h,h!==0&&h!==p.retryLane&&(p.retryLane=h,Fi(n,h),di(c,n,h,-1))}return wu(),c=nu(Error(t(421))),Va(n,i,T,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=T_.bind(null,n),h._reactRetry=i,null):(n=p.treeContext,Gn=ar(h.nextSibling),Vn=i,Ht=!0,ai=null,n!==null&&(Zn[Jn++]=Ui,Zn[Jn++]=Oi,Zn[Jn++]=Or,Ui=n.id,Oi=n.overflow,Or=i),i=lu(i,c.children),i.flags|=4096,i)}function xp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),zc(n.return,i,o)}function cu(n,i,o,c,h){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=o,p.tailMode=h)}function yp(n,i,o){var c=i.pendingProps,h=c.revealOrder,p=c.tail;if(An(n,i,c.children,o),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&xp(n,o,i);else if(n.tag===19)xp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)n=o.alternate,n!==null&&Ua(n)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),cu(i,!1,h,o,p);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Ua(n)===null){i.child=h;break}n=h.sibling,h.sibling=o,o=h,h=n}cu(i,!0,o,null,p);break;case"together":cu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ga(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function zi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Hr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=_r(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=_r(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function f_(n,i,o){switch(i.tag){case 3:gp(i),Ss();break;case 5:If(i);break;case 1:Dn(i.type)&&Ta(i);break;case 4:Vc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Ot(La,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Vt,Vt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?_p(n,i,o):(Ot(Vt,Vt.current&1),n=zi(n,i,o),n!==null?n.sibling:null);Ot(Vt,Vt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return yp(n,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ot(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,fp(n,i,o)}return zi(n,i,o)}var Sp,uu,Mp,Ep;Sp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},uu=function(){},Mp=function(n,i,o,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,zr(Mi.current);var p=null;switch(o){case"input":h=H(n,h),c=H(n,c),p=[];break;case"select":h=le({},h,{value:void 0}),c=le({},c,{value:void 0}),p=[];break;case"textarea":h=A(n,h),c=A(n,c),p=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ma)}vt(o,c);var T;o=null;for(re in h)if(!c.hasOwnProperty(re)&&h.hasOwnProperty(re)&&h[re]!=null)if(re==="style"){var U=h[re];for(T in U)U.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(a.hasOwnProperty(re)?p||(p=[]):(p=p||[]).push(re,null));for(re in c){var V=c[re];if(U=h!=null?h[re]:void 0,c.hasOwnProperty(re)&&V!==U&&(V!=null||U!=null))if(re==="style")if(U){for(T in U)!U.hasOwnProperty(T)||V&&V.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in V)V.hasOwnProperty(T)&&U[T]!==V[T]&&(o||(o={}),o[T]=V[T])}else o||(p||(p=[]),p.push(re,o)),o=V;else re==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,U=U?U.__html:void 0,V!=null&&U!==V&&(p=p||[]).push(re,V)):re==="children"?typeof V!="string"&&typeof V!="number"||(p=p||[]).push(re,""+V):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(a.hasOwnProperty(re)?(V!=null&&re==="onScroll"&&kt("scroll",n),p||U===V||(p=[])):(p=p||[]).push(re,V))}o&&(p=p||[]).push("style",o);var re=p;(i.updateQueue=re)&&(i.flags|=4)}},Ep=function(n,i,o,c){o!==c&&(i.flags|=4)};function Io(n,i){if(!Ht)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function yn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function p_(n,i,o){var c=i.pendingProps;switch(Dc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(i),null;case 1:return Dn(i.type)&&wa(),yn(i),null;case 3:return c=i.stateNode,Ts(),zt(Ln),zt(_n),Wc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(ba(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(Su(ai),ai=null))),uu(n,i),yn(i),null;case 5:Gc(i);var h=zr(bo.current);if(o=i.type,n!==null&&i.stateNode!=null)Mp(n,i,o,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return yn(i),null}if(n=zr(Mi.current),ba(i)){c=i.stateNode,o=i.type;var p=i.memoizedProps;switch(c[Si]=i,c[wo]=p,n=(i.mode&1)!==0,o){case"dialog":kt("cancel",c),kt("close",c);break;case"iframe":case"object":case"embed":kt("load",c);break;case"video":case"audio":for(h=0;h<So.length;h++)kt(So[h],c);break;case"source":kt("error",c);break;case"img":case"image":case"link":kt("error",c),kt("load",c);break;case"details":kt("toggle",c);break;case"input":wt(c,p),kt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},kt("invalid",c);break;case"textarea":Q(c,p),kt("invalid",c)}vt(o,p),h=null;for(var T in p)if(p.hasOwnProperty(T)){var U=p[T];T==="children"?typeof U=="string"?c.textContent!==U&&(p.suppressHydrationWarning!==!0&&Sa(c.textContent,U,n),h=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(p.suppressHydrationWarning!==!0&&Sa(c.textContent,U,n),h=["children",""+U]):a.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&kt("scroll",c)}switch(o){case"input":Ne(c),et(c,p,!0);break;case"textarea":Ne(c),ye(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=Ma)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(o,{is:c.is}):(n=T.createElement(o),o==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,o),n[Si]=i,n[wo]=c,Sp(n,i,!1,!1),i.stateNode=n;e:{switch(T=ht(o,c),o){case"dialog":kt("cancel",n),kt("close",n),h=c;break;case"iframe":case"object":case"embed":kt("load",n),h=c;break;case"video":case"audio":for(h=0;h<So.length;h++)kt(So[h],n);h=c;break;case"source":kt("error",n),h=c;break;case"img":case"image":case"link":kt("error",n),kt("load",n),h=c;break;case"details":kt("toggle",n),h=c;break;case"input":wt(n,c),h=H(n,c),kt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=le({},c,{value:void 0}),kt("invalid",n);break;case"textarea":Q(n,c),h=A(n,c),kt("invalid",n);break;default:h=c}vt(o,h),U=h;for(p in U)if(U.hasOwnProperty(p)){var V=U[p];p==="style"?lt(n,V):p==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&Be(n,V)):p==="children"?typeof V=="string"?(o!=="textarea"||V!=="")&&G(n,V):typeof V=="number"&&G(n,""+V):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(a.hasOwnProperty(p)?V!=null&&p==="onScroll"&&kt("scroll",n):V!=null&&D(n,p,V,T))}switch(o){case"input":Ne(n),et(n,c,!1);break;case"textarea":Ne(n),ye(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Pe(c.value));break;case"select":n.multiple=!!c.multiple,p=c.value,p!=null?L(n,!!c.multiple,p,!1):c.defaultValue!=null&&L(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=Ma)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return yn(i),null;case 6:if(n&&i.stateNode!=null)Ep(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=zr(bo.current),zr(Mi.current),ba(i)){if(c=i.stateNode,o=i.memoizedProps,c[Si]=i,(p=c.nodeValue!==o)&&(n=Vn,n!==null))switch(n.tag){case 3:Sa(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Sa(c.nodeValue,o,(n.mode&1)!==0)}p&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return yn(i),null;case 13:if(zt(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ht&&Gn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Af(),Ss(),i.flags|=98560,p=!1;else if(p=ba(i),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[Si]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;yn(i),p=!1}else ai!==null&&(Su(ai),ai=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?nn===0&&(nn=3):wu())),i.updateQueue!==null&&(i.flags|=4),yn(i),null);case 4:return Ts(),uu(n,i),n===null&&Mo(i.stateNode.containerInfo),yn(i),null;case 10:return kc(i.type._context),yn(i),null;case 17:return Dn(i.type)&&wa(),yn(i),null;case 19:if(zt(Vt),p=i.memoizedState,p===null)return yn(i),null;if(c=(i.flags&128)!==0,T=p.rendering,T===null)if(c)Io(p,!1);else{if(nn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Ua(n),T!==null){for(i.flags|=128,Io(p,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)p=o,n=c,p.flags&=14680066,T=p.alternate,T===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=T.childLanes,p.lanes=T.lanes,p.child=T.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=T.memoizedProps,p.memoizedState=T.memoizedState,p.updateQueue=T.updateQueue,p.type=T.type,n=T.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ot(Vt,Vt.current&1|2),i.child}n=n.sibling}p.tail!==null&&Te()>bs&&(i.flags|=128,c=!0,Io(p,!1),i.lanes=4194304)}else{if(!c)if(n=Ua(T),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Io(p,!0),p.tail===null&&p.tailMode==="hidden"&&!T.alternate&&!Ht)return yn(i),null}else 2*Te()-p.renderingStartTime>bs&&o!==1073741824&&(i.flags|=128,c=!0,Io(p,!1),i.lanes=4194304);p.isBackwards?(T.sibling=i.child,i.child=T):(o=p.last,o!==null?o.sibling=T:i.child=T,p.last=T)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=Te(),i.sibling=null,o=Vt.current,Ot(Vt,c?o&1|2:o&1),i):(yn(i),null);case 22:case 23:return Eu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(jn&1073741824)!==0&&(yn(i),i.subtreeFlags&6&&(i.flags|=8192)):yn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function m_(n,i){switch(Dc(i),i.tag){case 1:return Dn(i.type)&&wa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ts(),zt(Ln),zt(_n),Wc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Gc(i),null;case 13:if(zt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ss()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return zt(Vt),null;case 4:return Ts(),null;case 10:return kc(i.type._context),null;case 22:case 23:return Eu(),null;case 24:return null;default:return null}}var ja=!1,Sn=!1,g_=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Cs(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Wt(n,i,c)}else o.current=null}function du(n,i,o){try{o()}catch(c){Wt(n,i,c)}}var wp=!1;function v_(n,i){if(Ec=ua,n=tf(),mc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{o.nodeType,p.nodeType}catch{o=null;break e}var T=0,U=-1,V=-1,re=0,Me=0,Ee=n,Se=null;t:for(;;){for(var He;Ee!==o||h!==0&&Ee.nodeType!==3||(U=T+h),Ee!==p||c!==0&&Ee.nodeType!==3||(V=T+c),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(He=Ee.firstChild)!==null;)Se=Ee,Ee=He;for(;;){if(Ee===n)break t;if(Se===o&&++re===h&&(U=T),Se===p&&++Me===c&&(V=T),(He=Ee.nextSibling)!==null)break;Ee=Se,Se=Ee.parentNode}Ee=He}o=U===-1||V===-1?null:{start:U,end:V}}else o=null}o=o||{start:0,end:0}}else o=null;for(wc={focusedElem:n,selectionRange:o},ua=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var qe=je.memoizedProps,Yt=je.memoizedState,Z=i.stateNode,W=Z.getSnapshotBeforeUpdate(i.elementType===i.type?qe:li(i.type,qe),Yt);Z.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Wt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return je=wp,wp=!1,je}function Uo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var p=h.destroy;h.destroy=void 0,p!==void 0&&du(i,o,p)}h=h.next}while(h!==c)}}function Wa(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function hu(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Tp(n){var i=n.alternate;i!==null&&(n.alternate=null,Tp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Si],delete i[wo],delete i[Rc],delete i[Qv],delete i[e_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ap(n){return n.tag===5||n.tag===3||n.tag===4}function Cp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ap(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function fu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ma));else if(c!==4&&(n=n.child,n!==null))for(fu(n,i,o),n=n.sibling;n!==null;)fu(n,i,o),n=n.sibling}function pu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(pu(n,i,o),n=n.sibling;n!==null;)pu(n,i,o),n=n.sibling}var fn=null,ci=!1;function fr(n,i,o){for(o=o.child;o!==null;)Rp(n,i,o),o=o.sibling}function Rp(n,i,o){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(Pt,o)}catch{}switch(o.tag){case 5:Sn||Cs(o,i);case 6:var c=fn,h=ci;fn=null,fr(n,i,o),fn=c,ci=h,fn!==null&&(ci?(n=fn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):fn.removeChild(o.stateNode));break;case 18:fn!==null&&(ci?(n=fn,o=o.stateNode,n.nodeType===8?Cc(n.parentNode,o):n.nodeType===1&&Cc(n,o),fo(n)):Cc(fn,o.stateNode));break;case 4:c=fn,h=ci,fn=o.stateNode.containerInfo,ci=!0,fr(n,i,o),fn=c,ci=h;break;case 0:case 11:case 14:case 15:if(!Sn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var p=h,T=p.destroy;p=p.tag,T!==void 0&&((p&2)!==0||(p&4)!==0)&&du(o,i,T),h=h.next}while(h!==c)}fr(n,i,o);break;case 1:if(!Sn&&(Cs(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(U){Wt(o,i,U)}fr(n,i,o);break;case 21:fr(n,i,o);break;case 22:o.mode&1?(Sn=(c=Sn)||o.memoizedState!==null,fr(n,i,o),Sn=c):fr(n,i,o);break;default:fr(n,i,o)}}function bp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new g_),i.forEach(function(c){var h=A_.bind(null,n,c);o.has(c)||(o.add(c),c.then(h,h))})}}function ui(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var p=n,T=i,U=T;e:for(;U!==null;){switch(U.tag){case 5:fn=U.stateNode,ci=!1;break e;case 3:fn=U.stateNode.containerInfo,ci=!0;break e;case 4:fn=U.stateNode.containerInfo,ci=!0;break e}U=U.return}if(fn===null)throw Error(t(160));Rp(p,T,h),fn=null,ci=!1;var V=h.alternate;V!==null&&(V.return=null),h.return=null}catch(re){Wt(h,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Pp(i,n),i=i.sibling}function Pp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ui(i,n),wi(n),c&4){try{Uo(3,n,n.return),Wa(3,n)}catch(qe){Wt(n,n.return,qe)}try{Uo(5,n,n.return)}catch(qe){Wt(n,n.return,qe)}}break;case 1:ui(i,n),wi(n),c&512&&o!==null&&Cs(o,o.return);break;case 5:if(ui(i,n),wi(n),c&512&&o!==null&&Cs(o,o.return),n.flags&32){var h=n.stateNode;try{G(h,"")}catch(qe){Wt(n,n.return,qe)}}if(c&4&&(h=n.stateNode,h!=null)){var p=n.memoizedProps,T=o!==null?o.memoizedProps:p,U=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{U==="input"&&p.type==="radio"&&p.name!=null&&tt(h,p),ht(U,T);var re=ht(U,p);for(T=0;T<V.length;T+=2){var Me=V[T],Ee=V[T+1];Me==="style"?lt(h,Ee):Me==="dangerouslySetInnerHTML"?Be(h,Ee):Me==="children"?G(h,Ee):D(h,Me,Ee,re)}switch(U){case"input":nt(h,p);break;case"textarea":_e(h,p);break;case"select":var Se=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!p.multiple;var He=p.value;He!=null?L(h,!!p.multiple,He,!1):Se!==!!p.multiple&&(p.defaultValue!=null?L(h,!!p.multiple,p.defaultValue,!0):L(h,!!p.multiple,p.multiple?[]:"",!1))}h[wo]=p}catch(qe){Wt(n,n.return,qe)}}break;case 6:if(ui(i,n),wi(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,p=n.memoizedProps;try{h.nodeValue=p}catch(qe){Wt(n,n.return,qe)}}break;case 3:if(ui(i,n),wi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{fo(i.containerInfo)}catch(qe){Wt(n,n.return,qe)}break;case 4:ui(i,n),wi(n);break;case 13:ui(i,n),wi(n),h=n.child,h.flags&8192&&(p=h.memoizedState!==null,h.stateNode.isHidden=p,!p||h.alternate!==null&&h.alternate.memoizedState!==null||(vu=Te())),c&4&&bp(n);break;case 22:if(Me=o!==null&&o.memoizedState!==null,n.mode&1?(Sn=(re=Sn)||Me,ui(i,n),Sn=re):ui(i,n),wi(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!Me&&(n.mode&1)!==0)for(Ve=n,Me=n.child;Me!==null;){for(Ee=Ve=Me;Ve!==null;){switch(Se=Ve,He=Se.child,Se.tag){case 0:case 11:case 14:case 15:Uo(4,Se,Se.return);break;case 1:Cs(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){c=Se,o=Se.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(qe){Wt(c,o,qe)}}break;case 5:Cs(Se,Se.return);break;case 22:if(Se.memoizedState!==null){Np(Ee);continue}}He!==null?(He.return=Se,Ve=He):Np(Ee)}Me=Me.sibling}e:for(Me=null,Ee=n;;){if(Ee.tag===5){if(Me===null){Me=Ee;try{h=Ee.stateNode,re?(p=h.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(U=Ee.stateNode,V=Ee.memoizedProps.style,T=V!=null&&V.hasOwnProperty("display")?V.display:null,U.style.display=Xe("display",T))}catch(qe){Wt(n,n.return,qe)}}}else if(Ee.tag===6){if(Me===null)try{Ee.stateNode.nodeValue=re?"":Ee.memoizedProps}catch(qe){Wt(n,n.return,qe)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;Me===Ee&&(Me=null),Ee=Ee.return}Me===Ee&&(Me=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:ui(i,n),wi(n),c&4&&bp(n);break;case 21:break;default:ui(i,n),wi(n)}}function wi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Ap(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(G(h,""),c.flags&=-33);var p=Cp(n);pu(n,p,h);break;case 3:case 4:var T=c.stateNode.containerInfo,U=Cp(n);fu(n,U,T);break;default:throw Error(t(161))}}catch(V){Wt(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function __(n,i,o){Ve=n,Lp(n)}function Lp(n,i,o){for(var c=(n.mode&1)!==0;Ve!==null;){var h=Ve,p=h.child;if(h.tag===22&&c){var T=h.memoizedState!==null||ja;if(!T){var U=h.alternate,V=U!==null&&U.memoizedState!==null||Sn;U=ja;var re=Sn;if(ja=T,(Sn=V)&&!re)for(Ve=h;Ve!==null;)T=Ve,V=T.child,T.tag===22&&T.memoizedState!==null?Ip(h):V!==null?(V.return=T,Ve=V):Ip(h);for(;p!==null;)Ve=p,Lp(p),p=p.sibling;Ve=h,ja=U,Sn=re}Dp(n)}else(h.subtreeFlags&8772)!==0&&p!==null?(p.return=h,Ve=p):Dp(n)}}function Dp(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Sn||Wa(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Sn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:li(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Nf(i,p,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Nf(i,T,o)}break;case 5:var U=i.stateNode;if(o===null&&i.flags&4){o=U;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&o.focus();break;case"img":V.src&&(o.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var Me=re.memoizedState;if(Me!==null){var Ee=Me.dehydrated;Ee!==null&&fo(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Sn||i.flags&512&&hu(i)}catch(Se){Wt(i,i.return,Se)}}if(i===n){Ve=null;break}if(o=i.sibling,o!==null){o.return=i.return,Ve=o;break}Ve=i.return}}function Np(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Ve=o;break}Ve=i.return}}function Ip(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Wa(4,i)}catch(V){Wt(i,o,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(V){Wt(i,h,V)}}var p=i.return;try{hu(i)}catch(V){Wt(i,p,V)}break;case 5:var T=i.return;try{hu(i)}catch(V){Wt(i,T,V)}}}catch(V){Wt(i,i.return,V)}if(i===n){Ve=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Ve=U;break}Ve=i.return}}var x_=Math.ceil,Xa=R.ReactCurrentDispatcher,mu=R.ReactCurrentOwner,ti=R.ReactCurrentBatchConfig,At=0,cn=null,$t=null,pn=0,jn=0,Rs=lr(0),nn=0,Oo=null,Hr=0,Ya=0,gu=0,Fo=null,In=null,vu=0,bs=1/0,Bi=null,qa=!1,_u=null,pr=null,$a=!1,mr=null,Ka=0,ko=0,xu=null,Za=-1,Ja=0;function Cn(){return(At&6)!==0?Te():Za!==-1?Za:Za=Te()}function gr(n){return(n.mode&1)===0?1:(At&2)!==0&&pn!==0?pn&-pn:n_.transition!==null?(Ja===0&&(Ja=Tn()),Ja):(n=Dt,n!==0||(n=window.event,n=n===void 0?16:Uh(n.type)),n)}function di(n,i,o,c){if(50<ko)throw ko=0,xu=null,Error(t(185));Pn(n,o,c),((At&2)===0||n!==cn)&&(n===cn&&((At&2)===0&&(Ya|=o),nn===4&&vr(n,pn)),Un(n,c),o===1&&At===0&&(i.mode&1)===0&&(bs=Te()+500,Aa&&ur()))}function Un(n,i){var o=n.callbackNode;$n(n,i);var c=yi(n,n===cn?pn:0);if(c===0)o!==null&&ae(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&ae(o),i===1)n.tag===0?t_(Op.bind(null,n)):Sf(Op.bind(null,n)),Zv(function(){(At&6)===0&&ur()}),o=null;else{switch(Ch(c)){case 1:o=Ye;break;case 4:o=ct;break;case 16:o=dt;break;case 536870912:o=yt;break;default:o=dt}o=jp(o,Up.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Up(n,i){if(Za=-1,Ja=0,(At&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Ps()&&n.callbackNode!==o)return null;var c=yi(n,n===cn?pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Qa(n,c);else{i=c;var h=At;At|=2;var p=kp();(cn!==n||pn!==i)&&(Bi=null,bs=Te()+500,Gr(n,i));do try{M_();break}catch(U){Fp(n,U)}while(!0);Fc(),Xa.current=p,At=h,$t!==null?i=0:(cn=null,pn=0,i=nn)}if(i!==0){if(i===2&&(h=Di(n),h!==0&&(c=h,i=yu(n,h))),i===1)throw o=Oo,Gr(n,0),vr(n,c),Un(n,Te()),o;if(i===6)vr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!y_(h)&&(i=Qa(n,c),i===2&&(p=Di(n),p!==0&&(c=p,i=yu(n,p))),i===1))throw o=Oo,Gr(n,0),vr(n,c),Un(n,Te()),o;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:jr(n,In,Bi);break;case 3:if(vr(n,c),(c&130023424)===c&&(i=vu+500-Te(),10<i)){if(yi(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){Cn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Ac(jr.bind(null,n,In,Bi),i);break}jr(n,In,Bi);break;case 4:if(vr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var T=31-pt(c);p=1<<T,T=i[T],T>h&&(h=T),c&=~p}if(c=h,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*x_(c/1960))-c,10<c){n.timeoutHandle=Ac(jr.bind(null,n,In,Bi),c);break}jr(n,In,Bi);break;case 5:jr(n,In,Bi);break;default:throw Error(t(329))}}}return Un(n,Te()),n.callbackNode===o?Up.bind(null,n):null}function yu(n,i){var o=Fo;return n.current.memoizedState.isDehydrated&&(Gr(n,i).flags|=256),n=Qa(n,i),n!==2&&(i=In,In=o,i!==null&&Su(i)),n}function Su(n){In===null?In=n:In.push.apply(In,n)}function y_(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],p=h.getSnapshot;h=h.value;try{if(!oi(p(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function vr(n,i){for(i&=~gu,i&=~Ya,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-pt(i),c=1<<o;n[o]=-1,i&=~c}}function Op(n){if((At&6)!==0)throw Error(t(327));Ps();var i=yi(n,0);if((i&1)===0)return Un(n,Te()),null;var o=Qa(n,i);if(n.tag!==0&&o===2){var c=Di(n);c!==0&&(i=c,o=yu(n,c))}if(o===1)throw o=Oo,Gr(n,0),vr(n,i),Un(n,Te()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,jr(n,In,Bi),Un(n,Te()),null}function Mu(n,i){var o=At;At|=1;try{return n(i)}finally{At=o,At===0&&(bs=Te()+500,Aa&&ur())}}function Vr(n){mr!==null&&mr.tag===0&&(At&6)===0&&Ps();var i=At;At|=1;var o=ti.transition,c=Dt;try{if(ti.transition=null,Dt=1,n)return n()}finally{Dt=c,ti.transition=o,At=i,(At&6)===0&&ur()}}function Eu(){jn=Rs.current,zt(Rs)}function Gr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,Kv(o)),$t!==null)for(o=$t.return;o!==null;){var c=o;switch(Dc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&wa();break;case 3:Ts(),zt(Ln),zt(_n),Wc();break;case 5:Gc(c);break;case 4:Ts();break;case 13:zt(Vt);break;case 19:zt(Vt);break;case 10:kc(c.type._context);break;case 22:case 23:Eu()}o=o.return}if(cn=n,$t=n=_r(n.current,null),pn=jn=i,nn=0,Oo=null,gu=Ya=Hr=0,In=Fo=null,kr!==null){for(i=0;i<kr.length;i++)if(o=kr[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,p=o.pending;if(p!==null){var T=p.next;p.next=h,c.next=T}o.pending=c}kr=null}return n}function Fp(n,i){do{var o=$t;try{if(Fc(),Oa.current=Ba,Fa){for(var c=Gt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Fa=!1}if(Br=0,ln=tn=Gt=null,Po=!1,Lo=0,mu.current=null,o===null||o.return===null){nn=1,Oo=i,$t=null;break}e:{var p=n,T=o.return,U=o,V=i;if(i=pn,U.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var re=V,Me=U,Ee=Me.tag;if((Me.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var He=lp(T);if(He!==null){He.flags&=-257,cp(He,T,U,p,i),He.mode&1&&ap(p,re,i),i=He,V=re;var je=i.updateQueue;if(je===null){var qe=new Set;qe.add(V),i.updateQueue=qe}else je.add(V);break e}else{if((i&1)===0){ap(p,re,i),wu();break e}V=Error(t(426))}}else if(Ht&&U.mode&1){var Yt=lp(T);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),cp(Yt,T,U,p,i),Uc(As(V,U));break e}}p=V=As(V,U),nn!==4&&(nn=2),Fo===null?Fo=[p]:Fo.push(p),p=T;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var Z=sp(p,V,i);Df(p,Z);break e;case 1:U=V;var W=p.type,J=p.stateNode;if((p.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(pr===null||!pr.has(J)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=op(p,U,i);Df(p,Ae);break e}}p=p.return}while(p!==null)}Bp(o)}catch(Je){i=Je,$t===o&&o!==null&&($t=o=o.return);continue}break}while(!0)}function kp(){var n=Xa.current;return Xa.current=Ba,n===null?Ba:n}function wu(){(nn===0||nn===3||nn===2)&&(nn=4),cn===null||(Hr&268435455)===0&&(Ya&268435455)===0||vr(cn,pn)}function Qa(n,i){var o=At;At|=2;var c=kp();(cn!==n||pn!==i)&&(Bi=null,Gr(n,i));do try{S_();break}catch(h){Fp(n,h)}while(!0);if(Fc(),At=o,Xa.current=c,$t!==null)throw Error(t(261));return cn=null,pn=0,nn}function S_(){for(;$t!==null;)zp($t)}function M_(){for(;$t!==null&&!$();)zp($t)}function zp(n){var i=Gp(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?Bp(n):$t=i,mu.current=null}function Bp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=p_(o,i,jn),o!==null){$t=o;return}}else{if(o=m_(o,i),o!==null){o.flags&=32767,$t=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{nn=6,$t=null;return}}if(i=i.sibling,i!==null){$t=i;return}$t=i=n}while(i!==null);nn===0&&(nn=5)}function jr(n,i,o){var c=Dt,h=ti.transition;try{ti.transition=null,Dt=1,E_(n,i,o,c)}finally{ti.transition=h,Dt=c}return null}function E_(n,i,o,c){do Ps();while(mr!==null);if((At&6)!==0)throw Error(t(327));o=n.finishedWork;var h=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=o.lanes|o.childLanes;if(aa(n,p),n===cn&&($t=cn=null,pn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||$a||($a=!0,jp(dt,function(){return Ps(),null})),p=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||p){p=ti.transition,ti.transition=null;var T=Dt;Dt=1;var U=At;At|=4,mu.current=null,v_(n,o),Pp(o,n),Gv(wc),ua=!!Ec,wc=Ec=null,n.current=o,__(o),Re(),At=U,Dt=T,ti.transition=p}else n.current=o;if($a&&($a=!1,mr=n,Ka=h),p=n.pendingLanes,p===0&&(pr=null),gn(o.stateNode),Un(n,Te()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(qa)throw qa=!1,n=_u,_u=null,n;return(Ka&1)!==0&&n.tag!==0&&Ps(),p=n.pendingLanes,(p&1)!==0?n===xu?ko++:(ko=0,xu=n):ko=0,ur(),null}function Ps(){if(mr!==null){var n=Ch(Ka),i=ti.transition,o=Dt;try{if(ti.transition=null,Dt=16>n?16:n,mr===null)var c=!1;else{if(n=mr,mr=null,Ka=0,(At&6)!==0)throw Error(t(331));var h=At;for(At|=4,Ve=n.current;Ve!==null;){var p=Ve,T=p.child;if((Ve.flags&16)!==0){var U=p.deletions;if(U!==null){for(var V=0;V<U.length;V++){var re=U[V];for(Ve=re;Ve!==null;){var Me=Ve;switch(Me.tag){case 0:case 11:case 15:Uo(8,Me,p)}var Ee=Me.child;if(Ee!==null)Ee.return=Me,Ve=Ee;else for(;Ve!==null;){Me=Ve;var Se=Me.sibling,He=Me.return;if(Tp(Me),Me===re){Ve=null;break}if(Se!==null){Se.return=He,Ve=Se;break}Ve=He}}}var je=p.alternate;if(je!==null){var qe=je.child;if(qe!==null){je.child=null;do{var Yt=qe.sibling;qe.sibling=null,qe=Yt}while(qe!==null)}}Ve=p}}if((p.subtreeFlags&2064)!==0&&T!==null)T.return=p,Ve=T;else e:for(;Ve!==null;){if(p=Ve,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Uo(9,p,p.return)}var Z=p.sibling;if(Z!==null){Z.return=p.return,Ve=Z;break e}Ve=p.return}}var W=n.current;for(Ve=W;Ve!==null;){T=Ve;var J=T.child;if((T.subtreeFlags&2064)!==0&&J!==null)J.return=T,Ve=J;else e:for(T=W;Ve!==null;){if(U=Ve,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Wa(9,U)}}catch(Je){Wt(U,U.return,Je)}if(U===T){Ve=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,Ve=Ae;break e}Ve=U.return}}if(At=h,ur(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(Pt,n)}catch{}c=!0}return c}finally{Dt=o,ti.transition=i}}return!1}function Hp(n,i,o){i=As(o,i),i=sp(n,i,1),n=hr(n,i,1),i=Cn(),n!==null&&(Pn(n,1,i),Un(n,i))}function Wt(n,i,o){if(n.tag===3)Hp(n,n,o);else for(;i!==null;){if(i.tag===3){Hp(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(pr===null||!pr.has(c))){n=As(o,n),n=op(i,n,1),i=hr(i,n,1),n=Cn(),i!==null&&(Pn(i,1,n),Un(i,n));break}}i=i.return}}function w_(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Cn(),n.pingedLanes|=n.suspendedLanes&o,cn===n&&(pn&o)===o&&(nn===4||nn===3&&(pn&130023424)===pn&&500>Te()-vu?Gr(n,0):gu|=o),Un(n,i)}function Vp(n,i){i===0&&((n.mode&1)===0?i=1:(i=si,si<<=1,(si&130023424)===0&&(si=4194304)));var o=Cn();n=Fi(n,i),n!==null&&(Pn(n,i,o),Un(n,o))}function T_(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Vp(n,o)}function A_(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Vp(n,o)}var Gp;Gp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Ln.current)Nn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Nn=!1,f_(n,i,o);Nn=(n.flags&131072)!==0}else Nn=!1,Ht&&(i.flags&1048576)!==0&&Mf(i,Ra,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ga(n,i),n=i.pendingProps;var h=_s(i,_n.current);ws(i,o),h=qc(null,i,c,n,h,o);var p=$c();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Dn(c)?(p=!0,Ta(i)):p=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Hc(i),h.updater=Ha,i.stateNode=h,h._reactInternals=i,tu(i,c,n,o),i=su(null,i,c,!0,p,o)):(i.tag=0,Ht&&p&&Lc(i),An(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Ga(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=R_(c),n=li(c,n),h){case 0:i=ru(null,i,c,n,o);break e;case 1:i=mp(null,i,c,n,o);break e;case 11:i=up(null,i,c,n,o);break e;case 14:i=dp(null,i,c,li(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),ru(n,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),mp(n,i,c,h,o);case 3:e:{if(gp(i),n===null)throw Error(t(387));c=i.pendingProps,p=i.memoizedState,h=p.element,Lf(n,i),Ia(i,c,null,o);var T=i.memoizedState;if(c=T.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){h=As(Error(t(423)),i),i=vp(n,i,c,o,h);break e}else if(c!==h){h=As(Error(t(424)),i),i=vp(n,i,c,o,h);break e}else for(Gn=ar(i.stateNode.containerInfo.firstChild),Vn=i,Ht=!0,ai=null,o=bf(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ss(),c===h){i=zi(n,i,o);break e}An(n,i,c,o)}i=i.child}return i;case 5:return If(i),n===null&&Ic(i),c=i.type,h=i.pendingProps,p=n!==null?n.memoizedProps:null,T=h.children,Tc(c,h)?T=null:p!==null&&Tc(c,p)&&(i.flags|=32),pp(n,i),An(n,i,T,o),i.child;case 6:return n===null&&Ic(i),null;case 13:return _p(n,i,o);case 4:return Vc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ms(i,null,c,o):An(n,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),up(n,i,c,h,o);case 7:return An(n,i,i.pendingProps,o),i.child;case 8:return An(n,i,i.pendingProps.children,o),i.child;case 12:return An(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,p=i.memoizedProps,T=h.value,Ot(La,c._currentValue),c._currentValue=T,p!==null)if(oi(p.value,T)){if(p.children===h.children&&!Ln.current){i=zi(n,i,o);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var U=p.dependencies;if(U!==null){T=p.child;for(var V=U.firstContext;V!==null;){if(V.context===c){if(p.tag===1){V=ki(-1,o&-o),V.tag=2;var re=p.updateQueue;if(re!==null){re=re.shared;var Me=re.pending;Me===null?V.next=V:(V.next=Me.next,Me.next=V),re.pending=V}}p.lanes|=o,V=p.alternate,V!==null&&(V.lanes|=o),zc(p.return,o,i),U.lanes|=o;break}V=V.next}}else if(p.tag===10)T=p.type===i.type?null:p.child;else if(p.tag===18){if(T=p.return,T===null)throw Error(t(341));T.lanes|=o,U=T.alternate,U!==null&&(U.lanes|=o),zc(T,o,i),T=p.sibling}else T=p.child;if(T!==null)T.return=p;else for(T=p;T!==null;){if(T===i){T=null;break}if(p=T.sibling,p!==null){p.return=T.return,T=p;break}T=T.return}p=T}An(n,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,ws(i,o),h=Qn(h),c=c(h),i.flags|=1,An(n,i,c,o),i.child;case 14:return c=i.type,h=li(c,i.pendingProps),h=li(c.type,h),dp(n,i,c,h,o);case 15:return hp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),Ga(n,i),i.tag=1,Dn(c)?(n=!0,Ta(i)):n=!1,ws(i,o),ip(i,c,h),tu(i,c,h,o),su(null,i,c,!0,n,o);case 19:return yp(n,i,o);case 22:return fp(n,i,o)}throw Error(t(156,i.tag))};function jp(n,i){return se(n,i)}function C_(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(n,i,o,c){return new C_(n,i,o,c)}function Tu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function R_(n){if(typeof n=="function")return Tu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ne)return 11;if(n===he)return 14}return 2}function _r(n,i){var o=n.alternate;return o===null?(o=ni(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function el(n,i,o,c,h,p){var T=2;if(c=n,typeof n=="function")Tu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case B:return Wr(o.children,h,p,i);case I:T=8,h|=8;break;case P:return n=ni(12,o,i,h|2),n.elementType=P,n.lanes=p,n;case K:return n=ni(13,o,i,h),n.elementType=K,n.lanes=p,n;case oe:return n=ni(19,o,i,h),n.elementType=oe,n.lanes=p,n;case ce:return tl(o,h,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case F:T=9;break e;case ne:T=11;break e;case he:T=14;break e;case te:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ni(T,o,i,h),i.elementType=n,i.type=c,i.lanes=p,i}function Wr(n,i,o,c){return n=ni(7,n,c,i),n.lanes=o,n}function tl(n,i,o,c){return n=ni(22,n,c,i),n.elementType=ce,n.lanes=o,n.stateNode={isHidden:!1},n}function Au(n,i,o){return n=ni(6,n,null,i),n.lanes=o,n}function Cu(n,i,o){return i=ni(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function b_(n,i,o,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Kn(0),this.expirationTimes=Kn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Ru(n,i,o,c,h,p,T,U,V){return n=new b_(n,i,o,U,V),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ni(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hc(p),n}function P_(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Wp(n){if(!n)return cr;n=n._reactInternals;e:{if(xi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Dn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Dn(o))return xf(n,o,i)}return i}function Xp(n,i,o,c,h,p,T,U,V){return n=Ru(o,c,!0,n,h,p,T,U,V),n.context=Wp(null),o=n.current,c=Cn(),h=gr(o),p=ki(c,h),p.callback=i??null,hr(o,p,h),n.current.lanes=h,Pn(n,h,c),Un(n,c),n}function nl(n,i,o,c){var h=i.current,p=Cn(),T=gr(h);return o=Wp(o),i.context===null?i.context=o:i.pendingContext=o,i=ki(p,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=hr(h,i,T),n!==null&&(di(n,h,T,p),Na(n,h,T)),T}function il(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Yp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function bu(n,i){Yp(n,i),(n=n.alternate)&&Yp(n,i)}function L_(){return null}var qp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Pu(n){this._internalRoot=n}rl.prototype.render=Pu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));nl(n,i,null,null)},rl.prototype.unmount=Pu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Vr(function(){nl(null,n,null,null)}),i[Ni]=null}};function rl(n){this._internalRoot=n}rl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ph();n={blockedOn:null,target:n,priority:i};for(var o=0;o<rr.length&&i!==0&&i<rr[o].priority;o++);rr.splice(o,0,n),o===0&&Nh(n)}};function Lu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function sl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function $p(){}function D_(n,i,o,c,h){if(h){if(typeof c=="function"){var p=c;c=function(){var re=il(T);p.call(re)}}var T=Xp(i,c,n,0,null,!1,!1,"",$p);return n._reactRootContainer=T,n[Ni]=T.current,Mo(n.nodeType===8?n.parentNode:n),Vr(),T}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var U=c;c=function(){var re=il(V);U.call(re)}}var V=Ru(n,0,!1,null,null,!1,!1,"",$p);return n._reactRootContainer=V,n[Ni]=V.current,Mo(n.nodeType===8?n.parentNode:n),Vr(function(){nl(i,V,o,c)}),V}function ol(n,i,o,c,h){var p=o._reactRootContainer;if(p){var T=p;if(typeof h=="function"){var U=h;h=function(){var V=il(T);U.call(V)}}nl(i,T,n,h)}else T=D_(o,i,n,h,c);return il(T)}Rh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=en(i.pendingLanes);o!==0&&(tc(i,o|1),Un(i,Te()),(At&6)===0&&(bs=Te()+500,ur()))}break;case 13:Vr(function(){var c=Fi(n,1);if(c!==null){var h=Cn();di(c,n,1,h)}}),bu(n,1)}},nc=function(n){if(n.tag===13){var i=Fi(n,134217728);if(i!==null){var o=Cn();di(i,n,134217728,o)}bu(n,134217728)}},bh=function(n){if(n.tag===13){var i=gr(n),o=Fi(n,i);if(o!==null){var c=Cn();di(o,n,i,c)}bu(n,i)}},Ph=function(){return Dt},Lh=function(n,i){var o=Dt;try{return Dt=n,i()}finally{Dt=o}},Ue=function(n,i,o){switch(i){case"input":if(nt(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var h=Ea(c);if(!h)throw Error(t(90));Ie(c),nt(c,h)}}}break;case"textarea":_e(n,o);break;case"select":i=o.value,i!=null&&L(n,!!o.multiple,i,!1)}},Ft=Mu,Qt=Vr;var N_={usingClientEntryPoint:!1,Events:[To,gs,Ea,ke,ft,Mu]},zo={findFiberByHostInstance:Ir,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},I_={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=b(n),n===null?null:n.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||L_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Pt=al.inject(I_),xt=al}catch{}}return On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=N_,On.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lu(i))throw Error(t(200));return P_(n,i,null,o)},On.createRoot=function(n,i){if(!Lu(n))throw Error(t(299));var o=!1,c="",h=qp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Ru(n,1,!1,null,null,o,!1,c,h),n[Ni]=i.current,Mo(n.nodeType===8?n.parentNode:n),new Pu(i)},On.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=b(i),n=n===null?null:n.stateNode,n},On.flushSync=function(n){return Vr(n)},On.hydrate=function(n,i,o){if(!sl(i))throw Error(t(200));return ol(null,n,i,!0,o)},On.hydrateRoot=function(n,i,o){if(!Lu(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,h=!1,p="",T=qp;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=Xp(i,null,n,1,o??null,h,!1,p,T),n[Ni]=i.current,Mo(n),c)for(n=0;n<c.length;n++)o=c[n],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new rl(i)},On.render=function(n,i,o){if(!sl(i))throw Error(t(200));return ol(null,n,i,!1,o)},On.unmountComponentAtNode=function(n){if(!sl(n))throw Error(t(40));return n._reactRootContainer?(Vr(function(){ol(null,null,n,!1,function(){n._reactRootContainer=null,n[Ni]=null})}),!0):!1},On.unstable_batchedUpdates=Mu,On.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!sl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return ol(n,i,o,!1,c)},On.version="18.3.1-next-f1338f8080-20240426",On}var im;function j_(){if(im)return Iu.exports;im=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Iu.exports=G_(),Iu.exports}var rm;function W_(){if(rm)return ll;rm=1;var s=j_();return ll.createRoot=s.createRoot,ll.hydrateRoot=s.hydrateRoot,ll}var X_=W_();let xg="";function xd(s){xg=s}async function Jt(s,e="GET",t){const r=t instanceof FormData,a={};e!=="GET"&&(a["X-CSRF-Token"]=xg,r||(a["Content-Type"]="application/json"));const l=await fetch("/api/v1"+s,{method:e,headers:a,credentials:"same-origin",body:t===void 0?void 0:r?t:JSON.stringify(t)}),u=await l.json().catch(()=>({detail:"Unexpected response"}));if(!l.ok)throw Error(typeof u.detail=="string"?u.detail:JSON.stringify(u.detail));return u}function Y_(s,e){const t=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),r=document.createElement("a");r.href=t,r.download=s,r.click(),setTimeout(()=>URL.revokeObjectURL(t),500)}const Et=s=>typeof s=="number"?s.toLocaleString("en-GB",{maximumFractionDigits:2}):"—";async function yg(s,e,t){var l;const r=globalThis.crypto.randomUUID(),a=await Jt("/jobs","POST",{kind:s,parameters:e,workflow:t,idempotency_key:r});for(let u=0;u<400;u++){const d=await Jt("/jobs/"+a.id);if(d.state==="completed")return d.result;if(d.state==="failed")throw Error(((l=d.result)==null?void 0:l.reason)||"Job failed");await new Promise(f=>setTimeout(f,250))}throw Error("Job "+a.id+" is still pending. Check your execution history.")}const sm={home:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",network:"M5 16l7-10 7 10H5z M3 15h4v4H3z M10 3h4v4h-4z M17 15h4v4h-4z",factory:"M3 20V10l6 4V8l6 4V4h4l2 16z M7 17h1m3 0h1m3 0h1",file:"M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7m-7 4h5",flow:"M3 6h5v5H3z M16 14h5v5h-5z M8 8h5v8h3",layers:"M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",chart:"M3 3v18h18 M6 16l4-5 4 2 6-8",check:"M3 12l5 5L21 5",shield:"M12 2l8 4v5c0 5-5 9-8 11-3-2-8-6-8-11V6z",model:"M4 6h16v12H4z M8 2v4m8-4v4M8 18v4m8-4v4 M8 10h8v4H8z",search:"M14 14l7 7 M16 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0",log:"M4 5h16M4 12h16M4 19h11",arrow:"M5 12h13m-5-5 5 5-5 5",cube:"M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5m-9 5v10",play:"M6 3l14 9-14 9z",close:"M5 5l14 14M19 5L5 19",leaf:"M20 4C8 3 2 8 5 15c3 6 14 5 15-11z M5 20l10-11",truck:"M2 7h12v10H2z M14 11h4l4 4v2h-8z M5 19h2m9 0h2"};function Ws({name:s,size:e=17}){return _.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinejoin:"round",strokeLinecap:"round","aria-hidden":!0,children:_.jsx("path",{d:sm[s]||sm.layers})})}function uh(){return _.jsxs("span",{className:"logo",children:[_.jsx("svg",{viewBox:"0 0 36 36","aria-hidden":!0,children:_.jsx("path",{d:"M18 2 32 10v10l-6-3V13l-8-5-8 5v9l8 5 5-3v-6l6 4v6l-11 6L4 26V10z",fill:"currentColor"})}),_.jsxs("span",{children:["ECOLOOP ",_.jsx("b",{children:"NEXUS"})]})]})}function Zt({v:s}){let e=["pass","optimal","feasible","handler","solver","active","completed","approved","checked","input","published","proposed"],t=["fail","infeasible","blocked","declined","no_plan"];return _.jsx("span",{className:"pill "+(e.includes(s)?"good":t.includes(s)?"bad":"neutral"),children:s.replaceAll("_"," ")})}function at({title:s,tools:e,children:t,small:r=!1}){return _.jsxs("section",{className:"panel"+(r?" compact":""),children:[_.jsxs("div",{className:"panel-head",children:[_.jsx("h2",{children:s}),e]}),t]})}function Ko(s){if(s==null||typeof s=="boolean")return"";if(typeof s=="string"||typeof s=="number")return String(s);if(Array.isArray(s))return s.map(Ko).join(" ");if(B_.isValidElement(s)){const e=s.props;return e.v??Ko(e.children)}return""}function sn({heads:s,rows:e,empty:t="No records in this scope."}){const[r,a]=it.useState(""),[l,u]=it.useState(0),[d,f]=it.useState({col:-1,dir:1}),m=e.length>12,g=m?r.trim().toLowerCase():"";let y=g?e.filter(w=>w.some(x=>Ko(x).toLowerCase().includes(g))):e;d.col>=0&&(y=[...y].sort((w,x)=>Ko(w[d.col]).localeCompare(Ko(x[d.col]),"en",{numeric:!0})*d.dir));const S=Math.max(1,Math.ceil(y.length/15)),M=Math.min(l,S-1),E=m?y.slice(M*15,(M+1)*15):y;return _.jsxs(_.Fragment,{children:[m&&_.jsxs("div",{className:"tabletools",children:[_.jsx("input",{"aria-label":"Filter table rows",placeholder:"Filter rows…",value:r,onChange:w=>{a(w.target.value),u(0)}}),_.jsxs("span",{children:[y.length," records"]})]}),_.jsxs("div",{className:"table-scroll",children:[_.jsxs("table",{children:[_.jsx("thead",{children:_.jsx("tr",{children:s.map((w,x)=>_.jsx("th",{"aria-sort":d.col===x?d.dir===1?"ascending":"descending":"none",children:_.jsxs("button",{className:"sort",onClick:()=>f({col:x,dir:d.col===x?-d.dir:1}),children:[w,d.col===x?d.dir===1?" ↑":" ↓":""]})},w))})}),_.jsx("tbody",{children:E.map((w,x)=>_.jsx("tr",{children:w.map((v,N)=>_.jsx("td",{children:v},N))},x))})]}),!E.length&&_.jsx("p",{className:"empty",children:r?"No matching records.":t})]}),m&&S>1&&_.jsxs("div",{className:"cardfoot",children:[_.jsx("button",{onClick:()=>u(M-1),disabled:M===0,children:"Previous"}),_.jsxs("span",{children:["Page ",M+1," of ",S]}),_.jsx("button",{onClick:()=>u(M+1),disabled:M===S-1,children:"Next"})]})]})}function om({items:s}){return _.jsx("section",{className:"stats",children:s.map(e=>_.jsxs("div",{className:"stat",children:[_.jsxs("div",{children:[_.jsx("span",{children:e.label}),_.jsx(Ws,{name:e.icon})]}),_.jsx("strong",{children:e.value}),_.jsx("small",{children:e.note})]},e.label))})}function Yl({v:s}){return _.jsx("pre",{className:"code",children:JSON.stringify(s,null,2)})}function am({p:s,b:e,d:t}){return _.jsx("div",{className:"bars",children:[["External cost","EGP",s.cost_EGP,e.virgin_cost_per_t*t],["Footprint","kg CO₂e",s.kgCO2e,e.virgin_kgco2e_per_t*t]].map(([r,a,l,u])=>_.jsxs("div",{children:[_.jsxs("div",{children:[_.jsx("b",{children:r}),_.jsxs("span",{children:[Et(l)," / ",Et(u)," ",a]})]}),_.jsx("div",{className:"track",children:_.jsx("i",{style:{width:Math.max(1,Math.min(100,Number(l)/Math.max(1,Number(u))*100))+"%"}})})]},String(r)))})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dh="170",qs={ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},q_=0,lm=1,$_=2,Sg=1,K_=2,Xi=3,Pr=0,zn=1,Yi=2,Rr=0,$s=1,cm=2,um=3,dm=4,Z_=5,Qr=100,J_=101,Q_=102,e0=103,t0=104,n0=200,i0=201,r0=202,s0=203,yd=204,Sd=205,o0=206,a0=207,l0=208,c0=209,u0=210,d0=211,h0=212,f0=213,p0=214,Md=0,Ed=1,wd=2,Js=3,Td=4,Ad=5,Cd=6,Rd=7,Mg=0,m0=1,g0=2,br=0,v0=1,_0=2,x0=3,y0=4,S0=5,M0=6,E0=7,Eg=300,Qs=301,eo=302,bd=303,Pd=304,ql=306,Ld=1e3,ts=1001,Dd=1002,_i=1003,w0=1004,cl=1005,Ai=1006,Fu=1007,ns=1008,Zi=1009,wg=1010,Tg=1011,Qo=1012,hh=1013,is=1014,qi=1015,ea=1016,fh=1017,ph=1018,to=1020,Ag=35902,Cg=1021,Rg=1022,vi=1023,bg=1024,Pg=1025,Ks=1026,no=1027,Lg=1028,mh=1029,Dg=1030,gh=1031,vh=1033,Il=33776,Ul=33777,Ol=33778,Fl=33779,Nd=35840,Id=35841,Ud=35842,Od=35843,Fd=36196,kd=37492,zd=37496,Bd=37808,Hd=37809,Vd=37810,Gd=37811,jd=37812,Wd=37813,Xd=37814,Yd=37815,qd=37816,$d=37817,Kd=37818,Zd=37819,Jd=37820,Qd=37821,kl=36492,eh=36494,th=36495,Ng=36283,nh=36284,ih=36285,rh=36286,T0=3200,A0=3201,Ig=0,C0=1,Cr="",Yn="srgb",ro="srgb-linear",$l="linear",Nt="srgb",Ls=7680,hm=519,R0=512,b0=513,P0=514,Ug=515,L0=516,D0=517,N0=518,I0=519,fm=35044,pm="300 es",$i=2e3,Vl=2001;class os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=Math.PI/180,sh=180/Math.PI;function ta(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]).toLowerCase()}function mn(s,e,t){return Math.max(e,Math.min(t,s))}function U0(s,e){return(s%e+e)%e}function ku(s,e,t){return(1-t)*s+t*e}function Ho(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const O0={DEG2RAD:zl};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(e,t,r,a,l,u,d,f,m){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,m)}set(e,t,r,a,l,u,d,f,m){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=l,g[5]=f,g[6]=r,g[7]=u,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],m=r[1],g=r[4],y=r[7],S=r[2],M=r[5],E=r[8],w=a[0],x=a[3],v=a[6],N=a[1],D=a[4],R=a[7],q=a[2],O=a[5],B=a[8];return l[0]=u*w+d*N+f*q,l[3]=u*x+d*D+f*O,l[6]=u*v+d*R+f*B,l[1]=m*w+g*N+y*q,l[4]=m*x+g*D+y*O,l[7]=m*v+g*R+y*B,l[2]=S*w+M*N+E*q,l[5]=S*x+M*D+E*O,l[8]=S*v+M*R+E*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],m=e[7],g=e[8];return t*u*g-t*d*m-r*l*g+r*d*f+a*l*m-a*u*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],m=e[7],g=e[8],y=g*u-d*m,S=d*f-g*l,M=m*l-u*f,E=t*y+r*S+a*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=y*w,e[1]=(a*m-g*r)*w,e[2]=(d*r-a*u)*w,e[3]=S*w,e[4]=(g*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=M*w,e[7]=(r*f-m*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const f=Math.cos(l),m=Math.sin(l);return this.set(r*f,r*m,-r*(f*u+m*d)+u+e,-a*m,a*f,-a*(-m*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(zu.makeScale(e,t)),this}rotate(e){return this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zu=new mt;function Og(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function F0(){const s=Gl("canvas");return s.style.display="block",s}const mm={};function Yo(s){s in mm||(mm[s]=!0,console.warn(s))}function k0(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function z0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function B0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cr?$l:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const gm=[.64,.33,.3,.6,.15,.06],vm=[.2126,.7152,.0722],_m=[.3127,.329],xm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[ro]:{primaries:gm,whitePoint:_m,transfer:$l,toXYZ:xm,fromXYZ:ym,luminanceCoefficients:vm,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:gm,whitePoint:_m,transfer:Nt,toXYZ:xm,fromXYZ:ym,luminanceCoefficients:vm,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});let Ds;class H0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=Gl("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Ki(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Ki(t[r]/255)*255):t[r]=Ki(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let V0=0;class Fg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(Bu(a[u].image)):l.push(Bu(a[u]))}else l=Bu(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Bu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?H0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let G0=0;class Bn extends os{constructor(e=Bn.DEFAULT_IMAGE,t=Bn.DEFAULT_MAPPING,r=ts,a=ts,l=Ai,u=ns,d=vi,f=Zi,m=Bn.DEFAULT_ANISOTROPY,g=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ta(),this.name="",this.source=new Fg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=f,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ld:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ld:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Eg;Bn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,r=0,a=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,m=f[0],g=f[4],y=f[8],S=f[1],M=f[5],E=f[9],w=f[2],x=f[6],v=f[10];if(Math.abs(g-S)<.01&&Math.abs(y-w)<.01&&Math.abs(E-x)<.01){if(Math.abs(g+S)<.1&&Math.abs(y+w)<.1&&Math.abs(E+x)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(m+1)/2,R=(M+1)/2,q=(v+1)/2,O=(g+S)/4,B=(y+w)/4,I=(E+x)/4;return D>R&&D>q?D<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(D),a=O/r,l=B/r):R>q?R<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(R),r=O/a,l=I/a):q<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(q),r=B/l,a=I/l),this.set(r,a,l,t),this}let N=Math.sqrt((x-E)*(x-E)+(y-w)*(y-w)+(S-g)*(S-g));return Math.abs(N)<.001&&(N=1),this.x=(x-E)/N,this.y=(y-w)/N,this.z=(S-g)/N,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j0 extends os{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Bn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends j0{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class kg extends Bn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W0 extends Bn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ss{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let f=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];const S=l[u+0],M=l[u+1],E=l[u+2],w=l[u+3];if(d===0){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=y;return}if(d===1){e[t+0]=S,e[t+1]=M,e[t+2]=E,e[t+3]=w;return}if(y!==w||f!==S||m!==M||g!==E){let x=1-d;const v=f*S+m*M+g*E+y*w,N=v>=0?1:-1,D=1-v*v;if(D>Number.EPSILON){const q=Math.sqrt(D),O=Math.atan2(q,v*N);x=Math.sin(x*O)/q,d=Math.sin(d*O)/q}const R=d*N;if(f=f*x+S*R,m=m*x+M*R,g=g*x+E*R,y=y*x+w*R,x===1-d){const q=1/Math.sqrt(f*f+m*m+g*g+y*y);f*=q,m*=q,g*=q,y*=q}}e[t]=f,e[t+1]=m,e[t+2]=g,e[t+3]=y}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],f=r[a+1],m=r[a+2],g=r[a+3],y=l[u],S=l[u+1],M=l[u+2],E=l[u+3];return e[t]=d*E+g*y+f*M-m*S,e[t+1]=f*E+g*S+m*y-d*M,e[t+2]=m*E+g*M+d*S-f*y,e[t+3]=g*E-d*y-f*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,m=d(r/2),g=d(a/2),y=d(l/2),S=f(r/2),M=f(a/2),E=f(l/2);switch(u){case"XYZ":this._x=S*g*y+m*M*E,this._y=m*M*y-S*g*E,this._z=m*g*E+S*M*y,this._w=m*g*y-S*M*E;break;case"YXZ":this._x=S*g*y+m*M*E,this._y=m*M*y-S*g*E,this._z=m*g*E-S*M*y,this._w=m*g*y+S*M*E;break;case"ZXY":this._x=S*g*y-m*M*E,this._y=m*M*y+S*g*E,this._z=m*g*E+S*M*y,this._w=m*g*y-S*M*E;break;case"ZYX":this._x=S*g*y-m*M*E,this._y=m*M*y+S*g*E,this._z=m*g*E-S*M*y,this._w=m*g*y+S*M*E;break;case"YZX":this._x=S*g*y+m*M*E,this._y=m*M*y+S*g*E,this._z=m*g*E-S*M*y,this._w=m*g*y-S*M*E;break;case"XZY":this._x=S*g*y-m*M*E,this._y=m*M*y-S*g*E,this._z=m*g*E+S*M*y,this._w=m*g*y+S*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],f=t[9],m=t[2],g=t[6],y=t[10],S=r+d+y;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(g-f)*M,this._y=(l-m)*M,this._z=(u-a)*M}else if(r>d&&r>y){const M=2*Math.sqrt(1+r-d-y);this._w=(g-f)/M,this._x=.25*M,this._y=(a+u)/M,this._z=(l+m)/M}else if(d>y){const M=2*Math.sqrt(1+d-r-y);this._w=(l-m)/M,this._x=(a+u)/M,this._y=.25*M,this._z=(f+g)/M}else{const M=2*Math.sqrt(1+y-r-d);this._w=(u-a)/M,this._x=(l+m)/M,this._y=(f+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,f=t._y,m=t._z,g=t._w;return this._x=r*g+u*d+a*m-l*f,this._y=a*g+u*f+l*d-r*m,this._z=l*g+u*m+r*f-a*d,this._w=u*g-r*d-a*f-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const M=1-t;return this._w=M*u+t*this._w,this._x=M*r+t*this._x,this._y=M*a+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const m=Math.sqrt(f),g=Math.atan2(m,d),y=Math.sin((1-t)*g)/m,S=Math.sin(t*g)/m;return this._w=u*y+this._w*S,this._x=r*y+this._x*S,this._y=a*y+this._y*S,this._z=l*y+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,r=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,f=e.w,m=2*(u*a-d*r),g=2*(d*t-l*a),y=2*(l*r-u*t);return this.x=t+f*m+u*y-d*g,this.y=r+f*g+d*m-l*y,this.z=a+f*y+l*g-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*u-r*f,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hu=new j,Sm=new ss;class na{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,hi):hi.fromBufferAttribute(l,u),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ul.copy(r.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),dl.subVectors(this.max,Vo),Ns.subVectors(e.a,Vo),Is.subVectors(e.b,Vo),Us.subVectors(e.c,Vo),yr.subVectors(Is,Ns),Sr.subVectors(Us,Is),Xr.subVectors(Ns,Us);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-Xr.z,Xr.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,Xr.z,0,-Xr.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-Xr.y,Xr.x,0];return!Vu(t,Ns,Is,Us,dl)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,Ns,Is,Us,dl))?!1:(hl.crossVectors(yr,Sr),t=[hl.x,hl.y,hl.z],Vu(t,Ns,Is,Us,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hi=[new j,new j,new j,new j,new j,new j,new j,new j],hi=new j,ul=new na,Ns=new j,Is=new j,Us=new j,yr=new j,Sr=new j,Xr=new j,Vo=new j,dl=new j,hl=new j,Yr=new j;function Vu(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Yr.fromArray(s,l);const d=a.x*Math.abs(Yr.x)+a.y*Math.abs(Yr.y)+a.z*Math.abs(Yr.z),f=e.dot(Yr),m=t.dot(Yr),g=r.dot(Yr);if(Math.max(-Math.max(f,m,g),Math.min(f,m,g))>d)return!1}return!0}const X0=new na,Go=new j,Gu=new j;class Kl{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):X0.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);const t=Go.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Go,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Gu)),this.expandByPoint(Go.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vi=new j,ju=new j,fl=new j,Mr=new j,Wu=new j,pl=new j,Xu=new j;class Zl{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){ju.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(ju);const l=e.distanceTo(t)*.5,u=-this.direction.dot(fl),d=Mr.dot(this.direction),f=-Mr.dot(fl),m=Mr.lengthSq(),g=Math.abs(1-u*u);let y,S,M,E;if(g>0)if(y=u*f-d,S=u*d-f,E=l*g,y>=0)if(S>=-E)if(S<=E){const w=1/g;y*=w,S*=w,M=y*(y+u*S+2*d)+S*(u*y+S+2*f)+m}else S=l,y=Math.max(0,-(u*S+d)),M=-y*y+S*(S+2*f)+m;else S=-l,y=Math.max(0,-(u*S+d)),M=-y*y+S*(S+2*f)+m;else S<=-E?(y=Math.max(0,-(-u*l+d)),S=y>0?-l:Math.min(Math.max(-l,-f),l),M=-y*y+S*(S+2*f)+m):S<=E?(y=0,S=Math.min(Math.max(-l,-f),l),M=S*(S+2*f)+m):(y=Math.max(0,-(u*l+d)),S=y>0?l:Math.min(Math.max(-l,-f),l),M=-y*y+S*(S+2*f)+m);else S=u>0?-l:l,y=Math.max(0,-(u*S+d)),M=-y*y+S*(S+2*f)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,y),a&&a.copy(ju).addScaledVector(fl,S),M}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const r=Vi.dot(this.direction),a=Vi.dot(Vi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,f;const m=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,S=this.origin;return m>=0?(r=(e.min.x-S.x)*m,a=(e.max.x-S.x)*m):(r=(e.max.x-S.x)*m,a=(e.min.x-S.x)*m),g>=0?(l=(e.min.y-S.y)*g,u=(e.max.y-S.y)*g):(l=(e.max.y-S.y)*g,u=(e.min.y-S.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),y>=0?(d=(e.min.z-S.z)*y,f=(e.max.z-S.z)*y):(d=(e.max.z-S.z)*y,f=(e.min.z-S.z)*y),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,r,a,l){Wu.subVectors(t,e),pl.subVectors(r,e),Xu.crossVectors(Wu,pl);let u=this.direction.dot(Xu),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Mr.subVectors(this.origin,e);const f=d*this.direction.dot(pl.crossVectors(Mr,pl));if(f<0)return null;const m=d*this.direction.dot(Wu.cross(Mr));if(m<0||f+m>u)return null;const g=-d*Mr.dot(Xu);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,r,a,l,u,d,f,m,g,y,S,M,E,w,x){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,m,g,y,S,M,E,w,x)}set(e,t,r,a,l,u,d,f,m,g,y,S,M,E,w,x){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=a,v[1]=l,v[5]=u,v[9]=d,v[13]=f,v[2]=m,v[6]=g,v[10]=y,v[14]=S,v[3]=M,v[7]=E,v[11]=w,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Os.setFromMatrixColumn(e,0).length(),l=1/Os.setFromMatrixColumn(e,1).length(),u=1/Os.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(a),m=Math.sin(a),g=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const S=u*g,M=u*y,E=d*g,w=d*y;t[0]=f*g,t[4]=-f*y,t[8]=m,t[1]=M+E*m,t[5]=S-w*m,t[9]=-d*f,t[2]=w-S*m,t[6]=E+M*m,t[10]=u*f}else if(e.order==="YXZ"){const S=f*g,M=f*y,E=m*g,w=m*y;t[0]=S+w*d,t[4]=E*d-M,t[8]=u*m,t[1]=u*y,t[5]=u*g,t[9]=-d,t[2]=M*d-E,t[6]=w+S*d,t[10]=u*f}else if(e.order==="ZXY"){const S=f*g,M=f*y,E=m*g,w=m*y;t[0]=S-w*d,t[4]=-u*y,t[8]=E+M*d,t[1]=M+E*d,t[5]=u*g,t[9]=w-S*d,t[2]=-u*m,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const S=u*g,M=u*y,E=d*g,w=d*y;t[0]=f*g,t[4]=E*m-M,t[8]=S*m+w,t[1]=f*y,t[5]=w*m+S,t[9]=M*m-E,t[2]=-m,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const S=u*f,M=u*m,E=d*f,w=d*m;t[0]=f*g,t[4]=w-S*y,t[8]=E*y+M,t[1]=y,t[5]=u*g,t[9]=-d*g,t[2]=-m*g,t[6]=M*y+E,t[10]=S-w*y}else if(e.order==="XZY"){const S=u*f,M=u*m,E=d*f,w=d*m;t[0]=f*g,t[4]=-y,t[8]=m*g,t[1]=S*y+w,t[5]=u*g,t[9]=M*y-E,t[2]=E*y-M,t[6]=d*g,t[10]=w*y+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,q0)}lookAt(e,t,r){const a=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Er.crossVectors(r,Wn),Er.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Er.crossVectors(r,Wn)),Er.normalize(),ml.crossVectors(Wn,Er),a[0]=Er.x,a[4]=ml.x,a[8]=Wn.x,a[1]=Er.y,a[5]=ml.y,a[9]=Wn.y,a[2]=Er.z,a[6]=ml.z,a[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],m=r[12],g=r[1],y=r[5],S=r[9],M=r[13],E=r[2],w=r[6],x=r[10],v=r[14],N=r[3],D=r[7],R=r[11],q=r[15],O=a[0],B=a[4],I=a[8],P=a[12],C=a[1],F=a[5],ne=a[9],K=a[13],oe=a[2],he=a[6],te=a[10],ce=a[14],k=a[3],ue=a[7],le=a[11],z=a[15];return l[0]=u*O+d*C+f*oe+m*k,l[4]=u*B+d*F+f*he+m*ue,l[8]=u*I+d*ne+f*te+m*le,l[12]=u*P+d*K+f*ce+m*z,l[1]=g*O+y*C+S*oe+M*k,l[5]=g*B+y*F+S*he+M*ue,l[9]=g*I+y*ne+S*te+M*le,l[13]=g*P+y*K+S*ce+M*z,l[2]=E*O+w*C+x*oe+v*k,l[6]=E*B+w*F+x*he+v*ue,l[10]=E*I+w*ne+x*te+v*le,l[14]=E*P+w*K+x*ce+v*z,l[3]=N*O+D*C+R*oe+q*k,l[7]=N*B+D*F+R*he+q*ue,l[11]=N*I+D*ne+R*te+q*le,l[15]=N*P+D*K+R*ce+q*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],f=e[9],m=e[13],g=e[2],y=e[6],S=e[10],M=e[14],E=e[3],w=e[7],x=e[11],v=e[15];return E*(+l*f*y-a*m*y-l*d*S+r*m*S+a*d*M-r*f*M)+w*(+t*f*M-t*m*S+l*u*S-a*u*M+a*m*g-l*f*g)+x*(+t*m*y-t*d*M-l*u*y+r*u*M+l*d*g-r*m*g)+v*(-a*d*g-t*f*y+t*d*S+a*u*y-r*u*S+r*f*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],m=e[7],g=e[8],y=e[9],S=e[10],M=e[11],E=e[12],w=e[13],x=e[14],v=e[15],N=y*x*m-w*S*m+w*f*M-d*x*M-y*f*v+d*S*v,D=E*S*m-g*x*m-E*f*M+u*x*M+g*f*v-u*S*v,R=g*w*m-E*y*m+E*d*M-u*w*M-g*d*v+u*y*v,q=E*y*f-g*w*f-E*d*S+u*w*S+g*d*x-u*y*x,O=t*N+r*D+a*R+l*q;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/O;return e[0]=N*B,e[1]=(w*S*l-y*x*l-w*a*M+r*x*M+y*a*v-r*S*v)*B,e[2]=(d*x*l-w*f*l+w*a*m-r*x*m-d*a*v+r*f*v)*B,e[3]=(y*f*l-d*S*l-y*a*m+r*S*m+d*a*M-r*f*M)*B,e[4]=D*B,e[5]=(g*x*l-E*S*l+E*a*M-t*x*M-g*a*v+t*S*v)*B,e[6]=(E*f*l-u*x*l-E*a*m+t*x*m+u*a*v-t*f*v)*B,e[7]=(u*S*l-g*f*l+g*a*m-t*S*m-u*a*M+t*f*M)*B,e[8]=R*B,e[9]=(E*y*l-g*w*l-E*r*M+t*w*M+g*r*v-t*y*v)*B,e[10]=(u*w*l-E*d*l+E*r*m-t*w*m-u*r*v+t*d*v)*B,e[11]=(g*d*l-u*y*l-g*r*m+t*y*m+u*r*M-t*d*M)*B,e[12]=q*B,e[13]=(g*w*a-E*y*a+E*r*S-t*w*S-g*r*x+t*y*x)*B,e[14]=(E*d*a-u*w*a-E*r*f+t*w*f+u*r*x-t*d*x)*B,e[15]=(u*y*a-g*d*a+g*r*f-t*y*f-u*r*S+t*d*S)*B,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,m=l*u,g=l*d;return this.set(m*u+r,m*d-a*f,m*f+a*d,0,m*d+a*f,g*d+r,g*f-a*u,0,m*f-a*d,g*f+a*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,m=l+l,g=u+u,y=d+d,S=l*m,M=l*g,E=l*y,w=u*g,x=u*y,v=d*y,N=f*m,D=f*g,R=f*y,q=r.x,O=r.y,B=r.z;return a[0]=(1-(w+v))*q,a[1]=(M+R)*q,a[2]=(E-D)*q,a[3]=0,a[4]=(M-R)*O,a[5]=(1-(S+v))*O,a[6]=(x+N)*O,a[7]=0,a[8]=(E+D)*B,a[9]=(x-N)*B,a[10]=(1-(S+w))*B,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Os.set(a[0],a[1],a[2]).length();const u=Os.set(a[4],a[5],a[6]).length(),d=Os.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],fi.copy(this);const m=1/l,g=1/u,y=1/d;return fi.elements[0]*=m,fi.elements[1]*=m,fi.elements[2]*=m,fi.elements[4]*=g,fi.elements[5]*=g,fi.elements[6]*=g,fi.elements[8]*=y,fi.elements[9]*=y,fi.elements[10]*=y,t.setFromRotationMatrix(fi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=$i){const f=this.elements,m=2*l/(t-e),g=2*l/(r-a),y=(t+e)/(t-e),S=(r+a)/(r-a);let M,E;if(d===$i)M=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===Vl)M=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=m,f[4]=0,f[8]=y,f[12]=0,f[1]=0,f[5]=g,f[9]=S,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=$i){const f=this.elements,m=1/(t-e),g=1/(r-a),y=1/(u-l),S=(t+e)*m,M=(r+a)*g;let E,w;if(d===$i)E=(u+l)*y,w=-2*y;else if(d===Vl)E=l*y,w=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*m,f[4]=0,f[8]=0,f[12]=-S,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-M,f[2]=0,f[6]=0,f[10]=w,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Os=new j,fi=new Bt,Y0=new j(0,0,0),q0=new j(1,1,1),Er=new j,ml=new j,Wn=new j,Mm=new Bt,Em=new ss;class bi{constructor(e=0,t=0,r=0,a=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],f=a[1],m=a[5],g=a[9],y=a[2],S=a[6],M=a[10];switch(t){case"XYZ":this._y=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(f,m)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(mn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-y,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-mn(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(mn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Em.setFromEuler(this),this.setFromQuaternion(Em,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class _h{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $0=0;const wm=new j,Fs=new ss,Gi=new Bt,gl=new j,jo=new j,K0=new j,Z0=new ss,Tm=new j(1,0,0),Am=new j(0,1,0),Cm=new j(0,0,1),Rm={type:"added"},J0={type:"removed"},ks={type:"childadded",child:null},Yu={type:"childremoved",child:null};class hn extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new j,t=new bi,r=new ss,a=new j(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Bt},normalMatrix:{value:new mt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Tm,e)}rotateY(e){return this.rotateOnAxis(Am,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return wm.copy(e).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tm,e)}translateY(e){return this.translateOnAxis(Am,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?gl.copy(e):gl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(jo,gl,this.up):Gi.lookAt(gl,jo,this.up),this.quaternion.setFromRotationMatrix(Gi),a&&(Gi.extractRotation(a.matrixWorld),Fs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let m=0,g=f.length;m<g;m++){const y=f[m];l(e.shapes,y)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,m=this.material.length;f<m;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),m=u(e.textures),g=u(e.images),y=u(e.shapes),S=u(e.skeletons),M=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),y.length>0&&(r.shapes=y),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(d){const f=[];for(const m in d){const g=d[m];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}hn.DEFAULT_UP=new j(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new j,ji=new j,qu=new j,Wi=new j,zs=new j,Bs=new j,bm=new j,$u=new j,Ku=new j,Zu=new j,Ju=new Xt,Qu=new Xt,ed=new Xt;class gi{constructor(e=new j,t=new j,r=new j){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),pi.subVectors(e,t),a.cross(pi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){pi.subVectors(a,t),ji.subVectors(r,t),qu.subVectors(e,t);const u=pi.dot(pi),d=pi.dot(ji),f=pi.dot(qu),m=ji.dot(ji),g=ji.dot(qu),y=u*m-d*d;if(y===0)return l.set(0,0,0),null;const S=1/y,M=(m*f-d*g)*S,E=(u*g-d*f)*S;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,r,a,l,u,d,f){return this.getBarycoord(e,t,r,a,Wi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Wi.x),f.addScaledVector(u,Wi.y),f.addScaledVector(d,Wi.z),f)}static getInterpolatedAttribute(e,t,r,a,l,u){return Ju.setScalar(0),Qu.setScalar(0),ed.setScalar(0),Ju.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,r),ed.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Ju,l.x),u.addScaledVector(Qu,l.y),u.addScaledVector(ed,l.z),u}static isFrontFacing(e,t,r,a){return pi.subVectors(r,t),ji.subVectors(e,t),pi.cross(ji).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),pi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return gi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;zs.subVectors(a,r),Bs.subVectors(l,r),$u.subVectors(e,r);const f=zs.dot($u),m=Bs.dot($u);if(f<=0&&m<=0)return t.copy(r);Ku.subVectors(e,a);const g=zs.dot(Ku),y=Bs.dot(Ku);if(g>=0&&y<=g)return t.copy(a);const S=f*y-g*m;if(S<=0&&f>=0&&g<=0)return u=f/(f-g),t.copy(r).addScaledVector(zs,u);Zu.subVectors(e,l);const M=zs.dot(Zu),E=Bs.dot(Zu);if(E>=0&&M<=E)return t.copy(l);const w=M*m-f*E;if(w<=0&&m>=0&&E<=0)return d=m/(m-E),t.copy(r).addScaledVector(Bs,d);const x=g*E-M*y;if(x<=0&&y-g>=0&&M-E>=0)return bm.subVectors(l,a),d=(y-g)/(y-g+(M-E)),t.copy(a).addScaledVector(bm,d);const v=1/(x+w+S);return u=w*v,d=S*v,t.copy(r).addScaledVector(zs,u).addScaledVector(Bs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function td(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class St{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Ct.workingColorSpace){if(e=U0(e,1),t=mn(t,0,1),r=mn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=td(u,l,e+1/3),this.g=td(u,l,e),this.b=td(u,l,e-1/3)}return Ct.toWorkingColorSpace(this,a),this}setStyle(e,t=Yn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const r=zg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Ct.fromWorkingColorSpace(En.copy(this),e),Math.round(mn(En.r*255,0,255))*65536+Math.round(mn(En.g*255,0,255))*256+Math.round(mn(En.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(En.copy(this),t);const r=En.r,a=En.g,l=En.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let f,m;const g=(d+u)/2;if(d===u)f=0,m=0;else{const y=u-d;switch(m=g<=.5?y/(u+d):y/(2-u-d),u){case r:f=(a-l)/y+(a<l?6:0);break;case a:f=(l-r)/y+2;break;case l:f=(r-a)/y+4;break}f/=6}return e.h=f,e.s=m,e.l=g,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Yn){Ct.fromWorkingColorSpace(En.copy(this),e);const t=En.r,r=En.g,a=En.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(vl);const r=ku(wr.h,vl.h,t),a=ku(wr.s,vl.s,t),l=ku(wr.l,vl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new St;St.NAMES=zg;let Q0=0;class so extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ta(),this.name="",this.blending=$s,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=Sd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Pr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==yd&&(r.blendSrc=this.blendSrc),this.blendDst!==Sd&&(r.blendDst=this.blendDst),this.blendEquation!==Qr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bg extends so{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Mg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new j,_l=new $e;class Ri{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=fm,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ho(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Fn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ho(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ho(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ho(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ho(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),a=Fn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),a=Fn(a,this.array),l=Fn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fm&&(e.usage=this.usage),e}}class Hg extends Ri{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Vg extends Ri{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class jt extends Ri{constructor(e,t,r){super(new Float32Array(e),t,r)}}let ex=0;const ii=new Bt,nd=new hn,Hs=new j,Xn=new na,Wo=new na,dn=new j;class qn extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Og(e)?Vg:Hg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new mt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,r){return ii.makeTranslation(e,t,r),this.applyMatrix4(ii),this}scale(e,t,r){return ii.makeScale(e,t,r),this.applyMatrix4(ii),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new jt(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Wo.setFromBufferAttribute(d),this.morphTargetsRelative?(dn.addVectors(Xn.min,Wo.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,Wo.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(Wo.min),Xn.expandByPoint(Wo.max))}Xn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)dn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(dn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)dn.fromBufferAttribute(d,m),f&&(Hs.fromBufferAttribute(e,m),dn.add(Hs)),a=Math.max(a,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let I=0;I<r.count;I++)d[I]=new j,f[I]=new j;const m=new j,g=new j,y=new j,S=new $e,M=new $e,E=new $e,w=new j,x=new j;function v(I,P,C){m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),y.fromBufferAttribute(r,C),S.fromBufferAttribute(l,I),M.fromBufferAttribute(l,P),E.fromBufferAttribute(l,C),g.sub(m),y.sub(m),M.sub(S),E.sub(S);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(w.copy(g).multiplyScalar(E.y).addScaledVector(y,-M.y).multiplyScalar(F),x.copy(y).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(F),d[I].add(w),d[P].add(w),d[C].add(w),f[I].add(x),f[P].add(x),f[C].add(x))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let I=0,P=N.length;I<P;++I){const C=N[I],F=C.start,ne=C.count;for(let K=F,oe=F+ne;K<oe;K+=3)v(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const D=new j,R=new j,q=new j,O=new j;function B(I){q.fromBufferAttribute(a,I),O.copy(q);const P=d[I];D.copy(P),D.sub(q.multiplyScalar(q.dot(P))).normalize(),R.crossVectors(O,P);const F=R.dot(f[I])<0?-1:1;u.setXYZW(I,D.x,D.y,D.z,F)}for(let I=0,P=N.length;I<P;++I){const C=N[I],F=C.start,ne=C.count;for(let K=F,oe=F+ne;K<oe;K+=3)B(e.getX(K+0)),B(e.getX(K+1)),B(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const a=new j,l=new j,u=new j,d=new j,f=new j,m=new j,g=new j,y=new j;if(e)for(let S=0,M=e.count;S<M;S+=3){const E=e.getX(S+0),w=e.getX(S+1),x=e.getX(S+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,x),g.subVectors(u,l),y.subVectors(a,l),g.cross(y),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),d.add(g),f.add(g),m.add(g),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let S=0,M=t.count;S<M;S+=3)a.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),u.fromBufferAttribute(t,S+2),g.subVectors(u,l),y.subVectors(a,l),g.cross(y),r.setXYZ(S+0,g.x,g.y,g.z),r.setXYZ(S+1,g.x,g.y,g.z),r.setXYZ(S+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(d,f){const m=d.array,g=d.itemSize,y=d.normalized,S=new m.constructor(f.length*g);let M=0,E=0;for(let w=0,x=f.length;w<x;w++){d.isInterleavedBufferAttribute?M=f[w]*d.data.stride+d.offset:M=f[w]*g;for(let v=0;v<g;v++)S[E++]=m[M++]}return new Ri(S,g,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qn,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],m=e(f,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const f=[],m=l[d];for(let g=0,y=m.length;g<y;g++){const S=m[g],M=e(S,r);f.push(M)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const m in f)f[m]!==void 0&&(e[m]=f[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const m=r[f];e.data.attributes[f]=m.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const m=this.morphAttributes[f],g=[];for(let y=0,S=m.length;y<S;y++){const M=m[y];g.push(M.toJSON(e.data))}g.length>0&&(a[f]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const m in a){const g=a[m];this.setAttribute(m,g.clone(t))}const l=e.morphAttributes;for(const m in l){const g=[],y=l[m];for(let S=0,M=y.length;S<M;S++)g.push(y[S].clone(t));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,g=u.length;m<g;m++){const y=u[m];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pm=new Bt,qr=new Zl,xl=new Kl,Lm=new j,yl=new j,Sl=new j,Ml=new j,id=new j,El=new j,Dm=new j,wl=new j;class Ci extends hn{constructor(e=new qn,t=new Bg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){El.set(0,0,0);for(let f=0,m=l.length;f<m;f++){const g=d[f],y=l[f];g!==0&&(id.fromBufferAttribute(y,e),u?El.addScaledVector(id,g):El.addScaledVector(id.sub(t),g))}t.add(El)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),xl.copy(r.boundingSphere),xl.applyMatrix4(l),qr.copy(e.ray).recast(e.near),!(xl.containsPoint(qr.origin)===!1&&(qr.intersectSphere(xl,Lm)===null||qr.origin.distanceToSquared(Lm)>(e.far-e.near)**2))&&(Pm.copy(l).invert(),qr.copy(e.ray).applyMatrix4(Pm),!(r.boundingBox!==null&&qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,m=l.attributes.uv,g=l.attributes.uv1,y=l.attributes.normal,S=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,w=S.length;E<w;E++){const x=S[E],v=u[x.materialIndex],N=Math.max(x.start,M.start),D=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let R=N,q=D;R<q;R+=3){const O=d.getX(R),B=d.getX(R+1),I=d.getX(R+2);a=Tl(this,v,e,r,m,g,y,O,B,I),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,M.start),w=Math.min(d.count,M.start+M.count);for(let x=E,v=w;x<v;x+=3){const N=d.getX(x),D=d.getX(x+1),R=d.getX(x+2);a=Tl(this,u,e,r,m,g,y,N,D,R),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let E=0,w=S.length;E<w;E++){const x=S[E],v=u[x.materialIndex],N=Math.max(x.start,M.start),D=Math.min(f.count,Math.min(x.start+x.count,M.start+M.count));for(let R=N,q=D;R<q;R+=3){const O=R,B=R+1,I=R+2;a=Tl(this,v,e,r,m,g,y,O,B,I),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,M.start),w=Math.min(f.count,M.start+M.count);for(let x=E,v=w;x<v;x+=3){const N=x,D=x+1,R=x+2;a=Tl(this,u,e,r,m,g,y,N,D,R),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function tx(s,e,t,r,a,l,u,d){let f;if(e.side===zn?f=r.intersectTriangle(u,l,a,!0,d):f=r.intersectTriangle(a,l,u,e.side===Pr,d),f===null)return null;wl.copy(d),wl.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(wl);return m<t.near||m>t.far?null:{distance:m,point:wl.clone(),object:s}}function Tl(s,e,t,r,a,l,u,d,f,m){s.getVertexPosition(d,yl),s.getVertexPosition(f,Sl),s.getVertexPosition(m,Ml);const g=tx(s,e,t,r,yl,Sl,Ml,Dm);if(g){const y=new j;gi.getBarycoord(Dm,yl,Sl,Ml,y),a&&(g.uv=gi.getInterpolatedAttribute(a,d,f,m,y,new $e)),l&&(g.uv1=gi.getInterpolatedAttribute(l,d,f,m,y,new $e)),u&&(g.normal=gi.getInterpolatedAttribute(u,d,f,m,y,new j),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const S={a:d,b:f,c:m,normal:new j,materialIndex:0};gi.getNormal(yl,Sl,Ml,S.normal),g.face=S,g.barycoord=y}return g}class oo extends qn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],m=[],g=[],y=[];let S=0,M=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,a,u,2),E("x","z","y",1,-1,e,r,-t,a,u,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(y,2));function E(w,x,v,N,D,R,q,O,B,I,P){const C=R/B,F=q/I,ne=R/2,K=q/2,oe=O/2,he=B+1,te=I+1;let ce=0,k=0;const ue=new j;for(let le=0;le<te;le++){const z=le*F-K;for(let ie=0;ie<he;ie++){const Fe=ie*C-ne;ue[w]=Fe*N,ue[x]=z*D,ue[v]=oe,m.push(ue.x,ue.y,ue.z),ue[w]=0,ue[x]=0,ue[v]=O>0?1:-1,g.push(ue.x,ue.y,ue.z),y.push(ie/B),y.push(1-le/I),ce+=1}}for(let le=0;le<I;le++)for(let z=0;z<B;z++){const ie=S+z+he*le,Fe=S+z+he*(le+1),ee=S+(z+1)+he*(le+1),pe=S+(z+1)+he*le;f.push(ie,Fe,pe),f.push(Fe,ee,pe),k+=6}d.addGroup(M,k,P),M+=k,S+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function io(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Rn(s){const e={};for(let t=0;t<s.length;t++){const r=io(s[t]);for(const a in r)e[a]=r[a]}return e}function nx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const ix={clone:io,merge:Rn};var rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Lr extends so{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class jg extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new j,Nm=new $e,Im=new $e;class mi extends jg{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Nm,Im),t.subVectors(Im,Nm)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zl*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,m=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*r/m,a*=u.width/f,r*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vs=-90,Gs=1;class ox extends hn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new mi(Vs,Gs,e,t);a.layers=this.layers,this.add(a);const l=new mi(Vs,Gs,e,t);l.layers=this.layers,this.add(l);const u=new mi(Vs,Gs,e,t);u.layers=this.layers,this.add(u);const d=new mi(Vs,Gs,e,t);d.layers=this.layers,this.add(d);const f=new mi(Vs,Gs,e,t);f.layers=this.layers,this.add(f);const m=new mi(Vs,Gs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,f]=t;for(const m of t)this.remove(m);if(e===$i)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Vl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,m,g]=this.children,y=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(y,S,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Wg extends Bn{constructor(e,t,r,a,l,u,d,f,m,g){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,r,a,l,u,d,f,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ax extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Wg(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new oo(5,5,5),l=new Lr({name:"CubemapFromEquirect",uniforms:io(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:zn,blending:Rr});l.uniforms.tEquirect.value=t;const u=new Ci(a,l),d=t.minFilter;return t.minFilter===ns&&(t.minFilter=Ai),new ox(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const rd=new j,lx=new j,cx=new mt;class Ar{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=rd.subVectors(r,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(rd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||cx.getNormalMatrix(e),a=this.coplanarPoint(rd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new Kl,Al=new j;class xh{constructor(e=new Ar,t=new Ar,r=new Ar,a=new Ar,l=new Ar,u=new Ar){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=$i){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],f=a[3],m=a[4],g=a[5],y=a[6],S=a[7],M=a[8],E=a[9],w=a[10],x=a[11],v=a[12],N=a[13],D=a[14],R=a[15];if(r[0].setComponents(f-l,S-m,x-M,R-v).normalize(),r[1].setComponents(f+l,S+m,x+M,R+v).normalize(),r[2].setComponents(f+u,S+g,x+E,R+N).normalize(),r[3].setComponents(f-u,S-g,x-E,R-N).normalize(),r[4].setComponents(f-d,S-y,x-w,R-D).normalize(),t===$i)r[5].setComponents(f+d,S+y,x+w,R+D).normalize();else if(t===Vl)r[5].setComponents(d,y,w,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){return $r.center.set(0,0,0),$r.radius=.7071067811865476,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Al.x=a.normal.x>0?e.max.x:e.min.x,Al.y=a.normal.y>0?e.max.y:e.min.y,Al.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xg(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function ux(s){const e=new WeakMap;function t(d,f){const m=d.array,g=d.usage,y=m.byteLength,S=s.createBuffer();s.bindBuffer(f,S),s.bufferData(f,m,g),d.onUploadCallback();let M;if(m instanceof Float32Array)M=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=s.SHORT;else if(m instanceof Uint32Array)M=s.UNSIGNED_INT;else if(m instanceof Int32Array)M=s.INT;else if(m instanceof Int8Array)M=s.BYTE;else if(m instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:y}}function r(d,f,m){const g=f.array,y=f.updateRanges;if(s.bindBuffer(m,d),y.length===0)s.bufferSubData(m,0,g);else{y.sort((M,E)=>M.start-E.start);let S=0;for(let M=1;M<y.length;M++){const E=y[S],w=y[M];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++S,y[S]=w)}y.length=S+1;for(let M=0,E=y.length;M<E;M++){const w=y[M];s.bufferSubData(m,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,f));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,f),m.version=d.version}}return{get:a,remove:l,update:u}}class Jl extends qn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(a),m=d+1,g=f+1,y=e/d,S=t/f,M=[],E=[],w=[],x=[];for(let v=0;v<g;v++){const N=v*S-u;for(let D=0;D<m;D++){const R=D*y-l;E.push(R,-N,0),w.push(0,0,1),x.push(D/d),x.push(1-v/f)}}for(let v=0;v<f;v++)for(let N=0;N<d;N++){const D=N+m*v,R=N+m*(v+1),q=N+1+m*(v+1),O=N+1+m*v;M.push(D,R,O),M.push(R,q,O)}this.setIndex(M),this.setAttribute("position",new jt(E,3)),this.setAttribute("normal",new jt(w,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.width,e.height,e.widthSegments,e.heightSegments)}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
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
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,cy=`struct PhysicalMaterial {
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
}`,uy=`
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,py=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,By=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$y=`float getShadowMask() {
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
}`,Ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,eS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rS=`#ifdef USE_TRANSMISSION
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
#endif`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dS=`uniform sampler2D t2D;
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`#include <common>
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
}`,vS=`#if DEPTH_PACKING == 3200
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
}`,_S=`#define DISTANCE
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
}`,xS=`#define DISTANCE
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
}`,yS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`uniform float scale;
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
}`,ES=`uniform vec3 diffuse;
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
}`,wS=`#include <common>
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
}`,TS=`uniform vec3 diffuse;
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
}`,AS=`#define LAMBERT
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
}`,CS=`#define LAMBERT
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
}`,RS=`#define MATCAP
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
}`,bS=`#define MATCAP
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
}`,PS=`#define NORMAL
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
}`,LS=`#define NORMAL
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
}`,DS=`#define PHONG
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
}`,NS=`#define PHONG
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
}`,IS=`#define STANDARD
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
}`,US=`#define STANDARD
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
}`,OS=`#define TOON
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
}`,FS=`#define TOON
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
}`,kS=`uniform float size;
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
}`,zS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,HS=`uniform vec3 color;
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
}`,VS=`uniform float rotation;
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
}`,GS=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:dx,alphahash_pars_fragment:hx,alphamap_fragment:fx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:vx,aomap_pars_fragment:_x,batching_pars_vertex:xx,batching_vertex:yx,begin_vertex:Sx,beginnormal_vertex:Mx,bsdfs:Ex,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:bx,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ix,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Fx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Bx,colorspace_fragment:Hx,colorspace_pars_fragment:Vx,envmap_fragment:Gx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Wx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:iy,envmap_vertex:Yx,fog_vertex:qx,fog_pars_vertex:$x,fog_fragment:Kx,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Qx,lights_lambert_fragment:ey,lights_lambert_pars_fragment:ty,lights_pars_begin:ny,lights_toon_fragment:ry,lights_toon_pars_fragment:sy,lights_phong_fragment:oy,lights_phong_pars_fragment:ay,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:uy,lights_fragment_maps:dy,lights_fragment_end:hy,logdepthbuf_fragment:fy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:vy,map_pars_fragment:_y,map_particle_fragment:xy,map_particle_pars_fragment:yy,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:My,morphinstance_vertex:Ey,morphcolor_vertex:wy,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Cy,normal_fragment_begin:Ry,normal_fragment_maps:by,normal_pars_fragment:Py,normal_pars_vertex:Ly,normal_vertex:Dy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:Fy,opaque_fragment:ky,packing:zy,premultiplied_alpha_fragment:By,project_vertex:Hy,dithering_fragment:Vy,dithering_pars_fragment:Gy,roughnessmap_fragment:jy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:Yy,shadowmap_vertex:qy,shadowmask_pars_fragment:$y,skinbase_vertex:Ky,skinning_pars_vertex:Zy,skinning_vertex:Jy,skinnormal_vertex:Qy,specularmap_fragment:eS,specularmap_pars_fragment:tS,tonemapping_fragment:nS,tonemapping_pars_fragment:iS,transmission_fragment:rS,transmission_pars_fragment:sS,uv_pars_fragment:oS,uv_pars_vertex:aS,uv_vertex:lS,worldpos_vertex:cS,background_vert:uS,background_frag:dS,backgroundCube_vert:hS,backgroundCube_frag:fS,cube_vert:pS,cube_frag:mS,depth_vert:gS,depth_frag:vS,distanceRGBA_vert:_S,distanceRGBA_frag:xS,equirect_vert:yS,equirect_frag:SS,linedashed_vert:MS,linedashed_frag:ES,meshbasic_vert:wS,meshbasic_frag:TS,meshlambert_vert:AS,meshlambert_frag:CS,meshmatcap_vert:RS,meshmatcap_frag:bS,meshnormal_vert:PS,meshnormal_frag:LS,meshphong_vert:DS,meshphong_frag:NS,meshphysical_vert:IS,meshphysical_frag:US,meshtoon_vert:OS,meshtoon_frag:FS,points_vert:kS,points_frag:zS,shadow_vert:BS,shadow_frag:HS,sprite_vert:VS,sprite_frag:GS},Oe={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ti={basic:{uniforms:Rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Rn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Rn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Rn([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Rn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Rn([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Rn([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Rn([Oe.common,Oe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Rn([Oe.lights,Oe.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ti.physical={uniforms:Rn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Cl={r:0,b:0,g:0},Kr=new bi,jS=new Bt;function WS(s,e,t,r,a,l,u){const d=new St(0);let f=l===!0?0:1,m,g,y=null,S=0,M=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?t:e).get(D)),D}function w(N){let D=!1;const R=E(N);R===null?v(d,f):R&&R.isColor&&(v(R,1),D=!0);const q=s.xr.getEnvironmentBlendMode();q==="additive"?r.buffers.color.setClear(0,0,0,1,u):q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(N,D){const R=E(D);R&&(R.isCubeTexture||R.mapping===ql)?(g===void 0&&(g=new Ci(new oo(1,1,1),new Lr({name:"BackgroundCubeMaterial",uniforms:io(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(q,O,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),Kr.copy(D.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),g.material.uniforms.envMap.value=R,g.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(jS.makeRotationFromEuler(Kr)),g.material.toneMapped=Ct.getTransfer(R.colorSpace)!==Nt,(y!==R||S!==R.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,y=R,S=R.version,M=s.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new Ci(new Jl(2,2),new Lr({name:"BackgroundMaterial",uniforms:io(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ct.getTransfer(R.colorSpace)!==Nt,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(y!==R||S!==R.version||M!==s.toneMapping)&&(m.material.needsUpdate=!0,y=R,S=R.version,M=s.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function v(N,D){N.getRGB(Cl,Gg(s)),r.buffers.color.setClear(Cl.r,Cl.g,Cl.b,D,u)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),f=D,v(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(N){f=N,v(d,f)},render:w,addToRenderList:x}}function XS(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=S(null);let l=a,u=!1;function d(C,F,ne,K,oe){let he=!1;const te=y(K,ne,F);l!==te&&(l=te,m(l.object)),he=M(C,K,ne,oe),he&&E(C,K,ne,oe),oe!==null&&e.update(oe,s.ELEMENT_ARRAY_BUFFER),(he||u)&&(u=!1,R(C,F,ne,K),oe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function f(){return s.createVertexArray()}function m(C){return s.bindVertexArray(C)}function g(C){return s.deleteVertexArray(C)}function y(C,F,ne){const K=ne.wireframe===!0;let oe=r[C.id];oe===void 0&&(oe={},r[C.id]=oe);let he=oe[F.id];he===void 0&&(he={},oe[F.id]=he);let te=he[K];return te===void 0&&(te=S(f()),he[K]=te),te}function S(C){const F=[],ne=[],K=[];for(let oe=0;oe<t;oe++)F[oe]=0,ne[oe]=0,K[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ne,attributeDivisors:K,object:C,attributes:{},index:null}}function M(C,F,ne,K){const oe=l.attributes,he=F.attributes;let te=0;const ce=ne.getAttributes();for(const k in ce)if(ce[k].location>=0){const le=oe[k];let z=he[k];if(z===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),le===void 0||le.attribute!==z||z&&le.data!==z.data)return!0;te++}return l.attributesNum!==te||l.index!==K}function E(C,F,ne,K){const oe={},he=F.attributes;let te=0;const ce=ne.getAttributes();for(const k in ce)if(ce[k].location>=0){let le=he[k];le===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(le=C.instanceColor));const z={};z.attribute=le,le&&le.data&&(z.data=le.data),oe[k]=z,te++}l.attributes=oe,l.attributesNum=te,l.index=K}function w(){const C=l.newAttributes;for(let F=0,ne=C.length;F<ne;F++)C[F]=0}function x(C){v(C,0)}function v(C,F){const ne=l.newAttributes,K=l.enabledAttributes,oe=l.attributeDivisors;ne[C]=1,K[C]===0&&(s.enableVertexAttribArray(C),K[C]=1),oe[C]!==F&&(s.vertexAttribDivisor(C,F),oe[C]=F)}function N(){const C=l.newAttributes,F=l.enabledAttributes;for(let ne=0,K=F.length;ne<K;ne++)F[ne]!==C[ne]&&(s.disableVertexAttribArray(ne),F[ne]=0)}function D(C,F,ne,K,oe,he,te){te===!0?s.vertexAttribIPointer(C,F,ne,oe,he):s.vertexAttribPointer(C,F,ne,K,oe,he)}function R(C,F,ne,K){w();const oe=K.attributes,he=ne.getAttributes(),te=F.defaultAttributeValues;for(const ce in he){const k=he[ce];if(k.location>=0){let ue=oe[ce];if(ue===void 0&&(ce==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),ce==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ue!==void 0){const le=ue.normalized,z=ue.itemSize,ie=e.get(ue);if(ie===void 0)continue;const Fe=ie.buffer,ee=ie.type,pe=ie.bytesPerElement,we=ee===s.INT||ee===s.UNSIGNED_INT||ue.gpuType===hh;if(ue.isInterleavedBufferAttribute){const xe=ue.data,Pe=xe.stride,De=ue.offset;if(xe.isInstancedInterleavedBuffer){for(let me=0;me<k.locationSize;me++)v(k.location+me,xe.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let me=0;me<k.locationSize;me++)x(k.location+me);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let me=0;me<k.locationSize;me++)D(k.location+me,z/k.locationSize,ee,le,Pe*pe,(De+z/k.locationSize*me)*pe,we)}else{if(ue.isInstancedBufferAttribute){for(let xe=0;xe<k.locationSize;xe++)v(k.location+xe,ue.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<k.locationSize;xe++)x(k.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let xe=0;xe<k.locationSize;xe++)D(k.location+xe,z/k.locationSize,ee,le,z*pe,z/k.locationSize*xe*pe,we)}}else if(te!==void 0){const le=te[ce];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(k.location,le);break;case 3:s.vertexAttrib3fv(k.location,le);break;case 4:s.vertexAttrib4fv(k.location,le);break;default:s.vertexAttrib1fv(k.location,le)}}}}N()}function q(){I();for(const C in r){const F=r[C];for(const ne in F){const K=F[ne];for(const oe in K)g(K[oe].object),delete K[oe];delete F[ne]}delete r[C]}}function O(C){if(r[C.id]===void 0)return;const F=r[C.id];for(const ne in F){const K=F[ne];for(const oe in K)g(K[oe].object),delete K[oe];delete F[ne]}delete r[C.id]}function B(C){for(const F in r){const ne=r[F];if(ne[C.id]===void 0)continue;const K=ne[C.id];for(const oe in K)g(K[oe].object),delete K[oe];delete ne[C.id]}}function I(){P(),u=!0,l!==a&&(l=a,m(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:I,resetDefaultState:P,dispose:q,releaseStatesOfGeometry:O,releaseStatesOfProgram:B,initAttributes:w,enableAttribute:x,disableUnusedAttributes:N}}function YS(s,e,t){let r;function a(m){r=m}function l(m,g){s.drawArrays(r,m,g),t.update(g,r,1)}function u(m,g,y){y!==0&&(s.drawArraysInstanced(r,m,g,y),t.update(g,r,y))}function d(m,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,y);let M=0;for(let E=0;E<y;E++)M+=g[E];t.update(M,r,1)}function f(m,g,y,S){if(y===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)u(m[E],g[E],S[E]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,g,0,S,0,y);let E=0;for(let w=0;w<y;w++)E+=g[w]*S[w];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function qS(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(B){return!(B!==vi&&r.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(B){const I=B===ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Zi&&r.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==qi&&!I)}function f(B){if(B==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const g=f(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const y=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,O=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:y,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:N,maxVaryings:D,maxFragmentUniforms:R,vertexTextures:q,maxSamples:O}}function $S(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Ar,d=new mt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(y,S){const M=y.length!==0||S||r!==0||a;return a=S,r=y.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,S){t=g(y,S,0)},this.setState=function(y,S,M){const E=y.clippingPlanes,w=y.clipIntersection,x=y.clipShadows,v=s.get(y);if(!a||E===null||E.length===0||l&&!x)l?g(null):m();else{const N=l?0:r,D=N*4;let R=v.clippingState||null;f.value=R,R=g(E,S,D,M);for(let q=0;q!==D;++q)R[q]=t[q];v.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=N}};function m(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(y,S,M,E){const w=y!==null?y.length:0;let x=null;if(w!==0){if(x=f.value,E!==!0||x===null){const v=M+w*4,N=S.matrixWorldInverse;d.getNormalMatrix(N),(x===null||x.length<v)&&(x=new Float32Array(v));for(let D=0,R=M;D!==w;++D,R+=4)u.copy(y[D]).applyMatrix4(N,d),u.normal.toArray(x,R),x[R+3]=u.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function KS(s){let e=new WeakMap;function t(u,d){return d===bd?u.mapping=Qs:d===Pd&&(u.mapping=eo),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===bd||d===Pd)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const m=new ax(f.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",a),t(m.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class yh extends jg{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=g*this.view.offsetY,f=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ys=4,Um=[.125,.215,.35,.446,.526,.582],es=20,sd=new yh,Om=new St;let od=null,ad=0,ld=0,cd=!1;const Jr=(1+Math.sqrt(5))/2,js=1/Jr,Fm=[new j(-Jr,js,0),new j(Jr,js,0),new j(-js,0,Jr),new j(js,0,Jr),new j(0,Jr,-js),new j(0,Jr,js),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class km{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(od,ad,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:ea,format:vi,colorSpace:ro,depthBuffer:!1},a=zm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ZS(l)),this._blurMaterial=JS(l,e,t)}return a}_compileMaterial(e){const t=new Ci(this._lodPlanes[0],e);this._renderer.compile(t,sd)}_sceneToCubeUV(e,t,r,a){const d=new mi(90,1,t,r),f=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,y=g.autoClear,S=g.toneMapping;g.getClearColor(Om),g.toneMapping=br,g.autoClear=!1;const M=new Bg({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),E=new Ci(new oo,M);let w=!1;const x=e.background;x?x.isColor&&(M.color.copy(x),e.background=null,w=!0):(M.color.copy(Om),w=!0);for(let v=0;v<6;v++){const N=v%3;N===0?(d.up.set(0,f[v],0),d.lookAt(m[v],0,0)):N===1?(d.up.set(0,0,f[v]),d.lookAt(0,m[v],0)):(d.up.set(0,f[v],0),d.lookAt(0,0,m[v]));const D=this._cubeSize;Rl(a,N*D,v>2?D:0,D,D),g.setRenderTarget(a),w&&g.render(E,d),g.render(e,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=S,g.autoClear=y,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Qs||e.mapping===eo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bm());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Ci(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;Rl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,sd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Fm[(a-l-1)%Fm.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const f=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,y=new Ci(this._lodPlanes[a],m),S=m.uniforms,M=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*es-1),w=l/E,x=isFinite(l)?1+Math.floor(g*w):es;x>es&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${es}`);const v=[];let N=0;for(let B=0;B<es;++B){const I=B/w,P=Math.exp(-I*I/2);v.push(P),B===0?N+=P:B<x&&(N+=2*P)}for(let B=0;B<v.length;B++)v[B]=v[B]/N;S.envMap.value=e.texture,S.samples.value=x,S.weights.value=v,S.latitudinal.value=u==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:D}=this;S.dTheta.value=E,S.mipInt.value=D-r;const R=this._sizeLods[a],q=3*R*(a>D-Ys?a-D+Ys:0),O=4*(this._cubeSize-R);Rl(t,q,O,3*R,2*R),f.setRenderTarget(t),f.render(y,sd)}}function ZS(s){const e=[],t=[],r=[];let a=s;const l=s-Ys+1+Um.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let f=1/d;u>s-Ys?f=Um[u-s+Ys-1]:u===0&&(f=0),r.push(f);const m=1/(d-2),g=-m,y=1+m,S=[g,g,y,g,y,y,g,g,y,y,g,y],M=6,E=6,w=3,x=2,v=1,N=new Float32Array(w*E*M),D=new Float32Array(x*E*M),R=new Float32Array(v*E*M);for(let O=0;O<M;O++){const B=O%3*2/3-1,I=O>2?0:-1,P=[B,I,0,B+2/3,I,0,B+2/3,I+1,0,B,I,0,B+2/3,I+1,0,B,I+1,0];N.set(P,w*E*O),D.set(S,x*E*O);const C=[O,O,O,O,O,O];R.set(C,v*E*O)}const q=new qn;q.setAttribute("position",new Ri(N,w)),q.setAttribute("uv",new Ri(D,x)),q.setAttribute("faceIndex",new Ri(R,v)),e.push(q),a>Ys&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function zm(s,e,t){const r=new rs(s,e,t);return r.texture.mapping=ql,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Rl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function JS(s,e,t){const r=new Float32Array(es),a=new j(0,1,0);return new Lr({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Bm(){return new Lr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Hm(){return new Lr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function QS(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===bd||f===Pd,g=f===Qs||f===eo;if(m||g){let y=e.get(d);const S=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return t===null&&(t=new km(s)),y=m?t.fromEquirectangular(d,y):t.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),y.texture;if(y!==void 0)return y.texture;{const M=d.image;return m&&M&&M.height>0||g&&M&&a(M)?(t===null&&(t=new km(s)),y=m?t.fromEquirectangular(d):t.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),d.addEventListener("dispose",l),y.texture):null}}}return d}function a(d){let f=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function eM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Yo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function tM(s,e,t,r){const a={},l=new WeakMap;function u(y){const S=y.target;S.index!==null&&e.remove(S.index);for(const E in S.attributes)e.remove(S.attributes[E]);for(const E in S.morphAttributes){const w=S.morphAttributes[E];for(let x=0,v=w.length;x<v;x++)e.remove(w[x])}S.removeEventListener("dispose",u),delete a[S.id];const M=l.get(S);M&&(e.remove(M),l.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(y,S){return a[S.id]===!0||(S.addEventListener("dispose",u),a[S.id]=!0,t.memory.geometries++),S}function f(y){const S=y.attributes;for(const E in S)e.update(S[E],s.ARRAY_BUFFER);const M=y.morphAttributes;for(const E in M){const w=M[E];for(let x=0,v=w.length;x<v;x++)e.update(w[x],s.ARRAY_BUFFER)}}function m(y){const S=[],M=y.index,E=y.attributes.position;let w=0;if(M!==null){const N=M.array;w=M.version;for(let D=0,R=N.length;D<R;D+=3){const q=N[D+0],O=N[D+1],B=N[D+2];S.push(q,O,O,B,B,q)}}else if(E!==void 0){const N=E.array;w=E.version;for(let D=0,R=N.length/3-1;D<R;D+=3){const q=D+0,O=D+1,B=D+2;S.push(q,O,O,B,B,q)}}else return;const x=new(Og(S)?Vg:Hg)(S,1);x.version=w;const v=l.get(y);v&&e.remove(v),l.set(y,x)}function g(y){const S=l.get(y);if(S){const M=y.index;M!==null&&S.version<M.version&&m(y)}else m(y);return l.get(y)}return{get:d,update:f,getWireframeAttribute:g}}function nM(s,e,t){let r;function a(S){r=S}let l,u;function d(S){l=S.type,u=S.bytesPerElement}function f(S,M){s.drawElements(r,M,l,S*u),t.update(M,r,1)}function m(S,M,E){E!==0&&(s.drawElementsInstanced(r,M,l,S*u,E),t.update(M,r,E))}function g(S,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,l,S,0,E);let x=0;for(let v=0;v<E;v++)x+=M[v];t.update(x,r,1)}function y(S,M,E,w){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<S.length;v++)m(S[v]/u,M[v],w[v]);else{x.multiDrawElementsInstancedWEBGL(r,M,0,l,S,0,w,0,E);let v=0;for(let N=0;N<E;N++)v+=M[N]*w[N];t.update(v,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=y}function iM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function rM(s,e,t){const r=new WeakMap,a=new Xt;function l(u,d,f){const m=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=g!==void 0?g.length:0;let S=r.get(d);if(S===void 0||S.count!==y){let C=function(){I.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var M=C;S!==void 0&&S.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let R=0;E===!0&&(R=1),w===!0&&(R=2),x===!0&&(R=3);let q=d.attributes.position.count*R,O=1;q>e.maxTextureSize&&(O=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);const B=new Float32Array(q*O*4*y),I=new kg(B,q,O,y);I.type=qi,I.needsUpdate=!0;const P=R*4;for(let F=0;F<y;F++){const ne=v[F],K=N[F],oe=D[F],he=q*O*4*F;for(let te=0;te<ne.count;te++){const ce=te*P;E===!0&&(a.fromBufferAttribute(ne,te),B[he+ce+0]=a.x,B[he+ce+1]=a.y,B[he+ce+2]=a.z,B[he+ce+3]=0),w===!0&&(a.fromBufferAttribute(K,te),B[he+ce+4]=a.x,B[he+ce+5]=a.y,B[he+ce+6]=a.z,B[he+ce+7]=0),x===!0&&(a.fromBufferAttribute(oe,te),B[he+ce+8]=a.x,B[he+ce+9]=a.y,B[he+ce+10]=a.z,B[he+ce+11]=oe.itemSize===4?a.w:1)}}S={count:y,texture:I,size:new $e(q,O)},r.set(d,S),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let x=0;x<m.length;x++)E+=m[x];const w=d.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",w),f.getUniforms().setValue(s,"morphTargetInfluences",m)}f.getUniforms().setValue(s,"morphTargetsTexture",S.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",S.size)}return{update:l}}function sM(s,e,t,r){let a=new WeakMap;function l(f){const m=r.render.frame,g=f.geometry,y=e.get(f,g);if(a.get(y)!==m&&(e.update(y),a.set(y,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==m&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){const S=f.skeleton;a.get(S)!==m&&(S.update(),a.set(S,m))}return y}function u(){a=new WeakMap}function d(f){const m=f.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class Yg extends Bn{constructor(e,t,r,a,l,u,d,f,m,g=Ks){if(g!==Ks&&g!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Ks&&(r=is),r===void 0&&g===no&&(r=to),super(null,a,l,u,d,f,g,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:_i,this.minFilter=f!==void 0?f:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qg=new Bn,Vm=new Yg(1,1),$g=new kg,Kg=new W0,Zg=new Wg,Gm=[],jm=[],Wm=new Float32Array(16),Xm=new Float32Array(9),Ym=new Float32Array(4);function ao(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Gm[a];if(l===void 0&&(l=new Float32Array(a),Gm[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Ql(s,e){let t=jm[e];t===void 0&&(t=new Int32Array(e),jm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function oM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function aM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function lM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function cM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function uM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;Ym.set(r),s.uniformMatrix2fv(this.addr,!1,Ym),an(t,r)}}function dM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;Xm.set(r),s.uniformMatrix3fv(this.addr,!1,Xm),an(t,r)}}function hM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;Wm.set(r),s.uniformMatrix4fv(this.addr,!1,Wm),an(t,r)}}function fM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function pM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function mM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function gM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function vM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function xM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function yM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function SM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Vm.compareFunction=Ug,l=Vm):l=qg,t.setTexture2D(e||l,a)}function MM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||Kg,a)}function EM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||Zg,a)}function wM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||$g,a)}function TM(s){switch(s){case 5126:return oM;case 35664:return aM;case 35665:return lM;case 35666:return cM;case 35674:return uM;case 35675:return dM;case 35676:return hM;case 5124:case 35670:return fM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return vM;case 36294:return _M;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return wM}}function AM(s,e){s.uniform1fv(this.addr,e)}function CM(s,e){const t=ao(e,this.size,2);s.uniform2fv(this.addr,t)}function RM(s,e){const t=ao(e,this.size,3);s.uniform3fv(this.addr,t)}function bM(s,e){const t=ao(e,this.size,4);s.uniform4fv(this.addr,t)}function PM(s,e){const t=ao(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function LM(s,e){const t=ao(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function DM(s,e){const t=ao(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function NM(s,e){s.uniform1iv(this.addr,e)}function IM(s,e){s.uniform2iv(this.addr,e)}function UM(s,e){s.uniform3iv(this.addr,e)}function OM(s,e){s.uniform4iv(this.addr,e)}function FM(s,e){s.uniform1uiv(this.addr,e)}function kM(s,e){s.uniform2uiv(this.addr,e)}function zM(s,e){s.uniform3uiv(this.addr,e)}function BM(s,e){s.uniform4uiv(this.addr,e)}function HM(s,e,t){const r=this.cache,a=e.length,l=Ql(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||qg,l[u])}function VM(s,e,t){const r=this.cache,a=e.length,l=Ql(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||Kg,l[u])}function GM(s,e,t){const r=this.cache,a=e.length,l=Ql(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Zg,l[u])}function jM(s,e,t){const r=this.cache,a=e.length,l=Ql(t,a);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||$g,l[u])}function WM(s){switch(s){case 5126:return AM;case 35664:return CM;case 35665:return RM;case 35666:return bM;case 35674:return PM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return IM;case 35668:case 35672:return UM;case 35669:case 35673:return OM;case 5125:return FM;case 36294:return kM;case 36295:return zM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return jM}}class XM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}}class YM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WM(t.type)}}class qM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const ud=/(\w+)(\])?(\[|\.)?/g;function qm(s,e){s.seq.push(e),s.map[e.id]=e}function $M(s,e,t){const r=s.name,a=r.length;for(ud.lastIndex=0;;){const l=ud.exec(r),u=ud.lastIndex;let d=l[1];const f=l[2]==="]",m=l[3];if(f&&(d=d|0),m===void 0||m==="["&&u+2===a){qm(t,m===void 0?new XM(d,s,e):new YM(d,s,e));break}else{let y=t.map[d];y===void 0&&(y=new qM(d),qm(t,y)),t=y}}}class Bl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);$M(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function $m(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const KM=37297;let ZM=0;function JM(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Km=new mt;function QM(s){Ct._getMatrix(Km,Ct.workingColorSpace,s);const e=`mat3( ${Km.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case $l:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+JM(s.getShaderSource(e),u)}else return a}function eE(s,e){const t=QM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tE(s,e){let t;switch(e){case v0:t="Linear";break;case _0:t="Reinhard";break;case x0:t="Cineon";break;case y0:t="ACESFilmic";break;case M0:t="AgX";break;case E0:t="Neutral";break;case S0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bl=new j;function nE(){Ct.getLuminanceCoefficients(bl);const s=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function rE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function sE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function qo(s){return s!==""}function Jm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oE=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(s){return s.replace(oE,lE)}const aE=new Map;function lE(s,e){let t=gt[e];if(t===void 0){const r=aE.get(e);if(r!==void 0)t=gt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return oh(t)}const cE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(s){return s.replace(cE,uE)}function uE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function tg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===K_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function hE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case eo:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function pE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mg:e="ENVMAP_BLENDING_MULTIPLY";break;case m0:e="ENVMAP_BLENDING_MIX";break;case g0:e="ENVMAP_BLENDING_ADD";break}return e}function mE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function gE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=dE(t),m=hE(t),g=fE(t),y=pE(t),S=mE(t),M=iE(t),E=rE(l),w=a.createProgram();let x,v,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(qo).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(qo).join(`
`),v.length>0&&(v+=`
`)):(x=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),v=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMap?"#define "+y:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==br?"#define TONE_MAPPING":"",t.toneMapping!==br?gt.tonemapping_pars_fragment:"",t.toneMapping!==br?tE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,eE("linearToOutputTexel",t.outputColorSpace),nE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),u=oh(u),u=Jm(u,t),u=Qm(u,t),d=oh(d),d=Jm(d,t),d=Qm(d,t),u=eg(u),d=eg(d),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const D=N+x+u,R=N+v+d,q=$m(a,a.VERTEX_SHADER,D),O=$m(a,a.FRAGMENT_SHADER,R);a.attachShader(w,q),a.attachShader(w,O),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function B(F){if(s.debug.checkShaderErrors){const ne=a.getProgramInfoLog(w).trim(),K=a.getShaderInfoLog(q).trim(),oe=a.getShaderInfoLog(O).trim();let he=!0,te=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,q,O);else{const ce=Zm(a,q,"vertex"),k=Zm(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ne+`
`+ce+`
`+k)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(K===""||oe==="")&&(te=!1);te&&(F.diagnostics={runnable:he,programLog:ne,vertexShader:{log:K,prefix:x},fragmentShader:{log:oe,prefix:v}})}a.deleteShader(q),a.deleteShader(O),I=new Bl(a,w),P=sE(a,w)}let I;this.getUniforms=function(){return I===void 0&&B(this),I};let P;this.getAttributes=function(){return P===void 0&&B(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(w,KM)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=q,this.fragmentShader=O,this}let vE=0;class _E{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new xE(e),t.set(e,r)),r}}class xE{constructor(e){this.id=vE++,this.code=e,this.usedTimes=0}}function yE(s,e,t,r,a,l,u){const d=new _h,f=new _E,m=new Set,g=[],y=a.logarithmicDepthBuffer,S=a.vertexTextures;let M=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return m.add(P),P===0?"uv":`uv${P}`}function x(P,C,F,ne,K){const oe=ne.fog,he=K.geometry,te=P.isMeshStandardMaterial?ne.environment:null,ce=(P.isMeshStandardMaterial?t:e).get(P.envMap||te),k=ce&&ce.mapping===ql?ce.image.height:null,ue=E[P.type];P.precision!==null&&(M=a.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const le=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,z=le!==void 0?le.length:0;let ie=0;he.morphAttributes.position!==void 0&&(ie=1),he.morphAttributes.normal!==void 0&&(ie=2),he.morphAttributes.color!==void 0&&(ie=3);let Fe,ee,pe,we;if(ue){const Tt=Ti[ue];Fe=Tt.vertexShader,ee=Tt.fragmentShader}else Fe=P.vertexShader,ee=P.fragmentShader,f.update(P),pe=f.getVertexShaderID(P),we=f.getFragmentShaderID(P);const xe=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),De=K.isInstancedMesh===!0,me=K.isBatchedMesh===!0,Ne=!!P.map,Ie=!!P.matcap,rt=!!ce,H=!!P.aoMap,wt=!!P.lightMap,tt=!!P.bumpMap,nt=!!P.normalMap,et=!!P.displacementMap,Mt=!!P.emissiveMap,Ce=!!P.metalnessMap,L=!!P.roughnessMap,A=P.anisotropy>0,Q=P.clearcoat>0,_e=P.dispersion>0,ye=P.iridescence>0,ge=P.sheen>0,We=P.transmission>0,Le=A&&!!P.anisotropyMap,Be=Q&&!!P.clearcoatMap,G=Q&&!!P.clearcoatNormalMap,fe=Q&&!!P.clearcoatRoughnessMap,be=ye&&!!P.iridescenceMap,Xe=ye&&!!P.iridescenceThicknessMap,lt=ge&&!!P.sheenColorMap,Ge=ge&&!!P.sheenRoughnessMap,vt=!!P.specularMap,ht=!!P.specularColorMap,Lt=!!P.specularIntensityMap,X=We&&!!P.transmissionMap,Ue=We&&!!P.thicknessMap,de=!!P.gradientMap,ve=!!P.alphaMap,ze=P.alphaTest>0,ke=!!P.alphaHash,ft=!!P.extensions;let Ft=br;P.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ft=s.toneMapping);const Qt={shaderID:ue,shaderType:P.type,shaderName:P.name,vertexShader:Fe,fragmentShader:ee,defines:P.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:me,batchingColor:me&&K._colorsTexture!==null,instancing:De,instancingColor:De&&K.instanceColor!==null,instancingMorph:De&&K.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:ro,alphaToCoverage:!!P.alphaToCoverage,map:Ne,matcap:Ie,envMap:rt,envMapMode:rt&&ce.mapping,envMapCubeUVHeight:k,aoMap:H,lightMap:wt,bumpMap:tt,normalMap:nt,displacementMap:S&&et,emissiveMap:Mt,normalMapObjectSpace:nt&&P.normalMapType===C0,normalMapTangentSpace:nt&&P.normalMapType===Ig,metalnessMap:Ce,roughnessMap:L,anisotropy:A,anisotropyMap:Le,clearcoat:Q,clearcoatMap:Be,clearcoatNormalMap:G,clearcoatRoughnessMap:fe,dispersion:_e,iridescence:ye,iridescenceMap:be,iridescenceThicknessMap:Xe,sheen:ge,sheenColorMap:lt,sheenRoughnessMap:Ge,specularMap:vt,specularColorMap:ht,specularIntensityMap:Lt,transmission:We,transmissionMap:X,thicknessMap:Ue,gradientMap:de,opaque:P.transparent===!1&&P.blending===$s&&P.alphaToCoverage===!1,alphaMap:ve,alphaTest:ze,alphaHash:ke,combine:P.combine,mapUv:Ne&&w(P.map.channel),aoMapUv:H&&w(P.aoMap.channel),lightMapUv:wt&&w(P.lightMap.channel),bumpMapUv:tt&&w(P.bumpMap.channel),normalMapUv:nt&&w(P.normalMap.channel),displacementMapUv:et&&w(P.displacementMap.channel),emissiveMapUv:Mt&&w(P.emissiveMap.channel),metalnessMapUv:Ce&&w(P.metalnessMap.channel),roughnessMapUv:L&&w(P.roughnessMap.channel),anisotropyMapUv:Le&&w(P.anisotropyMap.channel),clearcoatMapUv:Be&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:G&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&w(P.sheenRoughnessMap.channel),specularMapUv:vt&&w(P.specularMap.channel),specularColorMapUv:ht&&w(P.specularColorMap.channel),specularIntensityMapUv:Lt&&w(P.specularIntensityMap.channel),transmissionMapUv:X&&w(P.transmissionMap.channel),thicknessMapUv:Ue&&w(P.thicknessMap.channel),alphaMapUv:ve&&w(P.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(nt||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!he.attributes.uv&&(Ne||ve),fog:!!oe,useFog:P.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:Pe,skinning:K.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Ne&&P.map.isVideoTexture===!0&&Ct.getTransfer(P.map.colorSpace)===Nt,decodeVideoTextureEmissive:Mt&&P.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(P.emissiveMap.colorSpace)===Nt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Yi,flipSided:P.side===zn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ft&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&P.extensions.multiDraw===!0||me)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Qt.vertexUv1s=m.has(1),Qt.vertexUv2s=m.has(2),Qt.vertexUv3s=m.has(3),m.clear(),Qt}function v(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const F in P.defines)C.push(F),C.push(P.defines[F]);return P.isRawShaderMaterial===!1&&(N(C,P),D(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function N(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function D(P,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),P.push(d.mask)}function R(P){const C=E[P.type];let F;if(C){const ne=Ti[C];F=ix.clone(ne.uniforms)}else F=P.uniforms;return F}function q(P,C){let F;for(let ne=0,K=g.length;ne<K;ne++){const oe=g[ne];if(oe.cacheKey===C){F=oe,++F.usedTimes;break}}return F===void 0&&(F=new gE(s,C,P,l),g.push(F)),F}function O(P){if(--P.usedTimes===0){const C=g.indexOf(P);g[C]=g[g.length-1],g.pop(),P.destroy()}}function B(P){f.remove(P)}function I(){f.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:R,acquireProgram:q,releaseProgram:O,releaseShaderCache:B,programs:g,dispose:I}}function SE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function ME(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ng(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ig(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(y,S,M,E,w,x){let v=s[e];return v===void 0?(v={id:y.id,object:y,geometry:S,material:M,groupOrder:E,renderOrder:y.renderOrder,z:w,group:x},s[e]=v):(v.id=y.id,v.object=y,v.geometry=S,v.material=M,v.groupOrder=E,v.renderOrder=y.renderOrder,v.z=w,v.group=x),e++,v}function d(y,S,M,E,w,x){const v=u(y,S,M,E,w,x);M.transmission>0?r.push(v):M.transparent===!0?a.push(v):t.push(v)}function f(y,S,M,E,w,x){const v=u(y,S,M,E,w,x);M.transmission>0?r.unshift(v):M.transparent===!0?a.unshift(v):t.unshift(v)}function m(y,S){t.length>1&&t.sort(y||ME),r.length>1&&r.sort(S||ng),a.length>1&&a.sort(S||ng)}function g(){for(let y=e,S=s.length;y<S;y++){const M=s[y];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:g,sort:m}}function EE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new ig,s.set(r,[u])):a>=l.length?(u=new ig,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function wE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new St};break;case"SpotLight":t={position:new j,direction:new j,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=t,t}}}function TE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let AE=0;function CE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function RE(s){const e=new wE,t=TE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new j);const a=new j,l=new Bt,u=new Bt;function d(m){let g=0,y=0,S=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let M=0,E=0,w=0,x=0,v=0,N=0,D=0,R=0,q=0,O=0,B=0;m.sort(CE);for(let P=0,C=m.length;P<C;P++){const F=m[P],ne=F.color,K=F.intensity,oe=F.distance,he=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=ne.r*K,y+=ne.g*K,S+=ne.b*K;else if(F.isLightProbe){for(let te=0;te<9;te++)r.probe[te].addScaledVector(F.sh.coefficients[te],K);B++}else if(F.isDirectionalLight){const te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ce=F.shadow,k=t.get(F);k.shadowIntensity=ce.intensity,k.shadowBias=ce.bias,k.shadowNormalBias=ce.normalBias,k.shadowRadius=ce.radius,k.shadowMapSize=ce.mapSize,r.directionalShadow[M]=k,r.directionalShadowMap[M]=he,r.directionalShadowMatrix[M]=F.shadow.matrix,N++}r.directional[M]=te,M++}else if(F.isSpotLight){const te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(ne).multiplyScalar(K),te.distance=oe,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,r.spot[w]=te;const ce=F.shadow;if(F.map&&(r.spotLightMap[q]=F.map,q++,ce.updateMatrices(F),F.castShadow&&O++),r.spotLightMatrix[w]=ce.matrix,F.castShadow){const k=t.get(F);k.shadowIntensity=ce.intensity,k.shadowBias=ce.bias,k.shadowNormalBias=ce.normalBias,k.shadowRadius=ce.radius,k.shadowMapSize=ce.mapSize,r.spotShadow[w]=k,r.spotShadowMap[w]=he,R++}w++}else if(F.isRectAreaLight){const te=e.get(F);te.color.copy(ne).multiplyScalar(K),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),r.rectArea[x]=te,x++}else if(F.isPointLight){const te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){const ce=F.shadow,k=t.get(F);k.shadowIntensity=ce.intensity,k.shadowBias=ce.bias,k.shadowNormalBias=ce.normalBias,k.shadowRadius=ce.radius,k.shadowMapSize=ce.mapSize,k.shadowCameraNear=ce.camera.near,k.shadowCameraFar=ce.camera.far,r.pointShadow[E]=k,r.pointShadowMap[E]=he,r.pointShadowMatrix[E]=F.shadow.matrix,D++}r.point[E]=te,E++}else if(F.isHemisphereLight){const te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(K),te.groundColor.copy(F.groundColor).multiplyScalar(K),r.hemi[v]=te,v++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=y,r.ambient[2]=S;const I=r.hash;(I.directionalLength!==M||I.pointLength!==E||I.spotLength!==w||I.rectAreaLength!==x||I.hemiLength!==v||I.numDirectionalShadows!==N||I.numPointShadows!==D||I.numSpotShadows!==R||I.numSpotMaps!==q||I.numLightProbes!==B)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=x,r.point.length=E,r.hemi.length=v,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=R+q-O,r.spotLightMap.length=q,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=B,I.directionalLength=M,I.pointLength=E,I.spotLength=w,I.rectAreaLength=x,I.hemiLength=v,I.numDirectionalShadows=N,I.numPointShadows=D,I.numSpotShadows=R,I.numSpotMaps=q,I.numLightProbes=B,r.version=AE++)}function f(m,g){let y=0,S=0,M=0,E=0,w=0;const x=g.matrixWorldInverse;for(let v=0,N=m.length;v<N;v++){const D=m[v];if(D.isDirectionalLight){const R=r.directional[y];R.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(x),y++}else if(D.isSpotLight){const R=r.spot[M];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(x),M++}else if(D.isRectAreaLight){const R=r.rectArea[E];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(x),u.identity(),l.copy(D.matrixWorld),l.premultiply(x),u.extractRotation(l),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),E++}else if(D.isPointLight){const R=r.point[S];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(x),S++}else if(D.isHemisphereLight){const R=r.hemi[w];R.direction.setFromMatrixPosition(D.matrixWorld),R.direction.transformDirection(x),w++}}}return{setup:d,setupView:f,state:r}}function rg(s){const e=new RE(s),t=[],r=[];function a(g){m.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function f(g){e.setupView(t,g)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function bE(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new rg(s),e.set(a,[d])):l>=u.length?(d=new rg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class PE extends so{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class LE extends so{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const DE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NE=`uniform sampler2D shadow_pass;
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
}`;function IE(s,e,t){let r=new xh;const a=new $e,l=new $e,u=new Xt,d=new PE({depthPacking:A0}),f=new LE,m={},g=t.maxTextureSize,y={[Pr]:zn,[zn]:Pr,[Yi]:Yi},S=new Lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:DE,fragmentShader:NE}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const E=new qn;E.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ci(E,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sg;let v=this.type;this.render=function(O,B,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),ne=s.state;ne.setBlending(Rr),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const K=v!==Xi&&this.type===Xi,oe=v===Xi&&this.type!==Xi;for(let he=0,te=O.length;he<te;he++){const ce=O[he],k=ce.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);const ue=k.getFrameExtents();if(a.multiply(ue),l.copy(k.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/ue.x),a.x=l.x*ue.x,k.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/ue.y),a.y=l.y*ue.y,k.mapSize.y=l.y)),k.map===null||K===!0||oe===!0){const z=this.type!==Xi?{minFilter:_i,magFilter:_i}:{};k.map!==null&&k.map.dispose(),k.map=new rs(a.x,a.y,z),k.map.texture.name=ce.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const le=k.getViewportCount();for(let z=0;z<le;z++){const ie=k.getViewport(z);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),ne.viewport(u),k.updateMatrices(ce,z),r=k.getFrustum(),R(B,I,k.camera,ce,this.type)}k.isPointLightShadow!==!0&&this.type===Xi&&N(k,I),k.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(P,C,F)};function N(O,B){const I=e.update(w);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new rs(a.x,a.y)),S.uniforms.shadow_pass.value=O.map.texture,S.uniforms.resolution.value=O.mapSize,S.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(B,null,I,S,w,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(B,null,I,M,w,null)}function D(O,B,I,P){let C=null;const F=I.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)C=F;else if(C=I.isPointLight===!0?f:d,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ne=C.uuid,K=B.uuid;let oe=m[ne];oe===void 0&&(oe={},m[ne]=oe);let he=oe[K];he===void 0&&(he=C.clone(),oe[K]=he,B.addEventListener("dispose",q)),C=he}if(C.visible=B.visible,C.wireframe=B.wireframe,P===Xi?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:y[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ne=s.properties.get(C);ne.light=I}return C}function R(O,B,I,P,C){if(O.visible===!1)return;if(O.layers.test(B.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&C===Xi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,O.matrixWorld);const K=e.update(O),oe=O.material;if(Array.isArray(oe)){const he=K.groups;for(let te=0,ce=he.length;te<ce;te++){const k=he[te],ue=oe[k.materialIndex];if(ue&&ue.visible){const le=D(O,ue,P,C);O.onBeforeShadow(s,O,B,I,K,le,k),s.renderBufferDirect(I,null,K,le,O,k),O.onAfterShadow(s,O,B,I,K,le,k)}}}else if(oe.visible){const he=D(O,oe,P,C);O.onBeforeShadow(s,O,B,I,K,he,null),s.renderBufferDirect(I,null,K,he,O,null),O.onAfterShadow(s,O,B,I,K,he,null)}}const ne=O.children;for(let K=0,oe=ne.length;K<oe;K++)R(ne[K],B,I,P,C)}function q(O){O.target.removeEventListener("dispose",q);for(const I in m){const P=m[I],C=O.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const UE={[Md]:Ed,[wd]:Cd,[Td]:Rd,[Js]:Ad,[Ed]:Md,[Cd]:wd,[Rd]:Td,[Ad]:Js};function OE(s,e){function t(){let X=!1;const Ue=new Xt;let de=null;const ve=new Xt(0,0,0,0);return{setMask:function(ze){de!==ze&&!X&&(s.colorMask(ze,ze,ze,ze),de=ze)},setLocked:function(ze){X=ze},setClear:function(ze,ke,ft,Ft,Qt){Qt===!0&&(ze*=Ft,ke*=Ft,ft*=Ft),Ue.set(ze,ke,ft,Ft),ve.equals(Ue)===!1&&(s.clearColor(ze,ke,ft,Ft),ve.copy(Ue))},reset:function(){X=!1,de=null,ve.set(-1,0,0,0)}}}function r(){let X=!1,Ue=!1,de=null,ve=null,ze=null;return{setReversed:function(ke){if(Ue!==ke){const ft=e.get("EXT_clip_control");Ue?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const Ft=ze;ze=null,this.setClear(Ft)}Ue=ke},getReversed:function(){return Ue},setTest:function(ke){ke?xe(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(ke){de!==ke&&!X&&(s.depthMask(ke),de=ke)},setFunc:function(ke){if(Ue&&(ke=UE[ke]),ve!==ke){switch(ke){case Md:s.depthFunc(s.NEVER);break;case Ed:s.depthFunc(s.ALWAYS);break;case wd:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case Td:s.depthFunc(s.EQUAL);break;case Ad:s.depthFunc(s.GEQUAL);break;case Cd:s.depthFunc(s.GREATER);break;case Rd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=ke}},setLocked:function(ke){X=ke},setClear:function(ke){ze!==ke&&(Ue&&(ke=1-ke),s.clearDepth(ke),ze=ke)},reset:function(){X=!1,de=null,ve=null,ze=null,Ue=!1}}}function a(){let X=!1,Ue=null,de=null,ve=null,ze=null,ke=null,ft=null,Ft=null,Qt=null;return{setTest:function(Tt){X||(Tt?xe(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(Tt){Ue!==Tt&&!X&&(s.stencilMask(Tt),Ue=Tt)},setFunc:function(Tt,bn,wn){(de!==Tt||ve!==bn||ze!==wn)&&(s.stencilFunc(Tt,bn,wn),de=Tt,ve=bn,ze=wn)},setOp:function(Tt,bn,wn){(ke!==Tt||ft!==bn||Ft!==wn)&&(s.stencilOp(Tt,bn,wn),ke=Tt,ft=bn,Ft=wn)},setLocked:function(Tt){X=Tt},setClear:function(Tt){Qt!==Tt&&(s.clearStencil(Tt),Qt=Tt)},reset:function(){X=!1,Ue=null,de=null,ve=null,ze=null,ke=null,ft=null,Ft=null,Qt=null}}}const l=new t,u=new r,d=new a,f=new WeakMap,m=new WeakMap;let g={},y={},S=new WeakMap,M=[],E=null,w=!1,x=null,v=null,N=null,D=null,R=null,q=null,O=null,B=new St(0,0,0),I=0,P=!1,C=null,F=null,ne=null,K=null,oe=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,ce=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(k)[1]),te=ce>=1):k.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),te=ce>=2);let ue=null,le={};const z=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Fe=new Xt().fromArray(z),ee=new Xt().fromArray(ie);function pe(X,Ue,de,ve){const ze=new Uint8Array(4),ke=s.createTexture();s.bindTexture(X,ke),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ft=0;ft<de;ft++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ue,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,ze):s.texImage2D(Ue+ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ze);return ke}const we={};we[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),xe(s.DEPTH_TEST),u.setFunc(Js),tt(!1),nt(lm),xe(s.CULL_FACE),H(Rr);function xe(X){g[X]!==!0&&(s.enable(X),g[X]=!0)}function Pe(X){g[X]!==!1&&(s.disable(X),g[X]=!1)}function De(X,Ue){return y[X]!==Ue?(s.bindFramebuffer(X,Ue),y[X]=Ue,X===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=Ue),X===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=Ue),!0):!1}function me(X,Ue){let de=M,ve=!1;if(X){de=S.get(Ue),de===void 0&&(de=[],S.set(Ue,de));const ze=X.textures;if(de.length!==ze.length||de[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,ft=ze.length;ke<ft;ke++)de[ke]=s.COLOR_ATTACHMENT0+ke;de.length=ze.length,ve=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,ve=!0);ve&&s.drawBuffers(de)}function Ne(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const Ie={[Qr]:s.FUNC_ADD,[J_]:s.FUNC_SUBTRACT,[Q_]:s.FUNC_REVERSE_SUBTRACT};Ie[e0]=s.MIN,Ie[t0]=s.MAX;const rt={[n0]:s.ZERO,[i0]:s.ONE,[r0]:s.SRC_COLOR,[yd]:s.SRC_ALPHA,[u0]:s.SRC_ALPHA_SATURATE,[l0]:s.DST_COLOR,[o0]:s.DST_ALPHA,[s0]:s.ONE_MINUS_SRC_COLOR,[Sd]:s.ONE_MINUS_SRC_ALPHA,[c0]:s.ONE_MINUS_DST_COLOR,[a0]:s.ONE_MINUS_DST_ALPHA,[d0]:s.CONSTANT_COLOR,[h0]:s.ONE_MINUS_CONSTANT_COLOR,[f0]:s.CONSTANT_ALPHA,[p0]:s.ONE_MINUS_CONSTANT_ALPHA};function H(X,Ue,de,ve,ze,ke,ft,Ft,Qt,Tt){if(X===Rr){w===!0&&(Pe(s.BLEND),w=!1);return}if(w===!1&&(xe(s.BLEND),w=!0),X!==Z_){if(X!==x||Tt!==P){if((v!==Qr||R!==Qr)&&(s.blendEquation(s.FUNC_ADD),v=Qr,R=Qr),Tt)switch(X){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cm:s.blendFunc(s.ONE,s.ONE);break;case um:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case um:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}N=null,D=null,q=null,O=null,B.set(0,0,0),I=0,x=X,P=Tt}return}ze=ze||Ue,ke=ke||de,ft=ft||ve,(Ue!==v||ze!==R)&&(s.blendEquationSeparate(Ie[Ue],Ie[ze]),v=Ue,R=ze),(de!==N||ve!==D||ke!==q||ft!==O)&&(s.blendFuncSeparate(rt[de],rt[ve],rt[ke],rt[ft]),N=de,D=ve,q=ke,O=ft),(Ft.equals(B)===!1||Qt!==I)&&(s.blendColor(Ft.r,Ft.g,Ft.b,Qt),B.copy(Ft),I=Qt),x=X,P=!1}function wt(X,Ue){X.side===Yi?Pe(s.CULL_FACE):xe(s.CULL_FACE);let de=X.side===zn;Ue&&(de=!de),tt(de),X.blending===$s&&X.transparent===!1?H(Rr):H(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const ve=X.stencilWrite;d.setTest(ve),ve&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Mt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){C!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),C=X)}function nt(X){X!==q_?(xe(s.CULL_FACE),X!==F&&(X===lm?s.cullFace(s.BACK):X===$_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),F=X}function et(X){X!==ne&&(te&&s.lineWidth(X),ne=X)}function Mt(X,Ue,de){X?(xe(s.POLYGON_OFFSET_FILL),(K!==Ue||oe!==de)&&(s.polygonOffset(Ue,de),K=Ue,oe=de)):Pe(s.POLYGON_OFFSET_FILL)}function Ce(X){X?xe(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function L(X){X===void 0&&(X=s.TEXTURE0+he-1),ue!==X&&(s.activeTexture(X),ue=X)}function A(X,Ue,de){de===void 0&&(ue===null?de=s.TEXTURE0+he-1:de=ue);let ve=le[de];ve===void 0&&(ve={type:void 0,texture:void 0},le[de]=ve),(ve.type!==X||ve.texture!==Ue)&&(ue!==de&&(s.activeTexture(de),ue=de),s.bindTexture(X,Ue||we[X]),ve.type=X,ve.texture=Ue)}function Q(){const X=le[ue];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _e(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function G(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xe(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(X){Fe.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Fe.copy(X))}function Ge(X){ee.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),ee.copy(X))}function vt(X,Ue){let de=m.get(Ue);de===void 0&&(de=new WeakMap,m.set(Ue,de));let ve=de.get(X);ve===void 0&&(ve=s.getUniformBlockIndex(Ue,X.name),de.set(X,ve))}function ht(X,Ue){const ve=m.get(Ue).get(X);f.get(Ue)!==ve&&(s.uniformBlockBinding(Ue,ve,X.__bindingPointIndex),f.set(Ue,ve))}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ue=null,le={},y={},S=new WeakMap,M=[],E=null,w=!1,x=null,v=null,N=null,D=null,R=null,q=null,O=null,B=new St(0,0,0),I=0,P=!1,C=null,F=null,ne=null,K=null,oe=null,Fe.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:xe,disable:Pe,bindFramebuffer:De,drawBuffers:me,useProgram:Ne,setBlending:H,setMaterial:wt,setFlipSided:tt,setCullFace:nt,setLineWidth:et,setPolygonOffset:Mt,setScissorTest:Ce,activeTexture:L,bindTexture:A,unbindTexture:Q,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:be,texImage3D:Xe,updateUBOMapping:vt,uniformBlockBinding:ht,texStorage2D:G,texStorage3D:fe,texSubImage2D:ge,texSubImage3D:We,compressedTexSubImage2D:Le,compressedTexSubImage3D:Be,scissor:lt,viewport:Ge,reset:Lt}}function sg(s,e,t,r){const a=FE(r);switch(t){case Cg:return s*e;case bg:return s*e;case Pg:return s*e*2;case Lg:return s*e/a.components*a.byteLength;case mh:return s*e/a.components*a.byteLength;case Dg:return s*e*2/a.components*a.byteLength;case gh:return s*e*2/a.components*a.byteLength;case Rg:return s*e*3/a.components*a.byteLength;case vi:return s*e*4/a.components*a.byteLength;case vh:return s*e*4/a.components*a.byteLength;case Il:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Id:case Od:return Math.max(s,16)*Math.max(e,8)/4;case Nd:case Ud:return Math.max(s,8)*Math.max(e,8)/2;case Fd:case kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case kl:case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ng:case nh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ih:case rh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function FE(s){switch(s){case Zi:case wg:return{byteLength:1,components:1};case Qo:case Tg:case ea:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case is:case hh:case qi:return{byteLength:4,components:1};case Ag:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function kE(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new $e,g=new WeakMap;let y;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,A){return M?new OffscreenCanvas(L,A):Gl("canvas")}function w(L,A,Q){let _e=1;const ye=Ce(L);if((ye.width>Q||ye.height>Q)&&(_e=Q/Math.max(ye.width,ye.height)),_e<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ge=Math.floor(_e*ye.width),We=Math.floor(_e*ye.height);y===void 0&&(y=E(ge,We));const Le=A?E(ge,We):y;return Le.width=ge,Le.height=We,Le.getContext("2d").drawImage(L,0,0,ge,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ge+"x"+We+")."),Le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),L;return L}function x(L){return L.generateMipmaps}function v(L){s.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(L,A,Q,_e,ye=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge=A;if(A===s.RED&&(Q===s.FLOAT&&(ge=s.R32F),Q===s.HALF_FLOAT&&(ge=s.R16F),Q===s.UNSIGNED_BYTE&&(ge=s.R8)),A===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.R8UI),Q===s.UNSIGNED_SHORT&&(ge=s.R16UI),Q===s.UNSIGNED_INT&&(ge=s.R32UI),Q===s.BYTE&&(ge=s.R8I),Q===s.SHORT&&(ge=s.R16I),Q===s.INT&&(ge=s.R32I)),A===s.RG&&(Q===s.FLOAT&&(ge=s.RG32F),Q===s.HALF_FLOAT&&(ge=s.RG16F),Q===s.UNSIGNED_BYTE&&(ge=s.RG8)),A===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ge=s.RG16UI),Q===s.UNSIGNED_INT&&(ge=s.RG32UI),Q===s.BYTE&&(ge=s.RG8I),Q===s.SHORT&&(ge=s.RG16I),Q===s.INT&&(ge=s.RG32I)),A===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),Q===s.UNSIGNED_INT&&(ge=s.RGB32UI),Q===s.BYTE&&(ge=s.RGB8I),Q===s.SHORT&&(ge=s.RGB16I),Q===s.INT&&(ge=s.RGB32I)),A===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ge=s.RGBA32UI),Q===s.BYTE&&(ge=s.RGBA8I),Q===s.SHORT&&(ge=s.RGBA16I),Q===s.INT&&(ge=s.RGBA32I)),A===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),A===s.RGBA){const We=ye?$l:Ct.getTransfer(_e);Q===s.FLOAT&&(ge=s.RGBA32F),Q===s.HALF_FLOAT&&(ge=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ge=We===Nt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function R(L,A){let Q;return L?A===null||A===is||A===to?Q=s.DEPTH24_STENCIL8:A===qi?Q=s.DEPTH32F_STENCIL8:A===Qo&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===is||A===to?Q=s.DEPTH_COMPONENT24:A===qi?Q=s.DEPTH_COMPONENT32F:A===Qo&&(Q=s.DEPTH_COMPONENT16),Q}function q(L,A){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==_i&&L.minFilter!==Ai?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function O(L){const A=L.target;A.removeEventListener("dispose",O),I(A),A.isVideoTexture&&g.delete(A)}function B(L){const A=L.target;A.removeEventListener("dispose",B),C(A)}function I(L){const A=r.get(L);if(A.__webglInit===void 0)return;const Q=L.source,_e=S.get(Q);if(_e){const ye=_e[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&P(L),Object.keys(_e).length===0&&S.delete(Q)}r.remove(L)}function P(L){const A=r.get(L);s.deleteTexture(A.__webglTexture);const Q=L.source,_e=S.get(Q);delete _e[A.__cacheKey],u.memory.textures--}function C(L){const A=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(A.__webglFramebuffer[_e]))for(let ye=0;ye<A.__webglFramebuffer[_e].length;ye++)s.deleteFramebuffer(A.__webglFramebuffer[_e][ye]);else s.deleteFramebuffer(A.__webglFramebuffer[_e]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[_e])}else{if(Array.isArray(A.__webglFramebuffer))for(let _e=0;_e<A.__webglFramebuffer.length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[_e]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _e=0;_e<A.__webglColorRenderbuffer.length;_e++)A.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[_e]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Q=L.textures;for(let _e=0,ye=Q.length;_e<ye;_e++){const ge=r.get(Q[_e]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),u.memory.textures--),r.remove(Q[_e])}r.remove(L)}let F=0;function ne(){F=0}function K(){const L=F;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),F+=1,L}function oe(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function he(L,A){const Q=r.get(L);if(L.isVideoTexture&&et(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){const _e=L.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Q,L,A);return}}t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+A)}function te(L,A){const Q=r.get(L);if(L.version>0&&Q.__version!==L.version){ee(Q,L,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+A)}function ce(L,A){const Q=r.get(L);if(L.version>0&&Q.__version!==L.version){ee(Q,L,A);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+A)}function k(L,A){const Q=r.get(L);if(L.version>0&&Q.__version!==L.version){pe(Q,L,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+A)}const ue={[Ld]:s.REPEAT,[ts]:s.CLAMP_TO_EDGE,[Dd]:s.MIRRORED_REPEAT},le={[_i]:s.NEAREST,[w0]:s.NEAREST_MIPMAP_NEAREST,[cl]:s.NEAREST_MIPMAP_LINEAR,[Ai]:s.LINEAR,[Fu]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},z={[R0]:s.NEVER,[I0]:s.ALWAYS,[b0]:s.LESS,[Ug]:s.LEQUAL,[P0]:s.EQUAL,[N0]:s.GEQUAL,[L0]:s.GREATER,[D0]:s.NOTEQUAL};function ie(L,A){if(A.type===qi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ai||A.magFilter===Fu||A.magFilter===cl||A.magFilter===ns||A.minFilter===Ai||A.minFilter===Fu||A.minFilter===cl||A.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ue[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ue[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ue[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,le[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_i||A.minFilter!==cl&&A.minFilter!==ns||A.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Fe(L,A){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",O));const _e=A.source;let ye=S.get(_e);ye===void 0&&(ye={},S.set(_e,ye));const ge=oe(A);if(ge!==L.__cacheKey){ye[ge]===void 0&&(ye[ge]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),ye[ge].usedTimes++;const We=ye[L.__cacheKey];We!==void 0&&(ye[L.__cacheKey].usedTimes--,We.usedTimes===0&&P(A)),L.__cacheKey=ge,L.__webglTexture=ye[ge].texture}return Q}function ee(L,A,Q){let _e=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=s.TEXTURE_3D);const ye=Fe(L,A),ge=A.source;t.bindTexture(_e,L.__webglTexture,s.TEXTURE0+Q);const We=r.get(ge);if(ge.version!==We.__version||ye===!0){t.activeTexture(s.TEXTURE0+Q);const Le=Ct.getPrimaries(Ct.workingColorSpace),Be=A.colorSpace===Cr?null:Ct.getPrimaries(A.colorSpace),G=A.colorSpace===Cr||Le===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let fe=w(A.image,!1,a.maxTextureSize);fe=Mt(A,fe);const be=l.convert(A.format,A.colorSpace),Xe=l.convert(A.type);let lt=D(A.internalFormat,be,Xe,A.colorSpace,A.isVideoTexture);ie(_e,A);let Ge;const vt=A.mipmaps,ht=A.isVideoTexture!==!0,Lt=We.__version===void 0||ye===!0,X=ge.dataReady,Ue=q(A,fe);if(A.isDepthTexture)lt=R(A.format===no,A.type),Lt&&(ht?t.texStorage2D(s.TEXTURE_2D,1,lt,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,lt,fe.width,fe.height,0,be,Xe,null));else if(A.isDataTexture)if(vt.length>0){ht&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ue,lt,vt[0].width,vt[0].height);for(let de=0,ve=vt.length;de<ve;de++)Ge=vt[de],ht?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Ge.width,Ge.height,be,Xe,Ge.data):t.texImage2D(s.TEXTURE_2D,de,lt,Ge.width,Ge.height,0,be,Xe,Ge.data);A.generateMipmaps=!1}else ht?(Lt&&t.texStorage2D(s.TEXTURE_2D,Ue,lt,fe.width,fe.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe.width,fe.height,be,Xe,fe.data)):t.texImage2D(s.TEXTURE_2D,0,lt,fe.width,fe.height,0,be,Xe,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,lt,vt[0].width,vt[0].height,fe.depth);for(let de=0,ve=vt.length;de<ve;de++)if(Ge=vt[de],A.format!==vi)if(be!==null)if(ht){if(X)if(A.layerUpdates.size>0){const ze=sg(Ge.width,Ge.height,A.format,A.type);for(const ke of A.layerUpdates){const ft=Ge.data.subarray(ke*ze/Ge.data.BYTES_PER_ELEMENT,(ke+1)*ze/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,ke,Ge.width,Ge.height,1,be,ft)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Ge.width,Ge.height,fe.depth,be,Ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,lt,Ge.width,Ge.height,fe.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Ge.width,Ge.height,fe.depth,be,Xe,Ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,lt,Ge.width,Ge.height,fe.depth,0,be,Xe,Ge.data)}else{ht&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ue,lt,vt[0].width,vt[0].height);for(let de=0,ve=vt.length;de<ve;de++)Ge=vt[de],A.format!==vi?be!==null?ht?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Ge.width,Ge.height,be,Ge.data):t.compressedTexImage2D(s.TEXTURE_2D,de,lt,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Ge.width,Ge.height,be,Xe,Ge.data):t.texImage2D(s.TEXTURE_2D,de,lt,Ge.width,Ge.height,0,be,Xe,Ge.data)}else if(A.isDataArrayTexture)if(ht){if(Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,lt,fe.width,fe.height,fe.depth),X)if(A.layerUpdates.size>0){const de=sg(fe.width,fe.height,A.format,A.type);for(const ve of A.layerUpdates){const ze=fe.data.subarray(ve*de/fe.data.BYTES_PER_ELEMENT,(ve+1)*de/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,fe.width,fe.height,1,be,Xe,ze)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,be,Xe,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,lt,fe.width,fe.height,fe.depth,0,be,Xe,fe.data);else if(A.isData3DTexture)ht?(Lt&&t.texStorage3D(s.TEXTURE_3D,Ue,lt,fe.width,fe.height,fe.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,be,Xe,fe.data)):t.texImage3D(s.TEXTURE_3D,0,lt,fe.width,fe.height,fe.depth,0,be,Xe,fe.data);else if(A.isFramebufferTexture){if(Lt)if(ht)t.texStorage2D(s.TEXTURE_2D,Ue,lt,fe.width,fe.height);else{let de=fe.width,ve=fe.height;for(let ze=0;ze<Ue;ze++)t.texImage2D(s.TEXTURE_2D,ze,lt,de,ve,0,be,Xe,null),de>>=1,ve>>=1}}else if(vt.length>0){if(ht&&Lt){const de=Ce(vt[0]);t.texStorage2D(s.TEXTURE_2D,Ue,lt,de.width,de.height)}for(let de=0,ve=vt.length;de<ve;de++)Ge=vt[de],ht?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,be,Xe,Ge):t.texImage2D(s.TEXTURE_2D,de,lt,be,Xe,Ge);A.generateMipmaps=!1}else if(ht){if(Lt){const de=Ce(fe);t.texStorage2D(s.TEXTURE_2D,Ue,lt,de.width,de.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Xe,fe)}else t.texImage2D(s.TEXTURE_2D,0,lt,be,Xe,fe);x(A)&&v(_e),We.__version=ge.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function pe(L,A,Q){if(A.image.length!==6)return;const _e=Fe(L,A),ye=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Q);const ge=r.get(ye);if(ye.version!==ge.__version||_e===!0){t.activeTexture(s.TEXTURE0+Q);const We=Ct.getPrimaries(Ct.workingColorSpace),Le=A.colorSpace===Cr?null:Ct.getPrimaries(A.colorSpace),Be=A.colorSpace===Cr||We===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const G=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,be=[];for(let ve=0;ve<6;ve++)!G&&!fe?be[ve]=w(A.image[ve],!0,a.maxCubemapSize):be[ve]=fe?A.image[ve].image:A.image[ve],be[ve]=Mt(A,be[ve]);const Xe=be[0],lt=l.convert(A.format,A.colorSpace),Ge=l.convert(A.type),vt=D(A.internalFormat,lt,Ge,A.colorSpace),ht=A.isVideoTexture!==!0,Lt=ge.__version===void 0||_e===!0,X=ye.dataReady;let Ue=q(A,Xe);ie(s.TEXTURE_CUBE_MAP,A);let de;if(G){ht&&Lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,vt,Xe.width,Xe.height);for(let ve=0;ve<6;ve++){de=be[ve].mipmaps;for(let ze=0;ze<de.length;ze++){const ke=de[ze];A.format!==vi?lt!==null?ht?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,ke.width,ke.height,lt,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,vt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,ke.width,ke.height,lt,Ge,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,vt,ke.width,ke.height,0,lt,Ge,ke.data)}}}else{if(de=A.mipmaps,ht&&Lt){de.length>0&&Ue++;const ve=Ce(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,vt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(fe){ht?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,be[ve].width,be[ve].height,lt,Ge,be[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,vt,be[ve].width,be[ve].height,0,lt,Ge,be[ve].data);for(let ze=0;ze<de.length;ze++){const ft=de[ze].image[ve].image;ht?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,ft.width,ft.height,lt,Ge,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,vt,ft.width,ft.height,0,lt,Ge,ft.data)}}else{ht?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,lt,Ge,be[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,vt,lt,Ge,be[ve]);for(let ze=0;ze<de.length;ze++){const ke=de[ze];ht?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,lt,Ge,ke.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,vt,lt,Ge,ke.image[ve])}}}x(A)&&v(s.TEXTURE_CUBE_MAP),ge.__version=ye.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function we(L,A,Q,_e,ye,ge){const We=l.convert(Q.format,Q.colorSpace),Le=l.convert(Q.type),Be=D(Q.internalFormat,We,Le,Q.colorSpace),G=r.get(A),fe=r.get(Q);if(fe.__renderTarget=A,!G.__hasExternalTextures){const be=Math.max(1,A.width>>ge),Xe=Math.max(1,A.height>>ge);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,ge,Be,be,Xe,A.depth,0,We,Le,null):t.texImage2D(ye,ge,Be,be,Xe,0,We,Le,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),nt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ye,fe.__webglTexture,0,tt(A)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,ye,fe.__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(L,A,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){const _e=A.depthTexture,ye=_e&&_e.isDepthTexture?_e.type:null,ge=R(A.stencilBuffer,ye),We=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=tt(A);nt(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,ge,A.width,A.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,ge,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ge,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,L)}else{const _e=A.textures;for(let ye=0;ye<_e.length;ye++){const ge=_e[ye],We=l.convert(ge.format,ge.colorSpace),Le=l.convert(ge.type),Be=D(ge.internalFormat,We,Le,ge.colorSpace),G=tt(A);Q&&nt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,G,Be,A.width,A.height):nt(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,G,Be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Be,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _e=r.get(A.depthTexture);_e.__renderTarget=A,(!_e.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),he(A.depthTexture,0);const ye=_e.__webglTexture,ge=tt(A);if(A.depthTexture.format===Ks)nt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(A.depthTexture.format===no)nt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function De(L){const A=r.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const _e=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_e){const ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_e.removeEventListener("dispose",ye)};_e.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=_e}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Pe(A.__webglFramebuffer,L)}else if(Q){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]===void 0)A.__webglDepthbuffer[_e]=s.createRenderbuffer(),xe(A.__webglDepthbuffer[_e],L,!1);else{const ye=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),xe(A.__webglDepthbuffer,L,!1);else{const _e=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(L,A,Q){const _e=r.get(L);A!==void 0&&we(_e.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&De(L)}function Ne(L){const A=L.texture,Q=r.get(L),_e=r.get(A);L.addEventListener("dispose",B);const ye=L.textures,ge=L.isWebGLCubeRenderTarget===!0,We=ye.length>1;if(We||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=A.version,u.memory.textures++),ge){Q.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[Le]=[];for(let Be=0;Be<A.mipmaps.length;Be++)Q.__webglFramebuffer[Le][Be]=s.createFramebuffer()}else Q.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Le=0;Le<A.mipmaps.length;Le++)Q.__webglFramebuffer[Le]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(We)for(let Le=0,Be=ye.length;Le<Be;Le++){const G=r.get(ye[Le]);G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture(),u.memory.textures++)}if(L.samples>0&&nt(L)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Le=0;Le<ye.length;Le++){const Be=ye[Le];Q.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Le]);const G=l.convert(Be.format,Be.colorSpace),fe=l.convert(Be.type),be=D(Be.internalFormat,G,fe,Be.colorSpace,L.isXRRenderTarget===!0),Xe=tt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,be,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),ie(s.TEXTURE_CUBE_MAP,A);for(let Le=0;Le<6;Le++)if(A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)we(Q.__webglFramebuffer[Le][Be],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be);else we(Q.__webglFramebuffer[Le],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);x(A)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Le=0,Be=ye.length;Le<Be;Le++){const G=ye[Le],fe=r.get(G);t.bindTexture(s.TEXTURE_2D,fe.__webglTexture),ie(s.TEXTURE_2D,G),we(Q.__webglFramebuffer,L,G,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),x(G)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let Le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Le,_e.__webglTexture),ie(Le,A),A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)we(Q.__webglFramebuffer[Be],L,A,s.COLOR_ATTACHMENT0,Le,Be);else we(Q.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,Le,0);x(A)&&v(Le),t.unbindTexture()}L.depthBuffer&&De(L)}function Ie(L){const A=L.textures;for(let Q=0,_e=A.length;Q<_e;Q++){const ye=A[Q];if(x(ye)){const ge=N(L),We=r.get(ye).__webglTexture;t.bindTexture(ge,We),v(ge),t.unbindTexture()}}}const rt=[],H=[];function wt(L){if(L.samples>0){if(nt(L)===!1){const A=L.textures,Q=L.width,_e=L.height;let ye=s.COLOR_BUFFER_BIT;const ge=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=r.get(L),Le=A.length>1;if(Le)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[Be]);const G=r.get(A[Be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,G,0)}s.blitFramebuffer(0,0,Q,_e,0,0,Q,_e,ye,s.NEAREST),f===!0&&(rt.length=0,H.length=0,rt.push(s.COLOR_ATTACHMENT0+Be),L.depthBuffer&&L.resolveDepthBuffer===!1&&(rt.push(ge),H.push(ge),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,We.__webglColorRenderbuffer[Be]);const G=r.get(A[Be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,G,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&f){const A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function tt(L){return Math.min(a.maxSamples,L.samples)}function nt(L){const A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function et(L){const A=u.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function Mt(L,A){const Q=L.colorSpace,_e=L.format,ye=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==ro&&Q!==Cr&&(Ct.getTransfer(Q)===Nt?(_e!==vi||ye!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=K,this.resetTextureUnits=ne,this.setTexture2D=he,this.setTexture2DArray=te,this.setTexture3D=ce,this.setTextureCube=k,this.rebindTextures=me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=nt}function zE(s,e){function t(r,a=Cr){let l;const u=Ct.getTransfer(a);if(r===Zi)return s.UNSIGNED_BYTE;if(r===fh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ph)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ag)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===wg)return s.BYTE;if(r===Tg)return s.SHORT;if(r===Qo)return s.UNSIGNED_SHORT;if(r===hh)return s.INT;if(r===is)return s.UNSIGNED_INT;if(r===qi)return s.FLOAT;if(r===ea)return s.HALF_FLOAT;if(r===Cg)return s.ALPHA;if(r===Rg)return s.RGB;if(r===vi)return s.RGBA;if(r===bg)return s.LUMINANCE;if(r===Pg)return s.LUMINANCE_ALPHA;if(r===Ks)return s.DEPTH_COMPONENT;if(r===no)return s.DEPTH_STENCIL;if(r===Lg)return s.RED;if(r===mh)return s.RED_INTEGER;if(r===Dg)return s.RG;if(r===gh)return s.RG_INTEGER;if(r===vh)return s.RGBA_INTEGER;if(r===Il||r===Ul||r===Ol||r===Fl)if(u===Nt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Il)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ol)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Il)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ol)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Nd||r===Id||r===Ud||r===Od)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Nd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Id)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ud)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Od)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fd||r===kd||r===zd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Fd||r===kd)return u===Nt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===zd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bd||r===Hd||r===Vd||r===Gd||r===jd||r===Wd||r===Xd||r===Yd||r===qd||r===$d||r===Kd||r===Zd||r===Jd||r===Qd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Bd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===jd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$d)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Jd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kl||r===eh||r===th)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===kl)return u===Nt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===eh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===th)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ng||r===nh||r===ih||r===rh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===kl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===nh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ih)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===to?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class BE extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $o extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HE={type:"move"};class dd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $o,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $o,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $o,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,f=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const w of e.hand.values()){const x=t.getJointPose(w,r),v=this._getHandJoint(m,w);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const g=m.joints["index-finger-tip"],y=m.joints["thumb-tip"],S=g.position.distanceTo(y.position),M=.02,E=.005;m.inputState.pinching&&S>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(HE)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new $o;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const VE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GE=`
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

}`;class jE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Bn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Lr({vertexShader:VE,fragmentShader:GE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ci(new Jl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WE extends os{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",f=1,m=null,g=null,y=null,S=null,M=null,E=null;const w=new jE,x=t.getContextAttributes();let v=null,N=null;const D=[],R=[],q=new $e;let O=null;const B=new mi;B.viewport=new Xt;const I=new mi;I.viewport=new Xt;const P=[B,I],C=new BE;let F=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=D[ee];return pe===void 0&&(pe=new dd,D[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=D[ee];return pe===void 0&&(pe=new dd,D[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=D[ee];return pe===void 0&&(pe=new dd,D[ee]=pe),pe.getHandSpace()};function K(ee){const pe=R.indexOf(ee.inputSource);if(pe===-1)return;const we=D[pe];we!==void 0&&(we.update(ee.inputSource,ee.frame,m||u),we.dispatchEvent({type:ee.type,data:ee.inputSource}))}function oe(){a.removeEventListener("select",K),a.removeEventListener("selectstart",K),a.removeEventListener("selectend",K),a.removeEventListener("squeeze",K),a.removeEventListener("squeezestart",K),a.removeEventListener("squeezeend",K),a.removeEventListener("end",oe),a.removeEventListener("inputsourceschange",he);for(let ee=0;ee<D.length;ee++){const pe=R[ee];pe!==null&&(R[ee]=null,D[ee].disconnect(pe))}F=null,ne=null,w.reset(),e.setRenderTarget(v),M=null,S=null,y=null,a=null,N=null,Fe.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(q.width,q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return y},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(ee){if(a=ee,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",K),a.addEventListener("selectstart",K),a.addEventListener("selectend",K),a.addEventListener("squeeze",K),a.addEventListener("squeezestart",K),a.addEventListener("squeezeend",K),a.addEventListener("end",oe),a.addEventListener("inputsourceschange",he),x.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(q),a.renderState.layers===void 0){const pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(a,t,pe),a.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),N=new rs(M.framebufferWidth,M.framebufferHeight,{format:vi,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let pe=null,we=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?no:Ks,we=x.stencil?to:is);const Pe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};y=new XRWebGLBinding(a,t),S=y.createProjectionLayer(Pe),a.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),N=new rs(S.textureWidth,S.textureHeight,{format:vi,type:Zi,depthTexture:new Yg(S.textureWidth,S.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(f),m=null,u=await a.requestReferenceSpace(d),Fe.setContext(a),Fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function he(ee){for(let pe=0;pe<ee.removed.length;pe++){const we=ee.removed[pe],xe=R.indexOf(we);xe>=0&&(R[xe]=null,D[xe].disconnect(we))}for(let pe=0;pe<ee.added.length;pe++){const we=ee.added[pe];let xe=R.indexOf(we);if(xe===-1){for(let De=0;De<D.length;De++)if(De>=R.length){R.push(we),xe=De;break}else if(R[De]===null){R[De]=we,xe=De;break}if(xe===-1)break}const Pe=D[xe];Pe&&Pe.connect(we)}}const te=new j,ce=new j;function k(ee,pe,we){te.setFromMatrixPosition(pe.matrixWorld),ce.setFromMatrixPosition(we.matrixWorld);const xe=te.distanceTo(ce),Pe=pe.projectionMatrix.elements,De=we.projectionMatrix.elements,me=Pe[14]/(Pe[10]-1),Ne=Pe[14]/(Pe[10]+1),Ie=(Pe[9]+1)/Pe[5],rt=(Pe[9]-1)/Pe[5],H=(Pe[8]-1)/Pe[0],wt=(De[8]+1)/De[0],tt=me*H,nt=me*wt,et=xe/(-H+wt),Mt=et*-H;if(pe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Mt),ee.translateZ(et),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Pe[10]===-1)ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ce=me+et,L=Ne+et,A=tt-Mt,Q=nt+(xe-Mt),_e=Ie*Ne/L*Ce,ye=rt*Ne/L*Ce;ee.projectionMatrix.makePerspective(A,Q,_e,ye,Ce,L),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ue(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(a===null)return;let pe=ee.near,we=ee.far;w.texture!==null&&(w.depthNear>0&&(pe=w.depthNear),w.depthFar>0&&(we=w.depthFar)),C.near=I.near=B.near=pe,C.far=I.far=B.far=we,(F!==C.near||ne!==C.far)&&(a.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,ne=C.far),B.layers.mask=ee.layers.mask|2,I.layers.mask=ee.layers.mask|4,C.layers.mask=B.layers.mask|I.layers.mask;const xe=ee.parent,Pe=C.cameras;ue(C,xe);for(let De=0;De<Pe.length;De++)ue(Pe[De],xe);Pe.length===2?k(C,B,I):C.projectionMatrix.copy(B.projectionMatrix),le(ee,C,xe)};function le(ee,pe,we){we===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(we.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=sh*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(S===null&&M===null))return f},this.setFoveation=function(ee){f=ee,S!==null&&(S.fixedFoveation=ee),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ee)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let z=null;function ie(ee,pe){if(g=pe.getViewerPose(m||u),E=pe,g!==null){const we=g.views;M!==null&&(e.setRenderTargetFramebuffer(N,M.framebuffer),e.setRenderTarget(N));let xe=!1;we.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let De=0;De<we.length;De++){const me=we[De];let Ne=null;if(M!==null)Ne=M.getViewport(me);else{const rt=y.getViewSubImage(S,me);Ne=rt.viewport,De===0&&(e.setRenderTargetTextures(N,rt.colorTexture,S.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(N))}let Ie=P[De];Ie===void 0&&(Ie=new mi,Ie.layers.enable(De),Ie.viewport=new Xt,P[De]=Ie),Ie.matrix.fromArray(me.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(me.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),De===0&&(C.matrix.copy(Ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(Ie)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const De=y.getDepthInformation(we[0]);De&&De.isValid&&De.texture&&w.init(e,De,a.renderState)}}for(let we=0;we<D.length;we++){const xe=R[we],Pe=D[we];xe!==null&&Pe!==void 0&&Pe.update(xe,pe,m||u)}z&&z(ee,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),E=null}const Fe=new Xg;Fe.setAnimationLoop(ie),this.setAnimationLoop=function(ee){z=ee},this.dispose=function(){}}}const Zr=new bi,XE=new Bt;function YE(s,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function r(x,v){v.color.getRGB(x.fogColor.value,Gg(s)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function a(x,v,N,D,R){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(x,v):v.isMeshToonMaterial?(l(x,v),y(x,v)):v.isMeshPhongMaterial?(l(x,v),g(x,v)):v.isMeshStandardMaterial?(l(x,v),S(x,v),v.isMeshPhysicalMaterial&&M(x,v,R)):v.isMeshMatcapMaterial?(l(x,v),E(x,v)):v.isMeshDepthMaterial?l(x,v):v.isMeshDistanceMaterial?(l(x,v),w(x,v)):v.isMeshNormalMaterial?l(x,v):v.isLineBasicMaterial?(u(x,v),v.isLineDashedMaterial&&d(x,v)):v.isPointsMaterial?f(x,v,N,D):v.isSpriteMaterial?m(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===zn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===zn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const N=e.get(v),D=N.envMap,R=N.envMapRotation;D&&(x.envMap.value=D,Zr.copy(R),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),x.envMapRotation.value.setFromMatrix4(XE.makeRotationFromEuler(Zr)),x.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function u(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function f(x,v,N,D){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*N,x.scale.value=D*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function g(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function y(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function S(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function M(x,v,N){x.ior.value=v.ior,v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===zn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,v){v.matcap&&(x.matcap.value=v.matcap)}function w(x,v){const N=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function qE(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(N,D){const R=D.program;r.uniformBlockBinding(N,R)}function m(N,D){let R=a[N.id];R===void 0&&(E(N),R=g(N),a[N.id]=R,N.addEventListener("dispose",x));const q=D.program;r.updateUBOMapping(N,q);const O=e.render.frame;l[N.id]!==O&&(S(N),l[N.id]=O)}function g(N){const D=y();N.__bindingPointIndex=D;const R=s.createBuffer(),q=N.__size,O=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,q,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,R),R}function y(){for(let N=0;N<d;N++)if(u.indexOf(N)===-1)return u.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(N){const D=a[N.id],R=N.uniforms,q=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let O=0,B=R.length;O<B;O++){const I=Array.isArray(R[O])?R[O]:[R[O]];for(let P=0,C=I.length;P<C;P++){const F=I[P];if(M(F,O,P,q)===!0){const ne=F.__offset,K=Array.isArray(F.value)?F.value:[F.value];let oe=0;for(let he=0;he<K.length;he++){const te=K[he],ce=w(te);typeof te=="number"||typeof te=="boolean"?(F.__data[0]=te,s.bufferSubData(s.UNIFORM_BUFFER,ne+oe,F.__data)):te.isMatrix3?(F.__data[0]=te.elements[0],F.__data[1]=te.elements[1],F.__data[2]=te.elements[2],F.__data[3]=0,F.__data[4]=te.elements[3],F.__data[5]=te.elements[4],F.__data[6]=te.elements[5],F.__data[7]=0,F.__data[8]=te.elements[6],F.__data[9]=te.elements[7],F.__data[10]=te.elements[8],F.__data[11]=0):(te.toArray(F.__data,oe),oe+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ne,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(N,D,R,q){const O=N.value,B=D+"_"+R;if(q[B]===void 0)return typeof O=="number"||typeof O=="boolean"?q[B]=O:q[B]=O.clone(),!0;{const I=q[B];if(typeof O=="number"||typeof O=="boolean"){if(I!==O)return q[B]=O,!0}else if(I.equals(O)===!1)return I.copy(O),!0}return!1}function E(N){const D=N.uniforms;let R=0;const q=16;for(let B=0,I=D.length;B<I;B++){const P=Array.isArray(D[B])?D[B]:[D[B]];for(let C=0,F=P.length;C<F;C++){const ne=P[C],K=Array.isArray(ne.value)?ne.value:[ne.value];for(let oe=0,he=K.length;oe<he;oe++){const te=K[oe],ce=w(te),k=R%q,ue=k%ce.boundary,le=k+ue;R+=ue,le!==0&&q-le<ce.storage&&(R+=q-le),ne.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=R,R+=ce.storage}}}const O=R%q;return O>0&&(R+=q-O),N.__size=R,N.__cache={},this}function w(N){const D={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(D.boundary=4,D.storage=4):N.isVector2?(D.boundary=8,D.storage=8):N.isVector3||N.isColor?(D.boundary=16,D.storage=12):N.isVector4?(D.boundary=16,D.storage=16):N.isMatrix3?(D.boundary=48,D.storage=48):N.isMatrix4?(D.boundary=64,D.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),D}function x(N){const D=N.target;D.removeEventListener("dispose",x);const R=u.indexOf(D.__bindingPointIndex);u.splice(R,1),s.deleteBuffer(a[D.id]),delete a[D.id],delete l[D.id]}function v(){for(const N in a)s.deleteBuffer(a[N]);u=[],a={},l={}}return{bind:f,update:m,dispose:v}}class $E{constructor(e={}){const{canvas:t=F0(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const E=new Uint32Array(4),w=new Int32Array(4);let x=null,v=null;const N=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=br,this.toneMappingExposure=1;const R=this;let q=!1,O=0,B=0,I=null,P=-1,C=null;const F=new Xt,ne=new Xt;let K=null;const oe=new St(0);let he=0,te=t.width,ce=t.height,k=1,ue=null,le=null;const z=new Xt(0,0,te,ce),ie=new Xt(0,0,te,ce);let Fe=!1;const ee=new xh;let pe=!1,we=!1;const xe=new Bt,Pe=new Bt,De=new j,me=new Xt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function rt(){return I===null?k:1}let H=r;function wt(b,Y){return t.getContext(b,Y)}try{const b={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dh}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ke,!1),H===null){const Y="webgl2";if(H=wt(Y,b),H===null)throw wt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let tt,nt,et,Mt,Ce,L,A,Q,_e,ye,ge,We,Le,Be,G,fe,be,Xe,lt,Ge,vt,ht,Lt,X;function Ue(){tt=new eM(H),tt.init(),ht=new zE(H,tt),nt=new qS(H,tt,e,ht),et=new OE(H,tt),nt.reverseDepthBuffer&&S&&et.buffers.depth.setReversed(!0),Mt=new iM(H),Ce=new SE,L=new kE(H,tt,et,Ce,nt,ht,Mt),A=new KS(R),Q=new QS(R),_e=new ux(H),Lt=new XS(H,_e),ye=new tM(H,_e,Mt,Lt),ge=new sM(H,ye,_e,Mt),lt=new rM(H,nt,L),fe=new $S(Ce),We=new yE(R,A,Q,tt,nt,Lt,fe),Le=new YE(R,Ce),Be=new EE,G=new bE(tt),Xe=new WS(R,A,Q,et,ge,M,f),be=new IE(R,ge,nt),X=new qE(H,Mt,nt,et),Ge=new YS(H,tt,Mt),vt=new nM(H,tt,Mt),Mt.programs=We.programs,R.capabilities=nt,R.extensions=tt,R.properties=Ce,R.renderLists=Be,R.shadowMap=be,R.state=et,R.info=Mt}Ue();const de=new WE(R,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(te,ce,!1))},this.getSize=function(b){return b.set(te,ce)},this.setSize=function(b,Y,se=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=b,ce=Y,t.width=Math.floor(b*k),t.height=Math.floor(Y*k),se===!0&&(t.style.width=b+"px",t.style.height=Y+"px"),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(te*k,ce*k).floor()},this.setDrawingBufferSize=function(b,Y,se){te=b,ce=Y,k=se,t.width=Math.floor(b*se),t.height=Math.floor(Y*se),this.setViewport(0,0,b,Y)},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(z)},this.setViewport=function(b,Y,se,ae){b.isVector4?z.set(b.x,b.y,b.z,b.w):z.set(b,Y,se,ae),et.viewport(F.copy(z).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,Y,se,ae){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,Y,se,ae),et.scissor(ne.copy(ie).multiplyScalar(k).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(b){et.setScissorTest(Fe=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){le=b},this.getClearColor=function(b){return b.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(b=!0,Y=!0,se=!0){let ae=0;if(b){let $=!1;if(I!==null){const Re=I.texture.format;$=Re===vh||Re===gh||Re===mh}if($){const Re=I.texture.type,Te=Re===Zi||Re===is||Re===Qo||Re===to||Re===fh||Re===ph,Ke=Xe.getClearColor(),Ye=Xe.getClearAlpha(),ct=Ke.r,dt=Ke.g,Ze=Ke.b;Te?(E[0]=ct,E[1]=dt,E[2]=Ze,E[3]=Ye,H.clearBufferuiv(H.COLOR,0,E)):(w[0]=ct,w[1]=dt,w[2]=Ze,w[3]=Ye,H.clearBufferiv(H.COLOR,0,w))}else ae|=H.COLOR_BUFFER_BIT}Y&&(ae|=H.DEPTH_BUFFER_BIT),se&&(ae|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Be.dispose(),G.dispose(),Ce.dispose(),A.dispose(),Q.dispose(),ge.dispose(),Lt.dispose(),X.dispose(),We.dispose(),de.dispose(),de.removeEventListener("sessionstart",as),de.removeEventListener("sessionend",Qi),Pi.stop()};function ve(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const b=Mt.autoReset,Y=be.enabled,se=be.autoUpdate,ae=be.needsUpdate,$=be.type;Ue(),Mt.autoReset=b,be.enabled=Y,be.autoUpdate=se,be.needsUpdate=ae,be.type=$}function ke(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const Y=b.target;Y.removeEventListener("dispose",ft),Ft(Y)}function Ft(b){Qt(b),Ce.remove(b)}function Qt(b){const Y=Ce.get(b).programs;Y!==void 0&&(Y.forEach(function(se){We.releaseProgram(se)}),b.isShaderMaterial&&We.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,se,ae,$,Re){Y===null&&(Y=Ne);const Te=$.isMesh&&$.matrixWorld.determinant()<0,Ke=sa(b,Y,se,ae,$);et.setMaterial(ae,Te);let Ye=se.index,ct=1;if(ae.wireframe===!0){if(Ye=ye.getWireframeAttribute(se),Ye===void 0)return;ct=2}const dt=se.drawRange,Ze=se.attributes.position;let yt=dt.start*ct,Pt=(dt.start+dt.count)*ct;Re!==null&&(yt=Math.max(yt,Re.start*ct),Pt=Math.min(Pt,(Re.start+Re.count)*ct)),Ye!==null?(yt=Math.max(yt,0),Pt=Math.min(Pt,Ye.count)):Ze!=null&&(yt=Math.max(yt,0),Pt=Math.min(Pt,Ze.count));const xt=Pt-yt;if(xt<0||xt===1/0)return;Lt.setup($,ae,Ke,se,Ye);let gn,pt=Ge;if(Ye!==null&&(gn=_e.get(Ye),pt=vt,pt.setIndex(gn)),$.isMesh)ae.wireframe===!0?(et.setLineWidth(ae.wireframeLinewidth*rt()),pt.setMode(H.LINES)):pt.setMode(H.TRIANGLES);else if($.isLine){let Qe=ae.linewidth;Qe===void 0&&(Qe=1),et.setLineWidth(Qe*rt()),$.isLineSegments?pt.setMode(H.LINES):$.isLineLoop?pt.setMode(H.LINE_LOOP):pt.setMode(H.LINE_STRIP)}else $.isPoints?pt.setMode(H.POINTS):$.isSprite&&pt.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)pt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Qe=$._multiDrawStarts,ri=$._multiDrawCounts,Rt=$._multiDrawCount,vn=Ye?_e.get(Ye).bytesPerElement:1,si=Ce.get(ae).currentProgram.getUniforms();for(let en=0;en<Rt;en++)si.setValue(H,"_gl_DrawID",en),pt.render(Qe[en]/vn,ri[en])}else if($.isInstancedMesh)pt.renderInstances(yt,xt,$.count);else if(se.isInstancedBufferGeometry){const Qe=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ri=Math.min(se.instanceCount,Qe);pt.renderInstances(yt,xt,ri)}else pt.render(yt,xt)};function Tt(b,Y,se){b.transparent===!0&&b.side===Yi&&b.forceSinglePass===!1?(b.side=zn,b.needsUpdate=!0,ls(b,Y,se),b.side=Pr,b.needsUpdate=!0,ls(b,Y,se),b.side=Yi):ls(b,Y,se)}this.compile=function(b,Y,se=null){se===null&&(se=b),v=G.get(se),v.init(Y),D.push(v),se.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),b!==se&&b.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights();const ae=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Re=$.material;if(Re)if(Array.isArray(Re))for(let Te=0;Te<Re.length;Te++){const Ke=Re[Te];Tt(Ke,se,$),ae.add(Ke)}else Tt(Re,se,$),ae.add(Re)}),D.pop(),v=null,ae},this.compileAsync=function(b,Y,se=null){const ae=this.compile(b,Y,se);return new Promise($=>{function Re(){if(ae.forEach(function(Te){Ce.get(Te).currentProgram.isReady()&&ae.delete(Te)}),ae.size===0){$(b);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let bn=null;function wn(b){bn&&bn(b)}function as(){Pi.stop()}function Qi(){Pi.start()}const Pi=new Xg;Pi.setAnimationLoop(wn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(b){bn=b,de.setAnimationLoop(b),b===null?Pi.stop():Pi.start()},de.addEventListener("sessionstart",as),de.addEventListener("sessionend",Qi),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,Y,I),v=G.get(b,D.length),v.init(Y),D.push(v),Pe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ee.setFromProjectionMatrix(Pe),we=this.localClippingEnabled,pe=fe.init(this.clippingPlanes,we),x=Be.get(b,N.length),x.init(),N.push(x),de.enabled===!0&&de.isPresenting===!0){const Re=R.xr.getDepthSensingMesh();Re!==null&&Li(Re,Y,-1/0,R.sortObjects)}Li(b,Y,0,R.sortObjects),x.finish(),R.sortObjects===!0&&x.sort(ue,le),Ie=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ie&&Xe.addToRenderList(x,b),this.info.render.frame++,pe===!0&&fe.beginShadows();const se=v.state.shadowsArray;be.render(se,b,Y),pe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=x.opaque,$=x.transmissive;if(v.setupLights(),Y.isArrayCamera){const Re=Y.cameras;if($.length>0)for(let Te=0,Ke=Re.length;Te<Ke;Te++){const Ye=Re[Te];Nr(ae,$,b,Ye)}Ie&&Xe.render(b);for(let Te=0,Ke=Re.length;Te<Ke;Te++){const Ye=Re[Te];Dr(x,b,Ye,Ye.viewport)}}else $.length>0&&Nr(ae,$,b,Y),Ie&&Xe.render(b),Dr(x,b,Y);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(R,b,Y),Lt.resetDefaultState(),P=-1,C=null,D.pop(),D.length>0?(v=D[D.length-1],pe===!0&&fe.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,N.pop(),N.length>0?x=N[N.length-1]:x=null};function Li(b,Y,se,ae){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ee.intersectsSprite(b)){ae&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pe);const Te=ge.update(b),Ke=b.material;Ke.visible&&x.push(b,Te,Ke,se,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ee.intersectsObject(b))){const Te=ge.update(b),Ke=b.material;if(ae&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),me.copy(Te.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ke)){const Ye=Te.groups;for(let ct=0,dt=Ye.length;ct<dt;ct++){const Ze=Ye[ct],yt=Ke[Ze.materialIndex];yt&&yt.visible&&x.push(b,Te,yt,se,me.z,Ze)}}else Ke.visible&&x.push(b,Te,Ke,se,me.z,null)}}const Re=b.children;for(let Te=0,Ke=Re.length;Te<Ke;Te++)Li(Re[Te],Y,se,ae)}function Dr(b,Y,se,ae){const $=b.opaque,Re=b.transmissive,Te=b.transparent;v.setupLightsView(se),pe===!0&&fe.setGlobalState(R.clippingPlanes,se),ae&&et.viewport(F.copy(ae)),$.length>0&&er($,Y,se),Re.length>0&&er(Re,Y,se),Te.length>0&&er(Te,Y,se),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Nr(b,Y,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ae.id]===void 0&&(v.state.transmissionRenderTarget[ae.id]=new rs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ea:Zi,minFilter:ns,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Re=v.state.transmissionRenderTarget[ae.id],Te=ae.viewport||F;Re.setSize(Te.z,Te.w);const Ke=R.getRenderTarget();R.setRenderTarget(Re),R.getClearColor(oe),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Ie&&Xe.render(se);const Ye=R.toneMapping;R.toneMapping=br;const ct=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),v.setupLightsView(ae),pe===!0&&fe.setGlobalState(R.clippingPlanes,ae),er(b,se,ae),L.updateMultisampleRenderTarget(Re),L.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Ze=0,yt=Y.length;Ze<yt;Ze++){const Pt=Y[Ze],xt=Pt.object,gn=Pt.geometry,pt=Pt.material,Qe=Pt.group;if(pt.side===Yi&&xt.layers.test(ae.layers)){const ri=pt.side;pt.side=zn,pt.needsUpdate=!0,ia(xt,se,ae,gn,pt,Qe),pt.side=ri,pt.needsUpdate=!0,dt=!0}}dt===!0&&(L.updateMultisampleRenderTarget(Re),L.updateRenderTargetMipmap(Re))}R.setRenderTarget(Ke),R.setClearColor(oe,he),ct!==void 0&&(ae.viewport=ct),R.toneMapping=Ye}function er(b,Y,se){const ae=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Re=b.length;$<Re;$++){const Te=b[$],Ke=Te.object,Ye=Te.geometry,ct=ae===null?Te.material:ae,dt=Te.group;Ke.layers.test(se.layers)&&ia(Ke,Y,se,Ye,ct,dt)}}function ia(b,Y,se,ae,$,Re){b.onBeforeRender(R,Y,se,ae,$,Re),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(R,Y,se,ae,b,Re),$.transparent===!0&&$.side===Yi&&$.forceSinglePass===!1?($.side=zn,$.needsUpdate=!0,R.renderBufferDirect(se,Y,ae,$,b,Re),$.side=Pr,$.needsUpdate=!0,R.renderBufferDirect(se,Y,ae,$,b,Re),$.side=Yi):R.renderBufferDirect(se,Y,ae,$,b,Re),b.onAfterRender(R,Y,se,ae,$,Re)}function ls(b,Y,se){Y.isScene!==!0&&(Y=Ne);const ae=Ce.get(b),$=v.state.lights,Re=v.state.shadowsArray,Te=$.state.version,Ke=We.getParameters(b,$.state,Re,Y,se),Ye=We.getProgramCacheKey(Ke);let ct=ae.programs;ae.environment=b.isMeshStandardMaterial?Y.environment:null,ae.fog=Y.fog,ae.envMap=(b.isMeshStandardMaterial?Q:A).get(b.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&b.envMap===null?Y.environmentRotation:b.envMapRotation,ct===void 0&&(b.addEventListener("dispose",ft),ct=new Map,ae.programs=ct);let dt=ct.get(Ye);if(dt!==void 0){if(ae.currentProgram===dt&&ae.lightsStateVersion===Te)return xi(b,Ke),dt}else Ke.uniforms=We.getUniforms(b),b.onBeforeCompile(Ke,R),dt=We.acquireProgram(Ke,Ye),ct.set(Ye,dt),ae.uniforms=Ke.uniforms;const Ze=ae.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),xi(b,Ke),ae.needsLights=ec(b),ae.lightsStateVersion=Te,ae.needsLights&&(Ze.ambientLightColor.value=$.state.ambient,Ze.lightProbe.value=$.state.probe,Ze.directionalLights.value=$.state.directional,Ze.directionalLightShadows.value=$.state.directionalShadow,Ze.spotLights.value=$.state.spot,Ze.spotLightShadows.value=$.state.spotShadow,Ze.rectAreaLights.value=$.state.rectArea,Ze.ltc_1.value=$.state.rectAreaLTC1,Ze.ltc_2.value=$.state.rectAreaLTC2,Ze.pointLights.value=$.state.point,Ze.pointLightShadows.value=$.state.pointShadow,Ze.hemisphereLights.value=$.state.hemi,Ze.directionalShadowMap.value=$.state.directionalShadowMap,Ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ze.spotShadowMap.value=$.state.spotShadowMap,Ze.spotLightMatrix.value=$.state.spotLightMatrix,Ze.spotLightMap.value=$.state.spotLightMap,Ze.pointShadowMap.value=$.state.pointShadowMap,Ze.pointShadowMatrix.value=$.state.pointShadowMatrix),ae.currentProgram=dt,ae.uniformsList=null,dt}function ra(b){if(b.uniformsList===null){const Y=b.currentProgram.getUniforms();b.uniformsList=Bl.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function xi(b,Y){const se=Ce.get(b);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function sa(b,Y,se,ae,$){Y.isScene!==!0&&(Y=Ne),L.resetTextureUnits();const Re=Y.fog,Te=ae.isMeshStandardMaterial?Y.environment:null,Ke=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ro,Ye=(ae.isMeshStandardMaterial?Q:A).get(ae.envMap||Te),ct=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,dt=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ze=!!se.morphAttributes.position,yt=!!se.morphAttributes.normal,Pt=!!se.morphAttributes.color;let xt=br;ae.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=R.toneMapping);const gn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,pt=gn!==void 0?gn.length:0,Qe=Ce.get(ae),ri=v.state.lights;if(pe===!0&&(we===!0||b!==C)){const Tn=b===C&&ae.id===P;fe.setState(ae,b,Tn)}let Rt=!1;ae.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==ri.state.version||Qe.outputColorSpace!==Ke||$.isBatchedMesh&&Qe.batching===!1||!$.isBatchedMesh&&Qe.batching===!0||$.isBatchedMesh&&Qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Qe.instancing===!1||!$.isInstancedMesh&&Qe.instancing===!0||$.isSkinnedMesh&&Qe.skinning===!1||!$.isSkinnedMesh&&Qe.skinning===!0||$.isInstancedMesh&&Qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Qe.instancingMorph===!1&&$.morphTexture!==null||Qe.envMap!==Ye||ae.fog===!0&&Qe.fog!==Re||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==fe.numPlanes||Qe.numIntersection!==fe.numIntersection)||Qe.vertexAlphas!==ct||Qe.vertexTangents!==dt||Qe.morphTargets!==Ze||Qe.morphNormals!==yt||Qe.morphColors!==Pt||Qe.toneMapping!==xt||Qe.morphTargetsCount!==pt)&&(Rt=!0):(Rt=!0,Qe.__version=ae.version);let vn=Qe.currentProgram;Rt===!0&&(vn=ls(ae,Y,$));let si=!1,en=!1,yi=!1;const Ut=vn.getUniforms(),$n=Qe.uniforms;if(et.useProgram(vn.program)&&(si=!0,en=!0,yi=!0),ae.id!==P&&(P=ae.id,en=!0),si||C!==b){et.buffers.depth.getReversed()?(xe.copy(b.projectionMatrix),z0(xe),B0(xe),Ut.setValue(H,"projectionMatrix",xe)):Ut.setValue(H,"projectionMatrix",b.projectionMatrix),Ut.setValue(H,"viewMatrix",b.matrixWorldInverse);const Kn=Ut.map.cameraPosition;Kn!==void 0&&Kn.setValue(H,De.setFromMatrixPosition(b.matrixWorld)),nt.logarithmicDepthBuffer&&Ut.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ut.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,en=!0,yi=!0)}if($.isSkinnedMesh){Ut.setOptional(H,$,"bindMatrix"),Ut.setOptional(H,$,"bindMatrixInverse");const Tn=$.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ut.setValue(H,"boneTexture",Tn.boneTexture,L))}$.isBatchedMesh&&(Ut.setOptional(H,$,"batchingTexture"),Ut.setValue(H,"batchingTexture",$._matricesTexture,L),Ut.setOptional(H,$,"batchingIdTexture"),Ut.setValue(H,"batchingIdTexture",$._indirectTexture,L),Ut.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Ut.setValue(H,"batchingColorTexture",$._colorsTexture,L));const Di=se.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&lt.update($,se,vn),(en||Qe.receiveShadow!==$.receiveShadow)&&(Qe.receiveShadow=$.receiveShadow,Ut.setValue(H,"receiveShadow",$.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&($n.envMap.value=Ye,$n.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Y.environment!==null&&($n.envMapIntensity.value=Y.environmentIntensity),en&&(Ut.setValue(H,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&oa($n,yi),Re&&ae.fog===!0&&Le.refreshFogUniforms($n,Re),Le.refreshMaterialUniforms($n,ae,k,ce,v.state.transmissionRenderTarget[b.id]),Bl.upload(H,ra(Qe),$n,L)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Bl.upload(H,ra(Qe),$n,L),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ut.setValue(H,"center",$.center),Ut.setValue(H,"modelViewMatrix",$.modelViewMatrix),Ut.setValue(H,"normalMatrix",$.normalMatrix),Ut.setValue(H,"modelMatrix",$.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Tn=ae.uniformsGroups;for(let Kn=0,Pn=Tn.length;Kn<Pn;Kn++){const aa=Tn[Kn];X.update(aa,vn),X.bind(aa,vn)}}return vn}function oa(b,Y){b.ambientLightColor.needsUpdate=Y,b.lightProbe.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function ec(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,Y,se){Ce.get(b.texture).__webglTexture=Y,Ce.get(b.depthTexture).__webglTexture=se;const ae=Ce.get(b);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Y){const se=Ce.get(b);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,se=0){I=b,O=Y,B=se;let ae=!0,$=null,Re=!1,Te=!1;if(b){const Ye=Ce.get(b);if(Ye.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(H.FRAMEBUFFER,null),ae=!1;else if(Ye.__webglFramebuffer===void 0)L.setupRenderTarget(b);else if(Ye.__hasExternalTextures)L.rebindTextures(b,Ce.get(b.texture).__webglTexture,Ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ze=b.depthTexture;if(Ye.__boundDepthTexture!==Ze){if(Ze!==null&&Ce.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(b)}}const ct=b.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Te=!0);const dt=Ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(dt[Y])?$=dt[Y][se]:$=dt[Y],Re=!0):b.samples>0&&L.useMultisampledRTT(b)===!1?$=Ce.get(b).__webglMultisampledFramebuffer:Array.isArray(dt)?$=dt[se]:$=dt,F.copy(b.viewport),ne.copy(b.scissor),K=b.scissorTest}else F.copy(z).multiplyScalar(k).floor(),ne.copy(ie).multiplyScalar(k).floor(),K=Fe;if(et.bindFramebuffer(H.FRAMEBUFFER,$)&&ae&&et.drawBuffers(b,$),et.viewport(F),et.scissor(ne),et.setScissorTest(K),Re){const Ye=Ce.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ye.__webglTexture,se)}else if(Te){const Ye=Ce.get(b.texture),ct=Y||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ye.__webglTexture,se||0,ct)}P=-1},this.readRenderTargetPixels=function(b,Y,se,ae,$,Re,Te){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ke=Ke[Te]),Ke){et.bindFramebuffer(H.FRAMEBUFFER,Ke);try{const Ye=b.texture,ct=Ye.format,dt=Ye.type;if(!nt.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-ae&&se>=0&&se<=b.height-$&&H.readPixels(Y,se,ae,$,ht.convert(ct),ht.convert(dt),Re)}finally{const Ye=I!==null?Ce.get(I).__webglFramebuffer:null;et.bindFramebuffer(H.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,Y,se,ae,$,Re,Te){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ke=Ke[Te]),Ke){const Ye=b.texture,ct=Ye.format,dt=Ye.type;if(!nt.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=b.width-ae&&se>=0&&se<=b.height-$){et.bindFramebuffer(H.FRAMEBUFFER,Ke);const Ze=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ze),H.bufferData(H.PIXEL_PACK_BUFFER,Re.byteLength,H.STREAM_READ),H.readPixels(Y,se,ae,$,ht.convert(ct),ht.convert(dt),0);const yt=I!==null?Ce.get(I).__webglFramebuffer:null;et.bindFramebuffer(H.FRAMEBUFFER,yt);const Pt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await k0(H,Pt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ze),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Re),H.deleteBuffer(Ze),H.deleteSync(Pt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,Y=null,se=0){b.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1]);const ae=Math.pow(2,-se),$=Math.floor(b.image.width*ae),Re=Math.floor(b.image.height*ae),Te=Y!==null?Y.x:0,Ke=Y!==null?Y.y:0;L.setTexture2D(b,0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,Te,Ke,$,Re),et.unbindTexture()},this.copyTextureToTexture=function(b,Y,se=null,ae=null,$=0){b.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,b=arguments[1],Y=arguments[2],$=arguments[3]||0,se=null);let Re,Te,Ke,Ye,ct,dt,Ze,yt,Pt;const xt=b.isCompressedTexture?b.mipmaps[$]:b.image;se!==null?(Re=se.max.x-se.min.x,Te=se.max.y-se.min.y,Ke=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,ct=se.min.y,dt=se.isBox3?se.min.z:0):(Re=xt.width,Te=xt.height,Ke=xt.depth||1,Ye=0,ct=0,dt=0),ae!==null?(Ze=ae.x,yt=ae.y,Pt=ae.z):(Ze=0,yt=0,Pt=0);const gn=ht.convert(Y.format),pt=ht.convert(Y.type);let Qe;Y.isData3DTexture?(L.setTexture3D(Y,0),Qe=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(L.setTexture2DArray(Y,0),Qe=H.TEXTURE_2D_ARRAY):(L.setTexture2D(Y,0),Qe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);const ri=H.getParameter(H.UNPACK_ROW_LENGTH),Rt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),vn=H.getParameter(H.UNPACK_SKIP_PIXELS),si=H.getParameter(H.UNPACK_SKIP_ROWS),en=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ye),H.pixelStorei(H.UNPACK_SKIP_ROWS,ct),H.pixelStorei(H.UNPACK_SKIP_IMAGES,dt);const yi=b.isDataArrayTexture||b.isData3DTexture,Ut=Y.isDataArrayTexture||Y.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const $n=Ce.get(b),Di=Ce.get(Y),Tn=Ce.get($n.__renderTarget),Kn=Ce.get(Di.__renderTarget);et.bindFramebuffer(H.READ_FRAMEBUFFER,Tn.__webglFramebuffer),et.bindFramebuffer(H.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Pn=0;Pn<Ke;Pn++)yi&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.get(b).__webglTexture,$,dt+Pn),b.isDepthTexture?(Ut&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.get(Y).__webglTexture,$,Pt+Pn),H.blitFramebuffer(Ye,ct,Re,Te,Ze,yt,Re,Te,H.DEPTH_BUFFER_BIT,H.NEAREST)):Ut?H.copyTexSubImage3D(Qe,$,Ze,yt,Pt+Pn,Ye,ct,Re,Te):H.copyTexSubImage2D(Qe,$,Ze,yt,Pt+Pn,Ye,ct,Re,Te);et.bindFramebuffer(H.READ_FRAMEBUFFER,null),et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ut?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Qe,$,Ze,yt,Pt,Re,Te,Ke,gn,pt,xt.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(Qe,$,Ze,yt,Pt,Re,Te,Ke,gn,xt.data):H.texSubImage3D(Qe,$,Ze,yt,Pt,Re,Te,Ke,gn,pt,xt):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,$,Ze,yt,Re,Te,gn,pt,xt.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,$,Ze,yt,xt.width,xt.height,gn,xt.data):H.texSubImage2D(H.TEXTURE_2D,$,Ze,yt,Re,Te,gn,pt,xt);H.pixelStorei(H.UNPACK_ROW_LENGTH,ri),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,vn),H.pixelStorei(H.UNPACK_SKIP_ROWS,si),H.pixelStorei(H.UNPACK_SKIP_IMAGES,en),$===0&&Y.generateMipmaps&&H.generateMipmap(Qe),et.unbindTexture()},this.copyTextureToTexture3D=function(b,Y,se=null,ae=null,$=0){return b.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,b=arguments[2],Y=arguments[3],$=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,Y,se,ae,$)},this.initRenderTarget=function(b){Ce.get(b).__webglFramebuffer===void 0&&L.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?L.setTextureCube(b,0):b.isData3DTexture?L.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?L.setTexture2DArray(b,0):L.setTexture2D(b,0),et.unbindTexture()},this.resetState=function(){O=0,B=0,I=null,et.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class KE extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Jg extends so{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jl=new j,Wl=new j,og=new Bt,Xo=new Zl,Pl=new Kl,hd=new j,ag=new j;class ZE extends hn{constructor(e=new qn,t=new Jg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)jl.fromBufferAttribute(t,a-1),Wl.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=jl.distanceTo(Wl);e.setAttribute("lineDistance",new jt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pl.copy(r.boundingSphere),Pl.applyMatrix4(a),Pl.radius+=l,e.ray.intersectsSphere(Pl)===!1)return;og.copy(a).invert(),Xo.copy(e.ray).applyMatrix4(og);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,m=this.isLineSegments?2:1,g=r.index,S=r.attributes.position;if(g!==null){const M=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let w=M,x=E-1;w<x;w+=m){const v=g.getX(w),N=g.getX(w+1),D=Ll(this,e,Xo,f,v,N);D&&t.push(D)}if(this.isLineLoop){const w=g.getX(E-1),x=g.getX(M),v=Ll(this,e,Xo,f,w,x);v&&t.push(v)}}else{const M=Math.max(0,u.start),E=Math.min(S.count,u.start+u.count);for(let w=M,x=E-1;w<x;w+=m){const v=Ll(this,e,Xo,f,w,w+1);v&&t.push(v)}if(this.isLineLoop){const w=Ll(this,e,Xo,f,E-1,M);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Ll(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(jl.fromBufferAttribute(u,a),Wl.fromBufferAttribute(u,l),t.distanceSqToSegment(jl,Wl,hd,ag)>r)return;hd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(hd);if(!(f<e.near||f>e.far))return{distance:f,point:ag.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const lg=new j,cg=new j;class JE extends ZE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)lg.fromBufferAttribute(t,a),cg.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+lg.distanceTo(cg);e.setAttribute("lineDistance",new jt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,f=l-1,m;for(;d<=f;)if(a=Math.floor(d+(f-d)/2),m=r[a]-u,m<0)d=a+1;else if(m>0)f=a-1;else{f=a;break}if(a=f,r[a]===u)return a/(l-1);const g=r[a],S=r[a+1]-g,M=(u-g)/S;return(a+M)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),d=this.getPoint(l),f=t||(u.isVector2?new $e:new j);return f.copy(d).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new j,a=[],l=[],u=[],d=new j,f=new Bt;for(let M=0;M<=e;M++){const E=M/e;a[M]=this.getTangentAt(E,new j)}l[0]=new j,u[0]=new j;let m=Number.MAX_VALUE;const g=Math.abs(a[0].x),y=Math.abs(a[0].y),S=Math.abs(a[0].z);g<=m&&(m=g,r.set(1,0,0)),y<=m&&(m=y,r.set(0,1,0)),S<=m&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),u[0].crossVectors(a[0],l[0]);for(let M=1;M<=e;M++){if(l[M]=l[M-1].clone(),u[M]=u[M-1].clone(),d.crossVectors(a[M-1],a[M]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(mn(a[M-1].dot(a[M]),-1,1));l[M].applyMatrix4(f.makeRotationAxis(d,E))}u[M].crossVectors(a[M],l[M])}if(t===!0){let M=Math.acos(mn(l[0].dot(l[e]),-1,1));M/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(M=-M);for(let E=1;E<=e;E++)l[E].applyMatrix4(f.makeRotationAxis(a[E],M*E)),u[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qg extends Ji{constructor(e=0,t=0,r=1,a=1,l=0,u=Math.PI*2,d=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=f}getPoint(e,t=new $e){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(u?l=0:l=a),this.aClockwise===!0&&!u&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),y=Math.sin(this.aRotation),S=f-this.aX,M=m-this.aY;f=S*g-M*y+this.aX,m=S*y+M*g+this.aY}return r.set(f,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class QE extends Qg{constructor(e,t,r,a,l,u){super(e,t,r,r,a,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let s=0,e=0,t=0,r=0;function a(l,u,d,f){s=l,e=d,t=-3*l+3*u-2*d-f,r=2*l-2*u+d+f}return{initCatmullRom:function(l,u,d,f,m){a(u,d,m*(d-l),m*(f-u))},initNonuniformCatmullRom:function(l,u,d,f,m,g,y){let S=(u-l)/m-(d-l)/(m+g)+(d-u)/g,M=(d-u)/g-(f-u)/(g+y)+(f-d)/y;S*=g,M*=g,a(u,d,S,M)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const Dl=new j,fd=new Mh,pd=new Mh,md=new Mh;class ev extends Ji{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new j){const r=t,a=this.points,l=a.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),f=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:f===0&&d===l-1&&(d=l-2,f=1);let m,g;this.closed||d>0?m=a[(d-1)%l]:(Dl.subVectors(a[0],a[1]).add(a[0]),m=Dl);const y=a[d%l],S=a[(d+1)%l];if(this.closed||d+2<l?g=a[(d+2)%l]:(Dl.subVectors(a[l-1],a[l-2]).add(a[l-1]),g=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(y),M),w=Math.pow(y.distanceToSquared(S),M),x=Math.pow(S.distanceToSquared(g),M);w<1e-4&&(w=1),E<1e-4&&(E=w),x<1e-4&&(x=w),fd.initNonuniformCatmullRom(m.x,y.x,S.x,g.x,E,w,x),pd.initNonuniformCatmullRom(m.y,y.y,S.y,g.y,E,w,x),md.initNonuniformCatmullRom(m.z,y.z,S.z,g.z,E,w,x)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(m.x,y.x,S.x,g.x,this.tension),pd.initCatmullRom(m.y,y.y,S.y,g.y,this.tension),md.initCatmullRom(m.z,y.z,S.z,g.z,this.tension));return r.set(fd.calc(f),pd.calc(f),md.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new j().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ug(s,e,t,r,a){const l=(r-e)*.5,u=(a-t)*.5,d=s*s,f=s*d;return(2*t-2*r+l+u)*f+(-3*t+3*r-2*l-u)*d+l*s+t}function e1(s,e){const t=1-s;return t*t*e}function t1(s,e){return 2*(1-s)*s*e}function n1(s,e){return s*s*e}function Zo(s,e,t,r){return e1(s,e)+t1(s,t)+n1(s,r)}function i1(s,e){const t=1-s;return t*t*t*e}function r1(s,e){const t=1-s;return 3*t*t*s*e}function s1(s,e){return 3*(1-s)*s*s*e}function o1(s,e){return s*s*s*e}function Jo(s,e,t,r,a){return i1(s,e)+r1(s,t)+s1(s,r)+o1(s,a)}class a1 extends Ji{constructor(e=new $e,t=new $e,r=new $e,a=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new $e){const r=t,a=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(Jo(e,a.x,l.x,u.x,d.x),Jo(e,a.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l1 extends Ji{constructor(e=new j,t=new j,r=new j,a=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new j){const r=t,a=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(Jo(e,a.x,l.x,u.x,d.x),Jo(e,a.y,l.y,u.y,d.y),Jo(e,a.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class c1 extends Ji{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class u1 extends Ji{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d1 extends Ji{constructor(e=new $e,t=new $e,r=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new $e){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(Zo(e,a.x,l.x,u.x),Zo(e,a.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tv extends Ji{constructor(e=new j,t=new j,r=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new j){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(Zo(e,a.x,l.x,u.x),Zo(e,a.y,l.y,u.y),Zo(e,a.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h1 extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){const r=t,a=this.points,l=(a.length-1)*e,u=Math.floor(l),d=l-u,f=a[u===0?u:u-1],m=a[u],g=a[u>a.length-2?a.length-1:u+1],y=a[u>a.length-3?a.length-1:u+2];return r.set(ug(d,f.x,m.x,g.x,y.x),ug(d,f.y,m.y,g.y,y.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new $e().fromArray(a))}return this}}var f1=Object.freeze({__proto__:null,ArcCurve:QE,CatmullRomCurve3:ev,CubicBezierCurve:a1,CubicBezierCurve3:l1,EllipseCurve:Qg,LineCurve:c1,LineCurve3:u1,QuadraticBezierCurve:d1,QuadraticBezierCurve3:tv,SplineCurve:h1});class Eh extends qn{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const m=this;a=Math.floor(a),l=Math.floor(l);const g=[],y=[],S=[],M=[];let E=0;const w=[],x=r/2;let v=0;N(),u===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new jt(y,3)),this.setAttribute("normal",new jt(S,3)),this.setAttribute("uv",new jt(M,2));function N(){const R=new j,q=new j;let O=0;const B=(t-e)/r;for(let I=0;I<=l;I++){const P=[],C=I/l,F=C*(t-e)+e;for(let ne=0;ne<=a;ne++){const K=ne/a,oe=K*f+d,he=Math.sin(oe),te=Math.cos(oe);q.x=F*he,q.y=-C*r+x,q.z=F*te,y.push(q.x,q.y,q.z),R.set(he,B,te).normalize(),S.push(R.x,R.y,R.z),M.push(K,1-C),P.push(E++)}w.push(P)}for(let I=0;I<a;I++)for(let P=0;P<l;P++){const C=w[P][I],F=w[P+1][I],ne=w[P+1][I+1],K=w[P][I+1];(e>0||P!==0)&&(g.push(C,F,K),O+=3),(t>0||P!==l-1)&&(g.push(F,ne,K),O+=3)}m.addGroup(v,O,0),v+=O}function D(R){const q=E,O=new $e,B=new j;let I=0;const P=R===!0?e:t,C=R===!0?1:-1;for(let ne=1;ne<=a;ne++)y.push(0,x*C,0),S.push(0,C,0),M.push(.5,.5),E++;const F=E;for(let ne=0;ne<=a;ne++){const oe=ne/a*f+d,he=Math.cos(oe),te=Math.sin(oe);B.x=P*te,B.y=x*C,B.z=P*he,y.push(B.x,B.y,B.z),S.push(0,C,0),O.x=he*.5+.5,O.y=te*.5*C+.5,M.push(O.x,O.y),E++}for(let ne=0;ne<a;ne++){const K=q+ne,oe=F+ne;R===!0?g.push(oe,oe+1,K):g.push(oe+1,oe,K),I+=3}m.addGroup(v,I,R===!0?1:2),v+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wh extends qn{constructor(e=.5,t=1,r=32,a=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:u},r=Math.max(3,r),a=Math.max(1,a);const d=[],f=[],m=[],g=[];let y=e;const S=(t-e)/a,M=new j,E=new $e;for(let w=0;w<=a;w++){for(let x=0;x<=r;x++){const v=l+x/r*u;M.x=y*Math.cos(v),M.y=y*Math.sin(v),f.push(M.x,M.y,M.z),m.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,g.push(E.x,E.y)}y+=S}for(let w=0;w<a;w++){const x=w*(r+1);for(let v=0;v<r;v++){const N=v+x,D=N,R=N+r+1,q=N+r+2,O=N+1;d.push(D,R,O),d.push(R,q,O)}}this.setIndex(d),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Th extends qn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let m=0;const g=[],y=new j,S=new j,M=[],E=[],w=[],x=[];for(let v=0;v<=r;v++){const N=[],D=v/r;let R=0;v===0&&u===0?R=.5/t:v===r&&f===Math.PI&&(R=-.5/t);for(let q=0;q<=t;q++){const O=q/t;y.x=-e*Math.cos(a+O*l)*Math.sin(u+D*d),y.y=e*Math.cos(u+D*d),y.z=e*Math.sin(a+O*l)*Math.sin(u+D*d),E.push(y.x,y.y,y.z),S.copy(y).normalize(),w.push(S.x,S.y,S.z),x.push(O+R,1-D),N.push(m++)}g.push(N)}for(let v=0;v<r;v++)for(let N=0;N<t;N++){const D=g[v][N+1],R=g[v][N],q=g[v+1][N],O=g[v+1][N+1];(v!==0||u>0)&&M.push(D,R,O),(v!==r-1||f<Math.PI)&&M.push(R,q,O)}this.setIndex(M),this.setAttribute("position",new jt(E,3)),this.setAttribute("normal",new jt(w,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xl extends qn{constructor(e=new tv(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const d=new j,f=new j,m=new $e;let g=new j;const y=[],S=[],M=[],E=[];w(),this.setIndex(E),this.setAttribute("position",new jt(y,3)),this.setAttribute("normal",new jt(S,3)),this.setAttribute("uv",new jt(M,2));function w(){for(let D=0;D<t;D++)x(D);x(l===!1?t:0),N(),v()}function x(D){g=e.getPointAt(D/t,g);const R=u.normals[D],q=u.binormals[D];for(let O=0;O<=a;O++){const B=O/a*Math.PI*2,I=Math.sin(B),P=-Math.cos(B);f.x=P*R.x+I*q.x,f.y=P*R.y+I*q.y,f.z=P*R.z+I*q.z,f.normalize(),S.push(f.x,f.y,f.z),d.x=g.x+r*f.x,d.y=g.y+r*f.y,d.z=g.z+r*f.z,y.push(d.x,d.y,d.z)}}function v(){for(let D=1;D<=t;D++)for(let R=1;R<=a;R++){const q=(a+1)*(D-1)+(R-1),O=(a+1)*D+(R-1),B=(a+1)*D+R,I=(a+1)*(D-1)+R;E.push(q,O,I),E.push(O,B,I)}}function N(){for(let D=0;D<=t;D++)for(let R=0;R<=a;R++)m.x=D/t,m.y=R/a,M.push(m.x,m.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xl(new f1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class p1 extends so{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ig,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nv extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class m1 extends nv{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gd=new Bt,dg=new j,hg=new j;class g1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xh,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;dg.setFromMatrixPosition(e.matrixWorld),t.position.copy(dg),hg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hg),t.updateMatrixWorld(),gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class v1 extends g1{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _1 extends nv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new v1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const fg=new Bt;class x1{constructor(e,t,r=0,a=1/0){this.ray=new Zl(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new _h,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fg),this}intersectObject(e,t=!0,r=[]){return ah(e,this,r,t),r.sort(pg),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)ah(e[a],this,r,t);return r.sort(pg),r}}function pg(s,e){return s.distance-e.distance}function ah(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)ah(l[u],e,t,!0)}}class mg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(mn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class y1 extends JE{constructor(e=10,t=10,r=4473924,a=8947848){r=new St(r),a=new St(a);const l=t/2,u=e/t,d=e/2,f=[],m=[];for(let S=0,M=0,E=-d;S<=t;S++,E+=u){f.push(-d,0,E,d,0,E),f.push(E,0,-d,E,0,d);const w=S===l?r:a;w.toArray(m,M),M+=3,w.toArray(m,M),M+=3,w.toArray(m,M),M+=3,w.toArray(m,M),M+=3}const g=new qn;g.setAttribute("position",new jt(f,3)),g.setAttribute("color",new jt(m,3));const y=new Jg({vertexColors:!0,toneMapped:!1});super(g,y),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class S1 extends os{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dh);const gg={type:"change"},Ah={type:"start"},iv={type:"end"},Nl=new Zl,vg=new Ar,M1=Math.cos(70*O0.DEG2RAD),rn=new j,kn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vd=1e-6;class E1 extends S1{constructor(e,t=null){super(e,t),this.state=It.NONE,this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qs.ROTATE,MIDDLE:qs.DOLLY,RIGHT:qs.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new ss,this._lastTargetPosition=new j,this._quat=new ss().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mg,this._sphericalDelta=new mg,this._scale=1,this._panOffset=new j,this._rotateStart=new $e,this._rotateEnd=new $e,this._rotateDelta=new $e,this._panStart=new $e,this._panEnd=new $e,this._panDelta=new $e,this._dollyStart=new $e,this._dollyEnd=new $e,this._dollyDelta=new $e,this._dollyDirection=new j,this._mouse=new $e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=w1.bind(this),this._onPointerUp=A1.bind(this),this._onContextMenu=N1.bind(this),this._onMouseWheel=b1.bind(this),this._onKeyDown=P1.bind(this),this._onTouchStart=L1.bind(this),this._onTouchMove=D1.bind(this),this._onMouseDown=C1.bind(this),this._onMouseMove=R1.bind(this),this._interceptControlDown=I1.bind(this),this._interceptControlUp=U1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gg),this.update(),this.state=It.NONE}update(e=null){const t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=kn:r>Math.PI&&(r-=kn),a<-Math.PI?a+=kn:a>Math.PI&&(a-=kn),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=rn.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new j(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const m=new j(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Nl.origin.copy(this.object.position),Nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nl.direction))<M1?this.object.lookAt(this.target):(vg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nl.intersectPlane(vg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>vd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vd||this._lastTargetPosition.distanceToSquared(this.target)>vd?(this.dispatchEvent(gg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kn/60*this.autoRotateSpeed*e:kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;rn.copy(a).sub(this.target);let l=rn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new $e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function w1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function T1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function A1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(iv),this.state=It.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function C1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case qs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case qs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Ah)}function R1(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function b1(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(Ah),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(iv))}function P1(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function L1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Ah)}function D1(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function N1(s){this.enabled!==!1&&s.preventDefault()}function I1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const O1={supplier:11064992,buyer:13941880,processor:7525562,laboratory:10663385,warehouse:11641787,carrier:11779269},F1=s=>O1[s.kind]||9092273;function _d({network:s,select:e,selected:t,focus:r=!1,flat:a=!1}){const l=it.useRef(null),u=it.useRef(e);u.current=e;const[d,f]=it.useState(!1),[m,g]=it.useState([]),y=s.nodes,S=s.edges;it.useEffect(()=>{if(a||d||!l.current||!y.length)return;const E=l.current;let w;try{w=new $E({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{f(!0);return}const x=new KE,v=new yh(-10,10,8,-8,.05,110),N=new E1(v,w.domElement);N.enablePan=!0,N.enableDamping=!0,N.maxPolarAngle=Math.PI*.46,N.minZoom=.65,N.maxZoom=3,w.setPixelRatio(Math.min(window.devicePixelRatio,1.7)),w.setClearColor(1187870,1),w.outputColorSpace=Yn,w.domElement.setAttribute("aria-label","3D industrial network"),E.appendChild(w.domElement);const D=new m1(14808806,6848116,2.2);x.add(D);const R=new _1(16773593,2.6);R.position.set(-6,12,5),x.add(R);const q=[],O=[],B=new Map;function I(me,Ne=0){let Ie=me+"/"+Ne,rt=B.get(Ie);return rt||(rt=new p1({color:me,roughness:.79,metalness:.14,emissive:Ne,emissiveIntensity:.55}),B.set(Ie,rt),O.push(rt)),rt}function P(me,Ne,Ie,rt=0,H=0,wt=0){q.push(Ne);let tt=new Ci(Ne,Ie);return tt.position.set(rt,H,wt),me.add(tt),tt}function C(me,Ne,Ie,rt,H,wt,tt,nt){return P(me,new oo(Ne,Ie,rt),I(H),wt,tt,nt)}function F(me,Ne,Ie,rt,H,wt,tt,nt){return P(me,new Eh(Ne,Ie,rt,12),I(H),wt,tt,nt)}const ne=C(x,22,.19,17,1780776,0,-.25,0);ne.rotation.y=0;const K=new y1(28,42,3952968,3097404);K.position.y=-.14,x.add(K);const oe=[],he=new Map;y.forEach((me,Ne)=>{var et,Mt;const Ie=((et=me.data)==null?void 0:et.x)??(Ne%3-1)*3,rt=((Mt=me.data)==null?void 0:Mt.z)??(Math.floor(Ne/3)-1)*3;he.set(me.id,new j(Ie,0,rt));const H=new $o;H.position.set(Ie,0,rt),H.userData.site=me.id,x.add(H),oe.push(H),C(H,2.7,.19,1.9,3491904,0,0,0),C(H,2.48,.035,1.68,6322027,0,.1,0);const wt=F1(me),tt=7902603,nt=me.kind==="buyer"?12232833:10530461;if(me.kind==="laboratory"){C(H,1.4,.76,.86,11649228,0,.51,0),C(H,.92,.26,.55,8230304,-.1,.99,0);for(let Ce=0;Ce<6;Ce++)C(H,.112,.31,.02,3690332,-.51+Ce*.19,.55,.438)}else if(me.kind==="carrier"){C(H,1.6,.45,.58,tt,0,.34,-.37);for(let Ce=0;Ce<3;Ce++)C(H,.64,.25,.25,11057843,-.79+Ce*.75,.25,.34),C(H,.17,.21,.25,wt,-.37+Ce*.75,.22,.34)}else if(me.kind==="processor"){for(let Ce=0;Ce<3;Ce++)F(H,.26,.3,.92,10664624,-.79+Ce*.59,.57,-.21),F(H,.24,.26,.14,wt,-.79+Ce*.59,1.1,-.21);C(H,1.66,.34,.54,tt,0,.29,.45);for(let Ce=0;Ce<3;Ce++)C(H,.055,.24,.55,12893063,-.78+Ce*.6,.6,.11)}else{C(H,1.72,.59,.83,nt,-.12,.43,-.07);for(let Ce=0;Ce<4;Ce++){let L=C(H,.45,.12,.94,tt,-.74+Ce*.42,.79,-.07);L.rotation.z=.15}for(let Ce=0;Ce<7;Ce++)C(H,.11,.18,.025,3691339,-.78+Ce*.22,.5,.35);F(H,.085,.13,1.21,10989728,.92,.73,-.48),F(H,.092,.094,.12,wt,.92,1.27,-.48),F(H,.19,.2,.49,wt,.81,.38,.4)}if(me.id===t){const Ce=P(H,new wh(1.52,1.58,60),I(9428152,6068341),0,.14,0);Ce.rotation.x=-Math.PI/2}});const te=[];for(const me of S){const Ne=he.get(me.source),Ie=he.get(me.target);if(!Ne||!Ie)continue;const rt=.135,H=Ne.clone().setY(rt),wt=Ie.clone().setY(rt),tt=new j((Ne.x+Ie.x)*.5,rt,(Ne.z+Ie.z)*.5),nt=new ev([H,new j((H.x+tt.x)/2,rt,H.z),tt,new j((wt.x+tt.x)/2,rt,wt.z),wt]);P(x,new Xl(nt,40,.095,5,!1),I(5203803)),P(x,new Xl(nt,40,me.tonnes?Math.min(.09,.028+me.tonnes*.006):.026,5,!1),I(me.kind==="assay"?10663632:8637342,6388315)),te.push({curve:nt,marker:P(x,new Th(.09,8,6),I(14675133,9222272))})}const ce=r&&t&&he.has(t)?he.get(t).clone():new j(0,0,0);N.target.copy(ce),v.position.copy(ce).add(new j(12,12,17)),v.zoom=r?2.05:1.03,v.updateProjectionMatrix(),N.update();let k=!1,ue=0,le=0;const z=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function ie(){const me=E.clientWidth,Ne=E.clientHeight;if(!me||!Ne)return;w.setSize(me,Ne,!1);const Ie=6.4;v.left=-Ie*me/Ne,v.right=Ie*me/Ne,v.top=Ie,v.bottom=-Ie,v.updateProjectionMatrix()}const Fe=new ResizeObserver(ie);Fe.observe(E),ie();const ee=new x1;let pe=[0,0];function we(me){pe=[me.clientX,me.clientY]}function xe(me){var rt;if(Math.hypot(me.clientX-pe[0],me.clientY-pe[1])>5)return;const Ne=w.domElement.getBoundingClientRect();ee.setFromCamera(new $e((me.clientX-Ne.left)/Ne.width*2-1,1-(me.clientY-Ne.top)/Ne.height*2),v);let Ie=(rt=ee.intersectObjects(oe,!0)[0])==null?void 0:rt.object;for(;Ie&&!Ie.userData.site;)Ie=Ie.parent??void 0;Ie&&u.current(Ie.userData.site)}const Pe=me=>{me.preventDefault(),f(!0)};w.domElement.addEventListener("webglcontextlost",Pe),w.domElement.addEventListener("pointerdown",we),w.domElement.addEventListener("pointerup",xe);function De(me){k||(ue=requestAnimationFrame(De),N.update(),te.forEach((Ne,Ie)=>Ne.marker.position.copy(Ne.curve.getPointAt(((z?0:me*9e-5)+Ie*.21)%1)).y+=.07),w.render(x,v),me-le>90&&(le=me,g(y.map(Ne=>{const Ie=he.get(Ne.id).clone();return Ie.y=1.6,Ie.project(v),{id:Ne.id,name:Ne.name,x:(Ie.x+1)*50,y:(1-Ie.y)*50}}).filter(Ne=>Ne.x>4&&Ne.x<96&&Ne.y>5&&Ne.y<90))))}return De(0),()=>{k=!0,cancelAnimationFrame(ue),Fe.disconnect(),w.domElement.removeEventListener("webglcontextlost",Pe),w.domElement.removeEventListener("pointerdown",we),w.domElement.removeEventListener("pointerup",xe),N.dispose(),q.forEach(me=>me.dispose()),O.forEach(me=>me.dispose()),K.geometry.dispose(),K.material.dispose(),w.dispose(),w.domElement.remove()}},[s,t,r,a,d]);const M=(E,w)=>{var x,v;return[65+((((x=E.data)==null?void 0:x.x)??w%3*2)+5)*42,48+((((v=E.data)==null?void 0:v.z)??Math.floor(w/3)*2)+5)*28]};return a||d?_.jsx("div",{className:"scene flat",children:_.jsxs("svg",{viewBox:"0 0 580 365","aria-label":"2D network map",children:[S.map((E,w)=>{const x=y.findIndex(O=>O.id===E.source),v=y.findIndex(O=>O.id===E.target);if(x<0||v<0)return null;const[N,D]=M(y[x],x),[R,q]=M(y[v],v);return _.jsx("path",{d:`M${N} ${D} Q${N} ${q} ${R} ${q}`,fill:"none",stroke:"#76aa8c",strokeWidth:"2",strokeDasharray:"6 4"},w)}),y.map((E,w)=>{const[x,v]=M(E,w);return _.jsxs("g",{role:"button",tabIndex:0,"aria-label":E.name,onKeyDown:N=>N.key==="Enter"&&e(E.id),onClick:()=>e(E.id),children:[_.jsx("path",{d:`M${x} ${v-16} l23 12 v12 l-23 12 -23 -12 v-12z`,fill:t===E.id?"#9ccbad":"#3c6052",stroke:"#a0b5a6"}),_.jsx("text",{x,y:v+37,textAnchor:"middle",children:E.name})]},E.id)})]})}):_.jsx("div",{className:"scene",ref:l,children:m.map(E=>_.jsx("button",{type:"button",className:"maplabel "+(E.id===t?"chosen":""),style:{left:E.x+"%",top:E.y+"%"},onClick:()=>e(E.id),children:E.name},E.id))})}function qt(s,e=0){const[t,r]=it.useState(),[a,l]=it.useState(""),u=it.useRef("");return it.useEffect(()=>{let d=!0;return u.current!==s&&(r(void 0),u.current=s),l(""),s&&Jt(s).then(f=>{d&&r(f)}).catch(f=>{d&&l(String(f.message))}),()=>{d=!1}},[s,e]),[t,a]}function k1({arch:s}){var B;const[e,t]=it.useState("X1"),[r,a]=it.useState("H02"),[l,u]=it.useState(1),[d,f]=it.useState(""),[m,g]=it.useState([0,0]),y=it.useRef(null),[S,M]=qt("/workflows/"+e),E=S==null?void 0:S.workflow,w=E?Object.values(E.nodes):[],x=(E==null?void 0:E.edges)||[],v=w.find(I=>I.id===r)||w[0],N=4,D=780,R=Math.max(245,Math.ceil(w.length/N)*83+55);function q(I){return[92+I%N*192,43+Math.floor(I/N)*84]}function O(I){t(I),f(""),a(""),u(1),g([0,0])}return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"toolbar",children:[_.jsxs("label",{children:["Architecture map"," ",_.jsx("select",{value:e,onChange:I=>O(I.target.value),children:s.maps.map(I=>_.jsxs("option",{value:I.workflow_id,children:[I.workflow_id," · ",I.title]},I.workflow_id))})]}),_.jsxs("label",{children:["Find component"," ",_.jsx("input",{value:d,onChange:I=>f(I.target.value),placeholder:"ID or component name"})]})]}),M&&_.jsx("p",{children:M}),_.jsxs("div",{className:"two",children:[_.jsxs(at,{title:(E==null?void 0:E.title)||"Loading map",tools:_.jsxs("div",{className:"seg",children:[_.jsx("button",{onClick:()=>u(Math.max(.65,l-.15)),children:"−"}),_.jsx("button",{onClick:()=>{u(1),g([0,0])},children:"Fit"}),_.jsx("button",{onClick:()=>u(Math.min(2.3,l+.15)),children:"+"})]}),children:[_.jsxs("svg",{className:"archgraph",viewBox:`0 0 ${D} ${R}`,onPointerDown:I=>{I.target.tagName==="svg"&&(y.current=[I.clientX,I.clientY,...m],I.currentTarget.setPointerCapture(I.pointerId))},onPointerMove:I=>{if(y.current){let P=D/I.currentTarget.clientWidth;g([y.current[2]+(I.clientX-y.current[0])*P,y.current[3]+(I.clientY-y.current[1])*P])}},onPointerUp:()=>y.current=null,children:[_.jsx("defs",{children:_.jsx("marker",{id:"ar",markerWidth:"6",markerHeight:"6",refX:"5",refY:"3",orient:"auto",children:_.jsx("path",{d:"M0 0 L6 3 L0 6",fill:"none",stroke:"#789d8c"})})}),_.jsxs("g",{transform:`translate(${m[0]} ${m[1]}) scale(${l})`,children:[x.map((I,P)=>{const C=w.findIndex(z=>z.id===I.from),F=w.findIndex(z=>z.id===I.to);if(C<0||F<0)return null;let[ne,K]=q(C),[oe,he]=q(F);const te=K!==he;let ce=ne+(te?0:oe>ne?67:-67),k=K+(te?22:0),ue=oe+(te?0:oe>ne?-68:68),le=he+(te?-22:0);return _.jsx("path",{d:`M${ce},${k} C${ce+(te?0:25)},${k+27} ${ue-(te?0:25)},${le-27} ${ue},${le}`,fill:"none",stroke:I.to===r||I.from===r?"#a7d6ab":"#3b564c",markerEnd:"url(#ar)",strokeWidth:I.to===r||I.from===r?2:1,children:_.jsxs("title",{children:[I.from," → ",I.to," · ",I.contract]})},P)}),w.map((I,P)=>{const[C,F]=q(P),ne=(I.name+I.id).toLowerCase().includes(d.toLowerCase());return _.jsxs("g",{role:"button",tabIndex:0,onClick:()=>a(I.id),onKeyDown:K=>K.key==="Enter"&&a(I.id),opacity:ne?1:.22,transform:`translate(${C} ${F})`,children:[_.jsx("title",{children:I.name}),_.jsx("rect",{x:"-66",y:"-20",width:"132",height:"40",rx:"5",fill:I.id===r?"#314f42":"#1b2925",stroke:I.id===r?"#a4cf9c":"#52675b"}),_.jsx("text",{y:"-4",textAnchor:"middle",fill:"#b7dbae",children:I.id}),_.jsx("text",{y:"11",textAnchor:"middle",fontSize:"8",fill:"#d6ded7",children:I.name.slice(0,24)})]},I.id)})]})]}),_.jsxs("div",{className:"cardfoot",children:[w.length," components · ",x.length," directed connections"]})]}),_.jsx(at,{title:"Component inspector",children:v&&_.jsxs("div",{className:"detail",children:[_.jsx("span",{className:"mono accent",children:v.id}),_.jsx("h3",{children:v.name}),_.jsx(Zt,{v:((B=s.components.find(I=>I.id===v.id))==null?void 0:B.status)||"overview"}),_.jsx("p",{children:v.purpose}),_.jsx("small",{children:"Output contract"}),_.jsx("b",{children:v.contract||"Overview"}),_.jsx("small",{children:"Connected ports"}),x.filter(I=>[I.from,I.to].includes(v.id)).map((I,P)=>_.jsxs("div",{className:"line",children:[I.from," → ",I.to,_.jsx("em",{children:I.contract})]},P))]})})]}),_.jsx(at,{title:"Component directory",children:_.jsx(sn,{heads:["ID","Component","Kind","Readiness","Preferred map"],rows:s.components.filter(I=>(I.id+I.name).toLowerCase().includes(d.toLowerCase())).map(I=>[I.id,_.jsx("button",{className:"link",onClick:()=>{O(I.map),a(I.id)},children:I.name}),I.kind,_.jsx(Zt,{v:I.status}),I.map])})}),_.jsx(at,{title:"Directed connections",children:_.jsx(sn,{heads:["From","To","Contract"],rows:s.edges.map(I=>[I.from,I.to,I.contract])})})]})}function z1({arch:s}){const[e,t]=it.useState(""),[r,a]=it.useState("DecisionCertificate"),[l]=qt("/contracts/"+r);return _.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Schema definitions",children:_.jsxs("div",{className:"pad",children:[_.jsx("input",{placeholder:"Search 175 definitions",value:e,onChange:u=>t(u.target.value)}),_.jsx("div",{className:"chips",children:s.contracts.filter(u=>u.toLowerCase().includes(e.toLowerCase())).map(u=>_.jsx("button",{className:u===r?"on":"",onClick:()=>a(u),children:u},u))})]})}),_.jsx(at,{title:r,children:_.jsx(Yl,{v:l})})]})}function B1({arch:s,rev:e,act:t,role:r}){const[a,l]=it.useState("I1"),[u,d]=it.useState("sample"),[f,m]=it.useState(""),[g,y]=it.useState("{}"),[S,M]=it.useState(),[E]=qt("/workflow-history",e),[w]=qt("/workflows/"+a);return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Workflow execution",children:_.jsxs("form",{onSubmit:x=>{x.preventDefault(),t(async()=>{let v=await yg("workflow",u==="sample"?{sample:!0}:{selection:f.trim()?f.split(",").map(N=>N.trim()):null,bindings:JSON.parse(g)},a);M(v)},"Execution recorded")},children:[_.jsxs("label",{children:["Workflow",_.jsx("select",{value:a,onChange:x=>{l(x.target.value),x.target.value!=="I1"&&d("map")},children:s.maps.map(x=>_.jsxs("option",{value:x.workflow_id,children:[x.workflow_id," · ",x.title]},x.workflow_id))})]}),_.jsxs("label",{children:["Execution mode",_.jsxs("select",{value:u,onChange:x=>d(x.target.value),children:[a==="I1"&&_.jsx("option",{value:"sample",children:"Replay one scale observation"}),_.jsx("option",{value:"map",children:"Map or selected components"})]})]}),u==="map"&&_.jsxs(_.Fragment,{children:[_.jsxs("label",{children:["Selected component IDs",_.jsx("input",{value:f,onChange:x=>m(x.target.value),placeholder:"All map components"})]}),_.jsxs("label",{children:["Boundary inputs (JSON)",_.jsx("textarea",{value:g,onChange:x=>y(x.target.value)})]})]}),_.jsx("button",{className:"primary",disabled:!["planner","engineer","steward"].includes(r),children:"Execute workflow"})]})}),_.jsx(at,{title:"Execution trace",children:S?_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"pad",children:[_.jsx(Zt,{v:S.status}),_.jsx("p",{children:S.reason})]}),_.jsx(sn,{heads:["Node","Contract","Evidence digest"],rows:S.trace.map(x=>[x.node,x.contract,x.hash.slice(0,14)])})]}):_.jsxs("div",{className:"detail",children:[_.jsx("small",{children:"Full map readiness"}),_.jsx("p",{children:w!=null&&w.plan.ready?"Ready when boundary inputs are supplied.":"Select a configured branch or inspect unresolved dependencies."}),w==null?void 0:w.plan.blockers.map(x=>_.jsxs("div",{className:"line",children:[x.node,_.jsx(Zt,{v:x.reason})]},x.node))]})})]}),_.jsx(at,{title:"Persistent executions",children:_.jsx(sn,{heads:["Workflow","Status","Site","Recorded (UTC)"],rows:(E||[]).map(x=>[x.workflow,_.jsx(Zt,{v:x.status}),x.site,x.created.slice(0,19)])})})]})}function H1({role:s,act:e}){const[t,r]=it.useState("H02"),[a]=qt("/solvers/"+t),[l,u]=it.useState(""),[d,f]=it.useState();return it.useEffect(()=>{u(a?JSON.stringify(a.example,null,2):""),f(void 0)},[a]),_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"seg wide",children:Object.entries({H02:"Allocation · MILP",H03:"Scheduling · CP-SAT",H04:"Routing · VRPTW",H06:"Min-cost flow"}).map(([m,g])=>_.jsxs("button",{className:m===t?"on":"",onClick:()=>r(m),children:[m," · ",g]},m))}),_.jsxs("div",{className:"two",children:[_.jsx(at,{title:(a==null?void 0:a.config.name)||"Solver input",children:_.jsxs("form",{onSubmit:m=>{m.preventDefault(),e(async()=>f(await Jt("/solvers/"+t,"POST",JSON.parse(l))),"Solver returned")},children:[_.jsxs("label",{children:["OptimizationInput",_.jsx("textarea",{className:"jsoninput",value:l,onChange:m=>u(m.target.value)})]}),_.jsx("button",{className:"primary",disabled:!["planner","engineer"].includes(s),children:"Run solver"})]})}),_.jsx(at,{title:"Native solver result",children:d?_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"pad",children:[_.jsx(Zt,{v:d.status}),_.jsxs("p",{children:["Objective ",Et(d.objective)," · Bound ",Et(d.best_bound)," · Gap ",Et(d.relative_gap)]})]}),_.jsx(Yl,{v:d})]}):_.jsx("p",{className:"empty",children:"Run the reference instance or edit its constraints."})})]})]})}function V1({rev:s,role:e,act:t}){const[r]=qt("/models",s),[a,l]=it.useState("I06"),u=r==null?void 0:r.find(d=>d.id===a);return _.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Local model slots",children:_.jsx(sn,{heads:["Slot","Model task","State"],rows:(r||[]).map(d=>[d.id,_.jsx("button",{className:"link",onClick:()=>l(d.id),children:d.name}),_.jsx(Zt,{v:d.status})])})}),_.jsx(at,{title:(u==null?void 0:u.name)||"Binding details",children:u&&_.jsxs("div",{className:"detail",children:[_.jsxs("small",{children:["Slot ",u.id]}),_.jsx("h3",{children:u.config.architecture_pattern}),_.jsxs("p",{children:[u.task," · ",u.config.runtime.device," · local execution"]}),u.id==="I06"&&["engineer","planner"].includes(e)&&_.jsx("button",{onClick:()=>t(()=>Jt("/models/evaluate","POST",{sample:!0}),"Synthetic challenger evaluated"),children:"Evaluate synthetic baseline"}),u.releases.map(d=>_.jsxs("div",{className:"release",children:[_.jsx(Zt,{v:d.state}),_.jsxs("p",{children:[d.data.data_class," · ",d.data.count," observations · holdout MAE ",Et(d.data.evaluation.mae)]}),_.jsxs("small",{children:["SHA-256 ",d.data.sha256.slice(0,18),"…"]}),["engineer","approver"].includes(e)&&_.jsx("button",{onClick:()=>t(()=>Jt("/models/"+d.id+"/release","POST",{action:d.state==="active"?"retire":d.state==="retired"?"rollback":"promote"}),"Release updated"),children:d.state==="active"?"Retire":d.state==="retired"?"Restore release":"Promote release"})]},d.id)),_.jsxs("details",{children:[_.jsx("summary",{children:"Binding configuration"}),_.jsx(Yl,{v:u.config})]})]})})]})}function G1({sites:s,rev:e,act:t,review:r=!1,lots:a,role:l}){var M;const u=s.filter(E=>E.owned),[d,f]=it.useState(""),[m,g]=it.useState();let y=d||((M=u[0])==null?void 0:M.id)||"";const[S]=qt(y?"/evidence/"+y:"",e);return y?_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"toolbar",children:_.jsxs("label",{children:["Factory",_.jsx("select",{value:y,onChange:E=>f(E.target.value),children:u.map(E=>_.jsx("option",{value:E.id,children:E.name},E.id))})]})}),!r&&_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Structured or document import",children:_.jsxs("form",{onSubmit:E=>{E.preventDefault(),m&&t(async()=>{const w=new FormData;return w.append("file",m),Jt("/evidence/"+y+"/upload","POST",w)},"Import recorded")},children:[_.jsxs("label",{children:["CSV, XLSX or PDF",_.jsx("input",{type:"file",accept:".csv,.xlsx,.pdf",onChange:E=>{var w;return g((w=E.target.files)==null?void 0:w[0])}})]}),_.jsx("small",{children:"Table headers: lot, attribute, value, unit, observed_at."}),_.jsx("button",{disabled:!m,children:"Import evidence"})]})}),_.jsx(at,{title:"Manual observation",children:_.jsxs("form",{onSubmit:E=>{E.preventDefault();const w=new FormData(E.currentTarget);t(()=>Jt("/evidence/"+y+"/manual","POST",{lot:w.get("lot"),attribute:"mass",value:Number(w.get("value")),unit:"kg",observed_at:String(w.get("observed_at"))}),"Observation recorded")},children:[_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Lot",_.jsx("input",{required:!0,name:"lot",defaultValue:"A"})]}),_.jsxs("label",{children:["Mass (kg)",_.jsx("input",{required:!0,type:"number",step:"any",name:"value",defaultValue:"6000"})]})]}),_.jsxs("label",{children:["Observed at (ISO time)",_.jsx("input",{name:"observed_at",required:!0,defaultValue:"2026-12-09T06:00:00Z"})]}),_.jsx("button",{children:"Record measurement"})]})})]}),_.jsx(at,{title:r?"Measurements requiring review":"Source ledger",children:_.jsx(sn,{heads:["Source","Lot or page","Verdict","Evidence digest","Passport action"],rows:(S||[]).filter(E=>!r||E.data.verdict!=="pass").map(E=>{var w;return[E.kind,((w=E.data.record)==null?void 0:w.lot_id)||E.data.page||"Unresolved",_.jsx(Zt,{v:E.data.verdict||"review"}),E.digest.slice(0,15),l==="steward"&&E.data.verdict==="pass"?_.jsx("button",{onClick:()=>t(()=>{var x;return Jt("/evidence/"+y+"/"+E.id+"/apply","POST",{version:(x=a.find(v=>v.id===E.data.record.lot_id))==null?void 0:x.version})},"Verified evidence applied to passport"),children:"Apply to lot"}):"—"]})})})]}):_.jsx(at,{title:"Factory workspace",children:_.jsx("p",{className:"empty",children:"Sign in as a factory steward or engineer to access private observations."})})}function j1({rev:s,sites:e,lots:t,role:r,act:a}){const[l]=qt("/listings",s),[u]=qt("/opportunities",s),[d,f]=it.useState("offer"),m=e.filter(g=>g.owned);return _.jsxs(_.Fragment,{children:[_.jsx(at,{title:"Eligible offer and demand pairs",children:_.jsx(sn,{heads:["Offer","Demand","Material","Direct capacity","Quality gate"],rows:(u||[]).map(g=>[g.offer,g.demand,g.material,Et(g.max_direct_t)+" t",_.jsx(Zt,{v:g.gate})])})}),_.jsx(at,{title:"Supply and demand book",children:_.jsx(sn,{heads:["Listing","Site","Side","Material","Tonnes","Grant","Action"],rows:(l||[]).map(g=>[g.id,g.site,g.side,g.material,Et(g.quantity_t),_.jsx(Zt,{v:g.shared?"published":"private"}),g.owned&&r==="steward"?_.jsx("button",{onClick:()=>a(()=>Jt("/listings/"+g.id+"/grant","PUT",{version:g.version,active:!g.shared}),"Listing grant updated"),children:g.shared?"Withdraw":"Publish"}):"Owner only"])})}),r==="steward"&&m.length>0&&_.jsx(at,{title:"Register private listing",children:_.jsxs("form",{onSubmit:g=>{g.preventDefault();const y=new FormData(g.currentTarget);a(()=>Jt("/listings","POST",{site:y.get("site"),side:d,lot:d==="offer"?y.get("lot"):null,material:y.get("material"),quantity_t:Number(y.get("quantity")),min_cotton:y.get("min_cotton")===""?null:Number(y.get("min_cotton")),expires:y.get("expiry")}),"Private listing registered")},children:[_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Side",_.jsxs("select",{value:d,onChange:g=>f(g.target.value),children:[_.jsx("option",{children:"offer"}),_.jsx("option",{children:"demand"})]})]}),_.jsxs("label",{children:["Site",_.jsx("select",{name:"site",children:m.map(g=>_.jsx("option",{value:g.id,children:g.name},g.id))})]}),d==="offer"&&_.jsxs("label",{children:["Private lot",_.jsx("select",{name:"lot",children:t.filter(g=>g.owner_view).map(g=>_.jsx("option",{children:g.id},g.id))})]}),_.jsxs("label",{children:["Material",_.jsx("input",{name:"material",required:!0,defaultValue:"cotton-clipping"})]})]}),_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Quantity (t)",_.jsx("input",{name:"quantity",type:"number",step:"any",min:".001",required:!0})]}),_.jsxs("label",{children:["Minimum cotton fraction",_.jsx("input",{name:"min_cotton",type:"number",step:".01",min:"0",max:"1"})]}),_.jsxs("label",{children:["Expiry",_.jsx("input",{name:"expiry",required:!0,defaultValue:"2026-12-10T00:00:00Z"})]})]}),_.jsx("button",{children:"Register private listing"})]})})]})}function W1({rev:s}){const[e]=qt("/system/readiness",s);return _.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Installation",children:_.jsx(sn,{heads:["Setting","Effective value"],rows:e?Object.entries(e).map(([t,r])=>[t.replaceAll("_"," "),Array.isArray(r)?r.join(", "):typeof r=="boolean"?r?"Enabled":"Disabled":String(r)]):[]})}),_.jsx(at,{title:"API reference",children:_.jsxs("div",{className:"detail",children:[_.jsx("p",{children:"Browse the versioned request and response contracts for this installation."}),_.jsx("a",{className:"link",href:"/api/docs",target:"_blank",rel:"noreferrer",children:"Open API documentation →"})]})})]})}function X1({id:s,rev:e}){const[t]=qt(s?"/lots/"+encodeURIComponent(s)+"/passport":"",e);return t?_.jsx(at,{title:"Passport · "+s,children:_.jsxs("div",{className:"detail",children:[_.jsxs("div",{className:"line",children:["Revision ",_.jsx("b",{children:t.lot.version})]}),_.jsxs("div",{className:"line",children:["Assay method ",_.jsx("b",{children:t.lot.method})]}),_.jsxs("div",{className:"line",children:["Validity ends ",_.jsx("b",{children:t.lot.valid_until})]}),t.policy_hash&&_.jsxs(_.Fragment,{children:[_.jsx("small",{children:"Publication decision digest"}),_.jsx("code",{className:"break",children:t.policy_hash})]}),_.jsxs("details",{children:[_.jsx("summary",{children:t.public_envelope?"Inspect authorized public envelope":"Inspect private lot record"}),_.jsx(Yl,{v:t.public_envelope||t.lot})]})]})}):null}const Hl={Workspace:[["Command center","home"],["Industrial network","network"],["Factory twin","factory"],["Site directory","layers"]],"Material exchange":[["Material passports","file"],["Data intake","layers"],["Quality review","check"],["Sharing controls","shield"],["Opportunity discovery","search"],["Match explorer","network"],["Logistics","truck"]],"Decision intelligence":[["Scenario lab","chart"],["Decision desk","check"],["Impact analysis","leaf"],["Memory & learning","model"]],Engineering:[["Architecture explorer","cube"],["Workflow operations","flow"],["Contract catalog","file"],["Model registry","model"],["Solver center","chart"],["Audit trail","log"],["System settings","layers"]]},Y1=Object.values(Hl).flat().map(s=>s[0]),lh=s=>s.toLowerCase().replaceAll(/[^a-z0-9]+/g,"-").replace(/-+$/,"");function _g(){return Y1.find(s=>lh(s)===window.location.hash.slice(1))||"Command center"}function q1({on:s}){const[e]=qt("/auth/options"),[t,r]=it.useState("planner"),[a,l]=it.useState(""),[u,d]=it.useState(""),[f,m]=it.useState(!1);return _.jsxs("div",{className:"signin",children:[_.jsxs("div",{className:"signin-art","aria-hidden":"true",children:[_.jsx("div",{className:"pattern"}),_.jsx("div",{className:"ring ring1"}),_.jsx("div",{className:"ring ring2"}),_.jsx("svg",{viewBox:"0 0 390 300",children:_.jsxs("g",{fill:"none",stroke:"#87b69e",strokeWidth:"1.3",children:[_.jsx("path",{d:"M18 212 160 126l177 72-145 81zM70 180l134 57m-79-90 132 56m-55-62-100 61m161-37-101 61"}),_.jsx("path",{d:"M79 176v-42l33-20 39 16v43l-33 19z M79 134l39 17 33-21m-33 21v41 M187 162v-53l38-23 42 17v55l-41 23z M187 109l40 18 40-24m-40 24v53 M151 123V81l18-11 22 8v46l-19 9z M151 81l22 9 18-12m-18 12v43"})]})})]}),_.jsxs("div",{className:"signbox",children:[_.jsx(uh,{}),_.jsx("div",{className:"eyebrow",children:"INDUSTRIAL EXCHANGE"}),_.jsx("h1",{children:"Workspace access"}),_.jsxs("form",{onSubmit:async g=>{g.preventDefault(),d(""),m(!0);try{let y=await Jt("/auth/login","POST",{username:t,password:a});xd(y.csrf),s(y.user)}catch(y){d(y.message)}finally{m(!1)}},children:[_.jsxs("label",{children:["Account",e!=null&&e.demo?_.jsx("select",{"aria-label":"Account",value:t,onChange:g=>r(g.target.value),children:e.accounts.map(g=>_.jsx("option",{children:g},g))}):_.jsx("input",{value:t,onChange:g=>r(g.target.value)})]}),_.jsxs("label",{children:["Password",_.jsx("input",{type:"password",autoComplete:"current-password",value:a,onChange:g=>l(g.target.value),placeholder:e!=null&&e.demo?"Enter deployment demo password":""})]}),u&&_.jsx("p",{className:"notice error",children:u}),_.jsxs("button",{className:"primary",disabled:f,children:[f?"Signing in…":"Enter workspace"," ",_.jsx(Ws,{name:"arrow"})]})]}),_.jsx("small",{children:e!=null&&e.demo?"Synthetic industrial demo · password configured by operator":"Local industrial workspace"})]})]})}function $1(){const[s,e]=it.useState(void 0);return it.useEffect(()=>{Jt("/auth/me").then(t=>{xd(t.csrf),e(t.user)}).catch(()=>e(null))},[]),s===void 0?_.jsx("div",{className:"load",children:_.jsx(uh,{})}):s?_.jsx(K1,{user:s,logout:async()=>{await Jt("/auth/logout","POST"),e(null),xd("")}}):_.jsx(q1,{on:e})}function K1({user:s,logout:e}){var A,Q,_e,ye,ge,We,Le,Be;const[t,r]=it.useState(_g),[a,l]=it.useState(!1),[u,d]=it.useState(0),[f,m]=it.useState(!1),[g,y]=it.useState(""),[S,M]=it.useState(!1),[E,w]=it.useState(""),[x,v]=it.useState("nile"),[N,D]=it.useState(!1),[R,q]=qt("/architecture",u),[O,B]=qt("/network",u),[I]=qt("/lots",u),[P]=qt("/runs",u),C=P!=null&&P.some(G=>G.id===E)?E:((A=P==null?void 0:P[0])==null?void 0:A.id)||"",[F]=qt(C?"/runs/"+C:"",u),[ne]=qt(t==="Audit trail"?"/audit":"",u),[K]=qt(t==="Memory & learning"?"/outcomes":"",u),[oe]=qt(t==="Factory twin"&&O?"/twins/"+(((Q=O.nodes.find(G=>G.id===x))==null?void 0:Q.id)||((_e=O.nodes[0])==null?void 0:_e.id)):"",u);it.useEffect(()=>{const G=()=>{r(_g()),l(!1),y("")};return window.addEventListener("hashchange",G),()=>window.removeEventListener("hashchange",G)},[]);function he(G){window.location.hash=lh(G),r(G),l(!1),y(""),window.scrollTo(0,0)}async function te(G,fe){if(!f){m(!0),y("");try{await G(),y(fe),M(!1),d(be=>be+1)}catch(be){y(be.message),M(!0)}finally{m(!1)}}}const ce=F==null?void 0:F.data.result,k=ce==null?void 0:ce.plan,ue=(O==null?void 0:O.nodes)||[],le=I||[],z=(F==null?void 0:F.data.gates)||[],ie=R==null?void 0:R.inventory,[Fe,ee]=it.useState(""),[pe,we]=it.useState(""),[xe,Pe]=it.useState(""),[De]=qt(xe?"/runs/"+xe:"",u),me=ue.find(G=>G.id===x)||ue[0],Ne={nominal:"Nominal exchange","carbon-budget":"Carbon budget","sorter-disruption":"Sorter disruption","infeasible-carbon-budget":"Tight carbon budget"},Ie=k?Et(k.cost_EGP):"—",rt=k?Et(k.kgCO2e):"—",H=[{label:"Material recovered",value:k?Et(k.recovered_output_t)+" t":"—",note:"Accepted dry output",icon:"layers"},{label:"External cost",value:Ie,note:"EGP · selected plan",icon:"chart"},{label:"Avoided emissions",value:k?Et(k.avoided_kgCO2e_vs_virgin):"—",note:"kg CO₂e vs virgin baseline",icon:"leaf"},{label:"Participating sites",value:String(ue.length),note:"Visible in your scope",icon:"factory"}],wt=it.useMemo(()=>{if(!O||!(F!=null&&F.data.result.plan))return null;const G=F.data.result.plan.allocations;return{...O,edges:O.edges.filter(fe=>fe.kind!=="assay"&&G.some(be=>be.option.startsWith(fe.lot+"-"))).map(fe=>({...fe,tonnes:G.filter(be=>be.option.startsWith(fe.lot+"-")).reduce((be,Xe)=>be+(fe.kind==="recovered"?Xe.output_t:Xe.input_t),0)}))}},[O,F]),tt=O&&_.jsxs(at,{title:"Industrial network",tools:_.jsxs("div",{className:"seg",children:[_.jsx("button",{className:N?"":"on",onClick:()=>D(!1),children:"3D"}),_.jsx("button",{className:N?"on":"",onClick:()=>D(!0),children:"2D"})]}),children:[_.jsx(_d,{network:O,select:v,selected:me==null?void 0:me.id,flat:N}),_.jsxs("div",{className:"cardfoot",children:[_.jsx("span",{className:"dot"})," Scoped exchange"," ",_.jsxs("span",{className:"push",children:[O.edges.length," authorized pathways"]})]})]}),nt=_.jsx("select",{"aria-label":"Selected run",value:C,onChange:G=>w(G.target.value),children:(P||[]).map(G=>_.jsxs("option",{value:G.id,children:[Ne[G.scenario]||G.scenario," · ",G.id.slice(0,6)]},G.id))});function et(){return _.jsx(sn,{heads:["Scenario","Solver","External cost","Footprint","Decision"],rows:(P||[]).map(G=>[_.jsx("button",{className:"link",onClick:()=>{w(G.id),he("Decision desk")},children:Ne[G.scenario]||G.scenario}),_.jsx(Zt,{v:G.status}),G.cost==null?"—":Et(G.cost)+" EGP",G.carbon==null?"—":Et(G.carbon)+" kg",_.jsx(Zt,{v:G.state})])})}function Mt(){return _.jsx(sn,{heads:["Pathway","Lot","Stage","Gate","Reason"],rows:z.map(G=>[G.option,G.lot,G.stage,_.jsx(Zt,{v:G.verdict}),G.reason])})}function Ce(){return te(async()=>Y_("ECOLOOP-certificate-"+C.slice(0,8)+".json",await Jt("/runs/"+C+"/certificate")),"Certificate downloaded")}let L=null;if(!O||!R)L=_.jsx("p",{className:"empty",children:q||B||"Opening scoped workspace…"});else switch(t){case"Command center":L=_.jsxs(_.Fragment,{children:[_.jsx(om,{items:H}),_.jsxs("div",{className:"two rightsmall",children:[tt,_.jsx(at,{title:"Selected plan",tools:ce?_.jsx(Zt,{v:ce.status}):null,children:_.jsxs("div",{className:"detail sideplan",children:[_.jsx("span",{className:"eyebrow",children:"TEXTILE EXCHANGE"}),_.jsx("h3",{children:F?Ne[F.data.scenario.id]:"No exchange run"}),_.jsx("p",{children:k?Et(k.delivered_t)+" dry tonnes delivered to the buyer.":"Open the scenario lab to evaluate a plan."}),k&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"line",children:["System saving",_.jsxs("b",{children:["EGP ",Et(k.net_saving_EGP)]})]}),_.jsxs("div",{className:"line",children:["Buyer benefit",_.jsxs("b",{children:["EGP ",Et(k.buyer_gain_EGP)]})]}),_.jsxs("div",{className:"line",children:["Supplier benefit",_.jsxs("b",{children:["EGP ",Et(k.supplier_gain_EGP)]})]}),_.jsxs("div",{className:"line",children:["Optimality gap",_.jsxs("b",{children:[Et(ce.relative_gap*100),"%"]})]})]}),_.jsxs("button",{className:"outline",onClick:()=>he("Scenario lab"),children:["Open scenario lab ",_.jsx(Ws,{name:"arrow"})]})]})})]}),_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Candidate screening",tools:_.jsx("button",{className:"link",onClick:()=>he("Match explorer"),children:"View all →"}),children:_.jsx(sn,{heads:["Candidate","Stage","Verdict"],rows:z.slice(0,4).map(G=>[G.option,G.stage,_.jsx(Zt,{v:G.verdict})])})}),_.jsx(at,{title:"Plan against baseline",children:k?_.jsx(am,{p:k,b:F.data.baseline,d:F.data.demand_t}):_.jsx("p",{className:"empty",children:"Select a feasible plan."})})]})]});break;case"Industrial network":L=_.jsxs("div",{className:"two rightsmall",children:[tt,_.jsx(at,{title:"Site inspector",children:_.jsxs("div",{className:"detail",children:[_.jsxs("label",{children:["Visible site",_.jsx("select",{value:me==null?void 0:me.id,onChange:G=>v(G.target.value),children:ue.map(G=>_.jsx("option",{value:G.id,children:G.name},G.id))})]}),me&&_.jsxs(_.Fragment,{children:[_.jsx("h3",{children:me.name}),_.jsxs("p",{children:[me.kind," · ",me.data.sector]}),_.jsxs("div",{className:"line",children:["Material lots",_.jsx("b",{children:le.filter(G=>G.site===me.id).length})]}),_.jsxs("div",{className:"line",children:["Authorized lanes",_.jsx("b",{children:O.edges.filter(G=>G.source===me.id||G.target===me.id).length})]}),_.jsx("button",{onClick:()=>he("Factory twin"),children:"Open factory twin"})]})]})})]});break;case"Factory twin":L=_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"toolbar",children:_.jsxs("label",{children:["Facility",_.jsx("select",{value:me==null?void 0:me.id,onChange:G=>v(G.target.value),children:ue.map(G=>_.jsx("option",{value:G.id,children:G.name},G.id))})]})}),_.jsxs("div",{className:"two",children:[_.jsx(at,{title:(me==null?void 0:me.name)||"Factory",tools:_.jsx("button",{onClick:()=>D(!N),children:N?"3D":"2D"}),children:oe&&_.jsx(_d,{network:oe,select:we,selected:pe,flat:N})}),_.jsx(at,{title:"Material and equipment",children:_.jsxs("div",{className:"detail",children:[_.jsx("p",{children:oe==null?void 0:oe.visibility}),(oe==null?void 0:oe.nodes.some(G=>G.id===pe))&&_.jsxs("div",{className:"line",children:["Selected asset",_.jsx("b",{children:oe.nodes.find(G=>G.id===pe).name})]}),oe==null?void 0:oe.nodes.map(G=>_.jsxs("div",{className:"line",children:[G.name,_.jsx("em",{children:G.kind})]},G.id))]})})]})]});break;case"Site directory":L=_.jsxs(_.Fragment,{children:[_.jsx(at,{title:"Industrial entities",children:_.jsx(sn,{heads:["Site","Role","Sector","Visibility"],rows:ue.map(G=>[_.jsx("button",{className:"link",onClick:()=>{v(G.id),he("Factory twin")},children:G.name}),G.kind,G.data.sector,G.owned?"Your factory":"Network profile"])})}),["steward","engineer"].includes(s.role)&&_.jsx(at,{title:"Register a private site",children:_.jsxs("form",{onSubmit:G=>{G.preventDefault();const fe=new FormData(G.currentTarget);te(()=>Jt("/sites","POST",Object.fromEntries(fe)),"Private site registered")},children:[_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Site ID",_.jsx("input",{name:"site_id",required:!0,pattern:"[a-z0-9_-]{2,40}"})]}),_.jsxs("label",{children:["Name",_.jsx("input",{name:"name",required:!0})]}),_.jsxs("label",{children:["Function",_.jsx("select",{name:"kind",children:["supplier","buyer","processor","carrier","laboratory","warehouse"].map(G=>_.jsx("option",{children:G},G))})]})]}),_.jsx("button",{children:"Register"})]})})]});break;case"Material passports":case"Sharing controls":L=_.jsxs(_.Fragment,{children:[_.jsx(at,{title:t==="Material passports"?"Lot passports":"Owner-controlled publication",children:_.jsx(sn,{heads:["Lot","Material","Available","Cotton fraction","Visibility","Evidence",...t==="Sharing controls"?["Owner action"]:[]],rows:le.map(G=>[_.jsx("button",{className:"link",onClick:()=>ee(G.id),children:G.id}),G.material,Et(G.available_t)+" t",G.cotton?G.cotton.map(fe=>Et(fe*100)).join("–")+"%":"—",_.jsx(Zt,{v:G.shared?"published":"private"}),G.assayed?"Lot assay":"Awaiting assay",...t==="Sharing controls"?[G.owner_view&&s.role==="steward"?_.jsx("button",{onClick:()=>te(()=>Jt("/lots/"+G.id+"/grant","PUT",{active:!G.shared,version:G.version}),G.shared?"Grant withdrawn. Prior scoped plans invalidated.":"Published to scoped exchange"),children:G.shared?"Withdraw":"Publish"}):"Owner only"]:[]])})}),Fe&&le.some(G=>G.id===Fe)&&_.jsx(X1,{id:Fe,rev:u})," ",t==="Material passports"&&ue.some(G=>G.owned)&&_.jsx(at,{title:"Create a private lot",children:_.jsxs("form",{onSubmit:G=>{G.preventDefault();let fe=new FormData(G.currentTarget);te(()=>Jt("/lots","POST",{lot_id:fe.get("lot_id"),site:fe.get("site"),material:fe.get("material"),available_t:Number(fe.get("available_t")),valid_until:fe.get("expiry")}),"Private lot created")},children:[_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Lot ID",_.jsx("input",{name:"lot_id",required:!0})]}),_.jsxs("label",{children:["Factory",_.jsx("select",{name:"site",children:ue.filter(G=>G.owned).map(G=>_.jsx("option",{value:G.id,children:G.name},G.id))})]}),_.jsxs("label",{children:["Material",_.jsx("input",{name:"material",required:!0})]}),_.jsxs("label",{children:["Stock (t)",_.jsx("input",{name:"available_t",type:"number",step:"any",min:"0",required:!0})]})]}),_.jsxs("label",{children:["Validity end",_.jsx("input",{name:"expiry",defaultValue:"2026-12-10T00:00:00Z"})]}),_.jsx("button",{children:"Create lot"})]})})]});break;case"Opportunity discovery":L=_.jsx(j1,{sites:ue,lots:le,role:s.role,rev:u,act:te});break;case"System settings":L=_.jsx(W1,{rev:u});break;case"Data intake":case"Quality review":L=_.jsx(G1,{review:t==="Quality review",sites:ue,rev:u,act:te,lots:le,role:s.role});break;case"Match explorer":L=_.jsx(at,{title:"Gate decisions",tools:nt,children:Mt()});break;case"Logistics":L=_.jsx(_.Fragment,{children:_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Allocated transport lanes",tools:_.jsx("button",{onClick:()=>D(!N),children:N?"3D":"2D"}),children:wt?_.jsx(_d,{network:wt,select:v,flat:N,selected:x}):_.jsx("p",{className:"empty",children:"Select a feasible plan to see booked flows."})}),_.jsxs(at,{title:"Booked trips",tools:nt,children:[_.jsx(sn,{heads:["Lane","Input","Output","Trips"],rows:((k==null?void 0:k.allocations)||[]).map(G=>[G.option,Et(G.input_t)+" t",Et(G.output_t)+" t",G.trips])}),_.jsx("div",{className:"cardfoot",children:"Prebooked lanes · synthetic transport terms"})]})]})});break;case"Scenario lab":L=_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Run a scenario",children:_.jsxs("form",{onSubmit:G=>{G.preventDefault();const fe=new FormData(G.currentTarget),be={scenario:fe.get("scenario")};for(let Xe of["carbon","sorter","quantity"])fe.get(Xe)!==""&&(be[Xe]=Number(fe.get(Xe)));te(async()=>{const Xe=await yg("optimization",be);w(Xe.id)},"Optimization completed")},children:[_.jsxs("label",{children:["Scenario",_.jsx("select",{name:"scenario","aria-label":"Scenario",children:Object.entries(Ne).map(([G,fe])=>_.jsx("option",{value:G,children:fe},G))})]}),_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Demand (t)",_.jsx("input",{type:"number",step:"any",name:"quantity",min:".01",placeholder:"10"})]}),_.jsxs("label",{children:["Carbon cap (kg)",_.jsx("input",{name:"carbon",type:"number",min:"0",step:"any",placeholder:"Scenario default"})]}),_.jsxs("label",{children:["Sorter capacity (t)",_.jsx("input",{name:"sorter",type:"number",min:"0",step:"any",placeholder:"Scenario default"})]})]}),_.jsxs("button",{className:"primary",disabled:f||s.role!=="planner",children:["Run optimization ",_.jsx(Ws,{name:"play"})]}),s.role!=="planner"&&_.jsx("small",{children:"The planner account can start optimization."})]})}),_.jsx(at,{title:"Optimization result",children:ce?_.jsxs("div",{className:"detail",children:[_.jsx(Zt,{v:ce.status}),_.jsx("h3",{children:k?"EGP "+Ie:"No feasible allocation"}),_.jsx("small",{children:Ne[F.data.scenario.id]}),_.jsx("p",{children:ce.native_status}),k&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"line",children:["Footprint",_.jsxs("b",{children:[rt," kg CO₂e"]})]}),_.jsxs("div",{className:"line",children:["Best bound",_.jsxs("b",{children:[Et(ce.best_bound)," EGP"]})]}),_.jsx("button",{onClick:Ce,children:"Download certificate"})]})]}):_.jsx("p",{className:"empty",children:"Run a scenario to inspect the solution."})})]}),_.jsx(at,{title:"Scenario history",children:et()}),k&&(P==null?void 0:P.length)>1&&_.jsxs(at,{title:"Compare runs",children:[_.jsx("div",{className:"pad",children:_.jsxs("label",{children:["Comparison run",_.jsxs("select",{"aria-label":"Comparison run",value:xe,onChange:G=>Pe(G.target.value),children:[_.jsx("option",{value:"",children:"Select a second run"}),P.filter(G=>G.id!==C).map(G=>_.jsxs("option",{value:G.id,children:[Ne[G.scenario]," · ",G.id.slice(0,6)]},G.id))]})]})}),De&&xe!==C&&_.jsx(sn,{heads:["Metric","Selected run","Comparison run"],rows:[["Cost (EGP)",Ie,Et((ye=De.data.result.plan)==null?void 0:ye.cost_EGP)],["Footprint (kg CO₂e)",rt,Et((ge=De.data.result.plan)==null?void 0:ge.kgCO2e)],["Delivered (t)",Et(k.delivered_t),Et((We=De.data.result.plan)==null?void 0:We.delivered_t)],["Solver",ce.status,De.data.result.status]]})]})]});break;case"Decision desk":L=_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"toolbar",children:nt}),_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Decision certificate",children:k?_.jsxs("div",{className:"detail",children:[_.jsx(Zt,{v:F.state}),_.jsx("h3",{children:Ne[F.data.scenario.id]}),_.jsx("small",{children:"Instance SHA-256"}),_.jsx("code",{className:"break",children:ce.instance_hash}),_.jsxs("div",{className:"buttons",children:[_.jsx("button",{onClick:Ce,children:"Download certificate"}),s.role==="approver"&&F.state==="proposed"&&["approve","decline"].map(G=>_.jsx("button",{onClick:()=>te(()=>Jt("/runs/"+C+"/decision","POST",{decision:G}),"Decision recorded"),children:G==="approve"?"Approve plan":"Decline"},G))]})]}):_.jsx("p",{className:"empty",children:"A verified feasible result is required."})}),_.jsx(at,{title:"Verification evidence",children:_.jsx("div",{className:"detail",children:(((Le=F==null?void 0:F.data.trace.find(G=>G.node==="H09"))==null?void 0:Le.payload.evidence_sections)||[]).map(G=>_.jsxs("div",{className:"evidence",children:[_.jsxs("div",{children:[_.jsx("b",{children:G.kind}),_.jsx(Zt,{v:G.status})]}),_.jsx("p",{children:G.detail})]},G.kind))})})]})]});break;case"Impact analysis":L=_.jsx(_.Fragment,{children:k?_.jsxs(_.Fragment,{children:[_.jsx(om,{items:H}),_.jsxs("div",{className:"two",children:[_.jsx(at,{title:"Plan against virgin baseline",tools:nt,children:_.jsx(am,{p:k,b:F.data.baseline,d:F.data.demand_t})}),_.jsx(at,{title:"Mass balance",children:_.jsx(sn,{heads:["Flow","Dry mass"],rows:[["Delivered",Et(k.delivered_t)+" t"],["Recovered output",Et(k.recovered_output_t)+" t"],["Virgin fallback",Et(k.virgin_t)+" t"],["Sorting residue",Et(k.sort_residue_t)+" t"]]})})]})]}):_.jsx(at,{title:"Selected plan",tools:nt,children:_.jsx("p",{className:"empty",children:"Choose a feasible run to view impact."})})});break;case"Memory & learning":L=_.jsxs(_.Fragment,{children:[_.jsx(at,{title:"Verified outcomes",children:_.jsx(sn,{heads:["Run","Delivered","Actual cost","Training grant"],rows:(K||[]).map(G=>[G.run.slice(0,10),Et(G.data.delivered_t)+" t",Et(G.data.actual_cost)+" EGP",G.data.training_opt_in?"Granted":"Private"])})}),s.role==="approver"&&_.jsx(at,{title:"Record an approved outcome",children:_.jsxs("form",{onSubmit:G=>{G.preventDefault();const fe=new FormData(G.currentTarget);te(()=>Jt("/runs/"+C+"/outcomes","POST",{delivered_t:Number(fe.get("delivered")),actual_cost:Number(fe.get("cost")),verification_ref:fe.get("ref"),training_opt_in:fe.get("train")==="on"}),"Verified outcome recorded")},children:[nt,_.jsxs("div",{className:"formrow",children:[_.jsxs("label",{children:["Delivered (t)",_.jsx("input",{name:"delivered",type:"number",min:"0",step:"any",required:!0})]}),_.jsxs("label",{children:["Actual cost (EGP)",_.jsx("input",{type:"number",min:"0",step:"any",name:"cost",required:!0})]}),_.jsxs("label",{children:["Verification reference",_.jsx("input",{name:"ref",required:!0})]})]}),_.jsxs("label",{className:"checkbox",children:[_.jsx("input",{type:"checkbox",name:"train"}),"Grant training rights for this observation"]}),_.jsx("button",{disabled:(F==null?void 0:F.state)!=="approved",children:"Record outcome"})]})})]});break;case"Architecture explorer":L=_.jsx(k1,{arch:R});break;case"Workflow operations":L=_.jsx(B1,{arch:R,rev:u,act:te,role:s.role});break;case"Contract catalog":L=_.jsx(z1,{arch:R});break;case"Model registry":L=_.jsx(V1,{rev:u,role:s.role,act:te});break;case"Solver center":L=_.jsx(H1,{role:s.role,act:te});break;case"Audit trail":L=_.jsx(at,{title:"Scoped activity",children:_.jsx(sn,{heads:["Time (UTC)","Actor","Action","Target"],rows:(ne||[]).map(G=>[G.created.slice(0,19),G.actor,G.action,G.target])})});break}return _.jsxs("div",{className:"shell",children:[_.jsxs("aside",{className:a?"show":"",children:[_.jsx(uh,{}),_.jsx("div",{className:"nav",children:Object.entries(Hl).map(([G,fe])=>_.jsxs("div",{children:[_.jsx("small",{children:G}),fe.map(([be,Xe])=>_.jsxs("a",{href:"#"+lh(be),onClick:()=>{t===be&&l(!1)},className:t===be?"active":"",children:[_.jsx(Ws,{name:Xe}),be]},be))]},G))}),_.jsxs("div",{className:"profile",children:[_.jsx("span",{children:s.id.slice(0,2).toUpperCase()}),_.jsxs("div",{children:[_.jsx("b",{children:s.id}),_.jsx("small",{children:s.owner})]}),_.jsx("button",{onClick:e,"aria-label":"Sign out",title:"Sign out",children:"↗"})]})]}),_.jsxs("main",{children:[_.jsxs("header",{children:[_.jsx("button",{className:"mobilemenu",onClick:()=>l(!a),children:"☰"}),_.jsxs("span",{className:"crumb",children:["Workspace ",_.jsx("i",{children:"/"})," ",t]}),_.jsxs("span",{className:"push indicator",children:[_.jsx("span",{className:"dot"}),"Local runtime"]})]}),_.jsxs("div",{className:"content",children:[_.jsxs("div",{className:"pagehead",children:[_.jsxs("div",{children:[_.jsx("div",{className:"eyebrow",children:Object.keys(Hl).find(G=>Hl[G].some(fe=>fe[0]===t))}),_.jsx("h1",{children:t})]}),_.jsx("span",{className:"replay",children:(Be=O==null?void 0:O.as_of)!=null&&Be.startsWith("2026-12-09")?"09 DEC 2026 · SYNTHETIC REPLAY":s.role})]}),g&&_.jsxs("div",{role:"status",className:"notice "+(S?"error":""),children:[g,_.jsx("button",{onClick:()=>y(""),"aria-label":"Dismiss",children:_.jsx(Ws,{name:"close",size:14})})]}),f&&_.jsx("div",{className:"working",children:"Processing…"}),L]}),_.jsxs("footer",{children:["ECOLOOP NEXUS"," ",_.jsx("span",{children:ie?ie.maps+" maps · "+ie.components+" components":"Local control center"})]})]})]})}X_.createRoot(document.getElementById("root")).render(_.jsx($1,{}));
