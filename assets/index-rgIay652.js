(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function A0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ch={exports:{}},fa={},uh={exports:{}},At={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm;function ix(){if(Vm)return At;Vm=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),m=Symbol.iterator;function v(F){return F===null||typeof F!="object"?null:(F=m&&F[m]||F["@@iterator"],typeof F=="function"?F:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(F,oe,Ie){this.props=F,this.context=oe,this.refs=E,this.updater=Ie||_}S.prototype.isReactComponent={},S.prototype.setState=function(F,oe){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,oe,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function x(){}x.prototype=S.prototype;function P(F,oe,Ie){this.props=F,this.context=oe,this.refs=E,this.updater=Ie||_}var C=P.prototype=new x;C.constructor=P,M(C,S.prototype),C.isPureReactComponent=!0;var w=Array.isArray,H=Object.prototype.hasOwnProperty,N={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function G(F,oe,Ie){var Q,me={},de=null,ve=null;if(oe!=null)for(Q in oe.ref!==void 0&&(ve=oe.ref),oe.key!==void 0&&(de=""+oe.key),oe)H.call(oe,Q)&&!U.hasOwnProperty(Q)&&(me[Q]=oe[Q]);var Te=arguments.length-2;if(Te===1)me.children=Ie;else if(1<Te){for(var Ne=Array(Te),Fe=0;Fe<Te;Fe++)Ne[Fe]=arguments[Fe+2];me.children=Ne}if(F&&F.defaultProps)for(Q in Te=F.defaultProps,Te)me[Q]===void 0&&(me[Q]=Te[Q]);return{$$typeof:o,type:F,key:de,ref:ve,props:me,_owner:N.current}}function L(F,oe){return{$$typeof:o,type:F.type,key:oe,ref:F.ref,props:F.props,_owner:F._owner}}function b(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function z(F){var oe={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ie){return oe[Ie]})}var le=/\/+/g;function ie(F,oe){return typeof F=="object"&&F!==null&&F.key!=null?z(""+F.key):oe.toString(36)}function ge(F,oe,Ie,Q,me){var de=typeof F;(de==="undefined"||de==="boolean")&&(F=null);var ve=!1;if(F===null)ve=!0;else switch(de){case"string":case"number":ve=!0;break;case"object":switch(F.$$typeof){case o:case e:ve=!0}}if(ve)return ve=F,me=me(ve),F=Q===""?"."+ie(ve,0):Q,w(me)?(Ie="",F!=null&&(Ie=F.replace(le,"$&/")+"/"),ge(me,oe,Ie,"",function(Fe){return Fe})):me!=null&&(b(me)&&(me=L(me,Ie+(!me.key||ve&&ve.key===me.key?"":(""+me.key).replace(le,"$&/")+"/")+F)),oe.push(me)),1;if(ve=0,Q=Q===""?".":Q+":",w(F))for(var Te=0;Te<F.length;Te++){de=F[Te];var Ne=Q+ie(de,Te);ve+=ge(de,oe,Ie,Ne,me)}else if(Ne=v(F),typeof Ne=="function")for(F=Ne.call(F),Te=0;!(de=F.next()).done;)de=de.value,Ne=Q+ie(de,Te++),ve+=ge(de,oe,Ie,Ne,me);else if(de==="object")throw oe=String(F),Error("Objects are not valid as a React child (found: "+(oe==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":oe)+"). If you meant to render a collection of children, use an array instead.");return ve}function re(F,oe,Ie){if(F==null)return F;var Q=[],me=0;return ge(F,Q,"","",function(de){return oe.call(Ie,de,me++)}),Q}function $(F){if(F._status===-1){var oe=F._result;oe=oe(),oe.then(function(Ie){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ie)},function(Ie){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ie)}),F._status===-1&&(F._status=0,F._result=oe)}if(F._status===1)return F._result.default;throw F._result}var se={current:null},B={transition:null},J={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:B,ReactCurrentOwner:N};function Z(){throw Error("act(...) is not supported in production builds of React.")}return At.Children={map:re,forEach:function(F,oe,Ie){re(F,function(){oe.apply(this,arguments)},Ie)},count:function(F){var oe=0;return re(F,function(){oe++}),oe},toArray:function(F){return re(F,function(oe){return oe})||[]},only:function(F){if(!b(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},At.Component=S,At.Fragment=t,At.Profiler=s,At.PureComponent=P,At.StrictMode=i,At.Suspense=d,At.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,At.act=Z,At.cloneElement=function(F,oe,Ie){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var Q=M({},F.props),me=F.key,de=F.ref,ve=F._owner;if(oe!=null){if(oe.ref!==void 0&&(de=oe.ref,ve=N.current),oe.key!==void 0&&(me=""+oe.key),F.type&&F.type.defaultProps)var Te=F.type.defaultProps;for(Ne in oe)H.call(oe,Ne)&&!U.hasOwnProperty(Ne)&&(Q[Ne]=oe[Ne]===void 0&&Te!==void 0?Te[Ne]:oe[Ne])}var Ne=arguments.length-2;if(Ne===1)Q.children=Ie;else if(1<Ne){Te=Array(Ne);for(var Fe=0;Fe<Ne;Fe++)Te[Fe]=arguments[Fe+2];Q.children=Te}return{$$typeof:o,type:F.type,key:me,ref:de,props:Q,_owner:ve}},At.createContext=function(F){return F={$$typeof:c,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:a,_context:F},F.Consumer=F},At.createElement=G,At.createFactory=function(F){var oe=G.bind(null,F);return oe.type=F,oe},At.createRef=function(){return{current:null}},At.forwardRef=function(F){return{$$typeof:u,render:F}},At.isValidElement=b,At.lazy=function(F){return{$$typeof:p,_payload:{_status:-1,_result:F},_init:$}},At.memo=function(F,oe){return{$$typeof:f,type:F,compare:oe===void 0?null:oe}},At.startTransition=function(F){var oe=B.transition;B.transition={};try{F()}finally{B.transition=oe}},At.unstable_act=Z,At.useCallback=function(F,oe){return se.current.useCallback(F,oe)},At.useContext=function(F){return se.current.useContext(F)},At.useDebugValue=function(){},At.useDeferredValue=function(F){return se.current.useDeferredValue(F)},At.useEffect=function(F,oe){return se.current.useEffect(F,oe)},At.useId=function(){return se.current.useId()},At.useImperativeHandle=function(F,oe,Ie){return se.current.useImperativeHandle(F,oe,Ie)},At.useInsertionEffect=function(F,oe){return se.current.useInsertionEffect(F,oe)},At.useLayoutEffect=function(F,oe){return se.current.useLayoutEffect(F,oe)},At.useMemo=function(F,oe){return se.current.useMemo(F,oe)},At.useReducer=function(F,oe,Ie){return se.current.useReducer(F,oe,Ie)},At.useRef=function(F){return se.current.useRef(F)},At.useState=function(F){return se.current.useState(F)},At.useSyncExternalStore=function(F,oe,Ie){return se.current.useSyncExternalStore(F,oe,Ie)},At.useTransition=function(){return se.current.useTransition()},At.version="18.3.1",At}var Hm;function qd(){return Hm||(Hm=1,uh.exports=ix()),uh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gm;function rx(){if(Gm)return fa;Gm=1;var o=qd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,f){var p,m={},v=null,_=null;f!==void 0&&(v=""+f),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(_=d.ref);for(p in d)i.call(d,p)&&!a.hasOwnProperty(p)&&(m[p]=d[p]);if(u&&u.defaultProps)for(p in d=u.defaultProps,d)m[p]===void 0&&(m[p]=d[p]);return{$$typeof:e,type:u,key:v,ref:_,props:m,_owner:s.current}}return fa.Fragment=t,fa.jsx=c,fa.jsxs=c,fa}var Wm;function sx(){return Wm||(Wm=1,ch.exports=rx()),ch.exports}var D=sx(),ze=qd();const ox=A0(ze);var Bl={},hh={exports:{}},Jn={},dh={exports:{}},fh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function ax(){return jm||(jm=1,(function(o){function e(B,J){var Z=B.length;B.push(J);e:for(;0<Z;){var F=Z-1>>>1,oe=B[F];if(0<s(oe,J))B[F]=J,B[Z]=oe,Z=F;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var J=B[0],Z=B.pop();if(Z!==J){B[0]=Z;e:for(var F=0,oe=B.length,Ie=oe>>>1;F<Ie;){var Q=2*(F+1)-1,me=B[Q],de=Q+1,ve=B[de];if(0>s(me,Z))de<oe&&0>s(ve,me)?(B[F]=ve,B[de]=Z,F=de):(B[F]=me,B[Q]=Z,F=Q);else if(de<oe&&0>s(ve,Z))B[F]=ve,B[de]=Z,F=de;else break e}}return J}function s(B,J){var Z=B.sortIndex-J.sortIndex;return Z!==0?Z:B.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();o.unstable_now=function(){return c.now()-u}}var d=[],f=[],p=1,m=null,v=3,_=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function C(B){for(var J=t(f);J!==null;){if(J.callback===null)i(f);else if(J.startTime<=B)i(f),J.sortIndex=J.expirationTime,e(d,J);else break;J=t(f)}}function w(B){if(E=!1,C(B),!M)if(t(d)!==null)M=!0,$(H);else{var J=t(f);J!==null&&se(w,J.startTime-B)}}function H(B,J){M=!1,E&&(E=!1,x(G),G=-1),_=!0;var Z=v;try{for(C(J),m=t(d);m!==null&&(!(m.expirationTime>J)||B&&!z());){var F=m.callback;if(typeof F=="function"){m.callback=null,v=m.priorityLevel;var oe=F(m.expirationTime<=J);J=o.unstable_now(),typeof oe=="function"?m.callback=oe:m===t(d)&&i(d),C(J)}else i(d);m=t(d)}if(m!==null)var Ie=!0;else{var Q=t(f);Q!==null&&se(w,Q.startTime-J),Ie=!1}return Ie}finally{m=null,v=Z,_=!1}}var N=!1,U=null,G=-1,L=5,b=-1;function z(){return!(o.unstable_now()-b<L)}function le(){if(U!==null){var B=o.unstable_now();b=B;var J=!0;try{J=U(!0,B)}finally{J?ie():(N=!1,U=null)}}else N=!1}var ie;if(typeof P=="function")ie=function(){P(le)};else if(typeof MessageChannel<"u"){var ge=new MessageChannel,re=ge.port2;ge.port1.onmessage=le,ie=function(){re.postMessage(null)}}else ie=function(){S(le,0)};function $(B){U=B,N||(N=!0,ie())}function se(B,J){G=S(function(){B(o.unstable_now())},J)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_continueExecution=function(){M||_||(M=!0,$(H))},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_getFirstCallbackNode=function(){return t(d)},o.unstable_next=function(B){switch(v){case 1:case 2:case 3:var J=3;break;default:J=v}var Z=v;v=J;try{return B()}finally{v=Z}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(B,J){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=v;v=B;try{return J()}finally{v=Z}},o.unstable_scheduleCallback=function(B,J,Z){var F=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?F+Z:F):Z=F,B){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=Z+oe,B={id:p++,callback:J,priorityLevel:B,startTime:Z,expirationTime:oe,sortIndex:-1},Z>F?(B.sortIndex=Z,e(f,B),t(d)===null&&B===t(f)&&(E?(x(G),G=-1):E=!0,se(w,Z-F))):(B.sortIndex=oe,e(d,B),M||_||(M=!0,$(H))),B},o.unstable_shouldYield=z,o.unstable_wrapCallback=function(B){var J=v;return function(){var Z=v;v=J;try{return B.apply(this,arguments)}finally{v=Z}}}})(fh)),fh}var Xm;function lx(){return Xm||(Xm=1,dh.exports=ax()),dh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ym;function cx(){if(Ym)return Jn;Ym=1;var o=qd(),e=lx();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function a(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},m={};function v(n){return d.call(m,n)?!0:d.call(p,n)?!1:f.test(n)?m[n]=!0:(p[n]=!0,!1)}function _(n,r,l,h){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return h?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,l,h){if(r===null||typeof r>"u"||_(n,r,l,h))return!0;if(h)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,h,g,y,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=h,this.attributeNamespace=g,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=y,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(x,P);S[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(x,P);S[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(x,P);S[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function C(n,r,l,h){var g=S.hasOwnProperty(r)?S[r]:null;(g!==null?g.type!==0:h||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,l,g,h)&&(l=null),h||g===null?v(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):g.mustUseProperty?n[g.propertyName]=l===null?g.type===3?!1:"":l:(r=g.attributeName,h=g.attributeNamespace,l===null?n.removeAttribute(r):(g=g.type,l=g===3||g===4&&l===!0?"":""+l,h?n.setAttributeNS(h,r,l):n.setAttribute(r,l))))}var w=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),N=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),z=Symbol.for("react.context"),le=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),ge=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),B=Symbol.iterator;function J(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var Z=Object.assign,F;function oe(n){if(F===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);F=r&&r[1]||""}return`
`+F+n}var Ie=!1;function Q(n,r){if(!n||Ie)return"";Ie=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(he){var h=he}Reflect.construct(n,[],r)}else{try{r.call()}catch(he){h=he}n.call(r.prototype)}else{try{throw Error()}catch(he){h=he}n()}}catch(he){if(he&&h&&typeof he.stack=="string"){for(var g=he.stack.split(`
`),y=h.stack.split(`
`),T=g.length-1,O=y.length-1;1<=T&&0<=O&&g[T]!==y[O];)O--;for(;1<=T&&0<=O;T--,O--)if(g[T]!==y[O]){if(T!==1||O!==1)do if(T--,O--,0>O||g[T]!==y[O]){var V=`
`+g[T].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=T&&0<=O);break}}}finally{Ie=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?oe(n):""}function me(n){switch(n.tag){case 5:return oe(n.type);case 16:return oe("Lazy");case 13:return oe("Suspense");case 19:return oe("SuspenseList");case 0:case 2:case 15:return n=Q(n.type,!1),n;case 11:return n=Q(n.type.render,!1),n;case 1:return n=Q(n.type,!0),n;default:return""}}function de(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case N:return"Portal";case L:return"Profiler";case G:return"StrictMode";case ie:return"Suspense";case ge:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case le:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case re:return r=n.displayName||null,r!==null?r:de(n.type)||"Memo";case $:r=n._payload,n=n._init;try{return de(n(r))}catch{}}return null}function ve(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return de(r);case 8:return r===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ne(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Fe(n){var r=Ne(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),h=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var g=l.get,y=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return g.call(this)},set:function(T){h=""+T,y.call(this,T)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return h},setValue:function(T){h=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function rt(n){n._valueTracker||(n._valueTracker=Fe(n))}function ft(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),h="";return n&&(h=Ne(n)?n.checked?"true":"false":n.value),n=h,n!==l?(r.setValue(n),!0):!1}function It(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function q(n,r){var l=r.checked;return Z({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function mn(n,r){var l=r.defaultValue==null?"":r.defaultValue,h=r.checked!=null?r.checked:r.defaultChecked;l=Te(r.value!=null?r.value:l),n._wrapperState={initialChecked:h,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function yt(n,r){r=r.checked,r!=null&&C(n,"checked",r,!1)}function Et(n,r){yt(n,r);var l=Te(r.value),h=r.type;if(l!=null)h==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(h==="submit"||h==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Je(n,r.type,l):r.hasOwnProperty("defaultValue")&&Je(n,r.type,Te(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function K(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var h=r.type;if(!(h!=="submit"&&h!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Je(n,r,l){(r!=="number"||It(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Pe=Array.isArray;function I(n,r,l,h){if(n=n.options,r){r={};for(var g=0;g<l.length;g++)r["$"+l[g]]=!0;for(l=0;l<n.length;l++)g=r.hasOwnProperty("$"+n[l].value),n[l].selected!==g&&(n[l].selected=g),g&&h&&(n[l].defaultSelected=!0)}else{for(l=""+Te(l),r=null,g=0;g<n.length;g++){if(n[g].value===l){n[g].selected=!0,h&&(n[g].defaultSelected=!0);return}r!==null||n[g].disabled||(r=n[g])}r!==null&&(r.selected=!0)}}function A(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return Z({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Pe(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:Te(l)}}function ee(n,r){var l=Te(r.value),h=Te(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),h!=null&&(n.defaultValue=""+h)}function _e(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function je(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ce,ye=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,h,g){MSApp.execUnsafeLocalFunction(function(){return n(r,l,h,g)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(Ce=Ce||document.createElement("div"),Ce.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Ce.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function ot(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Se={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},De=["Webkit","ms","Moz","O"];Object.keys(Se).forEach(function(n){De.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Se[r]=Se[n]})});function it(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Se.hasOwnProperty(n)&&Se[n]?(""+r).trim():r+"px"}function Ge(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var h=l.indexOf("--")===0,g=it(l,r[l],h);l==="float"&&(l="cssFloat"),h?n.setProperty(l,g):n[l]=g}}var be=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(n,r){if(r){if(be[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function at(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wt=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ue=null,fe=null,xe=null;function Be(n){if(n=Jo(n)){if(typeof Ue!="function")throw Error(t(280));var r=n.stateNode;r&&(r=el(r),Ue(n.stateNode,n.type,r))}}function Oe(n){fe?xe?xe.push(n):xe=[n]:fe=n}function gt(){if(fe){var n=fe,r=xe;if(xe=fe=null,Be(n),r)for(n=0;n<r.length;n++)Be(r[n])}}function Vt(n,r){return n(r)}function Kt(){}var Rt=!1;function on(n,r,l){if(Rt)return n(r,l);Rt=!0;try{return Vt(n,r,l)}finally{Rt=!1,(fe!==null||xe!==null)&&(Kt(),gt())}}function an(n,r){var l=n.stateNode;if(l===null)return null;var h=el(l);if(h===null)return null;l=h[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(h=!h.disabled)||(n=n.type,h=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!h;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var hi=!1;if(u)try{var Un={};Object.defineProperty(Un,"passive",{get:function(){hi=!0}}),window.addEventListener("test",Un,Un),window.removeEventListener("test",Un,Un)}catch{hi=!1}function di(n,r,l,h,g,y,T,O,V){var he=Array.prototype.slice.call(arguments,3);try{r.apply(l,he)}catch(Ee){this.onError(Ee)}}var jn=!1,Ti=null,zi=!1,wi=null,bs={onError:function(n){jn=!0,Ti=n}};function xr(n,r,l,h,g,y,T,O,V){jn=!1,Ti=null,di.apply(bs,arguments)}function Jr(n,r,l,h,g,y,T,O,V){if(xr.apply(this,arguments),jn){if(jn){var he=Ti;jn=!1,Ti=null}else throw Error(t(198));zi||(zi=!0,wi=he)}}function On(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Qr(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function es(n){if(On(n)!==n)throw Error(t(188))}function Rs(n){var r=n.alternate;if(!r){if(r=On(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,h=r;;){var g=l.return;if(g===null)break;var y=g.alternate;if(y===null){if(h=g.return,h!==null){l=h;continue}break}if(g.child===y.child){for(y=g.child;y;){if(y===l)return es(g),n;if(y===h)return es(g),r;y=y.sibling}throw Error(t(188))}if(l.return!==h.return)l=g,h=y;else{for(var T=!1,O=g.child;O;){if(O===l){T=!0,l=g,h=y;break}if(O===h){T=!0,h=g,l=y;break}O=O.sibling}if(!T){for(O=y.child;O;){if(O===l){T=!0,l=y,h=g;break}if(O===h){T=!0,h=y,l=g;break}O=O.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==h)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function R(n){return n=Rs(n),n!==null?X(n):null}function X(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=X(n);if(r!==null)return r;n=n.sibling}return null}var ce=e.unstable_scheduleCallback,ue=e.unstable_cancelCallback,Y=e.unstable_shouldYield,Re=e.unstable_requestPaint,Ae=e.unstable_now,qe=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,ht=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,Qe=e.unstable_LowPriority,Ve=e.unstable_IdlePriority,We=null,et=null;function st(n){if(et&&typeof et.onCommitFiberRoot=="function")try{et.onCommitFiberRoot(We,n,void 0,(n.current.flags&128)===128)}catch{}}var lt=Math.clz32?Math.clz32:Pt,Ke=Math.log,Ht=Math.LN2;function Pt(n){return n>>>=0,n===0?32:31-(Ke(n)/Ht|0)|0}var ln=64,Xn=4194304;function vt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Wt(n,r){var l=n.pendingLanes;if(l===0)return 0;var h=0,g=n.suspendedLanes,y=n.pingedLanes,T=l&268435455;if(T!==0){var O=T&~g;O!==0?h=vt(O):(y&=T,y!==0&&(h=vt(y)))}else T=l&~g,T!==0?h=vt(T):y!==0&&(h=vt(y));if(h===0)return 0;if(r!==0&&r!==h&&(r&g)===0&&(g=h&-h,y=r&-r,g>=y||g===16&&(y&4194240)!==0))return r;if((h&4)!==0&&(h|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=h;0<r;)l=31-lt(r),g=1<<l,h|=n[l],r&=~g;return h}function _t(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $t(n,r){for(var l=n.suspendedLanes,h=n.pingedLanes,g=n.expirationTimes,y=n.pendingLanes;0<y;){var T=31-lt(y),O=1<<T,V=g[T];V===-1?((O&l)===0||(O&h)!==0)&&(g[T]=_t(O,r)):V<=r&&(n.expiredLanes|=O),y&=~O}}function wn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ut(){var n=ln;return ln<<=1,(ln&4194240)===0&&(ln=64),n}function Yt(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function An(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-lt(r),n[r]=l}function Cs(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var h=n.eventTimes;for(n=n.expirationTimes;0<l;){var g=31-lt(l),y=1<<g;r[g]=0,h[g]=-1,n[g]=-1,l&=~y}}function Ps(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var h=31-lt(l),g=1<<h;g&r|n[h]&r&&(n[h]|=r),l&=~g}}var Ot=0;function xf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var yf,Dc,Sf,Mf,Ef,Nc=!1,Ba=[],yr=null,Sr=null,Mr=null,Oo=new Map,Fo=new Map,Er=[],wv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tf(n,r){switch(n){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":Oo.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(r.pointerId)}}function ko(n,r,l,h,g,y){return n===null||n.nativeEvent!==y?(n={blockedOn:r,domEventName:l,eventSystemFlags:h,nativeEvent:y,targetContainers:[g]},r!==null&&(r=Jo(r),r!==null&&Dc(r)),n):(n.eventSystemFlags|=h,r=n.targetContainers,g!==null&&r.indexOf(g)===-1&&r.push(g),n)}function Av(n,r,l,h,g){switch(r){case"focusin":return yr=ko(yr,n,r,l,h,g),!0;case"dragenter":return Sr=ko(Sr,n,r,l,h,g),!0;case"mouseover":return Mr=ko(Mr,n,r,l,h,g),!0;case"pointerover":var y=g.pointerId;return Oo.set(y,ko(Oo.get(y)||null,n,r,l,h,g)),!0;case"gotpointercapture":return y=g.pointerId,Fo.set(y,ko(Fo.get(y)||null,n,r,l,h,g)),!0}return!1}function wf(n){var r=ts(n.target);if(r!==null){var l=On(r);if(l!==null){if(r=l.tag,r===13){if(r=Qr(l),r!==null){n.blockedOn=r,Ef(n.priority,function(){Sf(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function za(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Oc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var h=new l.constructor(l.type,l);wt=h,l.target.dispatchEvent(h),wt=null}else return r=Jo(l),r!==null&&Dc(r),n.blockedOn=l,!1;r.shift()}return!0}function Af(n,r,l){za(n)&&l.delete(r)}function bv(){Nc=!1,yr!==null&&za(yr)&&(yr=null),Sr!==null&&za(Sr)&&(Sr=null),Mr!==null&&za(Mr)&&(Mr=null),Oo.forEach(Af),Fo.forEach(Af)}function Bo(n,r){n.blockedOn===r&&(n.blockedOn=null,Nc||(Nc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,bv)))}function zo(n){function r(g){return Bo(g,n)}if(0<Ba.length){Bo(Ba[0],n);for(var l=1;l<Ba.length;l++){var h=Ba[l];h.blockedOn===n&&(h.blockedOn=null)}}for(yr!==null&&Bo(yr,n),Sr!==null&&Bo(Sr,n),Mr!==null&&Bo(Mr,n),Oo.forEach(r),Fo.forEach(r),l=0;l<Er.length;l++)h=Er[l],h.blockedOn===n&&(h.blockedOn=null);for(;0<Er.length&&(l=Er[0],l.blockedOn===null);)wf(l),l.blockedOn===null&&Er.shift()}var Ls=w.ReactCurrentBatchConfig,Va=!0;function Rv(n,r,l,h){var g=Ot,y=Ls.transition;Ls.transition=null;try{Ot=1,Uc(n,r,l,h)}finally{Ot=g,Ls.transition=y}}function Cv(n,r,l,h){var g=Ot,y=Ls.transition;Ls.transition=null;try{Ot=4,Uc(n,r,l,h)}finally{Ot=g,Ls.transition=y}}function Uc(n,r,l,h){if(Va){var g=Oc(n,r,l,h);if(g===null)Qc(n,r,h,Ha,l),Tf(n,h);else if(Av(g,n,r,l,h))h.stopPropagation();else if(Tf(n,h),r&4&&-1<wv.indexOf(n)){for(;g!==null;){var y=Jo(g);if(y!==null&&yf(y),y=Oc(n,r,l,h),y===null&&Qc(n,r,h,Ha,l),y===g)break;g=y}g!==null&&h.stopPropagation()}else Qc(n,r,h,null,l)}}var Ha=null;function Oc(n,r,l,h){if(Ha=null,n=W(h),n=ts(n),n!==null)if(r=On(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Qr(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Ha=n,null}function bf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qe()){case Xe:return 1;case ht:return 4;case dt:case Qe:return 16;case Ve:return 536870912;default:return 16}default:return 16}}var Tr=null,Fc=null,Ga=null;function Rf(){if(Ga)return Ga;var n,r=Fc,l=r.length,h,g="value"in Tr?Tr.value:Tr.textContent,y=g.length;for(n=0;n<l&&r[n]===g[n];n++);var T=l-n;for(h=1;h<=T&&r[l-h]===g[y-h];h++);return Ga=g.slice(n,1<h?1-h:void 0)}function Wa(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function ja(){return!0}function Cf(){return!1}function ti(n){function r(l,h,g,y,T){this._reactName=l,this._targetInst=g,this.type=h,this.nativeEvent=y,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(l=n[O],this[O]=l?l(y):y[O]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?ja:Cf,this.isPropagationStopped=Cf,this}return Z(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=ja)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=ja)},persist:function(){},isPersistent:ja}),r}var Is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kc=ti(Is),Vo=Z({},Is,{view:0,detail:0}),Pv=ti(Vo),Bc,zc,Ho,Xa=Z({},Vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ho&&(Ho&&n.type==="mousemove"?(Bc=n.screenX-Ho.screenX,zc=n.screenY-Ho.screenY):zc=Bc=0,Ho=n),Bc)},movementY:function(n){return"movementY"in n?n.movementY:zc}}),Pf=ti(Xa),Lv=Z({},Xa,{dataTransfer:0}),Iv=ti(Lv),Dv=Z({},Vo,{relatedTarget:0}),Vc=ti(Dv),Nv=Z({},Is,{animationName:0,elapsedTime:0,pseudoElement:0}),Uv=ti(Nv),Ov=Z({},Is,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Fv=ti(Ov),kv=Z({},Is,{data:0}),Lf=ti(kv),Bv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Vv[n])?!!r[n]:!1}function Hc(){return Hv}var Gv=Z({},Vo,{key:function(n){if(n.key){var r=Bv[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Wa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?zv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hc,charCode:function(n){return n.type==="keypress"?Wa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Wa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Wv=ti(Gv),jv=Z({},Xa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),If=ti(jv),Xv=Z({},Vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hc}),Yv=ti(Xv),qv=Z({},Is,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kv=ti(qv),$v=Z({},Xa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Zv=ti($v),Jv=[9,13,27,32],Gc=u&&"CompositionEvent"in window,Go=null;u&&"documentMode"in document&&(Go=document.documentMode);var Qv=u&&"TextEvent"in window&&!Go,Df=u&&(!Gc||Go&&8<Go&&11>=Go),Nf=" ",Uf=!1;function Of(n,r){switch(n){case"keyup":return Jv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ff(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ds=!1;function e_(n,r){switch(n){case"compositionend":return Ff(r);case"keypress":return r.which!==32?null:(Uf=!0,Nf);case"textInput":return n=r.data,n===Nf&&Uf?null:n;default:return null}}function t_(n,r){if(Ds)return n==="compositionend"||!Gc&&Of(n,r)?(n=Rf(),Ga=Fc=Tr=null,Ds=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Df&&r.locale!=="ko"?null:r.data;default:return null}}var n_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!n_[n.type]:r==="textarea"}function Bf(n,r,l,h){Oe(h),r=Za(r,"onChange"),0<r.length&&(l=new kc("onChange","change",null,l,h),n.push({event:l,listeners:r}))}var Wo=null,jo=null;function i_(n){ip(n,0)}function Ya(n){var r=ks(n);if(ft(r))return n}function r_(n,r){if(n==="change")return r}var zf=!1;if(u){var Wc;if(u){var jc="oninput"in document;if(!jc){var Vf=document.createElement("div");Vf.setAttribute("oninput","return;"),jc=typeof Vf.oninput=="function"}Wc=jc}else Wc=!1;zf=Wc&&(!document.documentMode||9<document.documentMode)}function Hf(){Wo&&(Wo.detachEvent("onpropertychange",Gf),jo=Wo=null)}function Gf(n){if(n.propertyName==="value"&&Ya(jo)){var r=[];Bf(r,jo,n,W(n)),on(i_,r)}}function s_(n,r,l){n==="focusin"?(Hf(),Wo=r,jo=l,Wo.attachEvent("onpropertychange",Gf)):n==="focusout"&&Hf()}function o_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ya(jo)}function a_(n,r){if(n==="click")return Ya(r)}function l_(n,r){if(n==="input"||n==="change")return Ya(r)}function c_(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Ai=typeof Object.is=="function"?Object.is:c_;function Xo(n,r){if(Ai(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),h=Object.keys(r);if(l.length!==h.length)return!1;for(h=0;h<l.length;h++){var g=l[h];if(!d.call(r,g)||!Ai(n[g],r[g]))return!1}return!0}function Wf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function jf(n,r){var l=Wf(n);n=0;for(var h;l;){if(l.nodeType===3){if(h=n+l.textContent.length,n<=r&&h>=r)return{node:l,offset:r-n};n=h}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Wf(l)}}function Xf(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?Xf(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function Yf(){for(var n=window,r=It();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=It(n.document)}return r}function Xc(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function u_(n){var r=Yf(),l=n.focusedElem,h=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&Xf(l.ownerDocument.documentElement,l)){if(h!==null&&Xc(l)){if(r=h.start,n=h.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var g=l.textContent.length,y=Math.min(h.start,g);h=h.end===void 0?y:Math.min(h.end,g),!n.extend&&y>h&&(g=h,h=y,y=g),g=jf(l,y);var T=jf(l,h);g&&T&&(n.rangeCount!==1||n.anchorNode!==g.node||n.anchorOffset!==g.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(g.node,g.offset),n.removeAllRanges(),y>h?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var h_=u&&"documentMode"in document&&11>=document.documentMode,Ns=null,Yc=null,Yo=null,qc=!1;function qf(n,r,l){var h=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;qc||Ns==null||Ns!==It(h)||(h=Ns,"selectionStart"in h&&Xc(h)?h={start:h.selectionStart,end:h.selectionEnd}:(h=(h.ownerDocument&&h.ownerDocument.defaultView||window).getSelection(),h={anchorNode:h.anchorNode,anchorOffset:h.anchorOffset,focusNode:h.focusNode,focusOffset:h.focusOffset}),Yo&&Xo(Yo,h)||(Yo=h,h=Za(Yc,"onSelect"),0<h.length&&(r=new kc("onSelect","select",null,r,l),n.push({event:r,listeners:h}),r.target=Ns)))}function qa(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var Us={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionend:qa("Transition","TransitionEnd")},Kc={},Kf={};u&&(Kf=document.createElement("div").style,"AnimationEvent"in window||(delete Us.animationend.animation,delete Us.animationiteration.animation,delete Us.animationstart.animation),"TransitionEvent"in window||delete Us.transitionend.transition);function Ka(n){if(Kc[n])return Kc[n];if(!Us[n])return n;var r=Us[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in Kf)return Kc[n]=r[l];return n}var $f=Ka("animationend"),Zf=Ka("animationiteration"),Jf=Ka("animationstart"),Qf=Ka("transitionend"),ep=new Map,tp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wr(n,r){ep.set(n,r),a(r,[n])}for(var $c=0;$c<tp.length;$c++){var Zc=tp[$c],d_=Zc.toLowerCase(),f_=Zc[0].toUpperCase()+Zc.slice(1);wr(d_,"on"+f_)}wr($f,"onAnimationEnd"),wr(Zf,"onAnimationIteration"),wr(Jf,"onAnimationStart"),wr("dblclick","onDoubleClick"),wr("focusin","onFocus"),wr("focusout","onBlur"),wr(Qf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),p_=new Set("cancel close invalid load scroll toggle".split(" ").concat(qo));function np(n,r,l){var h=n.type||"unknown-event";n.currentTarget=l,Jr(h,r,void 0,n),n.currentTarget=null}function ip(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var h=n[l],g=h.event;h=h.listeners;e:{var y=void 0;if(r)for(var T=h.length-1;0<=T;T--){var O=h[T],V=O.instance,he=O.currentTarget;if(O=O.listener,V!==y&&g.isPropagationStopped())break e;np(g,O,he),y=V}else for(T=0;T<h.length;T++){if(O=h[T],V=O.instance,he=O.currentTarget,O=O.listener,V!==y&&g.isPropagationStopped())break e;np(g,O,he),y=V}}}if(zi)throw n=wi,zi=!1,wi=null,n}function jt(n,r){var l=r[su];l===void 0&&(l=r[su]=new Set);var h=n+"__bubble";l.has(h)||(rp(r,n,2,!1),l.add(h))}function Jc(n,r,l){var h=0;r&&(h|=4),rp(l,n,h,r)}var $a="_reactListening"+Math.random().toString(36).slice(2);function Ko(n){if(!n[$a]){n[$a]=!0,i.forEach(function(l){l!=="selectionchange"&&(p_.has(l)||Jc(l,!1,n),Jc(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[$a]||(r[$a]=!0,Jc("selectionchange",!1,r))}}function rp(n,r,l,h){switch(bf(r)){case 1:var g=Rv;break;case 4:g=Cv;break;default:g=Uc}l=g.bind(null,r,l,n),g=void 0,!hi||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(g=!0),h?g!==void 0?n.addEventListener(r,l,{capture:!0,passive:g}):n.addEventListener(r,l,!0):g!==void 0?n.addEventListener(r,l,{passive:g}):n.addEventListener(r,l,!1)}function Qc(n,r,l,h,g){var y=h;if((r&1)===0&&(r&2)===0&&h!==null)e:for(;;){if(h===null)return;var T=h.tag;if(T===3||T===4){var O=h.stateNode.containerInfo;if(O===g||O.nodeType===8&&O.parentNode===g)break;if(T===4)for(T=h.return;T!==null;){var V=T.tag;if((V===3||V===4)&&(V=T.stateNode.containerInfo,V===g||V.nodeType===8&&V.parentNode===g))return;T=T.return}for(;O!==null;){if(T=ts(O),T===null)return;if(V=T.tag,V===5||V===6){h=y=T;continue e}O=O.parentNode}}h=h.return}on(function(){var he=y,Ee=W(l),we=[];e:{var Me=ep.get(n);if(Me!==void 0){var He=kc,$e=n;switch(n){case"keypress":if(Wa(l)===0)break e;case"keydown":case"keyup":He=Wv;break;case"focusin":$e="focus",He=Vc;break;case"focusout":$e="blur",He=Vc;break;case"beforeblur":case"afterblur":He=Vc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=Pf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=Iv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=Yv;break;case $f:case Zf:case Jf:He=Uv;break;case Qf:He=Kv;break;case"scroll":He=Pv;break;case"wheel":He=Zv;break;case"copy":case"cut":case"paste":He=Fv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=If}var tt=(r&4)!==0,nn=!tt&&n==="scroll",te=tt?Me!==null?Me+"Capture":null:Me;tt=[];for(var j=he,ae;j!==null;){ae=j;var Le=ae.stateNode;if(ae.tag===5&&Le!==null&&(ae=Le,te!==null&&(Le=an(j,te),Le!=null&&tt.push($o(j,Le,ae)))),nn)break;j=j.return}0<tt.length&&(Me=new He(Me,$e,null,l,Ee),we.push({event:Me,listeners:tt}))}}if((r&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Me&&l!==wt&&($e=l.relatedTarget||l.fromElement)&&(ts($e)||$e[Zi]))break e;if((He||Me)&&(Me=Ee.window===Ee?Ee:(Me=Ee.ownerDocument)?Me.defaultView||Me.parentWindow:window,He?($e=l.relatedTarget||l.toElement,He=he,$e=$e?ts($e):null,$e!==null&&(nn=On($e),$e!==nn||$e.tag!==5&&$e.tag!==6)&&($e=null)):(He=null,$e=he),He!==$e)){if(tt=Pf,Le="onMouseLeave",te="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(tt=If,Le="onPointerLeave",te="onPointerEnter",j="pointer"),nn=He==null?Me:ks(He),ae=$e==null?Me:ks($e),Me=new tt(Le,j+"leave",He,l,Ee),Me.target=nn,Me.relatedTarget=ae,Le=null,ts(Ee)===he&&(tt=new tt(te,j+"enter",$e,l,Ee),tt.target=ae,tt.relatedTarget=nn,Le=tt),nn=Le,He&&$e)t:{for(tt=He,te=$e,j=0,ae=tt;ae;ae=Os(ae))j++;for(ae=0,Le=te;Le;Le=Os(Le))ae++;for(;0<j-ae;)tt=Os(tt),j--;for(;0<ae-j;)te=Os(te),ae--;for(;j--;){if(tt===te||te!==null&&tt===te.alternate)break t;tt=Os(tt),te=Os(te)}tt=null}else tt=null;He!==null&&sp(we,Me,He,tt,!1),$e!==null&&nn!==null&&sp(we,nn,$e,tt,!0)}}e:{if(Me=he?ks(he):window,He=Me.nodeName&&Me.nodeName.toLowerCase(),He==="select"||He==="input"&&Me.type==="file")var nt=r_;else if(kf(Me))if(zf)nt=l_;else{nt=o_;var ct=s_}else(He=Me.nodeName)&&He.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(nt=a_);if(nt&&(nt=nt(n,he))){Bf(we,nt,l,Ee);break e}ct&&ct(n,Me,he),n==="focusout"&&(ct=Me._wrapperState)&&ct.controlled&&Me.type==="number"&&Je(Me,"number",Me.value)}switch(ct=he?ks(he):window,n){case"focusin":(kf(ct)||ct.contentEditable==="true")&&(Ns=ct,Yc=he,Yo=null);break;case"focusout":Yo=Yc=Ns=null;break;case"mousedown":qc=!0;break;case"contextmenu":case"mouseup":case"dragend":qc=!1,qf(we,l,Ee);break;case"selectionchange":if(h_)break;case"keydown":case"keyup":qf(we,l,Ee)}var ut;if(Gc)e:{switch(n){case"compositionstart":var mt="onCompositionStart";break e;case"compositionend":mt="onCompositionEnd";break e;case"compositionupdate":mt="onCompositionUpdate";break e}mt=void 0}else Ds?Of(n,l)&&(mt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(mt="onCompositionStart");mt&&(Df&&l.locale!=="ko"&&(Ds||mt!=="onCompositionStart"?mt==="onCompositionEnd"&&Ds&&(ut=Rf()):(Tr=Ee,Fc="value"in Tr?Tr.value:Tr.textContent,Ds=!0)),ct=Za(he,mt),0<ct.length&&(mt=new Lf(mt,n,null,l,Ee),we.push({event:mt,listeners:ct}),ut?mt.data=ut:(ut=Ff(l),ut!==null&&(mt.data=ut)))),(ut=Qv?e_(n,l):t_(n,l))&&(he=Za(he,"onBeforeInput"),0<he.length&&(Ee=new Lf("onBeforeInput","beforeinput",null,l,Ee),we.push({event:Ee,listeners:he}),Ee.data=ut))}ip(we,r)})}function $o(n,r,l){return{instance:n,listener:r,currentTarget:l}}function Za(n,r){for(var l=r+"Capture",h=[];n!==null;){var g=n,y=g.stateNode;g.tag===5&&y!==null&&(g=y,y=an(n,l),y!=null&&h.unshift($o(n,y,g)),y=an(n,r),y!=null&&h.push($o(n,y,g))),n=n.return}return h}function Os(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function sp(n,r,l,h,g){for(var y=r._reactName,T=[];l!==null&&l!==h;){var O=l,V=O.alternate,he=O.stateNode;if(V!==null&&V===h)break;O.tag===5&&he!==null&&(O=he,g?(V=an(l,y),V!=null&&T.unshift($o(l,V,O))):g||(V=an(l,y),V!=null&&T.push($o(l,V,O)))),l=l.return}T.length!==0&&n.push({event:r,listeners:T})}var m_=/\r\n?/g,g_=/\u0000|\uFFFD/g;function op(n){return(typeof n=="string"?n:""+n).replace(m_,`
`).replace(g_,"")}function Ja(n,r,l){if(r=op(r),op(n)!==r&&l)throw Error(t(425))}function Qa(){}var eu=null,tu=null;function nu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var iu=typeof setTimeout=="function"?setTimeout:void 0,v_=typeof clearTimeout=="function"?clearTimeout:void 0,ap=typeof Promise=="function"?Promise:void 0,__=typeof queueMicrotask=="function"?queueMicrotask:typeof ap<"u"?function(n){return ap.resolve(null).then(n).catch(x_)}:iu;function x_(n){setTimeout(function(){throw n})}function ru(n,r){var l=r,h=0;do{var g=l.nextSibling;if(n.removeChild(l),g&&g.nodeType===8)if(l=g.data,l==="/$"){if(h===0){n.removeChild(g),zo(r);return}h--}else l!=="$"&&l!=="$?"&&l!=="$!"||h++;l=g}while(l);zo(r)}function Ar(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function lp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Fs=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Fs,Zo="__reactProps$"+Fs,Zi="__reactContainer$"+Fs,su="__reactEvents$"+Fs,y_="__reactListeners$"+Fs,S_="__reactHandles$"+Fs;function ts(n){var r=n[Vi];if(r)return r;for(var l=n.parentNode;l;){if(r=l[Zi]||l[Vi]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=lp(n);n!==null;){if(l=n[Vi])return l;n=lp(n)}return r}n=l,l=n.parentNode}return null}function Jo(n){return n=n[Vi]||n[Zi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ks(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function el(n){return n[Zo]||null}var ou=[],Bs=-1;function br(n){return{current:n}}function Xt(n){0>Bs||(n.current=ou[Bs],ou[Bs]=null,Bs--)}function Gt(n,r){Bs++,ou[Bs]=n.current,n.current=r}var Rr={},bn=br(Rr),Yn=br(!1),ns=Rr;function zs(n,r){var l=n.type.contextTypes;if(!l)return Rr;var h=n.stateNode;if(h&&h.__reactInternalMemoizedUnmaskedChildContext===r)return h.__reactInternalMemoizedMaskedChildContext;var g={},y;for(y in l)g[y]=r[y];return h&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=g),g}function qn(n){return n=n.childContextTypes,n!=null}function tl(){Xt(Yn),Xt(bn)}function cp(n,r,l){if(bn.current!==Rr)throw Error(t(168));Gt(bn,r),Gt(Yn,l)}function up(n,r,l){var h=n.stateNode;if(r=r.childContextTypes,typeof h.getChildContext!="function")return l;h=h.getChildContext();for(var g in h)if(!(g in r))throw Error(t(108,ve(n)||"Unknown",g));return Z({},l,h)}function nl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Rr,ns=bn.current,Gt(bn,n),Gt(Yn,Yn.current),!0}function hp(n,r,l){var h=n.stateNode;if(!h)throw Error(t(169));l?(n=up(n,r,ns),h.__reactInternalMemoizedMergedChildContext=n,Xt(Yn),Xt(bn),Gt(bn,n)):Xt(Yn),Gt(Yn,l)}var Ji=null,il=!1,au=!1;function dp(n){Ji===null?Ji=[n]:Ji.push(n)}function M_(n){il=!0,dp(n)}function Cr(){if(!au&&Ji!==null){au=!0;var n=0,r=Ot;try{var l=Ji;for(Ot=1;n<l.length;n++){var h=l[n];do h=h(!0);while(h!==null)}Ji=null,il=!1}catch(g){throw Ji!==null&&(Ji=Ji.slice(n+1)),ce(Xe,Cr),g}finally{Ot=r,au=!1}}return null}var Vs=[],Hs=0,rl=null,sl=0,fi=[],pi=0,is=null,Qi=1,er="";function rs(n,r){Vs[Hs++]=sl,Vs[Hs++]=rl,rl=n,sl=r}function fp(n,r,l){fi[pi++]=Qi,fi[pi++]=er,fi[pi++]=is,is=n;var h=Qi;n=er;var g=32-lt(h)-1;h&=~(1<<g),l+=1;var y=32-lt(r)+g;if(30<y){var T=g-g%5;y=(h&(1<<T)-1).toString(32),h>>=T,g-=T,Qi=1<<32-lt(r)+g|l<<g|h,er=y+n}else Qi=1<<y|l<<g|h,er=n}function lu(n){n.return!==null&&(rs(n,1),fp(n,1,0))}function cu(n){for(;n===rl;)rl=Vs[--Hs],Vs[Hs]=null,sl=Vs[--Hs],Vs[Hs]=null;for(;n===is;)is=fi[--pi],fi[pi]=null,er=fi[--pi],fi[pi]=null,Qi=fi[--pi],fi[pi]=null}var ni=null,ii=null,qt=!1,bi=null;function pp(n,r){var l=_i(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function mp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ni=n,ii=Ar(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ni=n,ii=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=is!==null?{id:Qi,overflow:er}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=_i(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,ni=n,ii=null,!0):!1;default:return!1}}function uu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function hu(n){if(qt){var r=ii;if(r){var l=r;if(!mp(n,r)){if(uu(n))throw Error(t(418));r=Ar(l.nextSibling);var h=ni;r&&mp(n,r)?pp(h,l):(n.flags=n.flags&-4097|2,qt=!1,ni=n)}}else{if(uu(n))throw Error(t(418));n.flags=n.flags&-4097|2,qt=!1,ni=n}}}function gp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ni=n}function ol(n){if(n!==ni)return!1;if(!qt)return gp(n),qt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!nu(n.type,n.memoizedProps)),r&&(r=ii)){if(uu(n))throw vp(),Error(t(418));for(;r;)pp(n,r),r=Ar(r.nextSibling)}if(gp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){ii=Ar(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}ii=null}}else ii=ni?Ar(n.stateNode.nextSibling):null;return!0}function vp(){for(var n=ii;n;)n=Ar(n.nextSibling)}function Gs(){ii=ni=null,qt=!1}function du(n){bi===null?bi=[n]:bi.push(n)}var E_=w.ReactCurrentBatchConfig;function Qo(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var h=l.stateNode}if(!h)throw Error(t(147,n));var g=h,y=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===y?r.ref:(r=function(T){var O=g.refs;T===null?delete O[y]:O[y]=T},r._stringRef=y,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function al(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function _p(n){var r=n._init;return r(n._payload)}function xp(n){function r(te,j){if(n){var ae=te.deletions;ae===null?(te.deletions=[j],te.flags|=16):ae.push(j)}}function l(te,j){if(!n)return null;for(;j!==null;)r(te,j),j=j.sibling;return null}function h(te,j){for(te=new Map;j!==null;)j.key!==null?te.set(j.key,j):te.set(j.index,j),j=j.sibling;return te}function g(te,j){return te=Fr(te,j),te.index=0,te.sibling=null,te}function y(te,j,ae){return te.index=ae,n?(ae=te.alternate,ae!==null?(ae=ae.index,ae<j?(te.flags|=2,j):ae):(te.flags|=2,j)):(te.flags|=1048576,j)}function T(te){return n&&te.alternate===null&&(te.flags|=2),te}function O(te,j,ae,Le){return j===null||j.tag!==6?(j=ih(ae,te.mode,Le),j.return=te,j):(j=g(j,ae),j.return=te,j)}function V(te,j,ae,Le){var nt=ae.type;return nt===U?Ee(te,j,ae.props.children,Le,ae.key):j!==null&&(j.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===$&&_p(nt)===j.type)?(Le=g(j,ae.props),Le.ref=Qo(te,j,ae),Le.return=te,Le):(Le=Ll(ae.type,ae.key,ae.props,null,te.mode,Le),Le.ref=Qo(te,j,ae),Le.return=te,Le)}function he(te,j,ae,Le){return j===null||j.tag!==4||j.stateNode.containerInfo!==ae.containerInfo||j.stateNode.implementation!==ae.implementation?(j=rh(ae,te.mode,Le),j.return=te,j):(j=g(j,ae.children||[]),j.return=te,j)}function Ee(te,j,ae,Le,nt){return j===null||j.tag!==7?(j=ds(ae,te.mode,Le,nt),j.return=te,j):(j=g(j,ae),j.return=te,j)}function we(te,j,ae){if(typeof j=="string"&&j!==""||typeof j=="number")return j=ih(""+j,te.mode,ae),j.return=te,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case H:return ae=Ll(j.type,j.key,j.props,null,te.mode,ae),ae.ref=Qo(te,null,j),ae.return=te,ae;case N:return j=rh(j,te.mode,ae),j.return=te,j;case $:var Le=j._init;return we(te,Le(j._payload),ae)}if(Pe(j)||J(j))return j=ds(j,te.mode,ae,null),j.return=te,j;al(te,j)}return null}function Me(te,j,ae,Le){var nt=j!==null?j.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return nt!==null?null:O(te,j,""+ae,Le);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case H:return ae.key===nt?V(te,j,ae,Le):null;case N:return ae.key===nt?he(te,j,ae,Le):null;case $:return nt=ae._init,Me(te,j,nt(ae._payload),Le)}if(Pe(ae)||J(ae))return nt!==null?null:Ee(te,j,ae,Le,null);al(te,ae)}return null}function He(te,j,ae,Le,nt){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return te=te.get(ae)||null,O(j,te,""+Le,nt);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case H:return te=te.get(Le.key===null?ae:Le.key)||null,V(j,te,Le,nt);case N:return te=te.get(Le.key===null?ae:Le.key)||null,he(j,te,Le,nt);case $:var ct=Le._init;return He(te,j,ae,ct(Le._payload),nt)}if(Pe(Le)||J(Le))return te=te.get(ae)||null,Ee(j,te,Le,nt,null);al(j,Le)}return null}function $e(te,j,ae,Le){for(var nt=null,ct=null,ut=j,mt=j=0,_n=null;ut!==null&&mt<ae.length;mt++){ut.index>mt?(_n=ut,ut=null):_n=ut.sibling;var Dt=Me(te,ut,ae[mt],Le);if(Dt===null){ut===null&&(ut=_n);break}n&&ut&&Dt.alternate===null&&r(te,ut),j=y(Dt,j,mt),ct===null?nt=Dt:ct.sibling=Dt,ct=Dt,ut=_n}if(mt===ae.length)return l(te,ut),qt&&rs(te,mt),nt;if(ut===null){for(;mt<ae.length;mt++)ut=we(te,ae[mt],Le),ut!==null&&(j=y(ut,j,mt),ct===null?nt=ut:ct.sibling=ut,ct=ut);return qt&&rs(te,mt),nt}for(ut=h(te,ut);mt<ae.length;mt++)_n=He(ut,te,mt,ae[mt],Le),_n!==null&&(n&&_n.alternate!==null&&ut.delete(_n.key===null?mt:_n.key),j=y(_n,j,mt),ct===null?nt=_n:ct.sibling=_n,ct=_n);return n&&ut.forEach(function(kr){return r(te,kr)}),qt&&rs(te,mt),nt}function tt(te,j,ae,Le){var nt=J(ae);if(typeof nt!="function")throw Error(t(150));if(ae=nt.call(ae),ae==null)throw Error(t(151));for(var ct=nt=null,ut=j,mt=j=0,_n=null,Dt=ae.next();ut!==null&&!Dt.done;mt++,Dt=ae.next()){ut.index>mt?(_n=ut,ut=null):_n=ut.sibling;var kr=Me(te,ut,Dt.value,Le);if(kr===null){ut===null&&(ut=_n);break}n&&ut&&kr.alternate===null&&r(te,ut),j=y(kr,j,mt),ct===null?nt=kr:ct.sibling=kr,ct=kr,ut=_n}if(Dt.done)return l(te,ut),qt&&rs(te,mt),nt;if(ut===null){for(;!Dt.done;mt++,Dt=ae.next())Dt=we(te,Dt.value,Le),Dt!==null&&(j=y(Dt,j,mt),ct===null?nt=Dt:ct.sibling=Dt,ct=Dt);return qt&&rs(te,mt),nt}for(ut=h(te,ut);!Dt.done;mt++,Dt=ae.next())Dt=He(ut,te,mt,Dt.value,Le),Dt!==null&&(n&&Dt.alternate!==null&&ut.delete(Dt.key===null?mt:Dt.key),j=y(Dt,j,mt),ct===null?nt=Dt:ct.sibling=Dt,ct=Dt);return n&&ut.forEach(function(nx){return r(te,nx)}),qt&&rs(te,mt),nt}function nn(te,j,ae,Le){if(typeof ae=="object"&&ae!==null&&ae.type===U&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case H:e:{for(var nt=ae.key,ct=j;ct!==null;){if(ct.key===nt){if(nt=ae.type,nt===U){if(ct.tag===7){l(te,ct.sibling),j=g(ct,ae.props.children),j.return=te,te=j;break e}}else if(ct.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===$&&_p(nt)===ct.type){l(te,ct.sibling),j=g(ct,ae.props),j.ref=Qo(te,ct,ae),j.return=te,te=j;break e}l(te,ct);break}else r(te,ct);ct=ct.sibling}ae.type===U?(j=ds(ae.props.children,te.mode,Le,ae.key),j.return=te,te=j):(Le=Ll(ae.type,ae.key,ae.props,null,te.mode,Le),Le.ref=Qo(te,j,ae),Le.return=te,te=Le)}return T(te);case N:e:{for(ct=ae.key;j!==null;){if(j.key===ct)if(j.tag===4&&j.stateNode.containerInfo===ae.containerInfo&&j.stateNode.implementation===ae.implementation){l(te,j.sibling),j=g(j,ae.children||[]),j.return=te,te=j;break e}else{l(te,j);break}else r(te,j);j=j.sibling}j=rh(ae,te.mode,Le),j.return=te,te=j}return T(te);case $:return ct=ae._init,nn(te,j,ct(ae._payload),Le)}if(Pe(ae))return $e(te,j,ae,Le);if(J(ae))return tt(te,j,ae,Le);al(te,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,j!==null&&j.tag===6?(l(te,j.sibling),j=g(j,ae),j.return=te,te=j):(l(te,j),j=ih(ae,te.mode,Le),j.return=te,te=j),T(te)):l(te,j)}return nn}var Ws=xp(!0),yp=xp(!1),ll=br(null),cl=null,js=null,fu=null;function pu(){fu=js=cl=null}function mu(n){var r=ll.current;Xt(ll),n._currentValue=r}function gu(n,r,l){for(;n!==null;){var h=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,h!==null&&(h.childLanes|=r)):h!==null&&(h.childLanes&r)!==r&&(h.childLanes|=r),n===l)break;n=n.return}}function Xs(n,r){cl=n,fu=js=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Kn=!0),n.firstContext=null)}function mi(n){var r=n._currentValue;if(fu!==n)if(n={context:n,memoizedValue:r,next:null},js===null){if(cl===null)throw Error(t(308));js=n,cl.dependencies={lanes:0,firstContext:n}}else js=js.next=n;return r}var ss=null;function vu(n){ss===null?ss=[n]:ss.push(n)}function Sp(n,r,l,h){var g=r.interleaved;return g===null?(l.next=l,vu(r)):(l.next=g.next,g.next=l),r.interleaved=l,tr(n,h)}function tr(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Pr=!1;function _u(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Mp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function nr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Lr(n,r,l){var h=n.updateQueue;if(h===null)return null;if(h=h.shared,(Lt&2)!==0){var g=h.pending;return g===null?r.next=r:(r.next=g.next,g.next=r),h.pending=r,tr(n,l)}return g=h.interleaved,g===null?(r.next=r,vu(h)):(r.next=g.next,g.next=r),h.interleaved=r,tr(n,l)}function ul(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var h=r.lanes;h&=n.pendingLanes,l|=h,r.lanes=l,Ps(n,l)}}function Ep(n,r){var l=n.updateQueue,h=n.alternate;if(h!==null&&(h=h.updateQueue,l===h)){var g=null,y=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};y===null?g=y=T:y=y.next=T,l=l.next}while(l!==null);y===null?g=y=r:y=y.next=r}else g=y=r;l={baseState:h.baseState,firstBaseUpdate:g,lastBaseUpdate:y,shared:h.shared,effects:h.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function hl(n,r,l,h){var g=n.updateQueue;Pr=!1;var y=g.firstBaseUpdate,T=g.lastBaseUpdate,O=g.shared.pending;if(O!==null){g.shared.pending=null;var V=O,he=V.next;V.next=null,T===null?y=he:T.next=he,T=V;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,O=Ee.lastBaseUpdate,O!==T&&(O===null?Ee.firstBaseUpdate=he:O.next=he,Ee.lastBaseUpdate=V))}if(y!==null){var we=g.baseState;T=0,Ee=he=V=null,O=y;do{var Me=O.lane,He=O.eventTime;if((h&Me)===Me){Ee!==null&&(Ee=Ee.next={eventTime:He,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var $e=n,tt=O;switch(Me=r,He=l,tt.tag){case 1:if($e=tt.payload,typeof $e=="function"){we=$e.call(He,we,Me);break e}we=$e;break e;case 3:$e.flags=$e.flags&-65537|128;case 0:if($e=tt.payload,Me=typeof $e=="function"?$e.call(He,we,Me):$e,Me==null)break e;we=Z({},we,Me);break e;case 2:Pr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,Me=g.effects,Me===null?g.effects=[O]:Me.push(O))}else He={eventTime:He,lane:Me,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Ee===null?(he=Ee=He,V=we):Ee=Ee.next=He,T|=Me;if(O=O.next,O===null){if(O=g.shared.pending,O===null)break;Me=O,O=Me.next,Me.next=null,g.lastBaseUpdate=Me,g.shared.pending=null}}while(!0);if(Ee===null&&(V=we),g.baseState=V,g.firstBaseUpdate=he,g.lastBaseUpdate=Ee,r=g.shared.interleaved,r!==null){g=r;do T|=g.lane,g=g.next;while(g!==r)}else y===null&&(g.shared.lanes=0);ls|=T,n.lanes=T,n.memoizedState=we}}function Tp(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var h=n[r],g=h.callback;if(g!==null){if(h.callback=null,h=l,typeof g!="function")throw Error(t(191,g));g.call(h)}}}var ea={},Hi=br(ea),ta=br(ea),na=br(ea);function os(n){if(n===ea)throw Error(t(174));return n}function xu(n,r){switch(Gt(na,r),Gt(ta,n),Gt(Hi,ea),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:je(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=je(r,n)}Xt(Hi),Gt(Hi,r)}function Ys(){Xt(Hi),Xt(ta),Xt(na)}function wp(n){os(na.current);var r=os(Hi.current),l=je(r,n.type);r!==l&&(Gt(ta,n),Gt(Hi,l))}function yu(n){ta.current===n&&(Xt(Hi),Xt(ta))}var Zt=br(0);function dl(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Su=[];function Mu(){for(var n=0;n<Su.length;n++)Su[n]._workInProgressVersionPrimary=null;Su.length=0}var fl=w.ReactCurrentDispatcher,Eu=w.ReactCurrentBatchConfig,as=0,Jt=null,cn=null,gn=null,pl=!1,ia=!1,ra=0,T_=0;function Rn(){throw Error(t(321))}function Tu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Ai(n[l],r[l]))return!1;return!0}function wu(n,r,l,h,g,y){if(as=y,Jt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,fl.current=n===null||n.memoizedState===null?R_:C_,n=l(h,g),ia){y=0;do{if(ia=!1,ra=0,25<=y)throw Error(t(301));y+=1,gn=cn=null,r.updateQueue=null,fl.current=P_,n=l(h,g)}while(ia)}if(fl.current=vl,r=cn!==null&&cn.next!==null,as=0,gn=cn=Jt=null,pl=!1,r)throw Error(t(300));return n}function Au(){var n=ra!==0;return ra=0,n}function Gi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Jt.memoizedState=gn=n:gn=gn.next=n,gn}function gi(){if(cn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=cn.next;var r=gn===null?Jt.memoizedState:gn.next;if(r!==null)gn=r,cn=n;else{if(n===null)throw Error(t(310));cn=n,n={memoizedState:cn.memoizedState,baseState:cn.baseState,baseQueue:cn.baseQueue,queue:cn.queue,next:null},gn===null?Jt.memoizedState=gn=n:gn=gn.next=n}return gn}function sa(n,r){return typeof r=="function"?r(n):r}function bu(n){var r=gi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var h=cn,g=h.baseQueue,y=l.pending;if(y!==null){if(g!==null){var T=g.next;g.next=y.next,y.next=T}h.baseQueue=g=y,l.pending=null}if(g!==null){y=g.next,h=h.baseState;var O=T=null,V=null,he=y;do{var Ee=he.lane;if((as&Ee)===Ee)V!==null&&(V=V.next={lane:0,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),h=he.hasEagerState?he.eagerState:n(h,he.action);else{var we={lane:Ee,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null};V===null?(O=V=we,T=h):V=V.next=we,Jt.lanes|=Ee,ls|=Ee}he=he.next}while(he!==null&&he!==y);V===null?T=h:V.next=O,Ai(h,r.memoizedState)||(Kn=!0),r.memoizedState=h,r.baseState=T,r.baseQueue=V,l.lastRenderedState=h}if(n=l.interleaved,n!==null){g=n;do y=g.lane,Jt.lanes|=y,ls|=y,g=g.next;while(g!==n)}else g===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Ru(n){var r=gi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var h=l.dispatch,g=l.pending,y=r.memoizedState;if(g!==null){l.pending=null;var T=g=g.next;do y=n(y,T.action),T=T.next;while(T!==g);Ai(y,r.memoizedState)||(Kn=!0),r.memoizedState=y,r.baseQueue===null&&(r.baseState=y),l.lastRenderedState=y}return[y,h]}function Ap(){}function bp(n,r){var l=Jt,h=gi(),g=r(),y=!Ai(h.memoizedState,g);if(y&&(h.memoizedState=g,Kn=!0),h=h.queue,Cu(Pp.bind(null,l,h,n),[n]),h.getSnapshot!==r||y||gn!==null&&gn.memoizedState.tag&1){if(l.flags|=2048,oa(9,Cp.bind(null,l,h,g,r),void 0,null),vn===null)throw Error(t(349));(as&30)!==0||Rp(l,r,g)}return g}function Rp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=Jt.updateQueue,r===null?(r={lastEffect:null,stores:null},Jt.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Cp(n,r,l,h){r.value=l,r.getSnapshot=h,Lp(r)&&Ip(n)}function Pp(n,r,l){return l(function(){Lp(r)&&Ip(n)})}function Lp(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Ai(n,l)}catch{return!0}}function Ip(n){var r=tr(n,1);r!==null&&Li(r,n,1,-1)}function Dp(n){var r=Gi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:n},r.queue=n,n=n.dispatch=b_.bind(null,Jt,n),[r.memoizedState,n]}function oa(n,r,l,h){return n={tag:n,create:r,destroy:l,deps:h,next:null},r=Jt.updateQueue,r===null?(r={lastEffect:null,stores:null},Jt.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(h=l.next,l.next=n,n.next=h,r.lastEffect=n)),n}function Np(){return gi().memoizedState}function ml(n,r,l,h){var g=Gi();Jt.flags|=n,g.memoizedState=oa(1|r,l,void 0,h===void 0?null:h)}function gl(n,r,l,h){var g=gi();h=h===void 0?null:h;var y=void 0;if(cn!==null){var T=cn.memoizedState;if(y=T.destroy,h!==null&&Tu(h,T.deps)){g.memoizedState=oa(r,l,y,h);return}}Jt.flags|=n,g.memoizedState=oa(1|r,l,y,h)}function Up(n,r){return ml(8390656,8,n,r)}function Cu(n,r){return gl(2048,8,n,r)}function Op(n,r){return gl(4,2,n,r)}function Fp(n,r){return gl(4,4,n,r)}function kp(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Bp(n,r,l){return l=l!=null?l.concat([n]):null,gl(4,4,kp.bind(null,r,n),l)}function Pu(){}function zp(n,r){var l=gi();r=r===void 0?null:r;var h=l.memoizedState;return h!==null&&r!==null&&Tu(r,h[1])?h[0]:(l.memoizedState=[n,r],n)}function Vp(n,r){var l=gi();r=r===void 0?null:r;var h=l.memoizedState;return h!==null&&r!==null&&Tu(r,h[1])?h[0]:(n=n(),l.memoizedState=[n,r],n)}function Hp(n,r,l){return(as&21)===0?(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=l):(Ai(l,r)||(l=Ut(),Jt.lanes|=l,ls|=l,n.baseState=!0),r)}function w_(n,r){var l=Ot;Ot=l!==0&&4>l?l:4,n(!0);var h=Eu.transition;Eu.transition={};try{n(!1),r()}finally{Ot=l,Eu.transition=h}}function Gp(){return gi().memoizedState}function A_(n,r,l){var h=Ur(n);if(l={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null},Wp(n))jp(r,l);else if(l=Sp(n,r,l,h),l!==null){var g=kn();Li(l,n,h,g),Xp(l,r,h)}}function b_(n,r,l){var h=Ur(n),g={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null};if(Wp(n))jp(r,g);else{var y=n.alternate;if(n.lanes===0&&(y===null||y.lanes===0)&&(y=r.lastRenderedReducer,y!==null))try{var T=r.lastRenderedState,O=y(T,l);if(g.hasEagerState=!0,g.eagerState=O,Ai(O,T)){var V=r.interleaved;V===null?(g.next=g,vu(r)):(g.next=V.next,V.next=g),r.interleaved=g;return}}catch{}finally{}l=Sp(n,r,g,h),l!==null&&(g=kn(),Li(l,n,h,g),Xp(l,r,h))}}function Wp(n){var r=n.alternate;return n===Jt||r!==null&&r===Jt}function jp(n,r){ia=pl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function Xp(n,r,l){if((l&4194240)!==0){var h=r.lanes;h&=n.pendingLanes,l|=h,r.lanes=l,Ps(n,l)}}var vl={readContext:mi,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},R_={readContext:mi,useCallback:function(n,r){return Gi().memoizedState=[n,r===void 0?null:r],n},useContext:mi,useEffect:Up,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,ml(4194308,4,kp.bind(null,r,n),l)},useLayoutEffect:function(n,r){return ml(4194308,4,n,r)},useInsertionEffect:function(n,r){return ml(4,2,n,r)},useMemo:function(n,r){var l=Gi();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var h=Gi();return r=l!==void 0?l(r):r,h.memoizedState=h.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},h.queue=n,n=n.dispatch=A_.bind(null,Jt,n),[h.memoizedState,n]},useRef:function(n){var r=Gi();return n={current:n},r.memoizedState=n},useState:Dp,useDebugValue:Pu,useDeferredValue:function(n){return Gi().memoizedState=n},useTransition:function(){var n=Dp(!1),r=n[0];return n=w_.bind(null,n[1]),Gi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var h=Jt,g=Gi();if(qt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),vn===null)throw Error(t(349));(as&30)!==0||Rp(h,r,l)}g.memoizedState=l;var y={value:l,getSnapshot:r};return g.queue=y,Up(Pp.bind(null,h,y,n),[n]),h.flags|=2048,oa(9,Cp.bind(null,h,y,l,r),void 0,null),l},useId:function(){var n=Gi(),r=vn.identifierPrefix;if(qt){var l=er,h=Qi;l=(h&~(1<<32-lt(h)-1)).toString(32)+l,r=":"+r+"R"+l,l=ra++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=T_++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},C_={readContext:mi,useCallback:zp,useContext:mi,useEffect:Cu,useImperativeHandle:Bp,useInsertionEffect:Op,useLayoutEffect:Fp,useMemo:Vp,useReducer:bu,useRef:Np,useState:function(){return bu(sa)},useDebugValue:Pu,useDeferredValue:function(n){var r=gi();return Hp(r,cn.memoizedState,n)},useTransition:function(){var n=bu(sa)[0],r=gi().memoizedState;return[n,r]},useMutableSource:Ap,useSyncExternalStore:bp,useId:Gp,unstable_isNewReconciler:!1},P_={readContext:mi,useCallback:zp,useContext:mi,useEffect:Cu,useImperativeHandle:Bp,useInsertionEffect:Op,useLayoutEffect:Fp,useMemo:Vp,useReducer:Ru,useRef:Np,useState:function(){return Ru(sa)},useDebugValue:Pu,useDeferredValue:function(n){var r=gi();return cn===null?r.memoizedState=n:Hp(r,cn.memoizedState,n)},useTransition:function(){var n=Ru(sa)[0],r=gi().memoizedState;return[n,r]},useMutableSource:Ap,useSyncExternalStore:bp,useId:Gp,unstable_isNewReconciler:!1};function Ri(n,r){if(n&&n.defaultProps){r=Z({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Lu(n,r,l,h){r=n.memoizedState,l=l(h,r),l=l==null?r:Z({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var _l={isMounted:function(n){return(n=n._reactInternals)?On(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var h=kn(),g=Ur(n),y=nr(h,g);y.payload=r,l!=null&&(y.callback=l),r=Lr(n,y,g),r!==null&&(Li(r,n,g,h),ul(r,n,g))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var h=kn(),g=Ur(n),y=nr(h,g);y.tag=1,y.payload=r,l!=null&&(y.callback=l),r=Lr(n,y,g),r!==null&&(Li(r,n,g,h),ul(r,n,g))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=kn(),h=Ur(n),g=nr(l,h);g.tag=2,r!=null&&(g.callback=r),r=Lr(n,g,h),r!==null&&(Li(r,n,h,l),ul(r,n,h))}};function Yp(n,r,l,h,g,y,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(h,y,T):r.prototype&&r.prototype.isPureReactComponent?!Xo(l,h)||!Xo(g,y):!0}function qp(n,r,l){var h=!1,g=Rr,y=r.contextType;return typeof y=="object"&&y!==null?y=mi(y):(g=qn(r)?ns:bn.current,h=r.contextTypes,y=(h=h!=null)?zs(n,g):Rr),r=new r(l,y),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=_l,n.stateNode=r,r._reactInternals=n,h&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=g,n.__reactInternalMemoizedMaskedChildContext=y),r}function Kp(n,r,l,h){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,h),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,h),r.state!==n&&_l.enqueueReplaceState(r,r.state,null)}function Iu(n,r,l,h){var g=n.stateNode;g.props=l,g.state=n.memoizedState,g.refs={},_u(n);var y=r.contextType;typeof y=="object"&&y!==null?g.context=mi(y):(y=qn(r)?ns:bn.current,g.context=zs(n,y)),g.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(Lu(n,r,y,l),g.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(r=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),r!==g.state&&_l.enqueueReplaceState(g,g.state,null),hl(n,l,g,h),g.state=n.memoizedState),typeof g.componentDidMount=="function"&&(n.flags|=4194308)}function qs(n,r){try{var l="",h=r;do l+=me(h),h=h.return;while(h);var g=l}catch(y){g=`
Error generating stack: `+y.message+`
`+y.stack}return{value:n,source:r,stack:g,digest:null}}function Du(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function Nu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var L_=typeof WeakMap=="function"?WeakMap:Map;function $p(n,r,l){l=nr(-1,l),l.tag=3,l.payload={element:null};var h=r.value;return l.callback=function(){wl||(wl=!0,Ku=h),Nu(n,r)},l}function Zp(n,r,l){l=nr(-1,l),l.tag=3;var h=n.type.getDerivedStateFromError;if(typeof h=="function"){var g=r.value;l.payload=function(){return h(g)},l.callback=function(){Nu(n,r)}}var y=n.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(l.callback=function(){Nu(n,r),typeof h!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),l}function Jp(n,r,l){var h=n.pingCache;if(h===null){h=n.pingCache=new L_;var g=new Set;h.set(r,g)}else g=h.get(r),g===void 0&&(g=new Set,h.set(r,g));g.has(l)||(g.add(l),n=j_.bind(null,n,r,l),r.then(n,n))}function Qp(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function em(n,r,l,h,g){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=nr(-1,1),r.tag=2,Lr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=g,n)}var I_=w.ReactCurrentOwner,Kn=!1;function Fn(n,r,l,h){r.child=n===null?yp(r,null,l,h):Ws(r,n.child,l,h)}function tm(n,r,l,h,g){l=l.render;var y=r.ref;return Xs(r,g),h=wu(n,r,l,h,y,g),l=Au(),n!==null&&!Kn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~g,ir(n,r,g)):(qt&&l&&lu(r),r.flags|=1,Fn(n,r,h,g),r.child)}function nm(n,r,l,h,g){if(n===null){var y=l.type;return typeof y=="function"&&!nh(y)&&y.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=y,im(n,r,y,h,g)):(n=Ll(l.type,null,h,r,r.mode,g),n.ref=r.ref,n.return=r,r.child=n)}if(y=n.child,(n.lanes&g)===0){var T=y.memoizedProps;if(l=l.compare,l=l!==null?l:Xo,l(T,h)&&n.ref===r.ref)return ir(n,r,g)}return r.flags|=1,n=Fr(y,h),n.ref=r.ref,n.return=r,r.child=n}function im(n,r,l,h,g){if(n!==null){var y=n.memoizedProps;if(Xo(y,h)&&n.ref===r.ref)if(Kn=!1,r.pendingProps=h=y,(n.lanes&g)!==0)(n.flags&131072)!==0&&(Kn=!0);else return r.lanes=n.lanes,ir(n,r,g)}return Uu(n,r,l,h,g)}function rm(n,r,l){var h=r.pendingProps,g=h.children,y=n!==null?n.memoizedState:null;if(h.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt($s,ri),ri|=l;else{if((l&1073741824)===0)return n=y!==null?y.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Gt($s,ri),ri|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},h=y!==null?y.baseLanes:l,Gt($s,ri),ri|=h}else y!==null?(h=y.baseLanes|l,r.memoizedState=null):h=l,Gt($s,ri),ri|=h;return Fn(n,r,g,l),r.child}function sm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Uu(n,r,l,h,g){var y=qn(l)?ns:bn.current;return y=zs(r,y),Xs(r,g),l=wu(n,r,l,h,y,g),h=Au(),n!==null&&!Kn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~g,ir(n,r,g)):(qt&&h&&lu(r),r.flags|=1,Fn(n,r,l,g),r.child)}function om(n,r,l,h,g){if(qn(l)){var y=!0;nl(r)}else y=!1;if(Xs(r,g),r.stateNode===null)yl(n,r),qp(r,l,h),Iu(r,l,h,g),h=!0;else if(n===null){var T=r.stateNode,O=r.memoizedProps;T.props=O;var V=T.context,he=l.contextType;typeof he=="object"&&he!==null?he=mi(he):(he=qn(l)?ns:bn.current,he=zs(r,he));var Ee=l.getDerivedStateFromProps,we=typeof Ee=="function"||typeof T.getSnapshotBeforeUpdate=="function";we||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==h||V!==he)&&Kp(r,T,h,he),Pr=!1;var Me=r.memoizedState;T.state=Me,hl(r,h,T,g),V=r.memoizedState,O!==h||Me!==V||Yn.current||Pr?(typeof Ee=="function"&&(Lu(r,l,Ee,h),V=r.memoizedState),(O=Pr||Yp(r,l,O,h,Me,V,he))?(we||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=h,r.memoizedState=V),T.props=h,T.state=V,T.context=he,h=O):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),h=!1)}else{T=r.stateNode,Mp(n,r),O=r.memoizedProps,he=r.type===r.elementType?O:Ri(r.type,O),T.props=he,we=r.pendingProps,Me=T.context,V=l.contextType,typeof V=="object"&&V!==null?V=mi(V):(V=qn(l)?ns:bn.current,V=zs(r,V));var He=l.getDerivedStateFromProps;(Ee=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==we||Me!==V)&&Kp(r,T,h,V),Pr=!1,Me=r.memoizedState,T.state=Me,hl(r,h,T,g);var $e=r.memoizedState;O!==we||Me!==$e||Yn.current||Pr?(typeof He=="function"&&(Lu(r,l,He,h),$e=r.memoizedState),(he=Pr||Yp(r,l,he,h,Me,$e,V)||!1)?(Ee||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(h,$e,V),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(h,$e,V)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=1024),r.memoizedProps=h,r.memoizedState=$e),T.props=h,T.state=$e,T.context=V,h=he):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=1024),h=!1)}return Ou(n,r,l,h,y,g)}function Ou(n,r,l,h,g,y){sm(n,r);var T=(r.flags&128)!==0;if(!h&&!T)return g&&hp(r,l,!1),ir(n,r,y);h=r.stateNode,I_.current=r;var O=T&&typeof l.getDerivedStateFromError!="function"?null:h.render();return r.flags|=1,n!==null&&T?(r.child=Ws(r,n.child,null,y),r.child=Ws(r,null,O,y)):Fn(n,r,O,y),r.memoizedState=h.state,g&&hp(r,l,!0),r.child}function am(n){var r=n.stateNode;r.pendingContext?cp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&cp(n,r.context,!1),xu(n,r.containerInfo)}function lm(n,r,l,h,g){return Gs(),du(g),r.flags|=256,Fn(n,r,l,h),r.child}var Fu={dehydrated:null,treeContext:null,retryLane:0};function ku(n){return{baseLanes:n,cachePool:null,transitions:null}}function cm(n,r,l){var h=r.pendingProps,g=Zt.current,y=!1,T=(r.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(g&2)!==0),O?(y=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(g|=1),Gt(Zt,g&1),n===null)return hu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=h.children,n=h.fallback,y?(h=r.mode,y=r.child,T={mode:"hidden",children:T},(h&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=T):y=Il(T,h,0,null),n=ds(n,h,l,null),y.return=r,n.return=r,y.sibling=n,r.child=y,r.child.memoizedState=ku(l),r.memoizedState=Fu,n):Bu(r,T));if(g=n.memoizedState,g!==null&&(O=g.dehydrated,O!==null))return D_(n,r,T,h,O,g,l);if(y){y=h.fallback,T=r.mode,g=n.child,O=g.sibling;var V={mode:"hidden",children:h.children};return(T&1)===0&&r.child!==g?(h=r.child,h.childLanes=0,h.pendingProps=V,r.deletions=null):(h=Fr(g,V),h.subtreeFlags=g.subtreeFlags&14680064),O!==null?y=Fr(O,y):(y=ds(y,T,l,null),y.flags|=2),y.return=r,h.return=r,h.sibling=y,r.child=h,h=y,y=r.child,T=n.child.memoizedState,T=T===null?ku(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},y.memoizedState=T,y.childLanes=n.childLanes&~l,r.memoizedState=Fu,h}return y=n.child,n=y.sibling,h=Fr(y,{mode:"visible",children:h.children}),(r.mode&1)===0&&(h.lanes=l),h.return=r,h.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=h,r.memoizedState=null,h}function Bu(n,r){return r=Il({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function xl(n,r,l,h){return h!==null&&du(h),Ws(r,n.child,null,l),n=Bu(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function D_(n,r,l,h,g,y,T){if(l)return r.flags&256?(r.flags&=-257,h=Du(Error(t(422))),xl(n,r,T,h)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(y=h.fallback,g=r.mode,h=Il({mode:"visible",children:h.children},g,0,null),y=ds(y,g,T,null),y.flags|=2,h.return=r,y.return=r,h.sibling=y,r.child=h,(r.mode&1)!==0&&Ws(r,n.child,null,T),r.child.memoizedState=ku(T),r.memoizedState=Fu,y);if((r.mode&1)===0)return xl(n,r,T,null);if(g.data==="$!"){if(h=g.nextSibling&&g.nextSibling.dataset,h)var O=h.dgst;return h=O,y=Error(t(419)),h=Du(y,h,void 0),xl(n,r,T,h)}if(O=(T&n.childLanes)!==0,Kn||O){if(h=vn,h!==null){switch(T&-T){case 4:g=2;break;case 16:g=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:g=32;break;case 536870912:g=268435456;break;default:g=0}g=(g&(h.suspendedLanes|T))!==0?0:g,g!==0&&g!==y.retryLane&&(y.retryLane=g,tr(n,g),Li(h,n,g,-1))}return th(),h=Du(Error(t(421))),xl(n,r,T,h)}return g.data==="$?"?(r.flags|=128,r.child=n.child,r=X_.bind(null,n),g._reactRetry=r,null):(n=y.treeContext,ii=Ar(g.nextSibling),ni=r,qt=!0,bi=null,n!==null&&(fi[pi++]=Qi,fi[pi++]=er,fi[pi++]=is,Qi=n.id,er=n.overflow,is=r),r=Bu(r,h.children),r.flags|=4096,r)}function um(n,r,l){n.lanes|=r;var h=n.alternate;h!==null&&(h.lanes|=r),gu(n.return,r,l)}function zu(n,r,l,h,g){var y=n.memoizedState;y===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:h,tail:l,tailMode:g}:(y.isBackwards=r,y.rendering=null,y.renderingStartTime=0,y.last=h,y.tail=l,y.tailMode=g)}function hm(n,r,l){var h=r.pendingProps,g=h.revealOrder,y=h.tail;if(Fn(n,r,h.children,l),h=Zt.current,(h&2)!==0)h=h&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&um(n,l,r);else if(n.tag===19)um(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}h&=1}if(Gt(Zt,h),(r.mode&1)===0)r.memoizedState=null;else switch(g){case"forwards":for(l=r.child,g=null;l!==null;)n=l.alternate,n!==null&&dl(n)===null&&(g=l),l=l.sibling;l=g,l===null?(g=r.child,r.child=null):(g=l.sibling,l.sibling=null),zu(r,!1,g,l,y);break;case"backwards":for(l=null,g=r.child,r.child=null;g!==null;){if(n=g.alternate,n!==null&&dl(n)===null){r.child=g;break}n=g.sibling,g.sibling=l,l=g,g=n}zu(r,!0,l,null,y);break;case"together":zu(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function yl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function ir(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),ls|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=Fr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=Fr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function N_(n,r,l){switch(r.tag){case 3:am(r),Gs();break;case 5:wp(r);break;case 1:qn(r.type)&&nl(r);break;case 4:xu(r,r.stateNode.containerInfo);break;case 10:var h=r.type._context,g=r.memoizedProps.value;Gt(ll,h._currentValue),h._currentValue=g;break;case 13:if(h=r.memoizedState,h!==null)return h.dehydrated!==null?(Gt(Zt,Zt.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?cm(n,r,l):(Gt(Zt,Zt.current&1),n=ir(n,r,l),n!==null?n.sibling:null);Gt(Zt,Zt.current&1);break;case 19:if(h=(l&r.childLanes)!==0,(n.flags&128)!==0){if(h)return hm(n,r,l);r.flags|=128}if(g=r.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),Gt(Zt,Zt.current),h)break;return null;case 22:case 23:return r.lanes=0,rm(n,r,l)}return ir(n,r,l)}var dm,Vu,fm,pm;dm=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Vu=function(){},fm=function(n,r,l,h){var g=n.memoizedProps;if(g!==h){n=r.stateNode,os(Hi.current);var y=null;switch(l){case"input":g=q(n,g),h=q(n,h),y=[];break;case"select":g=Z({},g,{value:void 0}),h=Z({},h,{value:void 0}),y=[];break;case"textarea":g=A(n,g),h=A(n,h),y=[];break;default:typeof g.onClick!="function"&&typeof h.onClick=="function"&&(n.onclick=Qa)}pt(l,h);var T;l=null;for(he in g)if(!h.hasOwnProperty(he)&&g.hasOwnProperty(he)&&g[he]!=null)if(he==="style"){var O=g[he];for(T in O)O.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else he!=="dangerouslySetInnerHTML"&&he!=="children"&&he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&he!=="autoFocus"&&(s.hasOwnProperty(he)?y||(y=[]):(y=y||[]).push(he,null));for(he in h){var V=h[he];if(O=g!=null?g[he]:void 0,h.hasOwnProperty(he)&&V!==O&&(V!=null||O!=null))if(he==="style")if(O){for(T in O)!O.hasOwnProperty(T)||V&&V.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in V)V.hasOwnProperty(T)&&O[T]!==V[T]&&(l||(l={}),l[T]=V[T])}else l||(y||(y=[]),y.push(he,l)),l=V;else he==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,O=O?O.__html:void 0,V!=null&&O!==V&&(y=y||[]).push(he,V)):he==="children"?typeof V!="string"&&typeof V!="number"||(y=y||[]).push(he,""+V):he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&(s.hasOwnProperty(he)?(V!=null&&he==="onScroll"&&jt("scroll",n),y||O===V||(y=[])):(y=y||[]).push(he,V))}l&&(y=y||[]).push("style",l);var he=y;(r.updateQueue=he)&&(r.flags|=4)}},pm=function(n,r,l,h){l!==h&&(r.flags|=4)};function aa(n,r){if(!qt)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var h=null;l!==null;)l.alternate!==null&&(h=l),l=l.sibling;h===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:h.sibling=null}}function Cn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,h=0;if(r)for(var g=n.child;g!==null;)l|=g.lanes|g.childLanes,h|=g.subtreeFlags&14680064,h|=g.flags&14680064,g.return=n,g=g.sibling;else for(g=n.child;g!==null;)l|=g.lanes|g.childLanes,h|=g.subtreeFlags,h|=g.flags,g.return=n,g=g.sibling;return n.subtreeFlags|=h,n.childLanes=l,r}function U_(n,r,l){var h=r.pendingProps;switch(cu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(r),null;case 1:return qn(r.type)&&tl(),Cn(r),null;case 3:return h=r.stateNode,Ys(),Xt(Yn),Xt(bn),Mu(),h.pendingContext&&(h.context=h.pendingContext,h.pendingContext=null),(n===null||n.child===null)&&(ol(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,bi!==null&&(Ju(bi),bi=null))),Vu(n,r),Cn(r),null;case 5:yu(r);var g=os(na.current);if(l=r.type,n!==null&&r.stateNode!=null)fm(n,r,l,h,g),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!h){if(r.stateNode===null)throw Error(t(166));return Cn(r),null}if(n=os(Hi.current),ol(r)){h=r.stateNode,l=r.type;var y=r.memoizedProps;switch(h[Vi]=r,h[Zo]=y,n=(r.mode&1)!==0,l){case"dialog":jt("cancel",h),jt("close",h);break;case"iframe":case"object":case"embed":jt("load",h);break;case"video":case"audio":for(g=0;g<qo.length;g++)jt(qo[g],h);break;case"source":jt("error",h);break;case"img":case"image":case"link":jt("error",h),jt("load",h);break;case"details":jt("toggle",h);break;case"input":mn(h,y),jt("invalid",h);break;case"select":h._wrapperState={wasMultiple:!!y.multiple},jt("invalid",h);break;case"textarea":ne(h,y),jt("invalid",h)}pt(l,y),g=null;for(var T in y)if(y.hasOwnProperty(T)){var O=y[T];T==="children"?typeof O=="string"?h.textContent!==O&&(y.suppressHydrationWarning!==!0&&Ja(h.textContent,O,n),g=["children",O]):typeof O=="number"&&h.textContent!==""+O&&(y.suppressHydrationWarning!==!0&&Ja(h.textContent,O,n),g=["children",""+O]):s.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&jt("scroll",h)}switch(l){case"input":rt(h),K(h,y,!0);break;case"textarea":rt(h),_e(h);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(h.onclick=Qa)}h=g,r.updateQueue=h,h!==null&&(r.flags|=4)}else{T=g.nodeType===9?g:g.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof h.is=="string"?n=T.createElement(l,{is:h.is}):(n=T.createElement(l),l==="select"&&(T=n,h.multiple?T.multiple=!0:h.size&&(T.size=h.size))):n=T.createElementNS(n,l),n[Vi]=r,n[Zo]=h,dm(n,r,!1,!1),r.stateNode=n;e:{switch(T=at(l,h),l){case"dialog":jt("cancel",n),jt("close",n),g=h;break;case"iframe":case"object":case"embed":jt("load",n),g=h;break;case"video":case"audio":for(g=0;g<qo.length;g++)jt(qo[g],n);g=h;break;case"source":jt("error",n),g=h;break;case"img":case"image":case"link":jt("error",n),jt("load",n),g=h;break;case"details":jt("toggle",n),g=h;break;case"input":mn(n,h),g=q(n,h),jt("invalid",n);break;case"option":g=h;break;case"select":n._wrapperState={wasMultiple:!!h.multiple},g=Z({},h,{value:void 0}),jt("invalid",n);break;case"textarea":ne(n,h),g=A(n,h),jt("invalid",n);break;default:g=h}pt(l,g),O=g;for(y in O)if(O.hasOwnProperty(y)){var V=O[y];y==="style"?Ge(n,V):y==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&ye(n,V)):y==="children"?typeof V=="string"?(l!=="textarea"||V!=="")&&ot(n,V):typeof V=="number"&&ot(n,""+V):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(s.hasOwnProperty(y)?V!=null&&y==="onScroll"&&jt("scroll",n):V!=null&&C(n,y,V,T))}switch(l){case"input":rt(n),K(n,h,!1);break;case"textarea":rt(n),_e(n);break;case"option":h.value!=null&&n.setAttribute("value",""+Te(h.value));break;case"select":n.multiple=!!h.multiple,y=h.value,y!=null?I(n,!!h.multiple,y,!1):h.defaultValue!=null&&I(n,!!h.multiple,h.defaultValue,!0);break;default:typeof g.onClick=="function"&&(n.onclick=Qa)}switch(l){case"button":case"input":case"select":case"textarea":h=!!h.autoFocus;break e;case"img":h=!0;break e;default:h=!1}}h&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Cn(r),null;case 6:if(n&&r.stateNode!=null)pm(n,r,n.memoizedProps,h);else{if(typeof h!="string"&&r.stateNode===null)throw Error(t(166));if(l=os(na.current),os(Hi.current),ol(r)){if(h=r.stateNode,l=r.memoizedProps,h[Vi]=r,(y=h.nodeValue!==l)&&(n=ni,n!==null))switch(n.tag){case 3:Ja(h.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ja(h.nodeValue,l,(n.mode&1)!==0)}y&&(r.flags|=4)}else h=(l.nodeType===9?l:l.ownerDocument).createTextNode(h),h[Vi]=r,r.stateNode=h}return Cn(r),null;case 13:if(Xt(Zt),h=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(qt&&ii!==null&&(r.mode&1)!==0&&(r.flags&128)===0)vp(),Gs(),r.flags|=98560,y=!1;else if(y=ol(r),h!==null&&h.dehydrated!==null){if(n===null){if(!y)throw Error(t(318));if(y=r.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[Vi]=r}else Gs(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Cn(r),y=!1}else bi!==null&&(Ju(bi),bi=null),y=!0;if(!y)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(h=h!==null,h!==(n!==null&&n.memoizedState!==null)&&h&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(Zt.current&1)!==0?un===0&&(un=3):th())),r.updateQueue!==null&&(r.flags|=4),Cn(r),null);case 4:return Ys(),Vu(n,r),n===null&&Ko(r.stateNode.containerInfo),Cn(r),null;case 10:return mu(r.type._context),Cn(r),null;case 17:return qn(r.type)&&tl(),Cn(r),null;case 19:if(Xt(Zt),y=r.memoizedState,y===null)return Cn(r),null;if(h=(r.flags&128)!==0,T=y.rendering,T===null)if(h)aa(y,!1);else{if(un!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=dl(n),T!==null){for(r.flags|=128,aa(y,!1),h=T.updateQueue,h!==null&&(r.updateQueue=h,r.flags|=4),r.subtreeFlags=0,h=l,l=r.child;l!==null;)y=l,n=h,y.flags&=14680066,T=y.alternate,T===null?(y.childLanes=0,y.lanes=n,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=T.childLanes,y.lanes=T.lanes,y.child=T.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=T.memoizedProps,y.memoizedState=T.memoizedState,y.updateQueue=T.updateQueue,y.type=T.type,n=T.dependencies,y.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Gt(Zt,Zt.current&1|2),r.child}n=n.sibling}y.tail!==null&&Ae()>Zs&&(r.flags|=128,h=!0,aa(y,!1),r.lanes=4194304)}else{if(!h)if(n=dl(T),n!==null){if(r.flags|=128,h=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),aa(y,!0),y.tail===null&&y.tailMode==="hidden"&&!T.alternate&&!qt)return Cn(r),null}else 2*Ae()-y.renderingStartTime>Zs&&l!==1073741824&&(r.flags|=128,h=!0,aa(y,!1),r.lanes=4194304);y.isBackwards?(T.sibling=r.child,r.child=T):(l=y.last,l!==null?l.sibling=T:r.child=T,y.last=T)}return y.tail!==null?(r=y.tail,y.rendering=r,y.tail=r.sibling,y.renderingStartTime=Ae(),r.sibling=null,l=Zt.current,Gt(Zt,h?l&1|2:l&1),r):(Cn(r),null);case 22:case 23:return eh(),h=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==h&&(r.flags|=8192),h&&(r.mode&1)!==0?(ri&1073741824)!==0&&(Cn(r),r.subtreeFlags&6&&(r.flags|=8192)):Cn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function O_(n,r){switch(cu(r),r.tag){case 1:return qn(r.type)&&tl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Ys(),Xt(Yn),Xt(bn),Mu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return yu(r),null;case 13:if(Xt(Zt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Gs()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Xt(Zt),null;case 4:return Ys(),null;case 10:return mu(r.type._context),null;case 22:case 23:return eh(),null;case 24:return null;default:return null}}var Sl=!1,Pn=!1,F_=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function Ks(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(h){tn(n,r,h)}else l.current=null}function Hu(n,r,l){try{l()}catch(h){tn(n,r,h)}}var mm=!1;function k_(n,r){if(eu=Va,n=Yf(),Xc(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var h=l.getSelection&&l.getSelection();if(h&&h.rangeCount!==0){l=h.anchorNode;var g=h.anchorOffset,y=h.focusNode;h=h.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var T=0,O=-1,V=-1,he=0,Ee=0,we=n,Me=null;t:for(;;){for(var He;we!==l||g!==0&&we.nodeType!==3||(O=T+g),we!==y||h!==0&&we.nodeType!==3||(V=T+h),we.nodeType===3&&(T+=we.nodeValue.length),(He=we.firstChild)!==null;)Me=we,we=He;for(;;){if(we===n)break t;if(Me===l&&++he===g&&(O=T),Me===y&&++Ee===h&&(V=T),(He=we.nextSibling)!==null)break;we=Me,Me=we.parentNode}we=He}l=O===-1||V===-1?null:{start:O,end:V}}else l=null}l=l||{start:0,end:0}}else l=null;for(tu={focusedElem:n,selectionRange:l},Va=!1,Ye=r;Ye!==null;)if(r=Ye,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Ye=n;else for(;Ye!==null;){r=Ye;try{var $e=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if($e!==null){var tt=$e.memoizedProps,nn=$e.memoizedState,te=r.stateNode,j=te.getSnapshotBeforeUpdate(r.elementType===r.type?tt:Ri(r.type,tt),nn);te.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var ae=r.stateNode.containerInfo;ae.nodeType===1?ae.textContent="":ae.nodeType===9&&ae.documentElement&&ae.removeChild(ae.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){tn(r,r.return,Le)}if(n=r.sibling,n!==null){n.return=r.return,Ye=n;break}Ye=r.return}return $e=mm,mm=!1,$e}function la(n,r,l){var h=r.updateQueue;if(h=h!==null?h.lastEffect:null,h!==null){var g=h=h.next;do{if((g.tag&n)===n){var y=g.destroy;g.destroy=void 0,y!==void 0&&Hu(r,l,y)}g=g.next}while(g!==h)}}function Ml(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var h=l.create;l.destroy=h()}l=l.next}while(l!==r)}}function Gu(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function gm(n){var r=n.alternate;r!==null&&(n.alternate=null,gm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Vi],delete r[Zo],delete r[su],delete r[y_],delete r[S_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function vm(n){return n.tag===5||n.tag===3||n.tag===4}function _m(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||vm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Wu(n,r,l){var h=n.tag;if(h===5||h===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=Qa));else if(h!==4&&(n=n.child,n!==null))for(Wu(n,r,l),n=n.sibling;n!==null;)Wu(n,r,l),n=n.sibling}function ju(n,r,l){var h=n.tag;if(h===5||h===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(h!==4&&(n=n.child,n!==null))for(ju(n,r,l),n=n.sibling;n!==null;)ju(n,r,l),n=n.sibling}var Mn=null,Ci=!1;function Ir(n,r,l){for(l=l.child;l!==null;)xm(n,r,l),l=l.sibling}function xm(n,r,l){if(et&&typeof et.onCommitFiberUnmount=="function")try{et.onCommitFiberUnmount(We,l)}catch{}switch(l.tag){case 5:Pn||Ks(l,r);case 6:var h=Mn,g=Ci;Mn=null,Ir(n,r,l),Mn=h,Ci=g,Mn!==null&&(Ci?(n=Mn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Mn.removeChild(l.stateNode));break;case 18:Mn!==null&&(Ci?(n=Mn,l=l.stateNode,n.nodeType===8?ru(n.parentNode,l):n.nodeType===1&&ru(n,l),zo(n)):ru(Mn,l.stateNode));break;case 4:h=Mn,g=Ci,Mn=l.stateNode.containerInfo,Ci=!0,Ir(n,r,l),Mn=h,Ci=g;break;case 0:case 11:case 14:case 15:if(!Pn&&(h=l.updateQueue,h!==null&&(h=h.lastEffect,h!==null))){g=h=h.next;do{var y=g,T=y.destroy;y=y.tag,T!==void 0&&((y&2)!==0||(y&4)!==0)&&Hu(l,r,T),g=g.next}while(g!==h)}Ir(n,r,l);break;case 1:if(!Pn&&(Ks(l,r),h=l.stateNode,typeof h.componentWillUnmount=="function"))try{h.props=l.memoizedProps,h.state=l.memoizedState,h.componentWillUnmount()}catch(O){tn(l,r,O)}Ir(n,r,l);break;case 21:Ir(n,r,l);break;case 22:l.mode&1?(Pn=(h=Pn)||l.memoizedState!==null,Ir(n,r,l),Pn=h):Ir(n,r,l);break;default:Ir(n,r,l)}}function ym(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new F_),r.forEach(function(h){var g=Y_.bind(null,n,h);l.has(h)||(l.add(h),h.then(g,g))})}}function Pi(n,r){var l=r.deletions;if(l!==null)for(var h=0;h<l.length;h++){var g=l[h];try{var y=n,T=r,O=T;e:for(;O!==null;){switch(O.tag){case 5:Mn=O.stateNode,Ci=!1;break e;case 3:Mn=O.stateNode.containerInfo,Ci=!0;break e;case 4:Mn=O.stateNode.containerInfo,Ci=!0;break e}O=O.return}if(Mn===null)throw Error(t(160));xm(y,T,g),Mn=null,Ci=!1;var V=g.alternate;V!==null&&(V.return=null),g.return=null}catch(he){tn(g,r,he)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Sm(r,n),r=r.sibling}function Sm(n,r){var l=n.alternate,h=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Pi(r,n),Wi(n),h&4){try{la(3,n,n.return),Ml(3,n)}catch(tt){tn(n,n.return,tt)}try{la(5,n,n.return)}catch(tt){tn(n,n.return,tt)}}break;case 1:Pi(r,n),Wi(n),h&512&&l!==null&&Ks(l,l.return);break;case 5:if(Pi(r,n),Wi(n),h&512&&l!==null&&Ks(l,l.return),n.flags&32){var g=n.stateNode;try{ot(g,"")}catch(tt){tn(n,n.return,tt)}}if(h&4&&(g=n.stateNode,g!=null)){var y=n.memoizedProps,T=l!==null?l.memoizedProps:y,O=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{O==="input"&&y.type==="radio"&&y.name!=null&&yt(g,y),at(O,T);var he=at(O,y);for(T=0;T<V.length;T+=2){var Ee=V[T],we=V[T+1];Ee==="style"?Ge(g,we):Ee==="dangerouslySetInnerHTML"?ye(g,we):Ee==="children"?ot(g,we):C(g,Ee,we,he)}switch(O){case"input":Et(g,y);break;case"textarea":ee(g,y);break;case"select":var Me=g._wrapperState.wasMultiple;g._wrapperState.wasMultiple=!!y.multiple;var He=y.value;He!=null?I(g,!!y.multiple,He,!1):Me!==!!y.multiple&&(y.defaultValue!=null?I(g,!!y.multiple,y.defaultValue,!0):I(g,!!y.multiple,y.multiple?[]:"",!1))}g[Zo]=y}catch(tt){tn(n,n.return,tt)}}break;case 6:if(Pi(r,n),Wi(n),h&4){if(n.stateNode===null)throw Error(t(162));g=n.stateNode,y=n.memoizedProps;try{g.nodeValue=y}catch(tt){tn(n,n.return,tt)}}break;case 3:if(Pi(r,n),Wi(n),h&4&&l!==null&&l.memoizedState.isDehydrated)try{zo(r.containerInfo)}catch(tt){tn(n,n.return,tt)}break;case 4:Pi(r,n),Wi(n);break;case 13:Pi(r,n),Wi(n),g=n.child,g.flags&8192&&(y=g.memoizedState!==null,g.stateNode.isHidden=y,!y||g.alternate!==null&&g.alternate.memoizedState!==null||(qu=Ae())),h&4&&ym(n);break;case 22:if(Ee=l!==null&&l.memoizedState!==null,n.mode&1?(Pn=(he=Pn)||Ee,Pi(r,n),Pn=he):Pi(r,n),Wi(n),h&8192){if(he=n.memoizedState!==null,(n.stateNode.isHidden=he)&&!Ee&&(n.mode&1)!==0)for(Ye=n,Ee=n.child;Ee!==null;){for(we=Ye=Ee;Ye!==null;){switch(Me=Ye,He=Me.child,Me.tag){case 0:case 11:case 14:case 15:la(4,Me,Me.return);break;case 1:Ks(Me,Me.return);var $e=Me.stateNode;if(typeof $e.componentWillUnmount=="function"){h=Me,l=Me.return;try{r=h,$e.props=r.memoizedProps,$e.state=r.memoizedState,$e.componentWillUnmount()}catch(tt){tn(h,l,tt)}}break;case 5:Ks(Me,Me.return);break;case 22:if(Me.memoizedState!==null){Tm(we);continue}}He!==null?(He.return=Me,Ye=He):Tm(we)}Ee=Ee.sibling}e:for(Ee=null,we=n;;){if(we.tag===5){if(Ee===null){Ee=we;try{g=we.stateNode,he?(y=g.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(O=we.stateNode,V=we.memoizedProps.style,T=V!=null&&V.hasOwnProperty("display")?V.display:null,O.style.display=it("display",T))}catch(tt){tn(n,n.return,tt)}}}else if(we.tag===6){if(Ee===null)try{we.stateNode.nodeValue=he?"":we.memoizedProps}catch(tt){tn(n,n.return,tt)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Ee===we&&(Ee=null),we=we.return}Ee===we&&(Ee=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:Pi(r,n),Wi(n),h&4&&ym(n);break;case 21:break;default:Pi(r,n),Wi(n)}}function Wi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(vm(l)){var h=l;break e}l=l.return}throw Error(t(160))}switch(h.tag){case 5:var g=h.stateNode;h.flags&32&&(ot(g,""),h.flags&=-33);var y=_m(n);ju(n,y,g);break;case 3:case 4:var T=h.stateNode.containerInfo,O=_m(n);Wu(n,O,T);break;default:throw Error(t(161))}}catch(V){tn(n,n.return,V)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function B_(n,r,l){Ye=n,Mm(n)}function Mm(n,r,l){for(var h=(n.mode&1)!==0;Ye!==null;){var g=Ye,y=g.child;if(g.tag===22&&h){var T=g.memoizedState!==null||Sl;if(!T){var O=g.alternate,V=O!==null&&O.memoizedState!==null||Pn;O=Sl;var he=Pn;if(Sl=T,(Pn=V)&&!he)for(Ye=g;Ye!==null;)T=Ye,V=T.child,T.tag===22&&T.memoizedState!==null?wm(g):V!==null?(V.return=T,Ye=V):wm(g);for(;y!==null;)Ye=y,Mm(y),y=y.sibling;Ye=g,Sl=O,Pn=he}Em(n)}else(g.subtreeFlags&8772)!==0&&y!==null?(y.return=g,Ye=y):Em(n)}}function Em(n){for(;Ye!==null;){var r=Ye;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Pn||Ml(5,r);break;case 1:var h=r.stateNode;if(r.flags&4&&!Pn)if(l===null)h.componentDidMount();else{var g=r.elementType===r.type?l.memoizedProps:Ri(r.type,l.memoizedProps);h.componentDidUpdate(g,l.memoizedState,h.__reactInternalSnapshotBeforeUpdate)}var y=r.updateQueue;y!==null&&Tp(r,y,h);break;case 3:var T=r.updateQueue;if(T!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Tp(r,T,l)}break;case 5:var O=r.stateNode;if(l===null&&r.flags&4){l=O;var V=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&l.focus();break;case"img":V.src&&(l.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var he=r.alternate;if(he!==null){var Ee=he.memoizedState;if(Ee!==null){var we=Ee.dehydrated;we!==null&&zo(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Pn||r.flags&512&&Gu(r)}catch(Me){tn(r,r.return,Me)}}if(r===n){Ye=null;break}if(l=r.sibling,l!==null){l.return=r.return,Ye=l;break}Ye=r.return}}function Tm(n){for(;Ye!==null;){var r=Ye;if(r===n){Ye=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Ye=l;break}Ye=r.return}}function wm(n){for(;Ye!==null;){var r=Ye;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Ml(4,r)}catch(V){tn(r,l,V)}break;case 1:var h=r.stateNode;if(typeof h.componentDidMount=="function"){var g=r.return;try{h.componentDidMount()}catch(V){tn(r,g,V)}}var y=r.return;try{Gu(r)}catch(V){tn(r,y,V)}break;case 5:var T=r.return;try{Gu(r)}catch(V){tn(r,T,V)}}}catch(V){tn(r,r.return,V)}if(r===n){Ye=null;break}var O=r.sibling;if(O!==null){O.return=r.return,Ye=O;break}Ye=r.return}}var z_=Math.ceil,El=w.ReactCurrentDispatcher,Xu=w.ReactCurrentOwner,vi=w.ReactCurrentBatchConfig,Lt=0,vn=null,rn=null,En=0,ri=0,$s=br(0),un=0,ca=null,ls=0,Tl=0,Yu=0,ua=null,$n=null,qu=0,Zs=1/0,rr=null,wl=!1,Ku=null,Dr=null,Al=!1,Nr=null,bl=0,ha=0,$u=null,Rl=-1,Cl=0;function kn(){return(Lt&6)!==0?Ae():Rl!==-1?Rl:Rl=Ae()}function Ur(n){return(n.mode&1)===0?1:(Lt&2)!==0&&En!==0?En&-En:E_.transition!==null?(Cl===0&&(Cl=Ut()),Cl):(n=Ot,n!==0||(n=window.event,n=n===void 0?16:bf(n.type)),n)}function Li(n,r,l,h){if(50<ha)throw ha=0,$u=null,Error(t(185));An(n,l,h),((Lt&2)===0||n!==vn)&&(n===vn&&((Lt&2)===0&&(Tl|=l),un===4&&Or(n,En)),Zn(n,h),l===1&&Lt===0&&(r.mode&1)===0&&(Zs=Ae()+500,il&&Cr()))}function Zn(n,r){var l=n.callbackNode;$t(n,r);var h=Wt(n,n===vn?En:0);if(h===0)l!==null&&ue(l),n.callbackNode=null,n.callbackPriority=0;else if(r=h&-h,n.callbackPriority!==r){if(l!=null&&ue(l),r===1)n.tag===0?M_(bm.bind(null,n)):dp(bm.bind(null,n)),__(function(){(Lt&6)===0&&Cr()}),l=null;else{switch(xf(h)){case 1:l=Xe;break;case 4:l=ht;break;case 16:l=dt;break;case 536870912:l=Ve;break;default:l=dt}l=Um(l,Am.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Am(n,r){if(Rl=-1,Cl=0,(Lt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(Js()&&n.callbackNode!==l)return null;var h=Wt(n,n===vn?En:0);if(h===0)return null;if((h&30)!==0||(h&n.expiredLanes)!==0||r)r=Pl(n,h);else{r=h;var g=Lt;Lt|=2;var y=Cm();(vn!==n||En!==r)&&(rr=null,Zs=Ae()+500,us(n,r));do try{G_();break}catch(O){Rm(n,O)}while(!0);pu(),El.current=y,Lt=g,rn!==null?r=0:(vn=null,En=0,r=un)}if(r!==0){if(r===2&&(g=wn(n),g!==0&&(h=g,r=Zu(n,g))),r===1)throw l=ca,us(n,0),Or(n,h),Zn(n,Ae()),l;if(r===6)Or(n,h);else{if(g=n.current.alternate,(h&30)===0&&!V_(g)&&(r=Pl(n,h),r===2&&(y=wn(n),y!==0&&(h=y,r=Zu(n,y))),r===1))throw l=ca,us(n,0),Or(n,h),Zn(n,Ae()),l;switch(n.finishedWork=g,n.finishedLanes=h,r){case 0:case 1:throw Error(t(345));case 2:hs(n,$n,rr);break;case 3:if(Or(n,h),(h&130023424)===h&&(r=qu+500-Ae(),10<r)){if(Wt(n,0)!==0)break;if(g=n.suspendedLanes,(g&h)!==h){kn(),n.pingedLanes|=n.suspendedLanes&g;break}n.timeoutHandle=iu(hs.bind(null,n,$n,rr),r);break}hs(n,$n,rr);break;case 4:if(Or(n,h),(h&4194240)===h)break;for(r=n.eventTimes,g=-1;0<h;){var T=31-lt(h);y=1<<T,T=r[T],T>g&&(g=T),h&=~y}if(h=g,h=Ae()-h,h=(120>h?120:480>h?480:1080>h?1080:1920>h?1920:3e3>h?3e3:4320>h?4320:1960*z_(h/1960))-h,10<h){n.timeoutHandle=iu(hs.bind(null,n,$n,rr),h);break}hs(n,$n,rr);break;case 5:hs(n,$n,rr);break;default:throw Error(t(329))}}}return Zn(n,Ae()),n.callbackNode===l?Am.bind(null,n):null}function Zu(n,r){var l=ua;return n.current.memoizedState.isDehydrated&&(us(n,r).flags|=256),n=Pl(n,r),n!==2&&(r=$n,$n=l,r!==null&&Ju(r)),n}function Ju(n){$n===null?$n=n:$n.push.apply($n,n)}function V_(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var h=0;h<l.length;h++){var g=l[h],y=g.getSnapshot;g=g.value;try{if(!Ai(y(),g))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Or(n,r){for(r&=~Yu,r&=~Tl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-lt(r),h=1<<l;n[l]=-1,r&=~h}}function bm(n){if((Lt&6)!==0)throw Error(t(327));Js();var r=Wt(n,0);if((r&1)===0)return Zn(n,Ae()),null;var l=Pl(n,r);if(n.tag!==0&&l===2){var h=wn(n);h!==0&&(r=h,l=Zu(n,h))}if(l===1)throw l=ca,us(n,0),Or(n,r),Zn(n,Ae()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,hs(n,$n,rr),Zn(n,Ae()),null}function Qu(n,r){var l=Lt;Lt|=1;try{return n(r)}finally{Lt=l,Lt===0&&(Zs=Ae()+500,il&&Cr())}}function cs(n){Nr!==null&&Nr.tag===0&&(Lt&6)===0&&Js();var r=Lt;Lt|=1;var l=vi.transition,h=Ot;try{if(vi.transition=null,Ot=1,n)return n()}finally{Ot=h,vi.transition=l,Lt=r,(Lt&6)===0&&Cr()}}function eh(){ri=$s.current,Xt($s)}function us(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,v_(l)),rn!==null)for(l=rn.return;l!==null;){var h=l;switch(cu(h),h.tag){case 1:h=h.type.childContextTypes,h!=null&&tl();break;case 3:Ys(),Xt(Yn),Xt(bn),Mu();break;case 5:yu(h);break;case 4:Ys();break;case 13:Xt(Zt);break;case 19:Xt(Zt);break;case 10:mu(h.type._context);break;case 22:case 23:eh()}l=l.return}if(vn=n,rn=n=Fr(n.current,null),En=ri=r,un=0,ca=null,Yu=Tl=ls=0,$n=ua=null,ss!==null){for(r=0;r<ss.length;r++)if(l=ss[r],h=l.interleaved,h!==null){l.interleaved=null;var g=h.next,y=l.pending;if(y!==null){var T=y.next;y.next=g,h.next=T}l.pending=h}ss=null}return n}function Rm(n,r){do{var l=rn;try{if(pu(),fl.current=vl,pl){for(var h=Jt.memoizedState;h!==null;){var g=h.queue;g!==null&&(g.pending=null),h=h.next}pl=!1}if(as=0,gn=cn=Jt=null,ia=!1,ra=0,Xu.current=null,l===null||l.return===null){un=1,ca=r,rn=null;break}e:{var y=n,T=l.return,O=l,V=r;if(r=En,O.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var he=V,Ee=O,we=Ee.tag;if((Ee.mode&1)===0&&(we===0||we===11||we===15)){var Me=Ee.alternate;Me?(Ee.updateQueue=Me.updateQueue,Ee.memoizedState=Me.memoizedState,Ee.lanes=Me.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var He=Qp(T);if(He!==null){He.flags&=-257,em(He,T,O,y,r),He.mode&1&&Jp(y,he,r),r=He,V=he;var $e=r.updateQueue;if($e===null){var tt=new Set;tt.add(V),r.updateQueue=tt}else $e.add(V);break e}else{if((r&1)===0){Jp(y,he,r),th();break e}V=Error(t(426))}}else if(qt&&O.mode&1){var nn=Qp(T);if(nn!==null){(nn.flags&65536)===0&&(nn.flags|=256),em(nn,T,O,y,r),du(qs(V,O));break e}}y=V=qs(V,O),un!==4&&(un=2),ua===null?ua=[y]:ua.push(y),y=T;do{switch(y.tag){case 3:y.flags|=65536,r&=-r,y.lanes|=r;var te=$p(y,V,r);Ep(y,te);break e;case 1:O=V;var j=y.type,ae=y.stateNode;if((y.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(Dr===null||!Dr.has(ae)))){y.flags|=65536,r&=-r,y.lanes|=r;var Le=Zp(y,O,r);Ep(y,Le);break e}}y=y.return}while(y!==null)}Lm(l)}catch(nt){r=nt,rn===l&&l!==null&&(rn=l=l.return);continue}break}while(!0)}function Cm(){var n=El.current;return El.current=vl,n===null?vl:n}function th(){(un===0||un===3||un===2)&&(un=4),vn===null||(ls&268435455)===0&&(Tl&268435455)===0||Or(vn,En)}function Pl(n,r){var l=Lt;Lt|=2;var h=Cm();(vn!==n||En!==r)&&(rr=null,us(n,r));do try{H_();break}catch(g){Rm(n,g)}while(!0);if(pu(),Lt=l,El.current=h,rn!==null)throw Error(t(261));return vn=null,En=0,un}function H_(){for(;rn!==null;)Pm(rn)}function G_(){for(;rn!==null&&!Y();)Pm(rn)}function Pm(n){var r=Nm(n.alternate,n,ri);n.memoizedProps=n.pendingProps,r===null?Lm(n):rn=r,Xu.current=null}function Lm(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=U_(l,r,ri),l!==null){rn=l;return}}else{if(l=O_(l,r),l!==null){l.flags&=32767,rn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{un=6,rn=null;return}}if(r=r.sibling,r!==null){rn=r;return}rn=r=n}while(r!==null);un===0&&(un=5)}function hs(n,r,l){var h=Ot,g=vi.transition;try{vi.transition=null,Ot=1,W_(n,r,l,h)}finally{vi.transition=g,Ot=h}return null}function W_(n,r,l,h){do Js();while(Nr!==null);if((Lt&6)!==0)throw Error(t(327));l=n.finishedWork;var g=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var y=l.lanes|l.childLanes;if(Cs(n,y),n===vn&&(rn=vn=null,En=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Al||(Al=!0,Um(dt,function(){return Js(),null})),y=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||y){y=vi.transition,vi.transition=null;var T=Ot;Ot=1;var O=Lt;Lt|=4,Xu.current=null,k_(n,l),Sm(l,n),u_(tu),Va=!!eu,tu=eu=null,n.current=l,B_(l),Re(),Lt=O,Ot=T,vi.transition=y}else n.current=l;if(Al&&(Al=!1,Nr=n,bl=g),y=n.pendingLanes,y===0&&(Dr=null),st(l.stateNode),Zn(n,Ae()),r!==null)for(h=n.onRecoverableError,l=0;l<r.length;l++)g=r[l],h(g.value,{componentStack:g.stack,digest:g.digest});if(wl)throw wl=!1,n=Ku,Ku=null,n;return(bl&1)!==0&&n.tag!==0&&Js(),y=n.pendingLanes,(y&1)!==0?n===$u?ha++:(ha=0,$u=n):ha=0,Cr(),null}function Js(){if(Nr!==null){var n=xf(bl),r=vi.transition,l=Ot;try{if(vi.transition=null,Ot=16>n?16:n,Nr===null)var h=!1;else{if(n=Nr,Nr=null,bl=0,(Lt&6)!==0)throw Error(t(331));var g=Lt;for(Lt|=4,Ye=n.current;Ye!==null;){var y=Ye,T=y.child;if((Ye.flags&16)!==0){var O=y.deletions;if(O!==null){for(var V=0;V<O.length;V++){var he=O[V];for(Ye=he;Ye!==null;){var Ee=Ye;switch(Ee.tag){case 0:case 11:case 15:la(8,Ee,y)}var we=Ee.child;if(we!==null)we.return=Ee,Ye=we;else for(;Ye!==null;){Ee=Ye;var Me=Ee.sibling,He=Ee.return;if(gm(Ee),Ee===he){Ye=null;break}if(Me!==null){Me.return=He,Ye=Me;break}Ye=He}}}var $e=y.alternate;if($e!==null){var tt=$e.child;if(tt!==null){$e.child=null;do{var nn=tt.sibling;tt.sibling=null,tt=nn}while(tt!==null)}}Ye=y}}if((y.subtreeFlags&2064)!==0&&T!==null)T.return=y,Ye=T;else e:for(;Ye!==null;){if(y=Ye,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:la(9,y,y.return)}var te=y.sibling;if(te!==null){te.return=y.return,Ye=te;break e}Ye=y.return}}var j=n.current;for(Ye=j;Ye!==null;){T=Ye;var ae=T.child;if((T.subtreeFlags&2064)!==0&&ae!==null)ae.return=T,Ye=ae;else e:for(T=j;Ye!==null;){if(O=Ye,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:Ml(9,O)}}catch(nt){tn(O,O.return,nt)}if(O===T){Ye=null;break e}var Le=O.sibling;if(Le!==null){Le.return=O.return,Ye=Le;break e}Ye=O.return}}if(Lt=g,Cr(),et&&typeof et.onPostCommitFiberRoot=="function")try{et.onPostCommitFiberRoot(We,n)}catch{}h=!0}return h}finally{Ot=l,vi.transition=r}}return!1}function Im(n,r,l){r=qs(l,r),r=$p(n,r,1),n=Lr(n,r,1),r=kn(),n!==null&&(An(n,1,r),Zn(n,r))}function tn(n,r,l){if(n.tag===3)Im(n,n,l);else for(;r!==null;){if(r.tag===3){Im(r,n,l);break}else if(r.tag===1){var h=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof h.componentDidCatch=="function"&&(Dr===null||!Dr.has(h))){n=qs(l,n),n=Zp(r,n,1),r=Lr(r,n,1),n=kn(),r!==null&&(An(r,1,n),Zn(r,n));break}}r=r.return}}function j_(n,r,l){var h=n.pingCache;h!==null&&h.delete(r),r=kn(),n.pingedLanes|=n.suspendedLanes&l,vn===n&&(En&l)===l&&(un===4||un===3&&(En&130023424)===En&&500>Ae()-qu?us(n,0):Yu|=l),Zn(n,r)}function Dm(n,r){r===0&&((n.mode&1)===0?r=1:(r=Xn,Xn<<=1,(Xn&130023424)===0&&(Xn=4194304)));var l=kn();n=tr(n,r),n!==null&&(An(n,r,l),Zn(n,l))}function X_(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),Dm(n,l)}function Y_(n,r){var l=0;switch(n.tag){case 13:var h=n.stateNode,g=n.memoizedState;g!==null&&(l=g.retryLane);break;case 19:h=n.stateNode;break;default:throw Error(t(314))}h!==null&&h.delete(r),Dm(n,l)}var Nm;Nm=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||Yn.current)Kn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return Kn=!1,N_(n,r,l);Kn=(n.flags&131072)!==0}else Kn=!1,qt&&(r.flags&1048576)!==0&&fp(r,sl,r.index);switch(r.lanes=0,r.tag){case 2:var h=r.type;yl(n,r),n=r.pendingProps;var g=zs(r,bn.current);Xs(r,l),g=wu(null,r,h,n,g,l);var y=Au();return r.flags|=1,typeof g=="object"&&g!==null&&typeof g.render=="function"&&g.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,qn(h)?(y=!0,nl(r)):y=!1,r.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,_u(r),g.updater=_l,r.stateNode=g,g._reactInternals=r,Iu(r,h,n,l),r=Ou(null,r,h,!0,y,l)):(r.tag=0,qt&&y&&lu(r),Fn(null,r,g,l),r=r.child),r;case 16:h=r.elementType;e:{switch(yl(n,r),n=r.pendingProps,g=h._init,h=g(h._payload),r.type=h,g=r.tag=K_(h),n=Ri(h,n),g){case 0:r=Uu(null,r,h,n,l);break e;case 1:r=om(null,r,h,n,l);break e;case 11:r=tm(null,r,h,n,l);break e;case 14:r=nm(null,r,h,Ri(h.type,n),l);break e}throw Error(t(306,h,""))}return r;case 0:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Ri(h,g),Uu(n,r,h,g,l);case 1:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Ri(h,g),om(n,r,h,g,l);case 3:e:{if(am(r),n===null)throw Error(t(387));h=r.pendingProps,y=r.memoizedState,g=y.element,Mp(n,r),hl(r,h,null,l);var T=r.memoizedState;if(h=T.element,y.isDehydrated)if(y={element:h,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=y,r.memoizedState=y,r.flags&256){g=qs(Error(t(423)),r),r=lm(n,r,h,l,g);break e}else if(h!==g){g=qs(Error(t(424)),r),r=lm(n,r,h,l,g);break e}else for(ii=Ar(r.stateNode.containerInfo.firstChild),ni=r,qt=!0,bi=null,l=yp(r,null,h,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Gs(),h===g){r=ir(n,r,l);break e}Fn(n,r,h,l)}r=r.child}return r;case 5:return wp(r),n===null&&hu(r),h=r.type,g=r.pendingProps,y=n!==null?n.memoizedProps:null,T=g.children,nu(h,g)?T=null:y!==null&&nu(h,y)&&(r.flags|=32),sm(n,r),Fn(n,r,T,l),r.child;case 6:return n===null&&hu(r),null;case 13:return cm(n,r,l);case 4:return xu(r,r.stateNode.containerInfo),h=r.pendingProps,n===null?r.child=Ws(r,null,h,l):Fn(n,r,h,l),r.child;case 11:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Ri(h,g),tm(n,r,h,g,l);case 7:return Fn(n,r,r.pendingProps,l),r.child;case 8:return Fn(n,r,r.pendingProps.children,l),r.child;case 12:return Fn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(h=r.type._context,g=r.pendingProps,y=r.memoizedProps,T=g.value,Gt(ll,h._currentValue),h._currentValue=T,y!==null)if(Ai(y.value,T)){if(y.children===g.children&&!Yn.current){r=ir(n,r,l);break e}}else for(y=r.child,y!==null&&(y.return=r);y!==null;){var O=y.dependencies;if(O!==null){T=y.child;for(var V=O.firstContext;V!==null;){if(V.context===h){if(y.tag===1){V=nr(-1,l&-l),V.tag=2;var he=y.updateQueue;if(he!==null){he=he.shared;var Ee=he.pending;Ee===null?V.next=V:(V.next=Ee.next,Ee.next=V),he.pending=V}}y.lanes|=l,V=y.alternate,V!==null&&(V.lanes|=l),gu(y.return,l,r),O.lanes|=l;break}V=V.next}}else if(y.tag===10)T=y.type===r.type?null:y.child;else if(y.tag===18){if(T=y.return,T===null)throw Error(t(341));T.lanes|=l,O=T.alternate,O!==null&&(O.lanes|=l),gu(T,l,r),T=y.sibling}else T=y.child;if(T!==null)T.return=y;else for(T=y;T!==null;){if(T===r){T=null;break}if(y=T.sibling,y!==null){y.return=T.return,T=y;break}T=T.return}y=T}Fn(n,r,g.children,l),r=r.child}return r;case 9:return g=r.type,h=r.pendingProps.children,Xs(r,l),g=mi(g),h=h(g),r.flags|=1,Fn(n,r,h,l),r.child;case 14:return h=r.type,g=Ri(h,r.pendingProps),g=Ri(h.type,g),nm(n,r,h,g,l);case 15:return im(n,r,r.type,r.pendingProps,l);case 17:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Ri(h,g),yl(n,r),r.tag=1,qn(h)?(n=!0,nl(r)):n=!1,Xs(r,l),qp(r,h,g),Iu(r,h,g,l),Ou(null,r,h,!0,n,l);case 19:return hm(n,r,l);case 22:return rm(n,r,l)}throw Error(t(156,r.tag))};function Um(n,r){return ce(n,r)}function q_(n,r,l,h){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=h,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _i(n,r,l,h){return new q_(n,r,l,h)}function nh(n){return n=n.prototype,!(!n||!n.isReactComponent)}function K_(n){if(typeof n=="function")return nh(n)?1:0;if(n!=null){if(n=n.$$typeof,n===le)return 11;if(n===re)return 14}return 2}function Fr(n,r){var l=n.alternate;return l===null?(l=_i(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Ll(n,r,l,h,g,y){var T=2;if(h=n,typeof n=="function")nh(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case U:return ds(l.children,g,y,r);case G:T=8,g|=8;break;case L:return n=_i(12,l,r,g|2),n.elementType=L,n.lanes=y,n;case ie:return n=_i(13,l,r,g),n.elementType=ie,n.lanes=y,n;case ge:return n=_i(19,l,r,g),n.elementType=ge,n.lanes=y,n;case se:return Il(l,g,y,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:T=10;break e;case z:T=9;break e;case le:T=11;break e;case re:T=14;break e;case $:T=16,h=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=_i(T,l,r,g),r.elementType=n,r.type=h,r.lanes=y,r}function ds(n,r,l,h){return n=_i(7,n,h,r),n.lanes=l,n}function Il(n,r,l,h){return n=_i(22,n,h,r),n.elementType=se,n.lanes=l,n.stateNode={isHidden:!1},n}function ih(n,r,l){return n=_i(6,n,null,r),n.lanes=l,n}function rh(n,r,l){return r=_i(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function $_(n,r,l,h,g){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Yt(0),this.expirationTimes=Yt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yt(0),this.identifierPrefix=h,this.onRecoverableError=g,this.mutableSourceEagerHydrationData=null}function sh(n,r,l,h,g,y,T,O,V){return n=new $_(n,r,l,O,V),r===1?(r=1,y===!0&&(r|=8)):r=0,y=_i(3,null,null,r),n.current=y,y.stateNode=n,y.memoizedState={element:h,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},_u(y),n}function Z_(n,r,l){var h=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:h==null?null:""+h,children:n,containerInfo:r,implementation:l}}function Om(n){if(!n)return Rr;n=n._reactInternals;e:{if(On(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(qn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(qn(l))return up(n,l,r)}return r}function Fm(n,r,l,h,g,y,T,O,V){return n=sh(l,h,!0,n,g,y,T,O,V),n.context=Om(null),l=n.current,h=kn(),g=Ur(l),y=nr(h,g),y.callback=r??null,Lr(l,y,g),n.current.lanes=g,An(n,g,h),Zn(n,h),n}function Dl(n,r,l,h){var g=r.current,y=kn(),T=Ur(g);return l=Om(l),r.context===null?r.context=l:r.pendingContext=l,r=nr(y,T),r.payload={element:n},h=h===void 0?null:h,h!==null&&(r.callback=h),n=Lr(g,r,T),n!==null&&(Li(n,g,T,y),ul(n,g,T)),T}function Nl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function km(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function oh(n,r){km(n,r),(n=n.alternate)&&km(n,r)}function J_(){return null}var Bm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ah(n){this._internalRoot=n}Ul.prototype.render=ah.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Dl(n,r,null,null)},Ul.prototype.unmount=ah.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;cs(function(){Dl(null,n,null,null)}),r[Zi]=null}};function Ul(n){this._internalRoot=n}Ul.prototype.unstable_scheduleHydration=function(n){if(n){var r=Mf();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Er.length&&r!==0&&r<Er[l].priority;l++);Er.splice(l,0,n),l===0&&wf(n)}};function lh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Ol(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function zm(){}function Q_(n,r,l,h,g){if(g){if(typeof h=="function"){var y=h;h=function(){var he=Nl(T);y.call(he)}}var T=Fm(r,h,n,0,null,!1,!1,"",zm);return n._reactRootContainer=T,n[Zi]=T.current,Ko(n.nodeType===8?n.parentNode:n),cs(),T}for(;g=n.lastChild;)n.removeChild(g);if(typeof h=="function"){var O=h;h=function(){var he=Nl(V);O.call(he)}}var V=sh(n,0,!1,null,null,!1,!1,"",zm);return n._reactRootContainer=V,n[Zi]=V.current,Ko(n.nodeType===8?n.parentNode:n),cs(function(){Dl(r,V,l,h)}),V}function Fl(n,r,l,h,g){var y=l._reactRootContainer;if(y){var T=y;if(typeof g=="function"){var O=g;g=function(){var V=Nl(T);O.call(V)}}Dl(r,T,n,g)}else T=Q_(l,r,n,g,h);return Nl(T)}yf=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=vt(r.pendingLanes);l!==0&&(Ps(r,l|1),Zn(r,Ae()),(Lt&6)===0&&(Zs=Ae()+500,Cr()))}break;case 13:cs(function(){var h=tr(n,1);if(h!==null){var g=kn();Li(h,n,1,g)}}),oh(n,1)}},Dc=function(n){if(n.tag===13){var r=tr(n,134217728);if(r!==null){var l=kn();Li(r,n,134217728,l)}oh(n,134217728)}},Sf=function(n){if(n.tag===13){var r=Ur(n),l=tr(n,r);if(l!==null){var h=kn();Li(l,n,r,h)}oh(n,r)}},Mf=function(){return Ot},Ef=function(n,r){var l=Ot;try{return Ot=n,r()}finally{Ot=l}},Ue=function(n,r,l){switch(r){case"input":if(Et(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var h=l[r];if(h!==n&&h.form===n.form){var g=el(h);if(!g)throw Error(t(90));ft(h),Et(h,g)}}}break;case"textarea":ee(n,l);break;case"select":r=l.value,r!=null&&I(n,!!l.multiple,r,!1)}},Vt=Qu,Kt=cs;var ex={usingClientEntryPoint:!1,Events:[Jo,ks,el,Oe,gt,Qu]},da={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},tx={bundleType:da.bundleType,version:da.version,rendererPackageName:da.rendererPackageName,rendererConfig:da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:da.findFiberByHostInstance||J_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kl.isDisabled&&kl.supportsFiber)try{We=kl.inject(tx),et=kl}catch{}}return Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ex,Jn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!lh(r))throw Error(t(200));return Z_(n,r,null,l)},Jn.createRoot=function(n,r){if(!lh(n))throw Error(t(299));var l=!1,h="",g=Bm;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),r=sh(n,1,!1,null,null,l,!1,h,g),n[Zi]=r.current,Ko(n.nodeType===8?n.parentNode:n),new ah(r)},Jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(r),n=n===null?null:n.stateNode,n},Jn.flushSync=function(n){return cs(n)},Jn.hydrate=function(n,r,l){if(!Ol(r))throw Error(t(200));return Fl(null,n,r,!0,l)},Jn.hydrateRoot=function(n,r,l){if(!lh(n))throw Error(t(405));var h=l!=null&&l.hydratedSources||null,g=!1,y="",T=Bm;if(l!=null&&(l.unstable_strictMode===!0&&(g=!0),l.identifierPrefix!==void 0&&(y=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),r=Fm(r,null,n,1,l??null,g,!1,y,T),n[Zi]=r.current,Ko(n),h)for(n=0;n<h.length;n++)l=h[n],g=l._getVersion,g=g(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,g]:r.mutableSourceEagerHydrationData.push(l,g);return new Ul(r)},Jn.render=function(n,r,l){if(!Ol(r))throw Error(t(200));return Fl(null,n,r,!1,l)},Jn.unmountComponentAtNode=function(n){if(!Ol(n))throw Error(t(40));return n._reactRootContainer?(cs(function(){Fl(null,null,n,!1,function(){n._reactRootContainer=null,n[Zi]=null})}),!0):!1},Jn.unstable_batchedUpdates=Qu,Jn.unstable_renderSubtreeIntoContainer=function(n,r,l,h){if(!Ol(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Fl(n,r,l,!1,h)},Jn.version="18.3.1-next-f1338f8080-20240426",Jn}var qm;function ux(){if(qm)return hh.exports;qm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hh.exports=cx(),hh.exports}var Km;function hx(){if(Km)return Bl;Km=1;var o=ux();return Bl.createRoot=o.createRoot,Bl.hydrateRoot=o.hydrateRoot,Bl}var dx=hx();const fx=A0(dx);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),b0=(...o)=>o.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=ze.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:s="",children:a,iconNode:c,...u},d)=>ze.createElement("svg",{ref:d,...mx,width:e,height:e,stroke:o,strokeWidth:i?Number(t)*24/Number(e):t,className:b0("lucide",s),...u},[...c.map(([f,p])=>ze.createElement(f,p)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=(o,e)=>{const t=ze.forwardRef(({className:i,...s},a)=>ze.createElement(gx,{ref:a,iconNode:e,className:b0(`lucide-${px(o)}`,i),...s}));return t.displayName=`${o}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=Nn("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=Nn("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=Nn("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=Nn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=Nn("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=Nn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=Nn("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=Nn("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=Nn("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const td=Nn("Mouse",[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7",key:"11ol66"}],["path",{d:"M12 6v4",key:"16clxf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Nn("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=Nn("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=Nn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=Nn("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=Nn("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=Nn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),bx=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Rx=`#version 300 es
precision highp float;
precision highp sampler3D;

uniform sampler3D uVolume;
uniform int uPlane;        // 0 = Axial, 1 = Coronal, 2 = Sagittal
uniform float uSlice;      // normalized slice coord in [0, 1]
uniform float uWW;
uniform float uWL;
uniform vec2 uHuRange;     // [huMin, huMax]
uniform float uZoom;
uniform vec2 uPan;
uniform vec2 uAspectScale; // physical aspect correction (xScale, yScale)

// Crosshair overlay in plane screen UV [0, 1]
uniform int uShowCrosshair;
uniform vec2 uCrossUV;     // (screenX, screenY) where screenY=0 is top

// Portal cutout for double-click zoom-through trachea transition
uniform float uPortalRadius; // 0 = disabled, >0 = circular cutout radius in UV
uniform vec2 uPortalCenter;  // (screenX, screenY) where screenY=0 is top

in vec2 vUv;
out vec4 fragColor;

void main() {
  // Screen UV with top-left origin: sx in [0,1] left->right, sy in [0,1] top->bottom
  vec2 scr = vec2(vUv.x, 1.0 - vUv.y);

  // Apply zoom/pan around center
  vec2 centered = (scr - 0.5 - uPan) / uZoom;
  // Physical aspect scaling
  vec2 p = centered * uAspectScale + 0.5;

  // Portal hole alpha mask (for trachea zoom-through transition)
  float portalAlpha = 1.0;
  float portalRim = 0.0;
  if (uPortalRadius > 0.0001) {
    float dist = length(p - uPortalCenter);
    if (dist < uPortalRadius) {
      discard;
    }
    // Subtle dark feathered inner border around the trachea rim
    float edge = smoothstep(uPortalRadius, uPortalRadius + 0.015, dist);
    portalRim = 1.0 - edge;
  }

  float val = 0.0;
  bool inside = (p.x >= 0.0 && p.x <= 1.0 && p.y >= 0.0 && p.y <= 1.0);
  if (inside) {
    vec3 texCoord;
    if (uPlane == 0) {
      // Axial: left->right = R->L (u: 1->0), top->bottom = A->P (v: 1->0), depth = w
      texCoord = vec3(1.0 - p.x, 1.0 - p.y, uSlice);
    } else if (uPlane == 1) {
      // Coronal: left->right = R->L (u: 1->0), top->bottom = S->I (w: 1->0), depth = v
      texCoord = vec3(1.0 - p.x, uSlice, 1.0 - p.y);
    } else {
      // Sagittal: left->right = A->P (v: 1->0), top->bottom = S->I (w: 1->0), depth = u
      texCoord = vec3(uSlice, 1.0 - p.x, 1.0 - p.y);
    }
    float norm = texture(uVolume, texCoord).r;
    float hu = mix(uHuRange.x, uHuRange.y, norm);
    float lo = uWL - uWW * 0.5;
    val = clamp((hu - lo) / max(uWW, 1.0), 0.0, 1.0);
  }

  vec3 col = vec3(val);
  col = mix(col, col * 0.35, portalRim);

  // Crisp green-mint synchronized crosshair
  if (uShowCrosshair == 1) {
    vec2 crossScr = ((uCrossUV - 0.5) / uAspectScale) * uZoom + 0.5 + uPan;
    float dx = abs(scr.x - crossScr.x);
    float dy = abs(scr.y - crossScr.y);
    float distToCenter = length(scr - crossScr);
    float lineW = 0.0045;
    bool onLine = (dx < lineW || dy < lineW) && distToCenter > 0.025;
    bool onRing = abs(distToCenter - 0.026) < 0.005;
    vec3 mint = vec3(0.42, 0.94, 0.78);
    if (onRing) {
      col = mix(col, mint, 0.95);
    } else if (onLine) {
      col = mix(col, mint, 0.58);
    }
  }

  fragColor = vec4(col, portalAlpha);
}
`;function $m(o,e,t){const i=o.createShader(e);if(o.shaderSource(i,t),o.compileShader(i),!o.getShaderParameter(i,o.COMPILE_STATUS))throw new Error("Shader compile error: "+o.getShaderInfoLog(i));return i}class L0{constructor(e,t,i){this.canvas=e,this.meta=i;const s=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!s)throw new Error("WebGL2 is required for CT MPR rendering");this.gl=s;const a=$m(s,s.VERTEX_SHADER,bx),c=$m(s,s.FRAGMENT_SHADER,Rx),u=s.createProgram();if(s.attachShader(u,a),s.attachShader(u,c),s.linkProgram(u),!s.getProgramParameter(u,s.LINK_STATUS))throw new Error("Program link error: "+s.getProgramInfoLog(u));this.prog=u;const d=s.createVertexArray();s.bindVertexArray(d);const f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW);const p=s.getAttribLocation(u,"aPos");s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0),this.vao=d;const[m,v,_]=i.texShape,M=s.createTexture();s.bindTexture(s.TEXTURE_3D,M),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage3D(s.TEXTURE_3D,0,s.R8,m,v,_,0,s.RED,s.UNSIGNED_BYTE,t),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),this.tex=M,this.u={uVolume:s.getUniformLocation(u,"uVolume"),uPlane:s.getUniformLocation(u,"uPlane"),uSlice:s.getUniformLocation(u,"uSlice"),uWW:s.getUniformLocation(u,"uWW"),uWL:s.getUniformLocation(u,"uWL"),uHuRange:s.getUniformLocation(u,"uHuRange"),uZoom:s.getUniformLocation(u,"uZoom"),uPan:s.getUniformLocation(u,"uPan"),uAspectScale:s.getUniformLocation(u,"uAspectScale"),uShowCrosshair:s.getUniformLocation(u,"uShowCrosshair"),uCrossUV:s.getUniformLocation(u,"uCrossUV"),uPortalRadius:s.getUniformLocation(u,"uPortalRadius"),uPortalCenter:s.getUniformLocation(u,"uPortalCenter")}}getAspectScale(e,t,i){const[s,a,c]=this.meta.origShape,[u,d,f]=this.meta.zooms,p=s*u,m=a*d,v=c*f;let _,M;e===0?(_=p,M=m):e===1?(_=p,M=v):(_=m,M=v);const E=_/M,S=t/Math.max(i,1);return S>E?[S/E,1]:[1,E/S]}render({plane:e=0,slice:t=.5,ww:i=1400,wl:s=-300,zoom:a=1,pan:c=[0,0],showCrosshair:u=!1,crossUV:d=[.5,.5],portalRadius:f=0,portalCenter:p=[.5,.5]}){const m=this.gl,v=this.canvas.width,_=this.canvas.height;m.viewport(0,0,v,_),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT),m.useProgram(this.prog),m.bindVertexArray(this.vao),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_3D,this.tex);const[M,E]=this.getAspectScale(e,v,_);m.uniform1i(this.u.uVolume,0),m.uniform1i(this.u.uPlane,e),m.uniform1f(this.u.uSlice,t),m.uniform1f(this.u.uWW,i),m.uniform1f(this.u.uWL,s),m.uniform2f(this.u.uHuRange,this.meta.huRange[0],this.meta.huRange[1]),m.uniform1f(this.u.uZoom,a),m.uniform2f(this.u.uPan,c[0],c[1]),m.uniform2f(this.u.uAspectScale,M,E),m.uniform1i(this.u.uShowCrosshair,u?1:0),m.uniform2f(this.u.uCrossUV,d[0],d[1]),m.uniform1f(this.u.uPortalRadius,f),m.uniform2f(this.u.uPortalCenter,p[0],p[1]),m.drawArrays(m.TRIANGLE_STRIP,0,4)}dispose(){const e=this.gl;e.deleteTexture(this.tex),e.deleteProgram(this.prog),e.deleteVertexArray(this.vao)}}function Cx({volumeBytes:o,meta:e,onTriggerEnter3D:t,onPortalProgress:i,showHud:s}){const a=ze.useRef(null),c=ze.useRef(null),u=e.origShape[2],[d,f]=ze.useState(e.initialSlice||Math.round(u*.35)),[p,m]=ze.useState(1),[v,_]=ze.useState(e.defaultWW||1400),[M,E]=ze.useState(e.defaultWL||-300),[S,x]=ze.useState(!1),[P,C]=ze.useState({active:!1,progress:0,center:[.5,.5]}),w=ze.useCallback(re=>1-(re-1)/Math.max(u-1,1),[u]),H=ze.useCallback(re=>{const $=w(re);let se=null,B=.035;for(const J of e.tracheaTargets){const Z=Math.abs(J.w-$);Z<B&&(B=Z,se=J)}return se?{sx:1-se.u,sy:1-se.v,r:se.r,w:se.w}:null},[e.tracheaTargets,w]);ze.useEffect(()=>{const re=a.current;if(!re||!o)return;const $=new L0(re,o,e);return c.current=$,()=>{$.dispose(),c.current=null}},[o,e]),ze.useEffect(()=>{const re=c.current,$=a.current;if(!re||!$)return;const se=Math.min(window.devicePixelRatio||1,2),B=$.getBoundingClientRect(),J=Math.max(1,Math.round(B.width*se)),Z=Math.max(1,Math.round(B.height*se));($.width!==J||$.height!==Z)&&($.width=J,$.height=Z);const F=w(d);let oe=p,Ie=[0,0],Q=0;if(P.active){const me=P.progress,de=me<.5?2*me*me:1-Math.pow(-2*me+2,2)/2;oe=p*(1+de*7.5);const[ve,Te]=P.center,[Ne,Fe]=re.getAspectScale(0,$.width,$.height),rt=(ve-.5)/Ne+.5,ft=(Te-.5)/Fe+.5;Ie=[(.5-rt)*(oe-1)*.96,(.5-ft)*(oe-1)*.96],Q=Math.max(0,(de-.08)*.055)}re.render({plane:0,slice:F,ww:v,wl:M,zoom:oe,pan:Ie,showCrosshair:!1,portalRadius:Q,portalCenter:P.center})},[d,p,v,M,P,w]);const N=ze.useCallback(re=>{if(P.active)return;re.preventDefault();const $=Math.sign(re.deltaY)*(Math.abs(re.deltaY)>40?3:1);f(se=>Math.max(1,Math.min(u,se+$)))},[u,P.active]),U=re=>{const $=a.current,se=c.current;if(!$||!se)return[.5,.5];const B=$.getBoundingClientRect(),J=(re.clientX-B.left)/B.width,Z=(re.clientY-B.top)/B.height,[F,oe]=se.getAspectScale(0,$.width,$.height),Ie=(J-.5)/p*F+.5,Q=(Z-.5)/p*oe+.5;return[Ie,Q]},G=re=>{if(P.active)return;const $=H(d);if(!$){x(!1);return}const[se,B]=U(re),J=Math.hypot(se-$.sx,B-$.sy);x(J<.085)},L=ze.useCallback(re=>{if(P.active)return;C({active:!0,progress:0,center:re}),i==null||i(.01);const $=performance.now(),se=1150,B=J=>{const Z=Math.min(1,(J-$)/se);C({active:!0,progress:Z,center:re}),i==null||i(Z),Z<1?requestAnimationFrame(B):(i==null||i(0),t())};requestAnimationFrame(B)},[P.active,t,i]),b=re=>{if(P.active)return;const $=H(d),[se,B]=U(re),J=$?[$.sx,$.sy]:[se,B];L(J)},z=H(d);let le=null;if(z&&!P.active){const re=e.origShape[0]*e.zooms[0],$=e.origShape[1]*e.zooms[1],se=re/$,B=se<1?1/se:1,J=se>1?se:1,Z=(z.sx-.5)/B*p+.5,F=(z.sy-.5)/J*p+.5;le={left:`${Z*100}%`,top:`${F*100}%`}}const ie=Array.from({length:25},(re,$)=>$),ge=(d-1)/Math.max(u-1,1)*100;return D.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"auto",opacity:P.active?Math.max(0,1-Math.max(0,(P.progress-.65)/.35)):1,transition:P.active?"none":"opacity 0.35s ease"},onWheel:N,children:[s&&!P.active&&D.jsxs("div",{style:{position:"absolute",left:28,top:84,bottom:36,width:220,display:"flex",flexDirection:"column",justifyContent:"space-between",pointerEvents:"none",zIndex:10},children:[D.jsxs("div",{style:{lineHeight:1.7},children:[D.jsx("div",{className:"mono",style:{fontSize:12,letterSpacing:"0.08em",color:"rgba(255,255,255,0.75)"},children:e.datasetName}),D.jsx("div",{style:{fontSize:11,color:"var(--text-muted)",marginTop:4},children:e.citation}),D.jsx("div",{className:"mono",style:{fontSize:10,color:"var(--text-muted)"},children:e.doi}),D.jsx("div",{className:"mono",style:{fontSize:10,color:"var(--text-muted)"},children:e.license})]}),D.jsxs("div",{children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,color:"var(--text-secondary)",fontSize:12,marginBottom:10},children:[D.jsx(td,{size:14}),D.jsx("span",{children:"滚轮翻层 · 双击气管穿入"})]}),D.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:8},children:[D.jsx("span",{className:"mono",style:{fontSize:34,fontWeight:500,letterSpacing:"-0.02em"},children:d}),D.jsxs("span",{className:"mono",style:{fontSize:15,color:"var(--text-muted)"},children:["/ ",u]})]}),D.jsxs("div",{style:{fontSize:12,color:"var(--text-secondary)",marginTop:6},children:["层间距 ",e.zooms[2].toFixed(2)," mm"]}),D.jsxs("div",{className:"mono",style:{fontSize:11,color:"var(--text-muted)",marginTop:2},children:["WW ",v,"    WL ",M]}),D.jsxs("div",{style:{marginTop:14,display:"flex",gap:6,pointerEvents:"auto"},children:[D.jsx("button",{className:"btn-pill",style:{fontSize:11,padding:"4px 10px",borderColor:v===1400?"var(--mint)":void 0},onClick:()=>{_(1400),E(-300)},children:"肺窗"}),D.jsx("button",{className:"btn-pill",style:{fontSize:11,padding:"4px 10px",borderColor:v===400?"var(--mint)":void 0},onClick:()=>{_(400),E(40)},children:"纵隔窗"})]})]})]}),D.jsxs("div",{style:{position:"relative",width:"min(76vh, 66vw)",height:"min(76vh, 66vw)",display:"flex",alignItems:"center",justifyContent:"center"},children:[s&&!P.active&&D.jsxs(D.Fragment,{children:[D.jsx("span",{className:"mono",style:{position:"absolute",left:-28,top:"50%",transform:"translateY(-50%)",fontSize:13,color:"var(--text-secondary)"},children:"R"}),D.jsx("span",{className:"mono",style:{position:"absolute",right:-28,top:"50%",transform:"translateY(-50%)",fontSize:13,color:"var(--text-secondary)"},children:"L"})]}),D.jsx("canvas",{ref:a,onMouseMove:G,onMouseLeave:()=>x(!1),onDoubleClick:b,style:{width:"100%",height:"100%",display:"block",cursor:S?"zoom-in":"crosshair",borderRadius:4}}),s&&le&&!P.active&&D.jsxs("div",{onClick:()=>L([z.sx,z.sy]),title:"双击或点击气管进入《气道漫游》",style:{position:"absolute",...le,transform:"translate(-50%, -50%)",pointerEvents:"auto",cursor:"pointer",zIndex:5},children:[D.jsx("div",{className:"pulse-ring",style:{position:"absolute",left:"50%",top:"50%",width:34,height:34,borderRadius:"50%",border:"1.5px solid rgba(124, 240, 212, 0.7)"}}),D.jsx("div",{style:{width:10,height:10,borderRadius:"50%",background:S?"#7cf0d4":"rgba(124, 240, 212, 0.75)",boxShadow:"0 0 12px rgba(124, 240, 212, 0.9)",border:"1.5px solid #05070a"}}),S&&D.jsx("div",{className:"glass-pill fade-in",style:{position:"absolute",left:18,top:-12,whiteSpace:"nowrap",padding:"4px 10px",fontSize:11,color:"#7cf0d4",borderColor:"rgba(124, 240, 212, 0.45)"},children:"双击气管 · 进入气道漫游"})]})]}),s&&!P.active&&D.jsx("div",{style:{position:"absolute",right:36,top:"50%",transform:"translateY(-50%)",height:"52vh",width:56,display:"flex",alignItems:"center",justifyContent:"flex-end",zIndex:10},children:D.jsxs("div",{style:{position:"relative",height:"100%",width:24,display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-end",paddingRight:4,borderRight:"1px solid rgba(255,255,255,0.2)"},children:[ie.map(re=>D.jsx("div",{style:{width:re%6===0?10:5,height:1,background:re%6===0?"rgba(255,255,255,0.45)":"rgba(255,255,255,0.18)"}},re)),D.jsxs("div",{style:{position:"absolute",right:-3,top:`${ge}%`,transform:"translateY(-50%)",display:"flex",alignItems:"center",gap:8,pointerEvents:"none"},children:[D.jsx("span",{className:"mono",style:{fontSize:12,color:"var(--text-primary)",marginRight:16},children:d}),D.jsx("div",{style:{position:"absolute",right:0,width:6,height:18,borderRadius:3,background:"var(--mint)",boxShadow:"0 0 10px rgba(124, 240, 212, 0.7)"}})]}),D.jsx("input",{type:"range",min:1,max:u,value:d,onChange:re=>f(Number(re.target.value)),style:{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"ns-resize",writingMode:"vertical-lr"}})]})}),s&&!P.active&&D.jsxs("div",{style:{position:"absolute",right:28,bottom:28,display:"flex",alignItems:"center",gap:10,zIndex:10},children:[D.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:4,gap:2},children:[D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"定位至气管隆嵴层面",onClick:()=>f(e.carinaSlice),children:D.jsx(C0,{size:15})}),D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"切换放大",onClick:()=>m(re=>re>1.2?1:1.55),children:D.jsx(wx,{size:15})}),D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"重置视图",onClick:()=>{m(1),_(e.defaultWW||1400),E(e.defaultWL||-300),f(e.initialSlice)},children:D.jsx(P0,{size:15})})]}),D.jsx("button",{className:"btn-mint",onClick:()=>{const re=H(d);L(re?[re.sx,re.sy]:[.5,.5])},children:"进入三维气道 →"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kd="170",vo={ROTATE:0,DOLLY:1,PAN:2},mo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Px=0,Zm=1,Lx=2,I0=1,Ix=2,hr=3,Bi=0,Hn=1,li=2,$r=0,Es=1,id=2,Jm=3,Qm=4,Dx=5,Ss=100,Nx=101,Ux=102,Ox=103,Fx=104,kx=200,Bx=201,zx=202,Vx=203,rd=204,sd=205,Hx=206,Gx=207,Wx=208,jx=209,Xx=210,Yx=211,qx=212,Kx=213,$x=214,od=0,ad=1,ld=2,So=3,cd=4,ud=5,hd=6,dd=7,D0=0,Zx=1,Jx=2,Zr=0,Qx=1,ey=2,ty=3,N0=4,ny=5,iy=6,ry=7,eg="attached",sy="detached",U0=300,Mo=301,Eo=302,fd=303,pd=304,Cc=306,To=1e3,qr=1001,Mc=1002,Gn=1003,O0=1004,Ea=1005,ci=1006,mc=1007,fr=1008,gr=1009,F0=1010,k0=1011,La=1012,$d=1013,Ts=1014,Fi=1015,Ua=1016,Zd=1017,Jd=1018,wo=1020,B0=35902,z0=1021,V0=1022,Mi=1023,H0=1024,G0=1025,_o=1026,Ao=1027,Qd=1028,ef=1029,W0=1030,tf=1031,nf=1033,gc=33776,vc=33777,_c=33778,xc=33779,md=35840,gd=35841,vd=35842,_d=35843,xd=36196,yd=37492,Sd=37496,Md=37808,Ed=37809,Td=37810,wd=37811,Ad=37812,bd=37813,Rd=37814,Cd=37815,Pd=37816,Ld=37817,Id=37818,Dd=37819,Nd=37820,Ud=37821,yc=36492,Od=36494,Fd=36495,j0=36283,kd=36284,Bd=36285,zd=36286,Ia=2300,Da=2301,mh=2302,tg=2400,ng=2401,ig=2402,oy=2500,ay=0,X0=1,Vd=2,ly=3200,cy=3201,Y0=0,uy=1,Yr="",Tn="srgb",Wn="srgb-linear",Pc="linear",Bt="srgb",Qs=7680,rg=519,hy=512,dy=513,fy=514,q0=515,py=516,my=517,gy=518,vy=519,Hd=35044,sg="300 es",pr=2e3,Ec=2001;class As{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,c=s.length;a<c;a++)s[a].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let og=1234567;const Aa=Math.PI/180,bo=180/Math.PI;function ki(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function dn(o,e,t){return Math.max(e,Math.min(t,o))}function rf(o,e){return(o%e+e)%e}function _y(o,e,t,i,s){return i+(o-e)*(s-i)/(t-e)}function xy(o,e,t){return o!==e?(t-o)/(e-o):0}function ba(o,e,t){return(1-t)*o+t*e}function yy(o,e,t,i){return ba(o,e,1-Math.exp(-t*i))}function Sy(o,e=1){return e-Math.abs(rf(o,e*2)-e)}function My(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Ey(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Ty(o,e){return o+Math.floor(Math.random()*(e-o+1))}function wy(o,e){return o+Math.random()*(e-o)}function Ay(o){return o*(.5-Math.random())}function by(o){o!==void 0&&(og=o);let e=og+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ry(o){return o*Aa}function Cy(o){return o*bo}function Py(o){return(o&o-1)===0&&o!==0}function Ly(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Iy(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Dy(o,e,t,i,s){const a=Math.cos,c=Math.sin,u=a(t/2),d=c(t/2),f=a((e+i)/2),p=c((e+i)/2),m=a((e-i)/2),v=c((e-i)/2),_=a((i-e)/2),M=c((i-e)/2);switch(s){case"XYX":o.set(u*p,d*m,d*v,u*f);break;case"YZY":o.set(d*v,u*p,d*m,u*f);break;case"ZXZ":o.set(d*m,d*v,u*p,u*f);break;case"XZX":o.set(u*p,d*M,d*_,u*f);break;case"YXY":o.set(d*_,u*p,d*M,u*f);break;case"ZYZ":o.set(d*M,d*_,u*p,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ft(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const K0={DEG2RAD:Aa,RAD2DEG:bo,generateUUID:ki,clamp:dn,euclideanModulo:rf,mapLinear:_y,inverseLerp:xy,lerp:ba,damp:yy,pingpong:Sy,smoothstep:My,smootherstep:Ey,randInt:Ty,randFloat:wy,randFloatSpread:Ay,seededRandom:by,degToRad:Ry,radToDeg:Cy,isPowerOfTwo:Py,ceilPowerOfTwo:Ly,floorPowerOfTwo:Iy,setQuaternionFromProperEuler:Dy,normalize:Ft,denormalize:Ui};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*i-c*s+e.x,this.y=a*s+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mt{constructor(e,t,i,s,a,c,u,d,f){Mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,d,f)}set(e,t,i,s,a,c,u,d,f){const p=this.elements;return p[0]=e,p[1]=s,p[2]=u,p[3]=t,p[4]=a,p[5]=d,p[6]=i,p[7]=c,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[3],d=i[6],f=i[1],p=i[4],m=i[7],v=i[2],_=i[5],M=i[8],E=s[0],S=s[3],x=s[6],P=s[1],C=s[4],w=s[7],H=s[2],N=s[5],U=s[8];return a[0]=c*E+u*P+d*H,a[3]=c*S+u*C+d*N,a[6]=c*x+u*w+d*U,a[1]=f*E+p*P+m*H,a[4]=f*S+p*C+m*N,a[7]=f*x+p*w+m*U,a[2]=v*E+_*P+M*H,a[5]=v*S+_*C+M*N,a[8]=v*x+_*w+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],p=e[8];return t*c*p-t*u*f-i*a*p+i*u*d+s*a*f-s*c*d}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],p=e[8],m=p*c-u*f,v=u*d-p*a,_=f*a-c*d,M=t*m+i*v+s*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=m*E,e[1]=(s*f-p*i)*E,e[2]=(u*i-s*c)*E,e[3]=v*E,e[4]=(p*t-s*d)*E,e[5]=(s*a-u*t)*E,e[6]=_*E,e[7]=(i*d-f*t)*E,e[8]=(c*t-i*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,c,u){const d=Math.cos(a),f=Math.sin(a);return this.set(i*d,i*f,-i*(d*c+f*u)+c+e,-s*f,s*d,-s*(-f*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gh=new Mt;function $0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Na(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Ny(){const o=Na("canvas");return o.style.display="block",o}const ag={};function Ta(o){o in ag||(ag[o]=!0,console.warn(o))}function Uy(o,e,t){return new Promise(function(i,s){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Oy(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fy(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Bt&&(o.r=mr(o.r),o.g=mr(o.g),o.b=mr(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Bt&&(o.r=xo(o.r),o.g=xo(o.g),o.b=xo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Yr?Pc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function mr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function xo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const lg=[.64,.33,.3,.6,.15,.06],cg=[.2126,.7152,.0722],ug=[.3127,.329],hg=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dg=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Wn]:{primaries:lg,whitePoint:ug,transfer:Pc,toXYZ:hg,fromXYZ:dg,luminanceCoefficients:cg,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:lg,whitePoint:ug,transfer:Bt,toXYZ:hg,fromXYZ:dg,luminanceCoefficients:cg,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});let eo;class ky{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{eo===void 0&&(eo=Na("canvas")),eo.width=e.width,eo.height=e.height;const i=eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=eo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let c=0;c<a.length;c++)a[c]=mr(a[c]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let By=0;class Z0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?a.push(vh(s[c].image)):a.push(vh(s[c]))}else a=vh(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function vh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ky.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zy=0;class yn extends As{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,i=qr,s=qr,a=ci,c=fr,u=Mi,d=gr,f=yn.DEFAULT_ANISOTROPY,p=Yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=ki(),this.name="",this.source=new Z0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==U0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=U0;yn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,i=0,s=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*s+c[12]*a,this.y=c[1]*t+c[5]*i+c[9]*s+c[13]*a,this.z=c[2]*t+c[6]*i+c[10]*s+c[14]*a,this.w=c[3]*t+c[7]*i+c[11]*s+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const d=e.elements,f=d[0],p=d[4],m=d[8],v=d[1],_=d[5],M=d[9],E=d[2],S=d[6],x=d[10];if(Math.abs(p-v)<.01&&Math.abs(m-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+v)<.1&&Math.abs(m+E)<.1&&Math.abs(M+S)<.1&&Math.abs(f+_+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(f+1)/2,w=(_+1)/2,H=(x+1)/2,N=(p+v)/4,U=(m+E)/4,G=(M+S)/4;return C>w&&C>H?C<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(C),s=N/i,a=U/i):w>H?w<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),i=N/s,a=G/s):H<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(H),i=U/a,s=G/a),this.set(i,s,a,t),this}let P=Math.sqrt((S-M)*(S-M)+(m-E)*(m-E)+(v-p)*(v-p));return Math.abs(P)<.001&&(P=1),this.x=(S-M)/P,this.y=(m-E)/P,this.z=(v-p)/P,this.w=Math.acos((f+_+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vy extends As{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Z0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ws extends Vy{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class J0 extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hy extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,c,u){let d=i[s+0],f=i[s+1],p=i[s+2],m=i[s+3];const v=a[c+0],_=a[c+1],M=a[c+2],E=a[c+3];if(u===0){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u===1){e[t+0]=v,e[t+1]=_,e[t+2]=M,e[t+3]=E;return}if(m!==E||d!==v||f!==_||p!==M){let S=1-u;const x=d*v+f*_+p*M+m*E,P=x>=0?1:-1,C=1-x*x;if(C>Number.EPSILON){const H=Math.sqrt(C),N=Math.atan2(H,x*P);S=Math.sin(S*N)/H,u=Math.sin(u*N)/H}const w=u*P;if(d=d*S+v*w,f=f*S+_*w,p=p*S+M*w,m=m*S+E*w,S===1-u){const H=1/Math.sqrt(d*d+f*f+p*p+m*m);d*=H,f*=H,p*=H,m*=H}}e[t]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,a,c){const u=i[s],d=i[s+1],f=i[s+2],p=i[s+3],m=a[c],v=a[c+1],_=a[c+2],M=a[c+3];return e[t]=u*M+p*m+d*_-f*v,e[t+1]=d*M+p*v+f*m-u*_,e[t+2]=f*M+p*_+u*v-d*m,e[t+3]=p*M-u*m-d*v-f*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,c=e._order,u=Math.cos,d=Math.sin,f=u(i/2),p=u(s/2),m=u(a/2),v=d(i/2),_=d(s/2),M=d(a/2);switch(c){case"XYZ":this._x=v*p*m+f*_*M,this._y=f*_*m-v*p*M,this._z=f*p*M+v*_*m,this._w=f*p*m-v*_*M;break;case"YXZ":this._x=v*p*m+f*_*M,this._y=f*_*m-v*p*M,this._z=f*p*M-v*_*m,this._w=f*p*m+v*_*M;break;case"ZXY":this._x=v*p*m-f*_*M,this._y=f*_*m+v*p*M,this._z=f*p*M+v*_*m,this._w=f*p*m-v*_*M;break;case"ZYX":this._x=v*p*m-f*_*M,this._y=f*_*m+v*p*M,this._z=f*p*M-v*_*m,this._w=f*p*m+v*_*M;break;case"YZX":this._x=v*p*m+f*_*M,this._y=f*_*m+v*p*M,this._z=f*p*M-v*_*m,this._w=f*p*m-v*_*M;break;case"XZY":this._x=v*p*m-f*_*M,this._y=f*_*m-v*p*M,this._z=f*p*M+v*_*m,this._w=f*p*m+v*_*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],c=t[1],u=t[5],d=t[9],f=t[2],p=t[6],m=t[10],v=i+u+m;if(v>0){const _=.5/Math.sqrt(v+1);this._w=.25/_,this._x=(p-d)*_,this._y=(a-f)*_,this._z=(c-s)*_}else if(i>u&&i>m){const _=2*Math.sqrt(1+i-u-m);this._w=(p-d)/_,this._x=.25*_,this._y=(s+c)/_,this._z=(a+f)/_}else if(u>m){const _=2*Math.sqrt(1+u-i-m);this._w=(a-f)/_,this._x=(s+c)/_,this._y=.25*_,this._z=(d+p)/_}else{const _=2*Math.sqrt(1+m-i-u);this._w=(c-s)/_,this._x=(a+f)/_,this._y=(d+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,c=e._w,u=t._x,d=t._y,f=t._z,p=t._w;return this._x=i*p+c*u+s*f-a*d,this._y=s*p+c*d+a*u-i*f,this._z=a*p+c*f+i*d-s*u,this._w=c*p-i*u-s*d-a*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,c=this._w;let u=c*e._w+i*e._x+s*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=i,this._y=s,this._z=a,this;const d=1-u*u;if(d<=Number.EPSILON){const _=1-t;return this._w=_*c+t*this._w,this._x=_*i+t*this._x,this._y=_*s+t*this._y,this._z=_*a+t*this._z,this.normalize(),this}const f=Math.sqrt(d),p=Math.atan2(f,u),m=Math.sin((1-t)*p)/f,v=Math.sin(t*p)/f;return this._w=c*m+this._w*v,this._x=i*m+this._x*v,this._y=s*m+this._y*v,this._z=a*m+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,c=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*c,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*c,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,c=e.y,u=e.z,d=e.w,f=2*(c*s-u*i),p=2*(u*t-a*s),m=2*(a*i-c*t);return this.x=t+d*f+c*m-u*p,this.y=i+d*p+u*f-a*m,this.z=s+d*m+a*p-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,c=t.x,u=t.y,d=t.z;return this.x=s*d-a*u,this.y=a*c-i*d,this.z=i*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _h=new k,fg=new Ei;class vr{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ii):Ii.fromBufferAttribute(a,c),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(e.matrixWorld),this.union(zl)}const s=e.children;for(let a=0,c=s.length;a<c;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Vl.subVectors(this.max,pa),to.subVectors(e.a,pa),no.subVectors(e.b,pa),io.subVectors(e.c,pa),Br.subVectors(no,to),zr.subVectors(io,no),fs.subVectors(to,io);let t=[0,-Br.z,Br.y,0,-zr.z,zr.y,0,-fs.z,fs.y,Br.z,0,-Br.x,zr.z,0,-zr.x,fs.z,0,-fs.x,-Br.y,Br.x,0,-zr.y,zr.x,0,-fs.y,fs.x,0];return!xh(t,to,no,io,Vl)||(t=[1,0,0,0,1,0,0,0,1],!xh(t,to,no,io,Vl))?!1:(Hl.crossVectors(Br,zr),t=[Hl.x,Hl.y,Hl.z],xh(t,to,no,io,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const sr=[new k,new k,new k,new k,new k,new k,new k,new k],Ii=new k,zl=new vr,to=new k,no=new k,io=new k,Br=new k,zr=new k,fs=new k,pa=new k,Vl=new k,Hl=new k,ps=new k;function xh(o,e,t,i,s){for(let a=0,c=o.length-3;a<=c;a+=3){ps.fromArray(o,a);const u=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),d=e.dot(ps),f=t.dot(ps),p=i.dot(ps);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>u)return!1}return!0}const Gy=new vr,ma=new k,yh=new k;class qi{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gy.setFromPoints(e).getCenter(i);let s=0;for(let a=0,c=e.length;a<c;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);const t=ma.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(yh)),this.expandByPoint(ma.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const or=new k,Sh=new k,Gl=new k,Vr=new k,Mh=new k,Wl=new k,Eh=new k;class Oa{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sh.copy(e).add(t).multiplyScalar(.5),Gl.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(Sh);const a=e.distanceTo(t)*.5,c=-this.direction.dot(Gl),u=Vr.dot(this.direction),d=-Vr.dot(Gl),f=Vr.lengthSq(),p=Math.abs(1-c*c);let m,v,_,M;if(p>0)if(m=c*d-u,v=c*u-d,M=a*p,m>=0)if(v>=-M)if(v<=M){const E=1/p;m*=E,v*=E,_=m*(m+c*v+2*u)+v*(c*m+v+2*d)+f}else v=a,m=Math.max(0,-(c*v+u)),_=-m*m+v*(v+2*d)+f;else v=-a,m=Math.max(0,-(c*v+u)),_=-m*m+v*(v+2*d)+f;else v<=-M?(m=Math.max(0,-(-c*a+u)),v=m>0?-a:Math.min(Math.max(-a,-d),a),_=-m*m+v*(v+2*d)+f):v<=M?(m=0,v=Math.min(Math.max(-a,-d),a),_=v*(v+2*d)+f):(m=Math.max(0,-(c*a+u)),v=m>0?a:Math.min(Math.max(-a,-d),a),_=-m*m+v*(v+2*d)+f);else v=c>0?-a:a,m=Math.max(0,-(c*v+u)),_=-m*m+v*(v+2*d)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Sh).addScaledVector(Gl,v),_}intersectSphere(e,t){or.subVectors(e.center,this.origin);const i=or.dot(this.direction),s=or.dot(or)-i*i,a=e.radius*e.radius;if(s>a)return null;const c=Math.sqrt(a-s),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,c,u,d;const f=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,v=this.origin;return f>=0?(i=(e.min.x-v.x)*f,s=(e.max.x-v.x)*f):(i=(e.max.x-v.x)*f,s=(e.min.x-v.x)*f),p>=0?(a=(e.min.y-v.y)*p,c=(e.max.y-v.y)*p):(a=(e.max.y-v.y)*p,c=(e.min.y-v.y)*p),i>c||a>s||((a>i||isNaN(i))&&(i=a),(c<s||isNaN(s))&&(s=c),m>=0?(u=(e.min.z-v.z)*m,d=(e.max.z-v.z)*m):(u=(e.max.z-v.z)*m,d=(e.min.z-v.z)*m),i>d||u>s)||((u>i||i!==i)&&(i=u),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,i,s,a){Mh.subVectors(t,e),Wl.subVectors(i,e),Eh.crossVectors(Mh,Wl);let c=this.direction.dot(Eh),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Vr.subVectors(this.origin,e);const d=u*this.direction.dot(Wl.crossVectors(Vr,Wl));if(d<0)return null;const f=u*this.direction.dot(Mh.cross(Vr));if(f<0||d+f>c)return null;const p=-u*Vr.dot(Eh);return p<0?null:this.at(p/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,i,s,a,c,u,d,f,p,m,v,_,M,E,S){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,d,f,p,m,v,_,M,E,S)}set(e,t,i,s,a,c,u,d,f,p,m,v,_,M,E,S){const x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=a,x[5]=c,x[9]=u,x[13]=d,x[2]=f,x[6]=p,x[10]=m,x[14]=v,x[3]=_,x[7]=M,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ro.setFromMatrixColumn(e,0).length(),a=1/ro.setFromMatrixColumn(e,1).length(),c=1/ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(s),f=Math.sin(s),p=Math.cos(a),m=Math.sin(a);if(e.order==="XYZ"){const v=c*p,_=c*m,M=u*p,E=u*m;t[0]=d*p,t[4]=-d*m,t[8]=f,t[1]=_+M*f,t[5]=v-E*f,t[9]=-u*d,t[2]=E-v*f,t[6]=M+_*f,t[10]=c*d}else if(e.order==="YXZ"){const v=d*p,_=d*m,M=f*p,E=f*m;t[0]=v+E*u,t[4]=M*u-_,t[8]=c*f,t[1]=c*m,t[5]=c*p,t[9]=-u,t[2]=_*u-M,t[6]=E+v*u,t[10]=c*d}else if(e.order==="ZXY"){const v=d*p,_=d*m,M=f*p,E=f*m;t[0]=v-E*u,t[4]=-c*m,t[8]=M+_*u,t[1]=_+M*u,t[5]=c*p,t[9]=E-v*u,t[2]=-c*f,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const v=c*p,_=c*m,M=u*p,E=u*m;t[0]=d*p,t[4]=M*f-_,t[8]=v*f+E,t[1]=d*m,t[5]=E*f+v,t[9]=_*f-M,t[2]=-f,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const v=c*d,_=c*f,M=u*d,E=u*f;t[0]=d*p,t[4]=E-v*m,t[8]=M*m+_,t[1]=m,t[5]=c*p,t[9]=-u*p,t[2]=-f*p,t[6]=_*m+M,t[10]=v-E*m}else if(e.order==="XZY"){const v=c*d,_=c*f,M=u*d,E=u*f;t[0]=d*p,t[4]=-m,t[8]=f*p,t[1]=v*m+E,t[5]=c*p,t[9]=_*m-M,t[2]=M*m-_,t[6]=u*p,t[10]=E*m+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wy,e,jy)}lookAt(e,t,i){const s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Hr.crossVectors(i,si),Hr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Hr.crossVectors(i,si)),Hr.normalize(),jl.crossVectors(si,Hr),s[0]=Hr.x,s[4]=jl.x,s[8]=si.x,s[1]=Hr.y,s[5]=jl.y,s[9]=si.y,s[2]=Hr.z,s[6]=jl.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[4],d=i[8],f=i[12],p=i[1],m=i[5],v=i[9],_=i[13],M=i[2],E=i[6],S=i[10],x=i[14],P=i[3],C=i[7],w=i[11],H=i[15],N=s[0],U=s[4],G=s[8],L=s[12],b=s[1],z=s[5],le=s[9],ie=s[13],ge=s[2],re=s[6],$=s[10],se=s[14],B=s[3],J=s[7],Z=s[11],F=s[15];return a[0]=c*N+u*b+d*ge+f*B,a[4]=c*U+u*z+d*re+f*J,a[8]=c*G+u*le+d*$+f*Z,a[12]=c*L+u*ie+d*se+f*F,a[1]=p*N+m*b+v*ge+_*B,a[5]=p*U+m*z+v*re+_*J,a[9]=p*G+m*le+v*$+_*Z,a[13]=p*L+m*ie+v*se+_*F,a[2]=M*N+E*b+S*ge+x*B,a[6]=M*U+E*z+S*re+x*J,a[10]=M*G+E*le+S*$+x*Z,a[14]=M*L+E*ie+S*se+x*F,a[3]=P*N+C*b+w*ge+H*B,a[7]=P*U+C*z+w*re+H*J,a[11]=P*G+C*le+w*$+H*Z,a[15]=P*L+C*ie+w*se+H*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],c=e[1],u=e[5],d=e[9],f=e[13],p=e[2],m=e[6],v=e[10],_=e[14],M=e[3],E=e[7],S=e[11],x=e[15];return M*(+a*d*m-s*f*m-a*u*v+i*f*v+s*u*_-i*d*_)+E*(+t*d*_-t*f*v+a*c*v-s*c*_+s*f*p-a*d*p)+S*(+t*f*m-t*u*_-a*c*m+i*c*_+a*u*p-i*f*p)+x*(-s*u*p-t*d*m+t*u*v+s*c*m-i*c*v+i*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],p=e[8],m=e[9],v=e[10],_=e[11],M=e[12],E=e[13],S=e[14],x=e[15],P=m*S*f-E*v*f+E*d*_-u*S*_-m*d*x+u*v*x,C=M*v*f-p*S*f-M*d*_+c*S*_+p*d*x-c*v*x,w=p*E*f-M*m*f+M*u*_-c*E*_-p*u*x+c*m*x,H=M*m*d-p*E*d-M*u*v+c*E*v+p*u*S-c*m*S,N=t*P+i*C+s*w+a*H;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=P*U,e[1]=(E*v*a-m*S*a-E*s*_+i*S*_+m*s*x-i*v*x)*U,e[2]=(u*S*a-E*d*a+E*s*f-i*S*f-u*s*x+i*d*x)*U,e[3]=(m*d*a-u*v*a-m*s*f+i*v*f+u*s*_-i*d*_)*U,e[4]=C*U,e[5]=(p*S*a-M*v*a+M*s*_-t*S*_-p*s*x+t*v*x)*U,e[6]=(M*d*a-c*S*a-M*s*f+t*S*f+c*s*x-t*d*x)*U,e[7]=(c*v*a-p*d*a+p*s*f-t*v*f-c*s*_+t*d*_)*U,e[8]=w*U,e[9]=(M*m*a-p*E*a-M*i*_+t*E*_+p*i*x-t*m*x)*U,e[10]=(c*E*a-M*u*a+M*i*f-t*E*f-c*i*x+t*u*x)*U,e[11]=(p*u*a-c*m*a-p*i*f+t*m*f+c*i*_-t*u*_)*U,e[12]=H*U,e[13]=(p*E*s-M*m*s+M*i*v-t*E*v-p*i*S+t*m*S)*U,e[14]=(M*u*s-c*E*s-M*i*d+t*E*d+c*i*S-t*u*S)*U,e[15]=(c*m*s-p*u*s+p*i*d-t*m*d-c*i*v+t*u*v)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,c=e.x,u=e.y,d=e.z,f=a*c,p=a*u;return this.set(f*c+i,f*u-s*d,f*d+s*u,0,f*u+s*d,p*u+i,p*d-s*c,0,f*d-s*u,p*d+s*c,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,c){return this.set(1,i,a,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,c=t._y,u=t._z,d=t._w,f=a+a,p=c+c,m=u+u,v=a*f,_=a*p,M=a*m,E=c*p,S=c*m,x=u*m,P=d*f,C=d*p,w=d*m,H=i.x,N=i.y,U=i.z;return s[0]=(1-(E+x))*H,s[1]=(_+w)*H,s[2]=(M-C)*H,s[3]=0,s[4]=(_-w)*N,s[5]=(1-(v+x))*N,s[6]=(S+P)*N,s[7]=0,s[8]=(M+C)*U,s[9]=(S-P)*U,s[10]=(1-(v+E))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=ro.set(s[0],s[1],s[2]).length();const c=ro.set(s[4],s[5],s[6]).length(),u=ro.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);const f=1/a,p=1/c,m=1/u;return Di.elements[0]*=f,Di.elements[1]*=f,Di.elements[2]*=f,Di.elements[4]*=p,Di.elements[5]*=p,Di.elements[6]*=p,Di.elements[8]*=m,Di.elements[9]*=m,Di.elements[10]*=m,t.setFromRotationMatrix(Di),i.x=a,i.y=c,i.z=u,this}makePerspective(e,t,i,s,a,c,u=pr){const d=this.elements,f=2*a/(t-e),p=2*a/(i-s),m=(t+e)/(t-e),v=(i+s)/(i-s);let _,M;if(u===pr)_=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===Ec)_=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=f,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=p,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=_,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,a,c,u=pr){const d=this.elements,f=1/(t-e),p=1/(i-s),m=1/(c-a),v=(t+e)*f,_=(i+s)*p;let M,E;if(u===pr)M=(c+a)*m,E=-2*m;else if(u===Ec)M=a*m,E=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=2*f,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-_,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ro=new k,Di=new St,Wy=new k(0,0,0),jy=new k(1,1,1),Hr=new k,jl=new k,si=new k,pg=new St,mg=new Ei;class Yi{constructor(e=0,t=0,i=0,s=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],c=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],v=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(dn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-dn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,_),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mg.setFromEuler(this),this.setFromQuaternion(mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class Q0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xy=0;const gg=new k,so=new Ei,ar=new St,Xl=new k,ga=new k,Yy=new k,qy=new Ei,vg=new k(1,0,0),_g=new k(0,1,0),xg=new k(0,0,1),yg={type:"added"},Ky={type:"removed"},oo={type:"childadded",child:null},Th={type:"childremoved",child:null};class en extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new k,t=new Yi,i=new Ei,s=new k(1,1,1);function a(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Mt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Q0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(vg,e)}rotateY(e){return this.rotateOnAxis(_g,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,t){return gg.copy(e).applyQuaternion(this.quaternion),this.position.add(gg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vg,e)}translateY(e){return this.translateOnAxis(_g,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(ga,Xl,this.up):ar.lookAt(Xl,ga,this.up),this.quaternion.setFromRotationMatrix(ar),s&&(ar.extractRotation(s.matrixWorld),so.setFromRotationMatrix(ar),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yg),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ky),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yg),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,Yy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,qy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){const m=d[f];a(e.shapes,m)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,f=this.material.length;d<f;d++)u.push(a(e.materials,this.material[d]));s.material=u}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];s.animations.push(a(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),f=c(e.textures),p=c(e.images),m=c(e.shapes),v=c(e.skeletons),_=c(e.animations),M=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),v.length>0&&(i.skeletons=v),_.length>0&&(i.animations=_),M.length>0&&(i.nodes=M)}return i.object=s,i;function c(u){const d=[];for(const f in u){const p=u[f];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}en.DEFAULT_UP=new k(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new k,lr=new k,wh=new k,cr=new k,ao=new k,lo=new k,Sg=new k,Ah=new k,bh=new k,Rh=new k,Ch=new Nt,Ph=new Nt,Lh=new Nt;class Oi{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Ni.subVectors(s,t),lr.subVectors(i,t),wh.subVectors(e,t);const c=Ni.dot(Ni),u=Ni.dot(lr),d=Ni.dot(wh),f=lr.dot(lr),p=lr.dot(wh),m=c*f-u*u;if(m===0)return a.set(0,0,0),null;const v=1/m,_=(f*d-u*p)*v,M=(c*p-u*d)*v;return a.set(1-_-M,M,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,i,s,a,c,u,d){return this.getBarycoord(e,t,i,s,cr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,cr.x),d.addScaledVector(c,cr.y),d.addScaledVector(u,cr.z),d)}static getInterpolatedAttribute(e,t,i,s,a,c){return Ch.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ch.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,i),Lh.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Ch,a.x),c.addScaledVector(Ph,a.y),c.addScaledVector(Lh,a.z),c}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),lr.subVectors(e,t),Ni.cross(lr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Ni.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Oi.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let c,u;ao.subVectors(s,i),lo.subVectors(a,i),Ah.subVectors(e,i);const d=ao.dot(Ah),f=lo.dot(Ah);if(d<=0&&f<=0)return t.copy(i);bh.subVectors(e,s);const p=ao.dot(bh),m=lo.dot(bh);if(p>=0&&m<=p)return t.copy(s);const v=d*m-p*f;if(v<=0&&d>=0&&p<=0)return c=d/(d-p),t.copy(i).addScaledVector(ao,c);Rh.subVectors(e,a);const _=ao.dot(Rh),M=lo.dot(Rh);if(M>=0&&_<=M)return t.copy(a);const E=_*f-d*M;if(E<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(i).addScaledVector(lo,u);const S=p*M-_*m;if(S<=0&&m-p>=0&&_-M>=0)return Sg.subVectors(a,s),u=(m-p)/(m-p+(_-M)),t.copy(s).addScaledVector(Sg,u);const x=1/(S+E+v);return c=E*x,u=v*x,t.copy(i).addScaledVector(ao,c).addScaledVector(lo,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ev={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function Ih(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class xt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=rf(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,c=2*i-a;this.r=Ih(c,a,e+1/3),this.g=Ih(c,a,e),this.b=Ih(c,a,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Tn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const i=ev[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Ct.fromWorkingColorSpace(In.copy(this),e),Math.round(dn(In.r*255,0,255))*65536+Math.round(dn(In.g*255,0,255))*256+Math.round(dn(In.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(In.copy(this),t);const i=In.r,s=In.g,a=In.b,c=Math.max(i,s,a),u=Math.min(i,s,a);let d,f;const p=(u+c)/2;if(u===c)d=0,f=0;else{const m=c-u;switch(f=p<=.5?m/(c+u):m/(2-c-u),c){case i:d=(s-a)/m+(s<a?6:0);break;case s:d=(a-i)/m+2;break;case a:d=(i-s)/m+4;break}d/=6}return e.h=d,e.s=f,e.l=p,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Tn){Ct.fromWorkingColorSpace(In.copy(this),e);const t=In.r,i=In.g,s=In.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+t,Gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gr),e.getHSL(Yl);const i=ba(Gr.h,Yl.h,t),s=ba(Gr.s,Yl.s,t),a=ba(Gr.l,Yl.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new xt;xt.NAMES=ev;let $y=0;class Xi extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=ki(),this.name="",this.blending=Es,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=sd,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rd&&(i.blendSrc=this.blendSrc),this.blendDst!==sd&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const c=[];for(const u in a){const d=a[u];delete d.metadata,c.push(d)}return c}if(t){const a=s(e.textures),c=s(e.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Si extends Xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=D0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new k,ql=new Ze;class Dn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ql.fromBufferAttribute(this,t),ql.applyMatrix3(e),this.setXY(t,ql.x,ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),a=Ft(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hd&&(e.usage=this.usage),e}}class tv extends Dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class nv extends Dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Sn extends Dn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Zy=0;const xi=new St,Dh=new en,co=new k,oi=new vr,va=new vr,xn=new k;class ei extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($0(e)?nv:tv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Mt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Sn(i,3))}else{for(let i=0,s=t.count;i<s;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];oi.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];va.setFromBufferAttribute(u),this.morphTargetsRelative?(xn.addVectors(oi.min,va.min),oi.expandByPoint(xn),xn.addVectors(oi.max,va.max),oi.expandByPoint(xn)):(oi.expandByPoint(va.min),oi.expandByPoint(va.max))}oi.getCenter(i);let s=0;for(let a=0,c=e.count;a<c;a++)xn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(xn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],d=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)xn.fromBufferAttribute(u,f),d&&(co.fromBufferAttribute(e,f),xn.add(co)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let G=0;G<i.count;G++)u[G]=new k,d[G]=new k;const f=new k,p=new k,m=new k,v=new Ze,_=new Ze,M=new Ze,E=new k,S=new k;function x(G,L,b){f.fromBufferAttribute(i,G),p.fromBufferAttribute(i,L),m.fromBufferAttribute(i,b),v.fromBufferAttribute(a,G),_.fromBufferAttribute(a,L),M.fromBufferAttribute(a,b),p.sub(f),m.sub(f),_.sub(v),M.sub(v);const z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(m,-_.y).multiplyScalar(z),S.copy(m).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(z),u[G].add(E),u[L].add(E),u[b].add(E),d[G].add(S),d[L].add(S),d[b].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let G=0,L=P.length;G<L;++G){const b=P[G],z=b.start,le=b.count;for(let ie=z,ge=z+le;ie<ge;ie+=3)x(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}const C=new k,w=new k,H=new k,N=new k;function U(G){H.fromBufferAttribute(s,G),N.copy(H);const L=u[G];C.copy(L),C.sub(H.multiplyScalar(H.dot(L))).normalize(),w.crossVectors(N,L);const z=w.dot(d[G])<0?-1:1;c.setXYZW(G,C.x,C.y,C.z,z)}for(let G=0,L=P.length;G<L;++G){const b=P[G],z=b.start,le=b.count;for(let ie=z,ge=z+le;ie<ge;ie+=3)U(e.getX(ie+0)),U(e.getX(ie+1)),U(e.getX(ie+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let v=0,_=i.count;v<_;v++)i.setXYZ(v,0,0,0);const s=new k,a=new k,c=new k,u=new k,d=new k,f=new k,p=new k,m=new k;if(e)for(let v=0,_=e.count;v<_;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),p.subVectors(c,a),m.subVectors(s,a),p.cross(m),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),u.add(p),d.add(p),f.add(p),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(S,f.x,f.y,f.z)}else for(let v=0,_=t.count;v<_;v+=3)s.fromBufferAttribute(t,v+0),a.fromBufferAttribute(t,v+1),c.fromBufferAttribute(t,v+2),p.subVectors(c,a),m.subVectors(s,a),p.cross(m),i.setXYZ(v+0,p.x,p.y,p.z),i.setXYZ(v+1,p.x,p.y,p.z),i.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(u,d){const f=u.array,p=u.itemSize,m=u.normalized,v=new f.constructor(d.length*p);let _=0,M=0;for(let E=0,S=d.length;E<S;E++){u.isInterleavedBufferAttribute?_=d[E]*u.data.stride+u.offset:_=d[E]*p;for(let x=0;x<p;x++)v[M++]=f[_++]}return new Dn(v,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ei,i=this.index.array,s=this.attributes;for(const u in s){const d=s[u],f=e(d,i);t.setAttribute(u,f)}const a=this.morphAttributes;for(const u in a){const d=[],f=a[u];for(let p=0,m=f.length;p<m;p++){const v=f[p],_=e(v,i);d.push(_)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const f=i[d];e.data.attributes[d]=f.toJSON(e.data)}const s={};let a=!1;for(const d in this.morphAttributes){const f=this.morphAttributes[d],p=[];for(let m=0,v=f.length;m<v;m++){const _=f[m];p.push(_.toJSON(e.data))}p.length>0&&(s[d]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const f in s){const p=s[f];this.setAttribute(f,p.clone(t))}const a=e.morphAttributes;for(const f in a){const p=[],m=a[f];for(let v=0,_=m.length;v<_;v++)p.push(m[v].clone(t));this.morphAttributes[f]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,p=c.length;f<p;f++){const m=c[f];this.addGroup(m.start,m.count,m.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mg=new St,ms=new Oa,Kl=new qi,Eg=new k,$l=new k,Zl=new k,Jl=new k,Nh=new k,Ql=new k,Tg=new k,ec=new k;class Qt extends en{constructor(e=new ei,t=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(a&&u){Ql.set(0,0,0);for(let d=0,f=a.length;d<f;d++){const p=u[d],m=a[d];p!==0&&(Nh.fromBufferAttribute(m,e),c?Ql.addScaledVector(Nh,p):Ql.addScaledVector(Nh.sub(t),p))}t.add(Ql)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(a),ms.copy(e.ray).recast(e.near),!(Kl.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Kl,Eg)===null||ms.origin.distanceToSquared(Eg)>(e.far-e.near)**2))&&(Mg.copy(a).invert(),ms.copy(e.ray).applyMatrix4(Mg),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s;const a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,v=a.groups,_=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,E=v.length;M<E;M++){const S=v[M],x=c[S.materialIndex],P=Math.max(S.start,_.start),C=Math.min(u.count,Math.min(S.start+S.count,_.start+_.count));for(let w=P,H=C;w<H;w+=3){const N=u.getX(w),U=u.getX(w+1),G=u.getX(w+2);s=tc(this,x,e,i,f,p,m,N,U,G),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let S=M,x=E;S<x;S+=3){const P=u.getX(S),C=u.getX(S+1),w=u.getX(S+2);s=tc(this,c,e,i,f,p,m,P,C,w),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,E=v.length;M<E;M++){const S=v[M],x=c[S.materialIndex],P=Math.max(S.start,_.start),C=Math.min(d.count,Math.min(S.start+S.count,_.start+_.count));for(let w=P,H=C;w<H;w+=3){const N=w,U=w+1,G=w+2;s=tc(this,x,e,i,f,p,m,N,U,G),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,_.start),E=Math.min(d.count,_.start+_.count);for(let S=M,x=E;S<x;S+=3){const P=S,C=S+1,w=S+2;s=tc(this,c,e,i,f,p,m,P,C,w),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}}function Jy(o,e,t,i,s,a,c,u){let d;if(e.side===Hn?d=i.intersectTriangle(c,a,s,!0,u):d=i.intersectTriangle(s,a,c,e.side===Bi,u),d===null)return null;ec.copy(u),ec.applyMatrix4(o.matrixWorld);const f=t.ray.origin.distanceTo(ec);return f<t.near||f>t.far?null:{distance:f,point:ec.clone(),object:o}}function tc(o,e,t,i,s,a,c,u,d,f){o.getVertexPosition(u,$l),o.getVertexPosition(d,Zl),o.getVertexPosition(f,Jl);const p=Jy(o,e,t,i,$l,Zl,Jl,Tg);if(p){const m=new k;Oi.getBarycoord(Tg,$l,Zl,Jl,m),s&&(p.uv=Oi.getInterpolatedAttribute(s,u,d,f,m,new Ze)),a&&(p.uv1=Oi.getInterpolatedAttribute(a,u,d,f,m,new Ze)),c&&(p.normal=Oi.getInterpolatedAttribute(c,u,d,f,m,new k),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const v={a:u,b:d,c:f,normal:new k,materialIndex:0};Oi.getNormal($l,Zl,Jl,v.normal),p.face=v,p.barycoord=m}return p}class Fa extends ei{constructor(e=1,t=1,i=1,s=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:c};const u=this;s=Math.floor(s),a=Math.floor(a),c=Math.floor(c);const d=[],f=[],p=[],m=[];let v=0,_=0;M("z","y","x",-1,-1,i,t,e,c,a,0),M("z","y","x",1,-1,i,t,-e,c,a,1),M("x","z","y",1,1,e,i,t,s,c,2),M("x","z","y",1,-1,e,i,-t,s,c,3),M("x","y","z",1,-1,e,t,i,s,a,4),M("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(d),this.setAttribute("position",new Sn(f,3)),this.setAttribute("normal",new Sn(p,3)),this.setAttribute("uv",new Sn(m,2));function M(E,S,x,P,C,w,H,N,U,G,L){const b=w/U,z=H/G,le=w/2,ie=H/2,ge=N/2,re=U+1,$=G+1;let se=0,B=0;const J=new k;for(let Z=0;Z<$;Z++){const F=Z*z-ie;for(let oe=0;oe<re;oe++){const Ie=oe*b-le;J[E]=Ie*P,J[S]=F*C,J[x]=ge,f.push(J.x,J.y,J.z),J[E]=0,J[S]=0,J[x]=N>0?1:-1,p.push(J.x,J.y,J.z),m.push(oe/U),m.push(1-Z/G),se+=1}}for(let Z=0;Z<G;Z++)for(let F=0;F<U;F++){const oe=v+F+re*Z,Ie=v+F+re*(Z+1),Q=v+(F+1)+re*(Z+1),me=v+(F+1)+re*Z;d.push(oe,Ie,me),d.push(Ie,Q,me),B+=6}u.addGroup(_,B,L),_+=B,v+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const s=o[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function zn(o){const e={};for(let t=0;t<o.length;t++){const i=Ro(o[t]);for(const s in i)e[s]=i[s]}return e}function Qy(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function iv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const eS={clone:Ro,merge:zn};var tS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tS,this.fragmentShader=nS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=Qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class rv extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=pr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wr=new k,wg=new Ze,Ag=new Ze;class Vn extends rv{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,t){return this.getViewBounds(e,wg,Ag),t.subVectors(Ag,wg)}setViewOffset(e,t,i,s,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,f=c.fullHeight;a+=c.offsetX*s/d,t-=c.offsetY*i/f,s*=c.width/d,i*=c.height/f}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const uo=-90,ho=1;class iS extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(uo,ho,e,t);s.layers=this.layers,this.add(s);const a=new Vn(uo,ho,e,t);a.layers=this.layers,this.add(a);const c=new Vn(uo,ho,e,t);c.layers=this.layers,this.add(c);const u=new Vn(uo,ho,e,t);u.layers=this.layers,this.add(u);const d=new Vn(uo,ho,e,t);d.layers=this.layers,this.add(d);const f=new Vn(uo,ho,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,c,u,d]=t;for(const f of t)this.remove(f);if(e===pr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ec)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,d,f,p]=this.children,m=e.getRenderTarget(),v=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,c),e.setRenderTarget(i,2,s),e.render(t,u),e.setRenderTarget(i,3,s),e.render(t,d),e.setRenderTarget(i,4,s),e.render(t,f),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(m,v,_),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class sv extends yn{constructor(e,t,i,s,a,c,u,d,f,p){e=e!==void 0?e:[],t=t!==void 0?t:Mo,super(e,t,i,s,a,c,u,d,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rS extends ws{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sv(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ci}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fa(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:$r});a.uniforms.tEquirect.value=t;const c=new Qt(s,a),u=t.minFilter;return t.minFilter===fr&&(t.minFilter=ci),new iS(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,s);e.setRenderTarget(a)}}const Uh=new k,sS=new k,oS=new Mt;class Xr{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Uh.subVectors(i,t).cross(sS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Uh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||oS.getNormalMatrix(e),s=this.coplanarPoint(Uh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new qi,nc=new k;class sf{constructor(e=new Xr,t=new Xr,i=new Xr,s=new Xr,a=new Xr,c=new Xr){this.planes=[e,t,i,s,a,c]}set(e,t,i,s,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(s),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pr){const i=this.planes,s=e.elements,a=s[0],c=s[1],u=s[2],d=s[3],f=s[4],p=s[5],m=s[6],v=s[7],_=s[8],M=s[9],E=s[10],S=s[11],x=s[12],P=s[13],C=s[14],w=s[15];if(i[0].setComponents(d-a,v-f,S-_,w-x).normalize(),i[1].setComponents(d+a,v+f,S+_,w+x).normalize(),i[2].setComponents(d+c,v+p,S+M,w+P).normalize(),i[3].setComponents(d-c,v-p,S-M,w-P).normalize(),i[4].setComponents(d-u,v-m,S-E,w-C).normalize(),t===pr)i[5].setComponents(d+u,v+m,S+E,w+C).normalize();else if(t===Ec)i[5].setComponents(u,m,E,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(nc.x=s.normal.x>0?e.max.x:e.min.x,nc.y=s.normal.y>0?e.max.y:e.min.y,nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ov(){let o=null,e=!1,t=null,i=null;function s(a,c){t(a,c),i=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function aS(o){const e=new WeakMap;function t(u,d){const f=u.array,p=u.usage,m=f.byteLength,v=o.createBuffer();o.bindBuffer(d,v),o.bufferData(d,f,p),u.onUploadCallback();let _;if(f instanceof Float32Array)_=o.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?_=o.HALF_FLOAT:_=o.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=o.SHORT;else if(f instanceof Uint32Array)_=o.UNSIGNED_INT;else if(f instanceof Int32Array)_=o.INT;else if(f instanceof Int8Array)_=o.BYTE;else if(f instanceof Uint8Array)_=o.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:m}}function i(u,d,f){const p=d.array,m=d.updateRanges;if(o.bindBuffer(f,u),m.length===0)o.bufferSubData(f,0,p);else{m.sort((_,M)=>_.start-M.start);let v=0;for(let _=1;_<m.length;_++){const M=m[v],E=m[_];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,m[v]=E)}m.length=v+1;for(let _=0,M=m.length;_<M;_++){const E=m[_];o.bufferSubData(f,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(o.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,d),f.version=u.version}}return{get:s,remove:a,update:c}}class Lc extends ei{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,c=t/2,u=Math.floor(i),d=Math.floor(s),f=u+1,p=d+1,m=e/u,v=t/d,_=[],M=[],E=[],S=[];for(let x=0;x<p;x++){const P=x*v-c;for(let C=0;C<f;C++){const w=C*m-a;M.push(w,-P,0),E.push(0,0,1),S.push(C/u),S.push(1-x/d)}}for(let x=0;x<d;x++)for(let P=0;P<u;P++){const C=P+f*x,w=P+f*(x+1),H=P+1+f*(x+1),N=P+1+f*x;_.push(C,w,N),_.push(w,H,N)}this.setIndex(_),this.setAttribute("position",new Sn(M,3)),this.setAttribute("normal",new Sn(E,3)),this.setAttribute("uv",new Sn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.width,e.height,e.widthSegments,e.heightSegments)}}var lS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cS=`#ifdef USE_ALPHAHASH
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
#endif`,uS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pS=`#ifdef USE_AOMAP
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
#endif`,mS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gS=`#ifdef USE_BATCHING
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
#endif`,vS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_S=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,SS=`#ifdef USE_IRIDESCENCE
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
#endif`,MS=`#ifdef USE_BUMPMAP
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
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,RS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,CS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LS=`#define PI 3.141592653589793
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
} // validated`,IS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,DS=`vec3 transformedNormal = objectNormal;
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
#endif`,NS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,US=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kS="gl_FragColor = linearToOutputTexel( gl_FragColor );",BS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zS=`#ifdef USE_ENVMAP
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
#endif`,VS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,HS=`#ifdef USE_ENVMAP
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
#endif`,GS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KS=`#ifdef USE_GRADIENTMAP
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
}`,$S=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QS=`uniform bool receiveShadow;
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
#endif`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sM=`PhysicalMaterial material;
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
#endif`,oM=`struct PhysicalMaterial {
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
}`,aM=`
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
#endif`,lM=`#if defined( RE_IndirectDiffuse )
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
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vM=`#if defined( USE_POINTS_UV )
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
#endif`,_M=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,MM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EM=`#ifdef USE_MORPHTARGETS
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
#endif`,TM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PM=`#ifdef USE_NORMALMAP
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
#endif`,LM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XM=`float getShadowMask() {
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
}`,YM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qM=`#ifdef USE_SKINNING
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
#endif`,KM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$M=`#ifdef USE_SKINNING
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
#endif`,ZM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:lS,alphahash_pars_fragment:cS,alphamap_fragment:uS,alphamap_pars_fragment:hS,alphatest_fragment:dS,alphatest_pars_fragment:fS,aomap_fragment:pS,aomap_pars_fragment:mS,batching_pars_vertex:gS,batching_vertex:vS,begin_vertex:_S,beginnormal_vertex:xS,bsdfs:yS,iridescence_fragment:SS,bumpmap_pars_fragment:MS,clipping_planes_fragment:ES,clipping_planes_pars_fragment:TS,clipping_planes_pars_vertex:wS,clipping_planes_vertex:AS,color_fragment:bS,color_pars_fragment:RS,color_pars_vertex:CS,color_vertex:PS,common:LS,cube_uv_reflection_fragment:IS,defaultnormal_vertex:DS,displacementmap_pars_vertex:NS,displacementmap_vertex:US,emissivemap_fragment:OS,emissivemap_pars_fragment:FS,colorspace_fragment:kS,colorspace_pars_fragment:BS,envmap_fragment:zS,envmap_common_pars_fragment:VS,envmap_pars_fragment:HS,envmap_pars_vertex:GS,envmap_physical_pars_fragment:eM,envmap_vertex:WS,fog_vertex:jS,fog_pars_vertex:XS,fog_fragment:YS,fog_pars_fragment:qS,gradientmap_pars_fragment:KS,lightmap_pars_fragment:$S,lights_lambert_fragment:ZS,lights_lambert_pars_fragment:JS,lights_pars_begin:QS,lights_toon_fragment:tM,lights_toon_pars_fragment:nM,lights_phong_fragment:iM,lights_phong_pars_fragment:rM,lights_physical_fragment:sM,lights_physical_pars_fragment:oM,lights_fragment_begin:aM,lights_fragment_maps:lM,lights_fragment_end:cM,logdepthbuf_fragment:uM,logdepthbuf_pars_fragment:hM,logdepthbuf_pars_vertex:dM,logdepthbuf_vertex:fM,map_fragment:pM,map_pars_fragment:mM,map_particle_fragment:gM,map_particle_pars_fragment:vM,metalnessmap_fragment:_M,metalnessmap_pars_fragment:xM,morphinstance_vertex:yM,morphcolor_vertex:SM,morphnormal_vertex:MM,morphtarget_pars_vertex:EM,morphtarget_vertex:TM,normal_fragment_begin:wM,normal_fragment_maps:AM,normal_pars_fragment:bM,normal_pars_vertex:RM,normal_vertex:CM,normalmap_pars_fragment:PM,clearcoat_normal_fragment_begin:LM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:DM,iridescence_pars_fragment:NM,opaque_fragment:UM,packing:OM,premultiplied_alpha_fragment:FM,project_vertex:kM,dithering_fragment:BM,dithering_pars_fragment:zM,roughnessmap_fragment:VM,roughnessmap_pars_fragment:HM,shadowmap_pars_fragment:GM,shadowmap_pars_vertex:WM,shadowmap_vertex:jM,shadowmask_pars_fragment:XM,skinbase_vertex:YM,skinning_pars_vertex:qM,skinning_vertex:KM,skinnormal_vertex:$M,specularmap_fragment:ZM,specularmap_pars_fragment:JM,tonemapping_fragment:QM,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:r1,uv_vertex:s1,worldpos_vertex:o1,background_vert:a1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:u1,cube_vert:h1,cube_frag:d1,depth_vert:f1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:v1,equirect_frag:_1,linedashed_vert:x1,linedashed_frag:y1,meshbasic_vert:S1,meshbasic_frag:M1,meshlambert_vert:E1,meshlambert_frag:T1,meshmatcap_vert:w1,meshmatcap_frag:A1,meshnormal_vert:b1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:P1,meshphysical_vert:L1,meshphysical_frag:I1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:U1,points_frag:O1,shadow_vert:F1,shadow_frag:k1,sprite_vert:B1,sprite_frag:z1},ke={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},ji={basic:{uniforms:zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:zn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:zn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:zn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:zn([ke.points,ke.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:zn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:zn([ke.common,ke.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:zn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:zn([ke.sprite,ke.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:zn([ke.common,ke.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:zn([ke.lights,ke.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ji.physical={uniforms:zn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const ic={r:0,b:0,g:0},vs=new Yi,V1=new St;function H1(o,e,t,i,s,a,c){const u=new xt(0);let d=a===!0?0:1,f,p,m=null,v=0,_=null;function M(P){let C=P.isScene===!0?P.background:null;return C&&C.isTexture&&(C=(P.backgroundBlurriness>0?t:e).get(C)),C}function E(P){let C=!1;const w=M(P);w===null?x(u,d):w&&w.isColor&&(x(w,1),C=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?i.buffers.color.setClear(0,0,0,1,c):H==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(P,C){const w=M(C);w&&(w.isCubeTexture||w.mapping===Cc)?(p===void 0&&(p=new Qt(new Fa(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Ro(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(H,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),vs.copy(C.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(vs)),p.material.toneMapped=Ct.getTransfer(w.colorSpace)!==Bt,(m!==w||v!==w.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,m=w,v=w.version,_=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new Qt(new Lc(2,2),new ui({name:"BackgroundMaterial",uniforms:Ro(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=Ct.getTransfer(w.colorSpace)!==Bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(m!==w||v!==w.version||_!==o.toneMapping)&&(f.material.needsUpdate=!0,m=w,v=w.version,_=o.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null))}function x(P,C){P.getRGB(ic,iv(o)),i.buffers.color.setClear(ic.r,ic.g,ic.b,C,c)}return{getClearColor:function(){return u},setClearColor:function(P,C=1){u.set(P),d=C,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,x(u,d)},render:E,addToRenderList:S}}function G1(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},s=v(null);let a=s,c=!1;function u(b,z,le,ie,ge){let re=!1;const $=m(ie,le,z);a!==$&&(a=$,f(a.object)),re=_(b,ie,le,ge),re&&M(b,ie,le,ge),ge!==null&&e.update(ge,o.ELEMENT_ARRAY_BUFFER),(re||c)&&(c=!1,w(b,z,le,ie),ge!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ge).buffer))}function d(){return o.createVertexArray()}function f(b){return o.bindVertexArray(b)}function p(b){return o.deleteVertexArray(b)}function m(b,z,le){const ie=le.wireframe===!0;let ge=i[b.id];ge===void 0&&(ge={},i[b.id]=ge);let re=ge[z.id];re===void 0&&(re={},ge[z.id]=re);let $=re[ie];return $===void 0&&($=v(d()),re[ie]=$),$}function v(b){const z=[],le=[],ie=[];for(let ge=0;ge<t;ge++)z[ge]=0,le[ge]=0,ie[ge]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:le,attributeDivisors:ie,object:b,attributes:{},index:null}}function _(b,z,le,ie){const ge=a.attributes,re=z.attributes;let $=0;const se=le.getAttributes();for(const B in se)if(se[B].location>=0){const Z=ge[B];let F=re[B];if(F===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),Z===void 0||Z.attribute!==F||F&&Z.data!==F.data)return!0;$++}return a.attributesNum!==$||a.index!==ie}function M(b,z,le,ie){const ge={},re=z.attributes;let $=0;const se=le.getAttributes();for(const B in se)if(se[B].location>=0){let Z=re[B];Z===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));const F={};F.attribute=Z,Z&&Z.data&&(F.data=Z.data),ge[B]=F,$++}a.attributes=ge,a.attributesNum=$,a.index=ie}function E(){const b=a.newAttributes;for(let z=0,le=b.length;z<le;z++)b[z]=0}function S(b){x(b,0)}function x(b,z){const le=a.newAttributes,ie=a.enabledAttributes,ge=a.attributeDivisors;le[b]=1,ie[b]===0&&(o.enableVertexAttribArray(b),ie[b]=1),ge[b]!==z&&(o.vertexAttribDivisor(b,z),ge[b]=z)}function P(){const b=a.newAttributes,z=a.enabledAttributes;for(let le=0,ie=z.length;le<ie;le++)z[le]!==b[le]&&(o.disableVertexAttribArray(le),z[le]=0)}function C(b,z,le,ie,ge,re,$){$===!0?o.vertexAttribIPointer(b,z,le,ge,re):o.vertexAttribPointer(b,z,le,ie,ge,re)}function w(b,z,le,ie){E();const ge=ie.attributes,re=le.getAttributes(),$=z.defaultAttributeValues;for(const se in re){const B=re[se];if(B.location>=0){let J=ge[se];if(J===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const Z=J.normalized,F=J.itemSize,oe=e.get(J);if(oe===void 0)continue;const Ie=oe.buffer,Q=oe.type,me=oe.bytesPerElement,de=Q===o.INT||Q===o.UNSIGNED_INT||J.gpuType===$d;if(J.isInterleavedBufferAttribute){const ve=J.data,Te=ve.stride,Ne=J.offset;if(ve.isInstancedInterleavedBuffer){for(let Fe=0;Fe<B.locationSize;Fe++)x(B.location+Fe,ve.meshPerAttribute);b.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Fe=0;Fe<B.locationSize;Fe++)S(B.location+Fe);o.bindBuffer(o.ARRAY_BUFFER,Ie);for(let Fe=0;Fe<B.locationSize;Fe++)C(B.location+Fe,F/B.locationSize,Q,Z,Te*me,(Ne+F/B.locationSize*Fe)*me,de)}else{if(J.isInstancedBufferAttribute){for(let ve=0;ve<B.locationSize;ve++)x(B.location+ve,J.meshPerAttribute);b.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<B.locationSize;ve++)S(B.location+ve);o.bindBuffer(o.ARRAY_BUFFER,Ie);for(let ve=0;ve<B.locationSize;ve++)C(B.location+ve,F/B.locationSize,Q,Z,F*me,F/B.locationSize*ve*me,de)}}else if($!==void 0){const Z=$[se];if(Z!==void 0)switch(Z.length){case 2:o.vertexAttrib2fv(B.location,Z);break;case 3:o.vertexAttrib3fv(B.location,Z);break;case 4:o.vertexAttrib4fv(B.location,Z);break;default:o.vertexAttrib1fv(B.location,Z)}}}}P()}function H(){G();for(const b in i){const z=i[b];for(const le in z){const ie=z[le];for(const ge in ie)p(ie[ge].object),delete ie[ge];delete z[le]}delete i[b]}}function N(b){if(i[b.id]===void 0)return;const z=i[b.id];for(const le in z){const ie=z[le];for(const ge in ie)p(ie[ge].object),delete ie[ge];delete z[le]}delete i[b.id]}function U(b){for(const z in i){const le=i[z];if(le[b.id]===void 0)continue;const ie=le[b.id];for(const ge in ie)p(ie[ge].object),delete ie[ge];delete le[b.id]}}function G(){L(),c=!0,a!==s&&(a=s,f(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:G,resetDefaultState:L,dispose:H,releaseStatesOfGeometry:N,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:S,disableUnusedAttributes:P}}function W1(o,e,t){let i;function s(f){i=f}function a(f,p){o.drawArrays(i,f,p),t.update(p,i,1)}function c(f,p,m){m!==0&&(o.drawArraysInstanced(i,f,p,m),t.update(p,i,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,m);let _=0;for(let M=0;M<m;M++)_+=p[M];t.update(_,i,1)}function d(f,p,m,v){if(m===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<f.length;M++)c(f[M],p[M],v[M]);else{_.multiDrawArraysInstancedWEBGL(i,f,0,p,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=p[E]*v[E];t.update(M,i,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function j1(o,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(U){return!(U!==Mi&&i.convert(U)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){const G=U===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==gr&&i.convert(U)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Fi&&!G)}function d(U){if(U==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=d(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const m=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),C=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=M>0,N=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:m,reverseDepthBuffer:v,maxTextures:_,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:P,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:H,maxSamples:N}}function X1(o){const e=this;let t=null,i=0,s=!1,a=!1;const c=new Xr,u=new Mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const _=m.length!==0||v||i!==0||s;return s=v,i=m.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,v){t=p(m,v,0)},this.setState=function(m,v,_){const M=m.clippingPlanes,E=m.clipIntersection,S=m.clipShadows,x=o.get(m);if(!s||M===null||M.length===0||a&&!S)a?p(null):f();else{const P=a?0:i,C=P*4;let w=x.clippingState||null;d.value=w,w=p(M,v,C,_);for(let H=0;H!==C;++H)w[H]=t[H];x.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(m,v,_,M){const E=m!==null?m.length:0;let S=null;if(E!==0){if(S=d.value,M!==!0||S===null){const x=_+E*4,P=v.matrixWorldInverse;u.getNormalMatrix(P),(S===null||S.length<x)&&(S=new Float32Array(x));for(let C=0,w=_;C!==E;++C,w+=4)c.copy(m[C]).applyMatrix4(P,u),c.normal.toArray(S,w),S[w+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function Y1(o){let e=new WeakMap;function t(c,u){return u===fd?c.mapping=Mo:u===pd&&(c.mapping=Eo),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===fd||u===pd)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const f=new rS(d.height);return f.fromEquirectangularTexture(o,c),e.set(c,f),c.addEventListener("dispose",s),t(f.texture,c.mapping)}else return null}}return c}function s(c){const u=c.target;u.removeEventListener("dispose",s);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}class of extends rv{constructor(e=-1,t=1,i=1,s=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,c=i+e,u=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const go=4,bg=[.125,.215,.35,.446,.526,.582],Ms=20,Oh=new of,Rg=new xt;let Fh=null,kh=0,Bh=0,zh=!1;const ys=(1+Math.sqrt(5))/2,fo=1/ys,Cg=[new k(-ys,fo,0),new k(ys,fo,0),new k(-fo,0,ys),new k(fo,0,ys),new k(0,ys,-fo),new k(0,ys,fo),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Pg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Fh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fh,kh,Bh),this._renderer.xr.enabled=zh,e.scissorTest=!1,rc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mo||e.mapping===Eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Ua,format:Mi,colorSpace:Wn,depthBuffer:!1},s=Lg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lg(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(a)),this._blurMaterial=K1(a,e,t)}return s}_compileMaterial(e){const t=new Qt(this._lodPlanes[0],e);this._renderer.compile(t,Oh)}_sceneToCubeUV(e,t,i,s){const u=new Vn(90,1,t,i),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,v=p.toneMapping;p.getClearColor(Rg),p.toneMapping=Zr,p.autoClear=!1;const _=new Si({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),M=new Qt(new Fa,_);let E=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,E=!0):(_.color.copy(Rg),E=!0);for(let x=0;x<6;x++){const P=x%3;P===0?(u.up.set(0,d[x],0),u.lookAt(f[x],0,0)):P===1?(u.up.set(0,0,d[x]),u.lookAt(0,f[x],0)):(u.up.set(0,d[x],0),u.lookAt(0,0,f[x]));const C=this._cubeSize;rc(s,P*C,x>2?C:0,C,C),p.setRenderTarget(s),E&&p.render(M,u),p.render(e,u)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=v,p.autoClear=m,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Mo||e.mapping===Eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ig());const a=s?this._cubemapMaterial:this._equirectMaterial,c=new Qt(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const d=this._cubeSize;rc(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(c,Oh)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=Cg[(s-a-1)%Cg.length];this._blur(e,a-1,a,c,u)}t.autoClear=i}_blur(e,t,i,s,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,s,"latitudinal",a),this._halfBlur(c,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,c,u){const d=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new Qt(this._lodPlanes[s],f),v=f.uniforms,_=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*Ms-1),E=a/M,S=isFinite(a)?1+Math.floor(p*E):Ms;S>Ms&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ms}`);const x=[];let P=0;for(let U=0;U<Ms;++U){const G=U/E,L=Math.exp(-G*G/2);x.push(L),U===0?P+=L:U<S&&(P+=2*L)}for(let U=0;U<x.length;U++)x[U]=x[U]/P;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=x,v.latitudinal.value=c==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:C}=this;v.dTheta.value=M,v.mipInt.value=C-i;const w=this._sizeLods[s],H=3*w*(s>C-go?s-C+go:0),N=4*(this._cubeSize-w);rc(t,H,N,3*w,2*w),d.setRenderTarget(t),d.render(m,Oh)}}function q1(o){const e=[],t=[],i=[];let s=o;const a=o-go+1+bg.length;for(let c=0;c<a;c++){const u=Math.pow(2,s);t.push(u);let d=1/u;c>o-go?d=bg[c-o+go-1]:c===0&&(d=0),i.push(d);const f=1/(u-2),p=-f,m=1+f,v=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,M=6,E=3,S=2,x=1,P=new Float32Array(E*M*_),C=new Float32Array(S*M*_),w=new Float32Array(x*M*_);for(let N=0;N<_;N++){const U=N%3*2/3-1,G=N>2?0:-1,L=[U,G,0,U+2/3,G,0,U+2/3,G+1,0,U,G,0,U+2/3,G+1,0,U,G+1,0];P.set(L,E*M*N),C.set(v,S*M*N);const b=[N,N,N,N,N,N];w.set(b,x*M*N)}const H=new ei;H.setAttribute("position",new Dn(P,E)),H.setAttribute("uv",new Dn(C,S)),H.setAttribute("faceIndex",new Dn(w,x)),e.push(H),s>go&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lg(o,e,t){const i=new ws(o,e,t);return i.texture.mapping=Cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rc(o,e,t,i,s){o.viewport.set(e,t,i,s),o.scissor.set(e,t,i,s)}function K1(o,e,t){const i=new Float32Array(Ms),s=new k(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:af(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Ig(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Dg(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function $1(o){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const d=u.mapping,f=d===fd||d===pd,p=d===Mo||d===Eo;if(f||p){let m=e.get(u);const v=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return t===null&&(t=new Pg(o)),m=f?t.fromEquirectangular(u,m):t.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return f&&_&&_.height>0||p&&_&&s(_)?(t===null&&(t=new Pg(o)),m=f?t.fromEquirectangular(u):t.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",a),m.texture):null}}}return u}function s(u){let d=0;const f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function Z1(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ta("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function J1(o,e,t,i){const s={},a=new WeakMap;function c(m){const v=m.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);for(const M in v.morphAttributes){const E=v.morphAttributes[M];for(let S=0,x=E.length;S<x;S++)e.remove(E[S])}v.removeEventListener("dispose",c),delete s[v.id];const _=a.get(v);_&&(e.remove(_),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(m,v){return s[v.id]===!0||(v.addEventListener("dispose",c),s[v.id]=!0,t.memory.geometries++),v}function d(m){const v=m.attributes;for(const M in v)e.update(v[M],o.ARRAY_BUFFER);const _=m.morphAttributes;for(const M in _){const E=_[M];for(let S=0,x=E.length;S<x;S++)e.update(E[S],o.ARRAY_BUFFER)}}function f(m){const v=[],_=m.index,M=m.attributes.position;let E=0;if(_!==null){const P=_.array;E=_.version;for(let C=0,w=P.length;C<w;C+=3){const H=P[C+0],N=P[C+1],U=P[C+2];v.push(H,N,N,U,U,H)}}else if(M!==void 0){const P=M.array;E=M.version;for(let C=0,w=P.length/3-1;C<w;C+=3){const H=C+0,N=C+1,U=C+2;v.push(H,N,N,U,U,H)}}else return;const S=new($0(v)?nv:tv)(v,1);S.version=E;const x=a.get(m);x&&e.remove(x),a.set(m,S)}function p(m){const v=a.get(m);if(v){const _=m.index;_!==null&&v.version<_.version&&f(m)}else f(m);return a.get(m)}return{get:u,update:d,getWireframeAttribute:p}}function Q1(o,e,t){let i;function s(v){i=v}let a,c;function u(v){a=v.type,c=v.bytesPerElement}function d(v,_){o.drawElements(i,_,a,v*c),t.update(_,i,1)}function f(v,_,M){M!==0&&(o.drawElementsInstanced(i,_,a,v*c,M),t.update(_,i,M))}function p(v,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,v,0,M);let S=0;for(let x=0;x<M;x++)S+=_[x];t.update(S,i,1)}function m(v,_,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<v.length;x++)f(v[x]/c,_[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(i,_,0,a,v,0,E,0,M);let x=0;for(let P=0;P<M;P++)x+=_[P]*E[P];t.update(x,i,1)}}this.setMode=s,this.setIndex=u,this.render=d,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function eE(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,u){switch(t.calls++,c){case o.TRIANGLES:t.triangles+=u*(a/3);break;case o.LINES:t.lines+=u*(a/2);break;case o.LINE_STRIP:t.lines+=u*(a-1);break;case o.LINE_LOOP:t.lines+=u*a;break;case o.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tE(o,e,t){const i=new WeakMap,s=new Nt;function a(c,u,d){const f=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0;let v=i.get(u);if(v===void 0||v.count!==m){let b=function(){G.dispose(),i.delete(u),u.removeEventListener("dispose",b)};var _=b;v!==void 0&&v.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],C=u.morphAttributes.color||[];let w=0;M===!0&&(w=1),E===!0&&(w=2),S===!0&&(w=3);let H=u.attributes.position.count*w,N=1;H>e.maxTextureSize&&(N=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const U=new Float32Array(H*N*4*m),G=new J0(U,H,N,m);G.type=Fi,G.needsUpdate=!0;const L=w*4;for(let z=0;z<m;z++){const le=x[z],ie=P[z],ge=C[z],re=H*N*4*z;for(let $=0;$<le.count;$++){const se=$*L;M===!0&&(s.fromBufferAttribute(le,$),U[re+se+0]=s.x,U[re+se+1]=s.y,U[re+se+2]=s.z,U[re+se+3]=0),E===!0&&(s.fromBufferAttribute(ie,$),U[re+se+4]=s.x,U[re+se+5]=s.y,U[re+se+6]=s.z,U[re+se+7]=0),S===!0&&(s.fromBufferAttribute(ge,$),U[re+se+8]=s.x,U[re+se+9]=s.y,U[re+se+10]=s.z,U[re+se+11]=ge.itemSize===4?s.w:1)}}v={count:m,texture:G,size:new Ze(H,N)},i.set(u,v),u.addEventListener("dispose",b)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(o,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const E=u.morphTargetsRelative?1:1-M;d.getUniforms().setValue(o,"morphTargetBaseInfluence",E),d.getUniforms().setValue(o,"morphTargetInfluences",f)}d.getUniforms().setValue(o,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:a}}function nE(o,e,t,i){let s=new WeakMap;function a(d){const f=i.render.frame,p=d.geometry,m=e.get(d,p);if(s.get(m)!==f&&(e.update(m),s.set(m,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==f&&(t.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,o.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){const v=d.skeleton;s.get(v)!==f&&(v.update(),s.set(v,f))}return m}function c(){s=new WeakMap}function u(d){const f=d.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}class av extends yn{constructor(e,t,i,s,a,c,u,d,f,p=_o){if(p!==_o&&p!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===_o&&(i=Ts),i===void 0&&p===Ao&&(i=wo),super(null,s,a,c,u,d,p,i,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Gn,this.minFilter=d!==void 0?d:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const lv=new yn,Ng=new av(1,1),cv=new J0,uv=new Hy,hv=new sv,Ug=[],Og=[],Fg=new Float32Array(16),kg=new Float32Array(9),Bg=new Float32Array(4);function Io(o,e,t){const i=o[0];if(i<=0||i>0)return o;const s=e*t;let a=Ug[s];if(a===void 0&&(a=new Float32Array(s),Ug[s]=a),e!==0){i.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,o[c].toArray(a,u)}return a}function fn(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function pn(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function Ic(o,e){let t=Og[e];t===void 0&&(t=new Int32Array(e),Og[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function iE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function rE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;o.uniform2fv(this.addr,e),pn(t,e)}}function sE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;o.uniform3fv(this.addr,e),pn(t,e)}}function oE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;o.uniform4fv(this.addr,e),pn(t,e)}}function aE(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;Bg.set(i),o.uniformMatrix2fv(this.addr,!1,Bg),pn(t,i)}}function lE(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;kg.set(i),o.uniformMatrix3fv(this.addr,!1,kg),pn(t,i)}}function cE(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;Fg.set(i),o.uniformMatrix4fv(this.addr,!1,Fg),pn(t,i)}}function uE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function hE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;o.uniform2iv(this.addr,e),pn(t,e)}}function dE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;o.uniform3iv(this.addr,e),pn(t,e)}}function fE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;o.uniform4iv(this.addr,e),pn(t,e)}}function pE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function mE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;o.uniform2uiv(this.addr,e),pn(t,e)}}function gE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;o.uniform3uiv(this.addr,e),pn(t,e)}}function vE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;o.uniform4uiv(this.addr,e),pn(t,e)}}function _E(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s);let a;this.type===o.SAMPLER_2D_SHADOW?(Ng.compareFunction=q0,a=Ng):a=lv,t.setTexture2D(e||a,s)}function xE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||uv,s)}function yE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hv,s)}function SE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cv,s)}function ME(o){switch(o){case 5126:return iE;case 35664:return rE;case 35665:return sE;case 35666:return oE;case 35674:return aE;case 35675:return lE;case 35676:return cE;case 5124:case 35670:return uE;case 35667:case 35671:return hE;case 35668:case 35672:return dE;case 35669:case 35673:return fE;case 5125:return pE;case 36294:return mE;case 36295:return gE;case 36296:return vE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return xE;case 35680:case 36300:case 36308:case 36293:return yE;case 36289:case 36303:case 36311:case 36292:return SE}}function EE(o,e){o.uniform1fv(this.addr,e)}function TE(o,e){const t=Io(e,this.size,2);o.uniform2fv(this.addr,t)}function wE(o,e){const t=Io(e,this.size,3);o.uniform3fv(this.addr,t)}function AE(o,e){const t=Io(e,this.size,4);o.uniform4fv(this.addr,t)}function bE(o,e){const t=Io(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function RE(o,e){const t=Io(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function CE(o,e){const t=Io(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function PE(o,e){o.uniform1iv(this.addr,e)}function LE(o,e){o.uniform2iv(this.addr,e)}function IE(o,e){o.uniform3iv(this.addr,e)}function DE(o,e){o.uniform4iv(this.addr,e)}function NE(o,e){o.uniform1uiv(this.addr,e)}function UE(o,e){o.uniform2uiv(this.addr,e)}function OE(o,e){o.uniform3uiv(this.addr,e)}function FE(o,e){o.uniform4uiv(this.addr,e)}function kE(o,e,t){const i=this.cache,s=e.length,a=Ic(t,s);fn(i,a)||(o.uniform1iv(this.addr,a),pn(i,a));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||lv,a[c])}function BE(o,e,t){const i=this.cache,s=e.length,a=Ic(t,s);fn(i,a)||(o.uniform1iv(this.addr,a),pn(i,a));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||uv,a[c])}function zE(o,e,t){const i=this.cache,s=e.length,a=Ic(t,s);fn(i,a)||(o.uniform1iv(this.addr,a),pn(i,a));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||hv,a[c])}function VE(o,e,t){const i=this.cache,s=e.length,a=Ic(t,s);fn(i,a)||(o.uniform1iv(this.addr,a),pn(i,a));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||cv,a[c])}function HE(o){switch(o){case 5126:return EE;case 35664:return TE;case 35665:return wE;case 35666:return AE;case 35674:return bE;case 35675:return RE;case 35676:return CE;case 5124:case 35670:return PE;case 35667:case 35671:return LE;case 35668:case 35672:return IE;case 35669:case 35673:return DE;case 5125:return NE;case 36294:return UE;case 36295:return OE;case 36296:return FE;case 35678:case 36198:case 36298:case 36306:case 35682:return kE;case 35679:case 36299:case 36307:return BE;case 35680:case 36300:case 36308:case 36293:return zE;case 36289:case 36303:case 36311:case 36292:return VE}}class GE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ME(t.type)}}class WE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HE(t.type)}}class jE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,c=s.length;a!==c;++a){const u=s[a];u.setValue(e,t[u.id],i)}}}const Vh=/(\w+)(\])?(\[|\.)?/g;function zg(o,e){o.seq.push(e),o.map[e.id]=e}function XE(o,e,t){const i=o.name,s=i.length;for(Vh.lastIndex=0;;){const a=Vh.exec(i),c=Vh.lastIndex;let u=a[1];const d=a[2]==="]",f=a[3];if(d&&(u=u|0),f===void 0||f==="["&&c+2===s){zg(t,f===void 0?new GE(u,o,e):new WE(u,o,e));break}else{let m=t.map[u];m===void 0&&(m=new jE(u),zg(t,m)),t=m}}}class Sc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),c=e.getUniformLocation(t,a.name);XE(a,c,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,c=t.length;a!==c;++a){const u=t[a],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const c=e[s];c.id in t&&i.push(c)}return i}}function Vg(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const YE=37297;let qE=0;function KE(o,e){const t=o.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=s;c<a;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const Hg=new Mt;function $E(o){Ct._getMatrix(Hg,Ct.workingColorSpace,o);const e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(o)){case Pc:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Gg(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+KE(o.getShaderSource(e),c)}else return s}function ZE(o,e){const t=$E(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function JE(o,e){let t;switch(e){case Qx:t="Linear";break;case ey:t="Reinhard";break;case ty:t="Cineon";break;case N0:t="ACESFilmic";break;case iy:t="AgX";break;case ry:t="Neutral";break;case ny:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sc=new k;function QE(){Ct.getLuminanceCoefficients(sc);const o=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function tT(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nT(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=o.getActiveAttrib(e,s),c=a.name;let u=1;a.type===o.FLOAT_MAT2&&(u=2),a.type===o.FLOAT_MAT3&&(u=3),a.type===o.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:o.getAttribLocation(e,c),locationSize:u}}return t}function wa(o){return o!==""}function Wg(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jg(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(o){return o.replace(iT,sT)}const rT=new Map;function sT(o,e){let t=Tt[e];if(t===void 0){const i=rT.get(e);if(i!==void 0)t=Tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gd(t)}const oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(o){return o.replace(oT,aT)}function aT(o,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Yg(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lT(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===I0?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Ix?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===hr&&(e="SHADOWMAP_TYPE_VSM"),e}function cT(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Mo:case Eo:e="ENVMAP_TYPE_CUBE";break;case Cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uT(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Eo:e="ENVMAP_MODE_REFRACTION";break}return e}function hT(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case D0:e="ENVMAP_BLENDING_MULTIPLY";break;case Zx:e="ENVMAP_BLENDING_MIX";break;case Jx:e="ENVMAP_BLENDING_ADD";break}return e}function dT(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fT(o,e,t,i){const s=o.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=lT(t),f=cT(t),p=uT(t),m=hT(t),v=dT(t),_=eT(t),M=tT(a),E=s.createProgram();let S,x,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(wa).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(wa).join(`
`),x.length>0&&(x+=`
`)):(S=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),x=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Zr?JE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,ZE("linearToOutputTexel",t.outputColorSpace),QE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),c=Gd(c),c=Wg(c,t),c=jg(c,t),u=Gd(u),u=Wg(u,t),u=jg(u,t),c=Xg(c),u=Xg(u),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const C=P+S+c,w=P+x+u,H=Vg(s,s.VERTEX_SHADER,C),N=Vg(s,s.FRAGMENT_SHADER,w);s.attachShader(E,H),s.attachShader(E,N),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function U(z){if(o.debug.checkShaderErrors){const le=s.getProgramInfoLog(E).trim(),ie=s.getShaderInfoLog(H).trim(),ge=s.getShaderInfoLog(N).trim();let re=!0,$=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(re=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,E,H,N);else{const se=Gg(s,H,"vertex"),B=Gg(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+le+`
`+se+`
`+B)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(ie===""||ge==="")&&($=!1);$&&(z.diagnostics={runnable:re,programLog:le,vertexShader:{log:ie,prefix:S},fragmentShader:{log:ge,prefix:x}})}s.deleteShader(H),s.deleteShader(N),G=new Sc(s,E),L=nT(s,E)}let G;this.getUniforms=function(){return G===void 0&&U(this),G};let L;this.getAttributes=function(){return L===void 0&&U(this),L};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(E,YE)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qE++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=H,this.fragmentShader=N,this}let pT=0;class mT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new gT(e),t.set(e,i)),i}}class gT{constructor(e){this.id=pT++,this.code=e,this.usedTimes=0}}function vT(o,e,t,i,s,a,c){const u=new Q0,d=new mT,f=new Set,p=[],m=s.logarithmicDepthBuffer,v=s.vertexTextures;let _=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(L){return f.add(L),L===0?"uv":`uv${L}`}function S(L,b,z,le,ie){const ge=le.fog,re=ie.geometry,$=L.isMeshStandardMaterial?le.environment:null,se=(L.isMeshStandardMaterial?t:e).get(L.envMap||$),B=se&&se.mapping===Cc?se.image.height:null,J=M[L.type];L.precision!==null&&(_=s.getMaxPrecision(L.precision),_!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",_,"instead."));const Z=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,F=Z!==void 0?Z.length:0;let oe=0;re.morphAttributes.position!==void 0&&(oe=1),re.morphAttributes.normal!==void 0&&(oe=2),re.morphAttributes.color!==void 0&&(oe=3);let Ie,Q,me,de;if(J){const Rt=ji[J];Ie=Rt.vertexShader,Q=Rt.fragmentShader}else Ie=L.vertexShader,Q=L.fragmentShader,d.update(L),me=d.getVertexShaderID(L),de=d.getFragmentShaderID(L);const ve=o.getRenderTarget(),Te=o.state.buffers.depth.getReversed(),Ne=ie.isInstancedMesh===!0,Fe=ie.isBatchedMesh===!0,rt=!!L.map,ft=!!L.matcap,It=!!se,q=!!L.aoMap,mn=!!L.lightMap,yt=!!L.bumpMap,Et=!!L.normalMap,K=!!L.displacementMap,Je=!!L.emissiveMap,Pe=!!L.metalnessMap,I=!!L.roughnessMap,A=L.anisotropy>0,ne=L.clearcoat>0,ee=L.dispersion>0,_e=L.iridescence>0,pe=L.sheen>0,je=L.transmission>0,Ce=A&&!!L.anisotropyMap,ye=ne&&!!L.clearcoatMap,ot=ne&&!!L.clearcoatNormalMap,Se=ne&&!!L.clearcoatRoughnessMap,De=_e&&!!L.iridescenceMap,it=_e&&!!L.iridescenceThicknessMap,Ge=pe&&!!L.sheenColorMap,be=pe&&!!L.sheenRoughnessMap,pt=!!L.specularMap,at=!!L.specularColorMap,wt=!!L.specularIntensityMap,W=je&&!!L.transmissionMap,Ue=je&&!!L.thicknessMap,fe=!!L.gradientMap,xe=!!L.alphaMap,Be=L.alphaTest>0,Oe=!!L.alphaHash,gt=!!L.extensions;let Vt=Zr;L.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Vt=o.toneMapping);const Kt={shaderID:J,shaderType:L.type,shaderName:L.name,vertexShader:Ie,fragmentShader:Q,defines:L.defines,customVertexShaderID:me,customFragmentShaderID:de,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:_,batching:Fe,batchingColor:Fe&&ie._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&ie.instanceColor!==null,instancingMorph:Ne&&ie.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ve===null?o.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Wn,alphaToCoverage:!!L.alphaToCoverage,map:rt,matcap:ft,envMap:It,envMapMode:It&&se.mapping,envMapCubeUVHeight:B,aoMap:q,lightMap:mn,bumpMap:yt,normalMap:Et,displacementMap:v&&K,emissiveMap:Je,normalMapObjectSpace:Et&&L.normalMapType===uy,normalMapTangentSpace:Et&&L.normalMapType===Y0,metalnessMap:Pe,roughnessMap:I,anisotropy:A,anisotropyMap:Ce,clearcoat:ne,clearcoatMap:ye,clearcoatNormalMap:ot,clearcoatRoughnessMap:Se,dispersion:ee,iridescence:_e,iridescenceMap:De,iridescenceThicknessMap:it,sheen:pe,sheenColorMap:Ge,sheenRoughnessMap:be,specularMap:pt,specularColorMap:at,specularIntensityMap:wt,transmission:je,transmissionMap:W,thicknessMap:Ue,gradientMap:fe,opaque:L.transparent===!1&&L.blending===Es&&L.alphaToCoverage===!1,alphaMap:xe,alphaTest:Be,alphaHash:Oe,combine:L.combine,mapUv:rt&&E(L.map.channel),aoMapUv:q&&E(L.aoMap.channel),lightMapUv:mn&&E(L.lightMap.channel),bumpMapUv:yt&&E(L.bumpMap.channel),normalMapUv:Et&&E(L.normalMap.channel),displacementMapUv:K&&E(L.displacementMap.channel),emissiveMapUv:Je&&E(L.emissiveMap.channel),metalnessMapUv:Pe&&E(L.metalnessMap.channel),roughnessMapUv:I&&E(L.roughnessMap.channel),anisotropyMapUv:Ce&&E(L.anisotropyMap.channel),clearcoatMapUv:ye&&E(L.clearcoatMap.channel),clearcoatNormalMapUv:ot&&E(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&E(L.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&E(L.iridescenceMap.channel),iridescenceThicknessMapUv:it&&E(L.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&E(L.sheenColorMap.channel),sheenRoughnessMapUv:be&&E(L.sheenRoughnessMap.channel),specularMapUv:pt&&E(L.specularMap.channel),specularColorMapUv:at&&E(L.specularColorMap.channel),specularIntensityMapUv:wt&&E(L.specularIntensityMap.channel),transmissionMapUv:W&&E(L.transmissionMap.channel),thicknessMapUv:Ue&&E(L.thicknessMap.channel),alphaMapUv:xe&&E(L.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Et||A),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:ie.isPoints===!0&&!!re.attributes.uv&&(rt||xe),fog:!!ge,useFog:L.fog===!0,fogExp2:!!ge&&ge.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Te,skinning:ie.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:L.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:Vt,decodeVideoTexture:rt&&L.map.isVideoTexture===!0&&Ct.getTransfer(L.map.colorSpace)===Bt,decodeVideoTextureEmissive:Je&&L.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(L.emissiveMap.colorSpace)===Bt,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===li,flipSided:L.side===Hn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:gt&&L.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&L.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return Kt.vertexUv1s=f.has(1),Kt.vertexUv2s=f.has(2),Kt.vertexUv3s=f.has(3),f.clear(),Kt}function x(L){const b=[];if(L.shaderID?b.push(L.shaderID):(b.push(L.customVertexShaderID),b.push(L.customFragmentShaderID)),L.defines!==void 0)for(const z in L.defines)b.push(z),b.push(L.defines[z]);return L.isRawShaderMaterial===!1&&(P(b,L),C(b,L),b.push(o.outputColorSpace)),b.push(L.customProgramCacheKey),b.join()}function P(L,b){L.push(b.precision),L.push(b.outputColorSpace),L.push(b.envMapMode),L.push(b.envMapCubeUVHeight),L.push(b.mapUv),L.push(b.alphaMapUv),L.push(b.lightMapUv),L.push(b.aoMapUv),L.push(b.bumpMapUv),L.push(b.normalMapUv),L.push(b.displacementMapUv),L.push(b.emissiveMapUv),L.push(b.metalnessMapUv),L.push(b.roughnessMapUv),L.push(b.anisotropyMapUv),L.push(b.clearcoatMapUv),L.push(b.clearcoatNormalMapUv),L.push(b.clearcoatRoughnessMapUv),L.push(b.iridescenceMapUv),L.push(b.iridescenceThicknessMapUv),L.push(b.sheenColorMapUv),L.push(b.sheenRoughnessMapUv),L.push(b.specularMapUv),L.push(b.specularColorMapUv),L.push(b.specularIntensityMapUv),L.push(b.transmissionMapUv),L.push(b.thicknessMapUv),L.push(b.combine),L.push(b.fogExp2),L.push(b.sizeAttenuation),L.push(b.morphTargetsCount),L.push(b.morphAttributeCount),L.push(b.numDirLights),L.push(b.numPointLights),L.push(b.numSpotLights),L.push(b.numSpotLightMaps),L.push(b.numHemiLights),L.push(b.numRectAreaLights),L.push(b.numDirLightShadows),L.push(b.numPointLightShadows),L.push(b.numSpotLightShadows),L.push(b.numSpotLightShadowsWithMaps),L.push(b.numLightProbes),L.push(b.shadowMapType),L.push(b.toneMapping),L.push(b.numClippingPlanes),L.push(b.numClipIntersection),L.push(b.depthPacking)}function C(L,b){u.disableAll(),b.supportsVertexTextures&&u.enable(0),b.instancing&&u.enable(1),b.instancingColor&&u.enable(2),b.instancingMorph&&u.enable(3),b.matcap&&u.enable(4),b.envMap&&u.enable(5),b.normalMapObjectSpace&&u.enable(6),b.normalMapTangentSpace&&u.enable(7),b.clearcoat&&u.enable(8),b.iridescence&&u.enable(9),b.alphaTest&&u.enable(10),b.vertexColors&&u.enable(11),b.vertexAlphas&&u.enable(12),b.vertexUv1s&&u.enable(13),b.vertexUv2s&&u.enable(14),b.vertexUv3s&&u.enable(15),b.vertexTangents&&u.enable(16),b.anisotropy&&u.enable(17),b.alphaHash&&u.enable(18),b.batching&&u.enable(19),b.dispersion&&u.enable(20),b.batchingColor&&u.enable(21),L.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reverseDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),L.push(u.mask)}function w(L){const b=M[L.type];let z;if(b){const le=ji[b];z=eS.clone(le.uniforms)}else z=L.uniforms;return z}function H(L,b){let z;for(let le=0,ie=p.length;le<ie;le++){const ge=p[le];if(ge.cacheKey===b){z=ge,++z.usedTimes;break}}return z===void 0&&(z=new fT(o,b,L,a),p.push(z)),z}function N(L){if(--L.usedTimes===0){const b=p.indexOf(L);p[b]=p[p.length-1],p.pop(),L.destroy()}}function U(L){d.remove(L)}function G(){d.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:w,acquireProgram:H,releaseProgram:N,releaseShaderCache:U,programs:p,dispose:G}}function _T(){let o=new WeakMap;function e(c){return o.has(c)}function t(c){let u=o.get(c);return u===void 0&&(u={},o.set(c,u)),u}function i(c){o.delete(c)}function s(c,u,d){o.get(c)[u]=d}function a(){o=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function xT(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function qg(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Kg(){const o=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function c(m,v,_,M,E,S){let x=o[e];return x===void 0?(x={id:m.id,object:m,geometry:v,material:_,groupOrder:M,renderOrder:m.renderOrder,z:E,group:S},o[e]=x):(x.id=m.id,x.object=m,x.geometry=v,x.material=_,x.groupOrder=M,x.renderOrder=m.renderOrder,x.z=E,x.group=S),e++,x}function u(m,v,_,M,E,S){const x=c(m,v,_,M,E,S);_.transmission>0?i.push(x):_.transparent===!0?s.push(x):t.push(x)}function d(m,v,_,M,E,S){const x=c(m,v,_,M,E,S);_.transmission>0?i.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function f(m,v){t.length>1&&t.sort(m||xT),i.length>1&&i.sort(v||qg),s.length>1&&s.sort(v||qg)}function p(){for(let m=e,v=o.length;m<v;m++){const _=o[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:u,unshift:d,finish:p,sort:f}}function yT(){let o=new WeakMap;function e(i,s){const a=o.get(i);let c;return a===void 0?(c=new Kg,o.set(i,[c])):s>=a.length?(c=new Kg,a.push(c)):c=a[s],c}function t(){o=new WeakMap}return{get:e,dispose:t}}function ST(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new xt};break;case"SpotLight":t={position:new k,direction:new k,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new k,halfWidth:new k,halfHeight:new k};break}return o[e.id]=t,t}}}function MT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let ET=0;function TT(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function wT(o){const e=new ST,t=MT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new k);const s=new k,a=new St,c=new St;function u(f){let p=0,m=0,v=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let _=0,M=0,E=0,S=0,x=0,P=0,C=0,w=0,H=0,N=0,U=0;f.sort(TT);for(let L=0,b=f.length;L<b;L++){const z=f[L],le=z.color,ie=z.intensity,ge=z.distance,re=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)p+=le.r*ie,m+=le.g*ie,v+=le.b*ie;else if(z.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(z.sh.coefficients[$],ie);U++}else if(z.isDirectionalLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const se=z.shadow,B=t.get(z);B.shadowIntensity=se.intensity,B.shadowBias=se.bias,B.shadowNormalBias=se.normalBias,B.shadowRadius=se.radius,B.shadowMapSize=se.mapSize,i.directionalShadow[_]=B,i.directionalShadowMap[_]=re,i.directionalShadowMatrix[_]=z.shadow.matrix,P++}i.directional[_]=$,_++}else if(z.isSpotLight){const $=e.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(le).multiplyScalar(ie),$.distance=ge,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,i.spot[E]=$;const se=z.shadow;if(z.map&&(i.spotLightMap[H]=z.map,H++,se.updateMatrices(z),z.castShadow&&N++),i.spotLightMatrix[E]=se.matrix,z.castShadow){const B=t.get(z);B.shadowIntensity=se.intensity,B.shadowBias=se.bias,B.shadowNormalBias=se.normalBias,B.shadowRadius=se.radius,B.shadowMapSize=se.mapSize,i.spotShadow[E]=B,i.spotShadowMap[E]=re,w++}E++}else if(z.isRectAreaLight){const $=e.get(z);$.color.copy(le).multiplyScalar(ie),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),i.rectArea[S]=$,S++}else if(z.isPointLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),$.distance=z.distance,$.decay=z.decay,z.castShadow){const se=z.shadow,B=t.get(z);B.shadowIntensity=se.intensity,B.shadowBias=se.bias,B.shadowNormalBias=se.normalBias,B.shadowRadius=se.radius,B.shadowMapSize=se.mapSize,B.shadowCameraNear=se.camera.near,B.shadowCameraFar=se.camera.far,i.pointShadow[M]=B,i.pointShadowMap[M]=re,i.pointShadowMatrix[M]=z.shadow.matrix,C++}i.point[M]=$,M++}else if(z.isHemisphereLight){const $=e.get(z);$.skyColor.copy(z.color).multiplyScalar(ie),$.groundColor.copy(z.groundColor).multiplyScalar(ie),i.hemi[x]=$,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=v;const G=i.hash;(G.directionalLength!==_||G.pointLength!==M||G.spotLength!==E||G.rectAreaLength!==S||G.hemiLength!==x||G.numDirectionalShadows!==P||G.numPointShadows!==C||G.numSpotShadows!==w||G.numSpotMaps!==H||G.numLightProbes!==U)&&(i.directional.length=_,i.spot.length=E,i.rectArea.length=S,i.point.length=M,i.hemi.length=x,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=w+H-N,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=U,G.directionalLength=_,G.pointLength=M,G.spotLength=E,G.rectAreaLength=S,G.hemiLength=x,G.numDirectionalShadows=P,G.numPointShadows=C,G.numSpotShadows=w,G.numSpotMaps=H,G.numLightProbes=U,i.version=ET++)}function d(f,p){let m=0,v=0,_=0,M=0,E=0;const S=p.matrixWorldInverse;for(let x=0,P=f.length;x<P;x++){const C=f[x];if(C.isDirectionalLight){const w=i.directional[m];w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(S),m++}else if(C.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(S),_++}else if(C.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),c.identity(),a.copy(C.matrixWorld),a.premultiply(S),c.extractRotation(a),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(C.isPointLight){const w=i.point[v];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),v++}else if(C.isHemisphereLight){const w=i.hemi[E];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(S),E++}}}return{setup:u,setupView:d,state:i}}function $g(o){const e=new wT(o),t=[],i=[];function s(p){f.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function c(p){i.push(p)}function u(){e.setup(t)}function d(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function AT(o){let e=new WeakMap;function t(s,a=0){const c=e.get(s);let u;return c===void 0?(u=new $g(o),e.set(s,[u])):a>=c.length?(u=new $g(o),c.push(u)):u=c[a],u}function i(){e=new WeakMap}return{get:t,dispose:i}}class bT extends Xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ly,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class RT extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const CT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PT=`uniform sampler2D shadow_pass;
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
}`;function LT(o,e,t){let i=new sf;const s=new Ze,a=new Ze,c=new Nt,u=new bT({depthPacking:cy}),d=new RT,f={},p=t.maxTextureSize,m={[Bi]:Hn,[Hn]:Bi,[li]:li},v=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:CT,fragmentShader:PT}),_=v.clone();_.defines.HORIZONTAL_PASS=1;const M=new ei;M.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Qt(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I0;let x=this.type;this.render=function(N,U,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||N.length===0)return;const L=o.getRenderTarget(),b=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),le=o.state;le.setBlending($r),le.buffers.color.setClear(1,1,1,1),le.buffers.depth.setTest(!0),le.setScissorTest(!1);const ie=x!==hr&&this.type===hr,ge=x===hr&&this.type!==hr;for(let re=0,$=N.length;re<$;re++){const se=N[re],B=se.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();if(s.multiply(J),a.copy(B.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/J.x),s.x=a.x*J.x,B.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/J.y),s.y=a.y*J.y,B.mapSize.y=a.y)),B.map===null||ie===!0||ge===!0){const F=this.type!==hr?{minFilter:Gn,magFilter:Gn}:{};B.map!==null&&B.map.dispose(),B.map=new ws(s.x,s.y,F),B.map.texture.name=se.name+".shadowMap",B.camera.updateProjectionMatrix()}o.setRenderTarget(B.map),o.clear();const Z=B.getViewportCount();for(let F=0;F<Z;F++){const oe=B.getViewport(F);c.set(a.x*oe.x,a.y*oe.y,a.x*oe.z,a.y*oe.w),le.viewport(c),B.updateMatrices(se,F),i=B.getFrustum(),w(U,G,B.camera,se,this.type)}B.isPointLightShadow!==!0&&this.type===hr&&P(B,G),B.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(L,b,z)};function P(N,U){const G=e.update(E);v.defines.VSM_SAMPLES!==N.blurSamples&&(v.defines.VSM_SAMPLES=N.blurSamples,_.defines.VSM_SAMPLES=N.blurSamples,v.needsUpdate=!0,_.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ws(s.x,s.y)),v.uniforms.shadow_pass.value=N.map.texture,v.uniforms.resolution.value=N.mapSize,v.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(U,null,G,v,E,null),_.uniforms.shadow_pass.value=N.mapPass.texture,_.uniforms.resolution.value=N.mapSize,_.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(U,null,G,_,E,null)}function C(N,U,G,L){let b=null;const z=G.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(z!==void 0)b=z;else if(b=G.isPointLight===!0?d:u,o.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const le=b.uuid,ie=U.uuid;let ge=f[le];ge===void 0&&(ge={},f[le]=ge);let re=ge[ie];re===void 0&&(re=b.clone(),ge[ie]=re,U.addEventListener("dispose",H)),b=re}if(b.visible=U.visible,b.wireframe=U.wireframe,L===hr?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:m[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,G.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const le=o.properties.get(b);le.light=G}return b}function w(N,U,G,L,b){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&b===hr)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,N.matrixWorld);const ie=e.update(N),ge=N.material;if(Array.isArray(ge)){const re=ie.groups;for(let $=0,se=re.length;$<se;$++){const B=re[$],J=ge[B.materialIndex];if(J&&J.visible){const Z=C(N,J,L,b);N.onBeforeShadow(o,N,U,G,ie,Z,B),o.renderBufferDirect(G,null,ie,Z,N,B),N.onAfterShadow(o,N,U,G,ie,Z,B)}}}else if(ge.visible){const re=C(N,ge,L,b);N.onBeforeShadow(o,N,U,G,ie,re,null),o.renderBufferDirect(G,null,ie,re,N,null),N.onAfterShadow(o,N,U,G,ie,re,null)}}const le=N.children;for(let ie=0,ge=le.length;ie<ge;ie++)w(le[ie],U,G,L,b)}function H(N){N.target.removeEventListener("dispose",H);for(const G in f){const L=f[G],b=N.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}const IT={[od]:ad,[ld]:hd,[cd]:dd,[So]:ud,[ad]:od,[hd]:ld,[dd]:cd,[ud]:So};function DT(o,e){function t(){let W=!1;const Ue=new Nt;let fe=null;const xe=new Nt(0,0,0,0);return{setMask:function(Be){fe!==Be&&!W&&(o.colorMask(Be,Be,Be,Be),fe=Be)},setLocked:function(Be){W=Be},setClear:function(Be,Oe,gt,Vt,Kt){Kt===!0&&(Be*=Vt,Oe*=Vt,gt*=Vt),Ue.set(Be,Oe,gt,Vt),xe.equals(Ue)===!1&&(o.clearColor(Be,Oe,gt,Vt),xe.copy(Ue))},reset:function(){W=!1,fe=null,xe.set(-1,0,0,0)}}}function i(){let W=!1,Ue=!1,fe=null,xe=null,Be=null;return{setReversed:function(Oe){if(Ue!==Oe){const gt=e.get("EXT_clip_control");Ue?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);const Vt=Be;Be=null,this.setClear(Vt)}Ue=Oe},getReversed:function(){return Ue},setTest:function(Oe){Oe?ve(o.DEPTH_TEST):Te(o.DEPTH_TEST)},setMask:function(Oe){fe!==Oe&&!W&&(o.depthMask(Oe),fe=Oe)},setFunc:function(Oe){if(Ue&&(Oe=IT[Oe]),xe!==Oe){switch(Oe){case od:o.depthFunc(o.NEVER);break;case ad:o.depthFunc(o.ALWAYS);break;case ld:o.depthFunc(o.LESS);break;case So:o.depthFunc(o.LEQUAL);break;case cd:o.depthFunc(o.EQUAL);break;case ud:o.depthFunc(o.GEQUAL);break;case hd:o.depthFunc(o.GREATER);break;case dd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xe=Oe}},setLocked:function(Oe){W=Oe},setClear:function(Oe){Be!==Oe&&(Ue&&(Oe=1-Oe),o.clearDepth(Oe),Be=Oe)},reset:function(){W=!1,fe=null,xe=null,Be=null,Ue=!1}}}function s(){let W=!1,Ue=null,fe=null,xe=null,Be=null,Oe=null,gt=null,Vt=null,Kt=null;return{setTest:function(Rt){W||(Rt?ve(o.STENCIL_TEST):Te(o.STENCIL_TEST))},setMask:function(Rt){Ue!==Rt&&!W&&(o.stencilMask(Rt),Ue=Rt)},setFunc:function(Rt,on,an){(fe!==Rt||xe!==on||Be!==an)&&(o.stencilFunc(Rt,on,an),fe=Rt,xe=on,Be=an)},setOp:function(Rt,on,an){(Oe!==Rt||gt!==on||Vt!==an)&&(o.stencilOp(Rt,on,an),Oe=Rt,gt=on,Vt=an)},setLocked:function(Rt){W=Rt},setClear:function(Rt){Kt!==Rt&&(o.clearStencil(Rt),Kt=Rt)},reset:function(){W=!1,Ue=null,fe=null,xe=null,Be=null,Oe=null,gt=null,Vt=null,Kt=null}}}const a=new t,c=new i,u=new s,d=new WeakMap,f=new WeakMap;let p={},m={},v=new WeakMap,_=[],M=null,E=!1,S=null,x=null,P=null,C=null,w=null,H=null,N=null,U=new xt(0,0,0),G=0,L=!1,b=null,z=null,le=null,ie=null,ge=null;const re=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,se=0;const B=o.getParameter(o.VERSION);B.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(B)[1]),$=se>=1):B.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),$=se>=2);let J=null,Z={};const F=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),Ie=new Nt().fromArray(F),Q=new Nt().fromArray(oe);function me(W,Ue,fe,xe){const Be=new Uint8Array(4),Oe=o.createTexture();o.bindTexture(W,Oe),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let gt=0;gt<fe;gt++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(Ue,0,o.RGBA,1,1,xe,0,o.RGBA,o.UNSIGNED_BYTE,Be):o.texImage2D(Ue+gt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Be);return Oe}const de={};de[o.TEXTURE_2D]=me(o.TEXTURE_2D,o.TEXTURE_2D,1),de[o.TEXTURE_CUBE_MAP]=me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[o.TEXTURE_2D_ARRAY]=me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),de[o.TEXTURE_3D]=me(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ve(o.DEPTH_TEST),c.setFunc(So),yt(!1),Et(Zm),ve(o.CULL_FACE),q($r);function ve(W){p[W]!==!0&&(o.enable(W),p[W]=!0)}function Te(W){p[W]!==!1&&(o.disable(W),p[W]=!1)}function Ne(W,Ue){return m[W]!==Ue?(o.bindFramebuffer(W,Ue),m[W]=Ue,W===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ue),W===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ue),!0):!1}function Fe(W,Ue){let fe=_,xe=!1;if(W){fe=v.get(Ue),fe===void 0&&(fe=[],v.set(Ue,fe));const Be=W.textures;if(fe.length!==Be.length||fe[0]!==o.COLOR_ATTACHMENT0){for(let Oe=0,gt=Be.length;Oe<gt;Oe++)fe[Oe]=o.COLOR_ATTACHMENT0+Oe;fe.length=Be.length,xe=!0}}else fe[0]!==o.BACK&&(fe[0]=o.BACK,xe=!0);xe&&o.drawBuffers(fe)}function rt(W){return M!==W?(o.useProgram(W),M=W,!0):!1}const ft={[Ss]:o.FUNC_ADD,[Nx]:o.FUNC_SUBTRACT,[Ux]:o.FUNC_REVERSE_SUBTRACT};ft[Ox]=o.MIN,ft[Fx]=o.MAX;const It={[kx]:o.ZERO,[Bx]:o.ONE,[zx]:o.SRC_COLOR,[rd]:o.SRC_ALPHA,[Xx]:o.SRC_ALPHA_SATURATE,[Wx]:o.DST_COLOR,[Hx]:o.DST_ALPHA,[Vx]:o.ONE_MINUS_SRC_COLOR,[sd]:o.ONE_MINUS_SRC_ALPHA,[jx]:o.ONE_MINUS_DST_COLOR,[Gx]:o.ONE_MINUS_DST_ALPHA,[Yx]:o.CONSTANT_COLOR,[qx]:o.ONE_MINUS_CONSTANT_COLOR,[Kx]:o.CONSTANT_ALPHA,[$x]:o.ONE_MINUS_CONSTANT_ALPHA};function q(W,Ue,fe,xe,Be,Oe,gt,Vt,Kt,Rt){if(W===$r){E===!0&&(Te(o.BLEND),E=!1);return}if(E===!1&&(ve(o.BLEND),E=!0),W!==Dx){if(W!==S||Rt!==L){if((x!==Ss||w!==Ss)&&(o.blendEquation(o.FUNC_ADD),x=Ss,w=Ss),Rt)switch(W){case Es:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case id:o.blendFunc(o.ONE,o.ONE);break;case Jm:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qm:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Es:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case id:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Jm:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qm:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}P=null,C=null,H=null,N=null,U.set(0,0,0),G=0,S=W,L=Rt}return}Be=Be||Ue,Oe=Oe||fe,gt=gt||xe,(Ue!==x||Be!==w)&&(o.blendEquationSeparate(ft[Ue],ft[Be]),x=Ue,w=Be),(fe!==P||xe!==C||Oe!==H||gt!==N)&&(o.blendFuncSeparate(It[fe],It[xe],It[Oe],It[gt]),P=fe,C=xe,H=Oe,N=gt),(Vt.equals(U)===!1||Kt!==G)&&(o.blendColor(Vt.r,Vt.g,Vt.b,Kt),U.copy(Vt),G=Kt),S=W,L=!1}function mn(W,Ue){W.side===li?Te(o.CULL_FACE):ve(o.CULL_FACE);let fe=W.side===Hn;Ue&&(fe=!fe),yt(fe),W.blending===Es&&W.transparent===!1?q($r):q(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),c.setFunc(W.depthFunc),c.setTest(W.depthTest),c.setMask(W.depthWrite),a.setMask(W.colorWrite);const xe=W.stencilWrite;u.setTest(xe),xe&&(u.setMask(W.stencilWriteMask),u.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),u.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Je(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ve(o.SAMPLE_ALPHA_TO_COVERAGE):Te(o.SAMPLE_ALPHA_TO_COVERAGE)}function yt(W){b!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),b=W)}function Et(W){W!==Px?(ve(o.CULL_FACE),W!==z&&(W===Zm?o.cullFace(o.BACK):W===Lx?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Te(o.CULL_FACE),z=W}function K(W){W!==le&&($&&o.lineWidth(W),le=W)}function Je(W,Ue,fe){W?(ve(o.POLYGON_OFFSET_FILL),(ie!==Ue||ge!==fe)&&(o.polygonOffset(Ue,fe),ie=Ue,ge=fe)):Te(o.POLYGON_OFFSET_FILL)}function Pe(W){W?ve(o.SCISSOR_TEST):Te(o.SCISSOR_TEST)}function I(W){W===void 0&&(W=o.TEXTURE0+re-1),J!==W&&(o.activeTexture(W),J=W)}function A(W,Ue,fe){fe===void 0&&(J===null?fe=o.TEXTURE0+re-1:fe=J);let xe=Z[fe];xe===void 0&&(xe={type:void 0,texture:void 0},Z[fe]=xe),(xe.type!==W||xe.texture!==Ue)&&(J!==fe&&(o.activeTexture(fe),J=fe),o.bindTexture(W,Ue||de[W]),xe.type=W,xe.texture=Ue)}function ne(){const W=Z[J];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ee(){try{o.compressedTexImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{o.compressedTexImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{o.texSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{o.texSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{o.texStorage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{o.texStorage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{o.texImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{o.texImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(W){Ie.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),Ie.copy(W))}function be(W){Q.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),Q.copy(W))}function pt(W,Ue){let fe=f.get(Ue);fe===void 0&&(fe=new WeakMap,f.set(Ue,fe));let xe=fe.get(W);xe===void 0&&(xe=o.getUniformBlockIndex(Ue,W.name),fe.set(W,xe))}function at(W,Ue){const xe=f.get(Ue).get(W);d.get(Ue)!==xe&&(o.uniformBlockBinding(Ue,xe,W.__bindingPointIndex),d.set(Ue,xe))}function wt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),p={},J=null,Z={},m={},v=new WeakMap,_=[],M=null,E=!1,S=null,x=null,P=null,C=null,w=null,H=null,N=null,U=new xt(0,0,0),G=0,L=!1,b=null,z=null,le=null,ie=null,ge=null,Ie.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:ve,disable:Te,bindFramebuffer:Ne,drawBuffers:Fe,useProgram:rt,setBlending:q,setMaterial:mn,setFlipSided:yt,setCullFace:Et,setLineWidth:K,setPolygonOffset:Je,setScissorTest:Pe,activeTexture:I,bindTexture:A,unbindTexture:ne,compressedTexImage2D:ee,compressedTexImage3D:_e,texImage2D:De,texImage3D:it,updateUBOMapping:pt,uniformBlockBinding:at,texStorage2D:ot,texStorage3D:Se,texSubImage2D:pe,texSubImage3D:je,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ye,scissor:Ge,viewport:be,reset:wt}}function Zg(o,e,t,i){const s=NT(i);switch(t){case z0:return o*e;case H0:return o*e;case G0:return o*e*2;case Qd:return o*e/s.components*s.byteLength;case ef:return o*e/s.components*s.byteLength;case W0:return o*e*2/s.components*s.byteLength;case tf:return o*e*2/s.components*s.byteLength;case V0:return o*e*3/s.components*s.byteLength;case Mi:return o*e*4/s.components*s.byteLength;case nf:return o*e*4/s.components*s.byteLength;case gc:case vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case _c:case xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gd:case _d:return Math.max(o,16)*Math.max(e,8)/4;case md:case vd:return Math.max(o,8)*Math.max(e,8)/2;case xd:case yd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Td:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bd:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Id:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case yc:case Od:case Fd:return Math.ceil(o/4)*Math.ceil(e/4)*16;case j0:case kd:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Bd:case zd:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function NT(o){switch(o){case gr:case F0:return{byteLength:1,components:1};case La:case k0:case Ua:return{byteLength:2,components:1};case Zd:case Jd:return{byteLength:2,components:4};case Ts:case $d:case Fi:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function UT(o,e,t,i,s,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ze,p=new WeakMap;let m;const v=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,A){return _?new OffscreenCanvas(I,A):Na("canvas")}function E(I,A,ne){let ee=1;const _e=Pe(I);if((_e.width>ne||_e.height>ne)&&(ee=ne/Math.max(_e.width,_e.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pe=Math.floor(ee*_e.width),je=Math.floor(ee*_e.height);m===void 0&&(m=M(pe,je));const Ce=A?M(pe,je):m;return Ce.width=pe,Ce.height=je,Ce.getContext("2d").drawImage(I,0,0,pe,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+je+")."),Ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),I;return I}function S(I){return I.generateMipmaps}function x(I){o.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function C(I,A,ne,ee,_e=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe=A;if(A===o.RED&&(ne===o.FLOAT&&(pe=o.R32F),ne===o.HALF_FLOAT&&(pe=o.R16F),ne===o.UNSIGNED_BYTE&&(pe=o.R8)),A===o.RED_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.R8UI),ne===o.UNSIGNED_SHORT&&(pe=o.R16UI),ne===o.UNSIGNED_INT&&(pe=o.R32UI),ne===o.BYTE&&(pe=o.R8I),ne===o.SHORT&&(pe=o.R16I),ne===o.INT&&(pe=o.R32I)),A===o.RG&&(ne===o.FLOAT&&(pe=o.RG32F),ne===o.HALF_FLOAT&&(pe=o.RG16F),ne===o.UNSIGNED_BYTE&&(pe=o.RG8)),A===o.RG_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RG8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RG16UI),ne===o.UNSIGNED_INT&&(pe=o.RG32UI),ne===o.BYTE&&(pe=o.RG8I),ne===o.SHORT&&(pe=o.RG16I),ne===o.INT&&(pe=o.RG32I)),A===o.RGB_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGB8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGB16UI),ne===o.UNSIGNED_INT&&(pe=o.RGB32UI),ne===o.BYTE&&(pe=o.RGB8I),ne===o.SHORT&&(pe=o.RGB16I),ne===o.INT&&(pe=o.RGB32I)),A===o.RGBA_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGBA8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGBA16UI),ne===o.UNSIGNED_INT&&(pe=o.RGBA32UI),ne===o.BYTE&&(pe=o.RGBA8I),ne===o.SHORT&&(pe=o.RGBA16I),ne===o.INT&&(pe=o.RGBA32I)),A===o.RGB&&ne===o.UNSIGNED_INT_5_9_9_9_REV&&(pe=o.RGB9_E5),A===o.RGBA){const je=_e?Pc:Ct.getTransfer(ee);ne===o.FLOAT&&(pe=o.RGBA32F),ne===o.HALF_FLOAT&&(pe=o.RGBA16F),ne===o.UNSIGNED_BYTE&&(pe=je===Bt?o.SRGB8_ALPHA8:o.RGBA8),ne===o.UNSIGNED_SHORT_4_4_4_4&&(pe=o.RGBA4),ne===o.UNSIGNED_SHORT_5_5_5_1&&(pe=o.RGB5_A1)}return(pe===o.R16F||pe===o.R32F||pe===o.RG16F||pe===o.RG32F||pe===o.RGBA16F||pe===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function w(I,A){let ne;return I?A===null||A===Ts||A===wo?ne=o.DEPTH24_STENCIL8:A===Fi?ne=o.DEPTH32F_STENCIL8:A===La&&(ne=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ts||A===wo?ne=o.DEPTH_COMPONENT24:A===Fi?ne=o.DEPTH_COMPONENT32F:A===La&&(ne=o.DEPTH_COMPONENT16),ne}function H(I,A){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==ci?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function N(I){const A=I.target;A.removeEventListener("dispose",N),G(A),A.isVideoTexture&&p.delete(A)}function U(I){const A=I.target;A.removeEventListener("dispose",U),b(A)}function G(I){const A=i.get(I);if(A.__webglInit===void 0)return;const ne=I.source,ee=v.get(ne);if(ee){const _e=ee[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&L(I),Object.keys(ee).length===0&&v.delete(ne)}i.remove(I)}function L(I){const A=i.get(I);o.deleteTexture(A.__webglTexture);const ne=I.source,ee=v.get(ne);delete ee[A.__cacheKey],c.memory.textures--}function b(I){const A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let _e=0;_e<A.__webglFramebuffer[ee].length;_e++)o.deleteFramebuffer(A.__webglFramebuffer[ee][_e]);else o.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)o.deleteFramebuffer(A.__webglFramebuffer[ee]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ne=I.textures;for(let ee=0,_e=ne.length;ee<_e;ee++){const pe=i.get(ne[ee]);pe.__webglTexture&&(o.deleteTexture(pe.__webglTexture),c.memory.textures--),i.remove(ne[ee])}i.remove(I)}let z=0;function le(){z=0}function ie(){const I=z;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function ge(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function re(I,A){const ne=i.get(I);if(I.isVideoTexture&&K(I),I.isRenderTargetTexture===!1&&I.version>0&&ne.__version!==I.version){const ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(ne,I,A);return}}t.bindTexture(o.TEXTURE_2D,ne.__webglTexture,o.TEXTURE0+A)}function $(I,A){const ne=i.get(I);if(I.version>0&&ne.__version!==I.version){Q(ne,I,A);return}t.bindTexture(o.TEXTURE_2D_ARRAY,ne.__webglTexture,o.TEXTURE0+A)}function se(I,A){const ne=i.get(I);if(I.version>0&&ne.__version!==I.version){Q(ne,I,A);return}t.bindTexture(o.TEXTURE_3D,ne.__webglTexture,o.TEXTURE0+A)}function B(I,A){const ne=i.get(I);if(I.version>0&&ne.__version!==I.version){me(ne,I,A);return}t.bindTexture(o.TEXTURE_CUBE_MAP,ne.__webglTexture,o.TEXTURE0+A)}const J={[To]:o.REPEAT,[qr]:o.CLAMP_TO_EDGE,[Mc]:o.MIRRORED_REPEAT},Z={[Gn]:o.NEAREST,[O0]:o.NEAREST_MIPMAP_NEAREST,[Ea]:o.NEAREST_MIPMAP_LINEAR,[ci]:o.LINEAR,[mc]:o.LINEAR_MIPMAP_NEAREST,[fr]:o.LINEAR_MIPMAP_LINEAR},F={[hy]:o.NEVER,[vy]:o.ALWAYS,[dy]:o.LESS,[q0]:o.LEQUAL,[fy]:o.EQUAL,[gy]:o.GEQUAL,[py]:o.GREATER,[my]:o.NOTEQUAL};function oe(I,A){if(A.type===Fi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ci||A.magFilter===mc||A.magFilter===Ea||A.magFilter===fr||A.minFilter===ci||A.minFilter===mc||A.minFilter===Ea||A.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,J[A.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,J[A.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,J[A.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,Z[A.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn||A.minFilter!==Ea&&A.minFilter!==fr||A.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(I,A){let ne=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",N));const ee=A.source;let _e=v.get(ee);_e===void 0&&(_e={},v.set(ee,_e));const pe=ge(A);if(pe!==I.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,ne=!0),_e[pe].usedTimes++;const je=_e[I.__cacheKey];je!==void 0&&(_e[I.__cacheKey].usedTimes--,je.usedTimes===0&&L(A)),I.__cacheKey=pe,I.__webglTexture=_e[pe].texture}return ne}function Q(I,A,ne){let ee=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=o.TEXTURE_3D);const _e=Ie(I,A),pe=A.source;t.bindTexture(ee,I.__webglTexture,o.TEXTURE0+ne);const je=i.get(pe);if(pe.version!==je.__version||_e===!0){t.activeTexture(o.TEXTURE0+ne);const Ce=Ct.getPrimaries(Ct.workingColorSpace),ye=A.colorSpace===Yr?null:Ct.getPrimaries(A.colorSpace),ot=A.colorSpace===Yr||Ce===ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Se=E(A.image,!1,s.maxTextureSize);Se=Je(A,Se);const De=a.convert(A.format,A.colorSpace),it=a.convert(A.type);let Ge=C(A.internalFormat,De,it,A.colorSpace,A.isVideoTexture);oe(ee,A);let be;const pt=A.mipmaps,at=A.isVideoTexture!==!0,wt=je.__version===void 0||_e===!0,W=pe.dataReady,Ue=H(A,Se);if(A.isDepthTexture)Ge=w(A.format===Ao,A.type),wt&&(at?t.texStorage2D(o.TEXTURE_2D,1,Ge,Se.width,Se.height):t.texImage2D(o.TEXTURE_2D,0,Ge,Se.width,Se.height,0,De,it,null));else if(A.isDataTexture)if(pt.length>0){at&&wt&&t.texStorage2D(o.TEXTURE_2D,Ue,Ge,pt[0].width,pt[0].height);for(let fe=0,xe=pt.length;fe<xe;fe++)be=pt[fe],at?W&&t.texSubImage2D(o.TEXTURE_2D,fe,0,0,be.width,be.height,De,it,be.data):t.texImage2D(o.TEXTURE_2D,fe,Ge,be.width,be.height,0,De,it,be.data);A.generateMipmaps=!1}else at?(wt&&t.texStorage2D(o.TEXTURE_2D,Ue,Ge,Se.width,Se.height),W&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Se.width,Se.height,De,it,Se.data)):t.texImage2D(o.TEXTURE_2D,0,Ge,Se.width,Se.height,0,De,it,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){at&&wt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ue,Ge,pt[0].width,pt[0].height,Se.depth);for(let fe=0,xe=pt.length;fe<xe;fe++)if(be=pt[fe],A.format!==Mi)if(De!==null)if(at){if(W)if(A.layerUpdates.size>0){const Be=Zg(be.width,be.height,A.format,A.type);for(const Oe of A.layerUpdates){const gt=be.data.subarray(Oe*Be/be.data.BYTES_PER_ELEMENT,(Oe+1)*Be/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,fe,0,0,Oe,be.width,be.height,1,De,gt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,Se.depth,De,be.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,fe,Ge,be.width,be.height,Se.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?W&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,Se.depth,De,it,be.data):t.texImage3D(o.TEXTURE_2D_ARRAY,fe,Ge,be.width,be.height,Se.depth,0,De,it,be.data)}else{at&&wt&&t.texStorage2D(o.TEXTURE_2D,Ue,Ge,pt[0].width,pt[0].height);for(let fe=0,xe=pt.length;fe<xe;fe++)be=pt[fe],A.format!==Mi?De!==null?at?W&&t.compressedTexSubImage2D(o.TEXTURE_2D,fe,0,0,be.width,be.height,De,be.data):t.compressedTexImage2D(o.TEXTURE_2D,fe,Ge,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?W&&t.texSubImage2D(o.TEXTURE_2D,fe,0,0,be.width,be.height,De,it,be.data):t.texImage2D(o.TEXTURE_2D,fe,Ge,be.width,be.height,0,De,it,be.data)}else if(A.isDataArrayTexture)if(at){if(wt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ue,Ge,Se.width,Se.height,Se.depth),W)if(A.layerUpdates.size>0){const fe=Zg(Se.width,Se.height,A.format,A.type);for(const xe of A.layerUpdates){const Be=Se.data.subarray(xe*fe/Se.data.BYTES_PER_ELEMENT,(xe+1)*fe/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xe,Se.width,Se.height,1,De,it,Be)}A.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,De,it,Se.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,Ge,Se.width,Se.height,Se.depth,0,De,it,Se.data);else if(A.isData3DTexture)at?(wt&&t.texStorage3D(o.TEXTURE_3D,Ue,Ge,Se.width,Se.height,Se.depth),W&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,De,it,Se.data)):t.texImage3D(o.TEXTURE_3D,0,Ge,Se.width,Se.height,Se.depth,0,De,it,Se.data);else if(A.isFramebufferTexture){if(wt)if(at)t.texStorage2D(o.TEXTURE_2D,Ue,Ge,Se.width,Se.height);else{let fe=Se.width,xe=Se.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(o.TEXTURE_2D,Be,Ge,fe,xe,0,De,it,null),fe>>=1,xe>>=1}}else if(pt.length>0){if(at&&wt){const fe=Pe(pt[0]);t.texStorage2D(o.TEXTURE_2D,Ue,Ge,fe.width,fe.height)}for(let fe=0,xe=pt.length;fe<xe;fe++)be=pt[fe],at?W&&t.texSubImage2D(o.TEXTURE_2D,fe,0,0,De,it,be):t.texImage2D(o.TEXTURE_2D,fe,Ge,De,it,be);A.generateMipmaps=!1}else if(at){if(wt){const fe=Pe(Se);t.texStorage2D(o.TEXTURE_2D,Ue,Ge,fe.width,fe.height)}W&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,De,it,Se)}else t.texImage2D(o.TEXTURE_2D,0,Ge,De,it,Se);S(A)&&x(ee),je.__version=pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function me(I,A,ne){if(A.image.length!==6)return;const ee=Ie(I,A),_e=A.source;t.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ne);const pe=i.get(_e);if(_e.version!==pe.__version||ee===!0){t.activeTexture(o.TEXTURE0+ne);const je=Ct.getPrimaries(Ct.workingColorSpace),Ce=A.colorSpace===Yr?null:Ct.getPrimaries(A.colorSpace),ye=A.colorSpace===Yr||je===Ce?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const ot=A.isCompressedTexture||A.image[0].isCompressedTexture,Se=A.image[0]&&A.image[0].isDataTexture,De=[];for(let xe=0;xe<6;xe++)!ot&&!Se?De[xe]=E(A.image[xe],!0,s.maxCubemapSize):De[xe]=Se?A.image[xe].image:A.image[xe],De[xe]=Je(A,De[xe]);const it=De[0],Ge=a.convert(A.format,A.colorSpace),be=a.convert(A.type),pt=C(A.internalFormat,Ge,be,A.colorSpace),at=A.isVideoTexture!==!0,wt=pe.__version===void 0||ee===!0,W=_e.dataReady;let Ue=H(A,it);oe(o.TEXTURE_CUBE_MAP,A);let fe;if(ot){at&&wt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ue,pt,it.width,it.height);for(let xe=0;xe<6;xe++){fe=De[xe].mipmaps;for(let Be=0;Be<fe.length;Be++){const Oe=fe[Be];A.format!==Mi?Ge!==null?at?W&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,Oe.width,Oe.height,Ge,Oe.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,pt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?W&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,Oe.width,Oe.height,Ge,be,Oe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,pt,Oe.width,Oe.height,0,Ge,be,Oe.data)}}}else{if(fe=A.mipmaps,at&&wt){fe.length>0&&Ue++;const xe=Pe(De[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ue,pt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Se){at?W&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,De[xe].width,De[xe].height,Ge,be,De[xe].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pt,De[xe].width,De[xe].height,0,Ge,be,De[xe].data);for(let Be=0;Be<fe.length;Be++){const gt=fe[Be].image[xe].image;at?W&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,gt.width,gt.height,Ge,be,gt.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,pt,gt.width,gt.height,0,Ge,be,gt.data)}}else{at?W&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ge,be,De[xe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pt,Ge,be,De[xe]);for(let Be=0;Be<fe.length;Be++){const Oe=fe[Be];at?W&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,Ge,be,Oe.image[xe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,pt,Ge,be,Oe.image[xe])}}}S(A)&&x(o.TEXTURE_CUBE_MAP),pe.__version=_e.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function de(I,A,ne,ee,_e,pe){const je=a.convert(ne.format,ne.colorSpace),Ce=a.convert(ne.type),ye=C(ne.internalFormat,je,Ce,ne.colorSpace),ot=i.get(A),Se=i.get(ne);if(Se.__renderTarget=A,!ot.__hasExternalTextures){const De=Math.max(1,A.width>>pe),it=Math.max(1,A.height>>pe);_e===o.TEXTURE_3D||_e===o.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,ye,De,it,A.depth,0,je,Ce,null):t.texImage2D(_e,pe,ye,De,it,0,je,Ce,null)}t.bindFramebuffer(o.FRAMEBUFFER,I),Et(A)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ee,_e,Se.__webglTexture,0,yt(A)):(_e===o.TEXTURE_2D||_e>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ee,_e,Se.__webglTexture,pe),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ve(I,A,ne){if(o.bindRenderbuffer(o.RENDERBUFFER,I),A.depthBuffer){const ee=A.depthTexture,_e=ee&&ee.isDepthTexture?ee.type:null,pe=w(A.stencilBuffer,_e),je=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=yt(A);Et(A)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ce,pe,A.width,A.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ce,pe,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,pe,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,je,o.RENDERBUFFER,I)}else{const ee=A.textures;for(let _e=0;_e<ee.length;_e++){const pe=ee[_e],je=a.convert(pe.format,pe.colorSpace),Ce=a.convert(pe.type),ye=C(pe.internalFormat,je,Ce,pe.colorSpace),ot=yt(A);ne&&Et(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ot,ye,A.width,A.height):Et(A)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ot,ye,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,ye,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Te(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),re(A.depthTexture,0);const _e=ee.__webglTexture,pe=yt(A);if(A.depthTexture.format===_o)Et(A)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0);else if(A.depthTexture.format===Ao)Et(A)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ne(I){const A=i.get(I),ne=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ee=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",_e)};ee.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=ee}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Te(A.__webglFramebuffer,I)}else if(ne){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=o.createRenderbuffer(),ve(A.__webglDepthbuffer[ee],I,!1);else{const _e=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[ee];o.bindRenderbuffer(o.RENDERBUFFER,pe),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ve(A.__webglDepthbuffer,I,!1);else{const ee=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,ee,o.RENDERBUFFER,_e)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(I,A,ne){const ee=i.get(I);A!==void 0&&de(ee.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ne!==void 0&&Ne(I)}function rt(I){const A=I.texture,ne=i.get(I),ee=i.get(A);I.addEventListener("dispose",U);const _e=I.textures,pe=I.isWebGLCubeRenderTarget===!0,je=_e.length>1;if(je||(ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture()),ee.__version=A.version,c.memory.textures++),pe){ne.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Ce]=[];for(let ye=0;ye<A.mipmaps.length;ye++)ne.__webglFramebuffer[Ce][ye]=o.createFramebuffer()}else ne.__webglFramebuffer[Ce]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)ne.__webglFramebuffer[Ce]=o.createFramebuffer()}else ne.__webglFramebuffer=o.createFramebuffer();if(je)for(let Ce=0,ye=_e.length;Ce<ye;Ce++){const ot=i.get(_e[Ce]);ot.__webglTexture===void 0&&(ot.__webglTexture=o.createTexture(),c.memory.textures++)}if(I.samples>0&&Et(I)===!1){ne.__webglMultisampledFramebuffer=o.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ce=0;Ce<_e.length;Ce++){const ye=_e[Ce];ne.__webglColorRenderbuffer[Ce]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ne.__webglColorRenderbuffer[Ce]);const ot=a.convert(ye.format,ye.colorSpace),Se=a.convert(ye.type),De=C(ye.internalFormat,ot,Se,ye.colorSpace,I.isXRRenderTarget===!0),it=yt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,it,De,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.RENDERBUFFER,ne.__webglColorRenderbuffer[Ce])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ne.__webglDepthRenderbuffer=o.createRenderbuffer(),ve(ne.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pe){t.bindTexture(o.TEXTURE_CUBE_MAP,ee.__webglTexture),oe(o.TEXTURE_CUBE_MAP,A);for(let Ce=0;Ce<6;Ce++)if(A.mipmaps&&A.mipmaps.length>0)for(let ye=0;ye<A.mipmaps.length;ye++)de(ne.__webglFramebuffer[Ce][ye],I,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ye);else de(ne.__webglFramebuffer[Ce],I,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);S(A)&&x(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Ce=0,ye=_e.length;Ce<ye;Ce++){const ot=_e[Ce],Se=i.get(ot);t.bindTexture(o.TEXTURE_2D,Se.__webglTexture),oe(o.TEXTURE_2D,ot),de(ne.__webglFramebuffer,I,ot,o.COLOR_ATTACHMENT0+Ce,o.TEXTURE_2D,0),S(ot)&&x(o.TEXTURE_2D)}t.unbindTexture()}else{let Ce=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ce=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ee.__webglTexture),oe(Ce,A),A.mipmaps&&A.mipmaps.length>0)for(let ye=0;ye<A.mipmaps.length;ye++)de(ne.__webglFramebuffer[ye],I,A,o.COLOR_ATTACHMENT0,Ce,ye);else de(ne.__webglFramebuffer,I,A,o.COLOR_ATTACHMENT0,Ce,0);S(A)&&x(Ce),t.unbindTexture()}I.depthBuffer&&Ne(I)}function ft(I){const A=I.textures;for(let ne=0,ee=A.length;ne<ee;ne++){const _e=A[ne];if(S(_e)){const pe=P(I),je=i.get(_e).__webglTexture;t.bindTexture(pe,je),x(pe),t.unbindTexture()}}}const It=[],q=[];function mn(I){if(I.samples>0){if(Et(I)===!1){const A=I.textures,ne=I.width,ee=I.height;let _e=o.COLOR_BUFFER_BIT;const pe=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,je=i.get(I),Ce=A.length>1;if(Ce)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(o.FRAMEBUFFER,je.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ye,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,je.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ye,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(_e|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(_e|=o.STENCIL_BUFFER_BIT)),Ce){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,je.__webglColorRenderbuffer[ye]);const ot=i.get(A[ye]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ot,0)}o.blitFramebuffer(0,0,ne,ee,0,0,ne,ee,_e,o.NEAREST),d===!0&&(It.length=0,q.length=0,It.push(o.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.resolveDepthBuffer===!1&&(It.push(pe),q.push(pe),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ce)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(o.FRAMEBUFFER,je.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ye,o.RENDERBUFFER,je.__webglColorRenderbuffer[ye]);const ot=i.get(A[ye]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,je.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ye,o.TEXTURE_2D,ot,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&d){const A=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function yt(I){return Math.min(s.maxSamples,I.samples)}function Et(I){const A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function K(I){const A=c.render.frame;p.get(I)!==A&&(p.set(I,A),I.update())}function Je(I,A){const ne=I.colorSpace,ee=I.format,_e=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ne!==Wn&&ne!==Yr&&(Ct.getTransfer(ne)===Bt?(ee!==Mi||_e!==gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function Pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=ie,this.resetTextureUnits=le,this.setTexture2D=re,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=B,this.rebindTextures=Fe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Et}function OT(o,e){function t(i,s=Yr){let a;const c=Ct.getTransfer(s);if(i===gr)return o.UNSIGNED_BYTE;if(i===Zd)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Jd)return o.UNSIGNED_SHORT_5_5_5_1;if(i===B0)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===F0)return o.BYTE;if(i===k0)return o.SHORT;if(i===La)return o.UNSIGNED_SHORT;if(i===$d)return o.INT;if(i===Ts)return o.UNSIGNED_INT;if(i===Fi)return o.FLOAT;if(i===Ua)return o.HALF_FLOAT;if(i===z0)return o.ALPHA;if(i===V0)return o.RGB;if(i===Mi)return o.RGBA;if(i===H0)return o.LUMINANCE;if(i===G0)return o.LUMINANCE_ALPHA;if(i===_o)return o.DEPTH_COMPONENT;if(i===Ao)return o.DEPTH_STENCIL;if(i===Qd)return o.RED;if(i===ef)return o.RED_INTEGER;if(i===W0)return o.RG;if(i===tf)return o.RG_INTEGER;if(i===nf)return o.RGBA_INTEGER;if(i===gc||i===vc||i===_c||i===xc)if(c===Bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===gc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===gc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===md||i===gd||i===vd||i===_d)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===md)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_d)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xd||i===yd||i===Sd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===xd||i===yd)return c===Bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Sd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Md||i===Ed||i===Td||i===wd||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Dd||i===Nd||i===Ud)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Md)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ed)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Td)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Id)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ud)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===Od||i===Fd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===yc)return c===Bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Od)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===j0||i===kd||i===Bd||i===zd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===yc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===kd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wo?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}class FT extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ai extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kT={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,c=null;const u=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,i),x=this._getHandJoint(f,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const p=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],v=p.position.distanceTo(m.position),_=.02,M=.005;f.inputState.pinching&&v>_+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=_-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(kT)))}return u!==null&&(u.visible=s!==null),d!==null&&(d.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const BT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zT=`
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

}`;class VT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new yn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ui({vertexShader:BT,fragmentShader:zT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new Lc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HT extends As{constructor(e,t){super();const i=this;let s=null,a=1,c=null,u="local-floor",d=1,f=null,p=null,m=null,v=null,_=null,M=null;const E=new VT,S=t.getContextAttributes();let x=null,P=null;const C=[],w=[],H=new Ze;let N=null;const U=new Vn;U.viewport=new Nt;const G=new Vn;G.viewport=new Nt;const L=[U,G],b=new FT;let z=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let me=C[Q];return me===void 0&&(me=new Hh,C[Q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Q){let me=C[Q];return me===void 0&&(me=new Hh,C[Q]=me),me.getGripSpace()},this.getHand=function(Q){let me=C[Q];return me===void 0&&(me=new Hh,C[Q]=me),me.getHandSpace()};function ie(Q){const me=w.indexOf(Q.inputSource);if(me===-1)return;const de=C[me];de!==void 0&&(de.update(Q.inputSource,Q.frame,f||c),de.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ge(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",ge),s.removeEventListener("inputsourceschange",re);for(let Q=0;Q<C.length;Q++){const me=w[Q];me!==null&&(w[Q]=null,C[Q].disconnect(me))}z=null,le=null,E.reset(),e.setRenderTarget(x),_=null,v=null,m=null,s=null,P=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){u=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(Q){f=Q},this.getBaseLayer=function(){return v!==null?v:_},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",ge),s.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(H),s.renderState.layers===void 0){const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),P=new ws(_.framebufferWidth,_.framebufferHeight,{format:Mi,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let me=null,de=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?Ao:_o,de=S.stencil?wo:Ts);const Te={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};m=new XRWebGLBinding(s,t),v=m.createProjectionLayer(Te),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),P=new ws(v.textureWidth,v.textureHeight,{format:Mi,type:gr,depthTexture:new av(v.textureWidth,v.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await s.requestReferenceSpace(u),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function re(Q){for(let me=0;me<Q.removed.length;me++){const de=Q.removed[me],ve=w.indexOf(de);ve>=0&&(w[ve]=null,C[ve].disconnect(de))}for(let me=0;me<Q.added.length;me++){const de=Q.added[me];let ve=w.indexOf(de);if(ve===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=w.length){w.push(de),ve=Ne;break}else if(w[Ne]===null){w[Ne]=de,ve=Ne;break}if(ve===-1)break}const Te=C[ve];Te&&Te.connect(de)}}const $=new k,se=new k;function B(Q,me,de){$.setFromMatrixPosition(me.matrixWorld),se.setFromMatrixPosition(de.matrixWorld);const ve=$.distanceTo(se),Te=me.projectionMatrix.elements,Ne=de.projectionMatrix.elements,Fe=Te[14]/(Te[10]-1),rt=Te[14]/(Te[10]+1),ft=(Te[9]+1)/Te[5],It=(Te[9]-1)/Te[5],q=(Te[8]-1)/Te[0],mn=(Ne[8]+1)/Ne[0],yt=Fe*q,Et=Fe*mn,K=ve/(-q+mn),Je=K*-q;if(me.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Je),Q.translateZ(K),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Te[10]===-1)Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Pe=Fe+K,I=rt+K,A=yt-Je,ne=Et+(ve-Je),ee=ft*rt/I*Pe,_e=It*rt/I*Pe;Q.projectionMatrix.makePerspective(A,ne,ee,_e,Pe,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function J(Q,me){me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let me=Q.near,de=Q.far;E.texture!==null&&(E.depthNear>0&&(me=E.depthNear),E.depthFar>0&&(de=E.depthFar)),b.near=G.near=U.near=me,b.far=G.far=U.far=de,(z!==b.near||le!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,le=b.far),U.layers.mask=Q.layers.mask|2,G.layers.mask=Q.layers.mask|4,b.layers.mask=U.layers.mask|G.layers.mask;const ve=Q.parent,Te=b.cameras;J(b,ve);for(let Ne=0;Ne<Te.length;Ne++)J(Te[Ne],ve);Te.length===2?B(b,U,G):b.projectionMatrix.copy(U.projectionMatrix),Z(Q,b,ve)};function Z(Q,me,de){de===null?Q.matrix.copy(me.matrixWorld):(Q.matrix.copy(de.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=bo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(v===null&&_===null))return d},this.setFoveation=function(Q){d=Q,v!==null&&(v.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(b)};let F=null;function oe(Q,me){if(p=me.getViewerPose(f||c),M=me,p!==null){const de=p.views;_!==null&&(e.setRenderTargetFramebuffer(P,_.framebuffer),e.setRenderTarget(P));let ve=!1;de.length!==b.cameras.length&&(b.cameras.length=0,ve=!0);for(let Ne=0;Ne<de.length;Ne++){const Fe=de[Ne];let rt=null;if(_!==null)rt=_.getViewport(Fe);else{const It=m.getViewSubImage(v,Fe);rt=It.viewport,Ne===0&&(e.setRenderTargetTextures(P,It.colorTexture,v.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(P))}let ft=L[Ne];ft===void 0&&(ft=new Vn,ft.layers.enable(Ne),ft.viewport=new Nt,L[Ne]=ft),ft.matrix.fromArray(Fe.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Fe.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(rt.x,rt.y,rt.width,rt.height),Ne===0&&(b.matrix.copy(ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ve===!0&&b.cameras.push(ft)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ne=m.getDepthInformation(de[0]);Ne&&Ne.isValid&&Ne.texture&&E.init(e,Ne,s.renderState)}}for(let de=0;de<C.length;de++){const ve=w[de],Te=C[de];ve!==null&&Te!==void 0&&Te.update(ve,me,f||c)}F&&F(Q,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),M=null}const Ie=new ov;Ie.setAnimationLoop(oe),this.setAnimationLoop=function(Q){F=Q},this.dispose=function(){}}}const _s=new Yi,GT=new St;function WT(o,e){function t(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function i(S,x){x.color.getRGB(S.fogColor.value,iv(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function s(S,x,P,C,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(S,x):x.isMeshToonMaterial?(a(S,x),m(S,x)):x.isMeshPhongMaterial?(a(S,x),p(S,x)):x.isMeshStandardMaterial?(a(S,x),v(S,x),x.isMeshPhysicalMaterial&&_(S,x,w)):x.isMeshMatcapMaterial?(a(S,x),M(S,x)):x.isMeshDepthMaterial?a(S,x):x.isMeshDistanceMaterial?(a(S,x),E(S,x)):x.isMeshNormalMaterial?a(S,x):x.isLineBasicMaterial?(c(S,x),x.isLineDashedMaterial&&u(S,x)):x.isPointsMaterial?d(S,x,P,C):x.isSpriteMaterial?f(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,t(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Hn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,t(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Hn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,t(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,t(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const P=e.get(x),C=P.envMap,w=P.envMapRotation;C&&(S.envMap.value=C,_s.copy(w),_s.x*=-1,_s.y*=-1,_s.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),S.envMapRotation.value.setFromMatrix4(GT.makeRotationFromEuler(_s)),S.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,S.aoMapTransform))}function c(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform))}function u(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function d(S,x,P,C){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*P,S.scale.value=C*.5,x.map&&(S.map.value=x.map,t(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function p(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function m(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function v(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function _(S,x,P){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Hn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const P=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jT(o,e,t,i){let s={},a={},c=[];const u=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function d(P,C){const w=C.program;i.uniformBlockBinding(P,w)}function f(P,C){let w=s[P.id];w===void 0&&(M(P),w=p(P),s[P.id]=w,P.addEventListener("dispose",S));const H=C.program;i.updateUBOMapping(P,H);const N=e.render.frame;a[P.id]!==N&&(v(P),a[P.id]=N)}function p(P){const C=m();P.__bindingPointIndex=C;const w=o.createBuffer(),H=P.__size,N=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,H,N),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,C,w),w}function m(){for(let P=0;P<u;P++)if(c.indexOf(P)===-1)return c.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(P){const C=s[P.id],w=P.uniforms,H=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,C);for(let N=0,U=w.length;N<U;N++){const G=Array.isArray(w[N])?w[N]:[w[N]];for(let L=0,b=G.length;L<b;L++){const z=G[L];if(_(z,N,L,H)===!0){const le=z.__offset,ie=Array.isArray(z.value)?z.value:[z.value];let ge=0;for(let re=0;re<ie.length;re++){const $=ie[re],se=E($);typeof $=="number"||typeof $=="boolean"?(z.__data[0]=$,o.bufferSubData(o.UNIFORM_BUFFER,le+ge,z.__data)):$.isMatrix3?(z.__data[0]=$.elements[0],z.__data[1]=$.elements[1],z.__data[2]=$.elements[2],z.__data[3]=0,z.__data[4]=$.elements[3],z.__data[5]=$.elements[4],z.__data[6]=$.elements[5],z.__data[7]=0,z.__data[8]=$.elements[6],z.__data[9]=$.elements[7],z.__data[10]=$.elements[8],z.__data[11]=0):($.toArray(z.__data,ge),ge+=se.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,le,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(P,C,w,H){const N=P.value,U=C+"_"+w;if(H[U]===void 0)return typeof N=="number"||typeof N=="boolean"?H[U]=N:H[U]=N.clone(),!0;{const G=H[U];if(typeof N=="number"||typeof N=="boolean"){if(G!==N)return H[U]=N,!0}else if(G.equals(N)===!1)return G.copy(N),!0}return!1}function M(P){const C=P.uniforms;let w=0;const H=16;for(let U=0,G=C.length;U<G;U++){const L=Array.isArray(C[U])?C[U]:[C[U]];for(let b=0,z=L.length;b<z;b++){const le=L[b],ie=Array.isArray(le.value)?le.value:[le.value];for(let ge=0,re=ie.length;ge<re;ge++){const $=ie[ge],se=E($),B=w%H,J=B%se.boundary,Z=B+J;w+=J,Z!==0&&H-Z<se.storage&&(w+=H-Z),le.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),le.__offset=w,w+=se.storage}}}const N=w%H;return N>0&&(w+=H-N),P.__size=w,P.__cache={},this}function E(P){const C={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(C.boundary=4,C.storage=4):P.isVector2?(C.boundary=8,C.storage=8):P.isVector3||P.isColor?(C.boundary=16,C.storage=12):P.isVector4?(C.boundary=16,C.storage=16):P.isMatrix3?(C.boundary=48,C.storage=48):P.isMatrix4?(C.boundary=64,C.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),C}function S(P){const C=P.target;C.removeEventListener("dispose",S);const w=c.indexOf(C.__bindingPointIndex);c.splice(w,1),o.deleteBuffer(s[C.id]),delete s[C.id],delete a[C.id]}function x(){for(const P in s)o.deleteBuffer(s[P]);c=[],s={},a={}}return{bind:d,update:f,dispose:x}}class XT{constructor(e={}){const{canvas:t=Ny(),context:i=null,depth:s=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const P=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=Zr,this.toneMappingExposure=1;const w=this;let H=!1,N=0,U=0,G=null,L=-1,b=null;const z=new Nt,le=new Nt;let ie=null;const ge=new xt(0);let re=0,$=t.width,se=t.height,B=1,J=null,Z=null;const F=new Nt(0,0,$,se),oe=new Nt(0,0,$,se);let Ie=!1;const Q=new sf;let me=!1,de=!1;const ve=new St,Te=new St,Ne=new k,Fe=new Nt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function It(){return G===null?B:1}let q=i;function mn(R,X){return t.getContext(R,X)}try{const R={alpha:!0,depth:s,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kd}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),q===null){const X="webgl2";if(q=mn(X,R),q===null)throw mn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let yt,Et,K,Je,Pe,I,A,ne,ee,_e,pe,je,Ce,ye,ot,Se,De,it,Ge,be,pt,at,wt,W;function Ue(){yt=new Z1(q),yt.init(),at=new OT(q,yt),Et=new j1(q,yt,e,at),K=new DT(q,yt),Et.reverseDepthBuffer&&v&&K.buffers.depth.setReversed(!0),Je=new eE(q),Pe=new _T,I=new UT(q,yt,K,Pe,Et,at,Je),A=new Y1(w),ne=new $1(w),ee=new aS(q),wt=new G1(q,ee),_e=new J1(q,ee,Je,wt),pe=new nE(q,_e,ee,Je),Ge=new tE(q,Et,I),Se=new X1(Pe),je=new vT(w,A,ne,yt,Et,wt,Se),Ce=new WT(w,Pe),ye=new yT,ot=new AT(yt),it=new H1(w,A,ne,K,pe,_,d),De=new LT(w,pe,Et),W=new jT(q,Je,Et,K),be=new W1(q,yt,Je),pt=new Q1(q,yt,Je),Je.programs=je.programs,w.capabilities=Et,w.extensions=yt,w.properties=Pe,w.renderLists=ye,w.shadowMap=De,w.state=K,w.info=Je}Ue();const fe=new HT(w,q);this.xr=fe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize($,se,!1))},this.getSize=function(R){return R.set($,se)},this.setSize=function(R,X,ce=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,se=X,t.width=Math.floor(R*B),t.height=Math.floor(X*B),ce===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set($*B,se*B).floor()},this.setDrawingBufferSize=function(R,X,ce){$=R,se=X,B=ce,t.width=Math.floor(R*ce),t.height=Math.floor(X*ce),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,X,ce,ue){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,X,ce,ue),K.viewport(z.copy(F).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,X,ce,ue){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,X,ce,ue),K.scissor(le.copy(oe).multiplyScalar(B).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){K.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(R=!0,X=!0,ce=!0){let ue=0;if(R){let Y=!1;if(G!==null){const Re=G.texture.format;Y=Re===nf||Re===tf||Re===ef}if(Y){const Re=G.texture.type,Ae=Re===gr||Re===Ts||Re===La||Re===wo||Re===Zd||Re===Jd,qe=it.getClearColor(),Xe=it.getClearAlpha(),ht=qe.r,dt=qe.g,Qe=qe.b;Ae?(M[0]=ht,M[1]=dt,M[2]=Qe,M[3]=Xe,q.clearBufferuiv(q.COLOR,0,M)):(E[0]=ht,E[1]=dt,E[2]=Qe,E[3]=Xe,q.clearBufferiv(q.COLOR,0,E))}else ue|=q.COLOR_BUFFER_BIT}X&&(ue|=q.DEPTH_BUFFER_BIT),ce&&(ue|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ye.dispose(),ot.dispose(),Pe.dispose(),A.dispose(),ne.dispose(),pe.dispose(),wt.dispose(),W.dispose(),je.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",hi),fe.removeEventListener("sessionend",Un),di.stop()};function xe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const R=Je.autoReset,X=De.enabled,ce=De.autoUpdate,ue=De.needsUpdate,Y=De.type;Ue(),Je.autoReset=R,De.enabled=X,De.autoUpdate=ce,De.needsUpdate=ue,De.type=Y}function Oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){const X=R.target;X.removeEventListener("dispose",gt),Vt(X)}function Vt(R){Kt(R),Pe.remove(R)}function Kt(R){const X=Pe.get(R).programs;X!==void 0&&(X.forEach(function(ce){je.releaseProgram(ce)}),R.isShaderMaterial&&je.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ce,ue,Y,Re){X===null&&(X=rt);const Ae=Y.isMesh&&Y.matrixWorld.determinant()<0,qe=Qr(R,X,ce,ue,Y);K.setMaterial(ue,Ae);let Xe=ce.index,ht=1;if(ue.wireframe===!0){if(Xe=_e.getWireframeAttribute(ce),Xe===void 0)return;ht=2}const dt=ce.drawRange,Qe=ce.attributes.position;let Ve=dt.start*ht,We=(dt.start+dt.count)*ht;Re!==null&&(Ve=Math.max(Ve,Re.start*ht),We=Math.min(We,(Re.start+Re.count)*ht)),Xe!==null?(Ve=Math.max(Ve,0),We=Math.min(We,Xe.count)):Qe!=null&&(Ve=Math.max(Ve,0),We=Math.min(We,Qe.count));const et=We-Ve;if(et<0||et===1/0)return;wt.setup(Y,ue,qe,ce,Xe);let st,lt=be;if(Xe!==null&&(st=ee.get(Xe),lt=pt,lt.setIndex(st)),Y.isMesh)ue.wireframe===!0?(K.setLineWidth(ue.wireframeLinewidth*It()),lt.setMode(q.LINES)):lt.setMode(q.TRIANGLES);else if(Y.isLine){let Ke=ue.linewidth;Ke===void 0&&(Ke=1),K.setLineWidth(Ke*It()),Y.isLineSegments?lt.setMode(q.LINES):Y.isLineLoop?lt.setMode(q.LINE_LOOP):lt.setMode(q.LINE_STRIP)}else Y.isPoints?lt.setMode(q.POINTS):Y.isSprite&&lt.setMode(q.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)lt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ke=Y._multiDrawStarts,Ht=Y._multiDrawCounts,Pt=Y._multiDrawCount,ln=Xe?ee.get(Xe).bytesPerElement:1,Xn=Pe.get(ue).currentProgram.getUniforms();for(let vt=0;vt<Pt;vt++)Xn.setValue(q,"_gl_DrawID",vt),lt.render(Ke[vt]/ln,Ht[vt])}else if(Y.isInstancedMesh)lt.renderInstances(Ve,et,Y.count);else if(ce.isInstancedBufferGeometry){const Ke=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ht=Math.min(ce.instanceCount,Ke);lt.renderInstances(Ve,et,Ht)}else lt.render(Ve,et)};function Rt(R,X,ce){R.transparent===!0&&R.side===li&&R.forceSinglePass===!1?(R.side=Hn,R.needsUpdate=!0,xr(R,X,ce),R.side=Bi,R.needsUpdate=!0,xr(R,X,ce),R.side=li):xr(R,X,ce)}this.compile=function(R,X,ce=null){ce===null&&(ce=R),x=ot.get(ce),x.init(X),C.push(x),ce.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),R!==ce&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights();const ue=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Re=Y.material;if(Re)if(Array.isArray(Re))for(let Ae=0;Ae<Re.length;Ae++){const qe=Re[Ae];Rt(qe,ce,Y),ue.add(qe)}else Rt(Re,ce,Y),ue.add(Re)}),C.pop(),x=null,ue},this.compileAsync=function(R,X,ce=null){const ue=this.compile(R,X,ce);return new Promise(Y=>{function Re(){if(ue.forEach(function(Ae){Pe.get(Ae).currentProgram.isReady()&&ue.delete(Ae)}),ue.size===0){Y(R);return}setTimeout(Re,10)}yt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let on=null;function an(R){on&&on(R)}function hi(){di.stop()}function Un(){di.start()}const di=new ov;di.setAnimationLoop(an),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(R){on=R,fe.setAnimationLoop(R),R===null?di.stop():di.start()},fe.addEventListener("sessionstart",hi),fe.addEventListener("sessionend",Un),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(X),X=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,X,G),x=ot.get(R,C.length),x.init(X),C.push(x),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(Te),de=this.localClippingEnabled,me=Se.init(this.clippingPlanes,de),S=ye.get(R,P.length),S.init(),P.push(S),fe.enabled===!0&&fe.isPresenting===!0){const Re=w.xr.getDepthSensingMesh();Re!==null&&jn(Re,X,-1/0,w.sortObjects)}jn(R,X,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(J,Z),ft=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ft&&it.addToRenderList(S,R),this.info.render.frame++,me===!0&&Se.beginShadows();const ce=x.state.shadowsArray;De.render(ce,R,X),me===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=S.opaque,Y=S.transmissive;if(x.setupLights(),X.isArrayCamera){const Re=X.cameras;if(Y.length>0)for(let Ae=0,qe=Re.length;Ae<qe;Ae++){const Xe=Re[Ae];zi(ue,Y,R,Xe)}ft&&it.render(R);for(let Ae=0,qe=Re.length;Ae<qe;Ae++){const Xe=Re[Ae];Ti(S,R,Xe,Xe.viewport)}}else Y.length>0&&zi(ue,Y,R,X),ft&&it.render(R),Ti(S,R,X);G!==null&&(I.updateMultisampleRenderTarget(G),I.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(w,R,X),wt.resetDefaultState(),L=-1,b=null,C.pop(),C.length>0?(x=C[C.length-1],me===!0&&Se.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function jn(R,X,ce,ue){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ce=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){ue&&Fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);const Ae=pe.update(R),qe=R.material;qe.visible&&S.push(R,Ae,qe,ce,Fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const Ae=pe.update(R),qe=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Fe.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Fe.copy(Ae.boundingSphere.center)),Fe.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(qe)){const Xe=Ae.groups;for(let ht=0,dt=Xe.length;ht<dt;ht++){const Qe=Xe[ht],Ve=qe[Qe.materialIndex];Ve&&Ve.visible&&S.push(R,Ae,Ve,ce,Fe.z,Qe)}}else qe.visible&&S.push(R,Ae,qe,ce,Fe.z,null)}}const Re=R.children;for(let Ae=0,qe=Re.length;Ae<qe;Ae++)jn(Re[Ae],X,ce,ue)}function Ti(R,X,ce,ue){const Y=R.opaque,Re=R.transmissive,Ae=R.transparent;x.setupLightsView(ce),me===!0&&Se.setGlobalState(w.clippingPlanes,ce),ue&&K.viewport(z.copy(ue)),Y.length>0&&wi(Y,X,ce),Re.length>0&&wi(Re,X,ce),Ae.length>0&&wi(Ae,X,ce),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function zi(R,X,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ue.id]===void 0&&(x.state.transmissionRenderTarget[ue.id]=new ws(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?Ua:gr,minFilter:fr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Re=x.state.transmissionRenderTarget[ue.id],Ae=ue.viewport||z;Re.setSize(Ae.z,Ae.w);const qe=w.getRenderTarget();w.setRenderTarget(Re),w.getClearColor(ge),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),ft&&it.render(ce);const Xe=w.toneMapping;w.toneMapping=Zr;const ht=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),x.setupLightsView(ue),me===!0&&Se.setGlobalState(w.clippingPlanes,ue),wi(R,ce,ue),I.updateMultisampleRenderTarget(Re),I.updateRenderTargetMipmap(Re),yt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Qe=0,Ve=X.length;Qe<Ve;Qe++){const We=X[Qe],et=We.object,st=We.geometry,lt=We.material,Ke=We.group;if(lt.side===li&&et.layers.test(ue.layers)){const Ht=lt.side;lt.side=Hn,lt.needsUpdate=!0,bs(et,ce,ue,st,lt,Ke),lt.side=Ht,lt.needsUpdate=!0,dt=!0}}dt===!0&&(I.updateMultisampleRenderTarget(Re),I.updateRenderTargetMipmap(Re))}w.setRenderTarget(qe),w.setClearColor(ge,re),ht!==void 0&&(ue.viewport=ht),w.toneMapping=Xe}function wi(R,X,ce){const ue=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Re=R.length;Y<Re;Y++){const Ae=R[Y],qe=Ae.object,Xe=Ae.geometry,ht=ue===null?Ae.material:ue,dt=Ae.group;qe.layers.test(ce.layers)&&bs(qe,X,ce,Xe,ht,dt)}}function bs(R,X,ce,ue,Y,Re){R.onBeforeRender(w,X,ce,ue,Y,Re),R.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(w,X,ce,ue,R,Re),Y.transparent===!0&&Y.side===li&&Y.forceSinglePass===!1?(Y.side=Hn,Y.needsUpdate=!0,w.renderBufferDirect(ce,X,ue,Y,R,Re),Y.side=Bi,Y.needsUpdate=!0,w.renderBufferDirect(ce,X,ue,Y,R,Re),Y.side=li):w.renderBufferDirect(ce,X,ue,Y,R,Re),R.onAfterRender(w,X,ce,ue,Y,Re)}function xr(R,X,ce){X.isScene!==!0&&(X=rt);const ue=Pe.get(R),Y=x.state.lights,Re=x.state.shadowsArray,Ae=Y.state.version,qe=je.getParameters(R,Y.state,Re,X,ce),Xe=je.getProgramCacheKey(qe);let ht=ue.programs;ue.environment=R.isMeshStandardMaterial?X.environment:null,ue.fog=X.fog,ue.envMap=(R.isMeshStandardMaterial?ne:A).get(R.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,ht===void 0&&(R.addEventListener("dispose",gt),ht=new Map,ue.programs=ht);let dt=ht.get(Xe);if(dt!==void 0){if(ue.currentProgram===dt&&ue.lightsStateVersion===Ae)return On(R,qe),dt}else qe.uniforms=je.getUniforms(R),R.onBeforeCompile(qe,w),dt=je.acquireProgram(qe,Xe),ht.set(Xe,dt),ue.uniforms=qe.uniforms;const Qe=ue.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=Se.uniform),On(R,qe),ue.needsLights=Rs(R),ue.lightsStateVersion=Ae,ue.needsLights&&(Qe.ambientLightColor.value=Y.state.ambient,Qe.lightProbe.value=Y.state.probe,Qe.directionalLights.value=Y.state.directional,Qe.directionalLightShadows.value=Y.state.directionalShadow,Qe.spotLights.value=Y.state.spot,Qe.spotLightShadows.value=Y.state.spotShadow,Qe.rectAreaLights.value=Y.state.rectArea,Qe.ltc_1.value=Y.state.rectAreaLTC1,Qe.ltc_2.value=Y.state.rectAreaLTC2,Qe.pointLights.value=Y.state.point,Qe.pointLightShadows.value=Y.state.pointShadow,Qe.hemisphereLights.value=Y.state.hemi,Qe.directionalShadowMap.value=Y.state.directionalShadowMap,Qe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Qe.spotShadowMap.value=Y.state.spotShadowMap,Qe.spotLightMatrix.value=Y.state.spotLightMatrix,Qe.spotLightMap.value=Y.state.spotLightMap,Qe.pointShadowMap.value=Y.state.pointShadowMap,Qe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ue.currentProgram=dt,ue.uniformsList=null,dt}function Jr(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Sc.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function On(R,X){const ce=Pe.get(R);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function Qr(R,X,ce,ue,Y){X.isScene!==!0&&(X=rt),I.resetTextureUnits();const Re=X.fog,Ae=ue.isMeshStandardMaterial?X.environment:null,qe=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Wn,Xe=(ue.isMeshStandardMaterial?ne:A).get(ue.envMap||Ae),ht=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,dt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Qe=!!ce.morphAttributes.position,Ve=!!ce.morphAttributes.normal,We=!!ce.morphAttributes.color;let et=Zr;ue.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(et=w.toneMapping);const st=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,lt=st!==void 0?st.length:0,Ke=Pe.get(ue),Ht=x.state.lights;if(me===!0&&(de===!0||R!==b)){const Ut=R===b&&ue.id===L;Se.setState(ue,R,Ut)}let Pt=!1;ue.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Ht.state.version||Ke.outputColorSpace!==qe||Y.isBatchedMesh&&Ke.batching===!1||!Y.isBatchedMesh&&Ke.batching===!0||Y.isBatchedMesh&&Ke.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ke.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ke.instancing===!1||!Y.isInstancedMesh&&Ke.instancing===!0||Y.isSkinnedMesh&&Ke.skinning===!1||!Y.isSkinnedMesh&&Ke.skinning===!0||Y.isInstancedMesh&&Ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ke.instancingMorph===!1&&Y.morphTexture!==null||Ke.envMap!==Xe||ue.fog===!0&&Ke.fog!==Re||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Se.numPlanes||Ke.numIntersection!==Se.numIntersection)||Ke.vertexAlphas!==ht||Ke.vertexTangents!==dt||Ke.morphTargets!==Qe||Ke.morphNormals!==Ve||Ke.morphColors!==We||Ke.toneMapping!==et||Ke.morphTargetsCount!==lt)&&(Pt=!0):(Pt=!0,Ke.__version=ue.version);let ln=Ke.currentProgram;Pt===!0&&(ln=xr(ue,X,Y));let Xn=!1,vt=!1,Wt=!1;const _t=ln.getUniforms(),$t=Ke.uniforms;if(K.useProgram(ln.program)&&(Xn=!0,vt=!0,Wt=!0),ue.id!==L&&(L=ue.id,vt=!0),Xn||b!==R){K.buffers.depth.getReversed()?(ve.copy(R.projectionMatrix),Oy(ve),Fy(ve),_t.setValue(q,"projectionMatrix",ve)):_t.setValue(q,"projectionMatrix",R.projectionMatrix),_t.setValue(q,"viewMatrix",R.matrixWorldInverse);const Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(q,Ne.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&_t.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&_t.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,vt=!0,Wt=!0)}if(Y.isSkinnedMesh){_t.setOptional(q,Y,"bindMatrix"),_t.setOptional(q,Y,"bindMatrixInverse");const Ut=Y.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(q,"boneTexture",Ut.boneTexture,I))}Y.isBatchedMesh&&(_t.setOptional(q,Y,"batchingTexture"),_t.setValue(q,"batchingTexture",Y._matricesTexture,I),_t.setOptional(q,Y,"batchingIdTexture"),_t.setValue(q,"batchingIdTexture",Y._indirectTexture,I),_t.setOptional(q,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_t.setValue(q,"batchingColorTexture",Y._colorsTexture,I));const wn=ce.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ge.update(Y,ce,ln),(vt||Ke.receiveShadow!==Y.receiveShadow)&&(Ke.receiveShadow=Y.receiveShadow,_t.setValue(q,"receiveShadow",Y.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&($t.envMap.value=Xe,$t.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&X.environment!==null&&($t.envMapIntensity.value=X.environmentIntensity),vt&&(_t.setValue(q,"toneMappingExposure",w.toneMappingExposure),Ke.needsLights&&es($t,Wt),Re&&ue.fog===!0&&Ce.refreshFogUniforms($t,Re),Ce.refreshMaterialUniforms($t,ue,B,se,x.state.transmissionRenderTarget[R.id]),Sc.upload(q,Jr(Ke),$t,I)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Sc.upload(q,Jr(Ke),$t,I),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&_t.setValue(q,"center",Y.center),_t.setValue(q,"modelViewMatrix",Y.modelViewMatrix),_t.setValue(q,"normalMatrix",Y.normalMatrix),_t.setValue(q,"modelMatrix",Y.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const Ut=ue.uniformsGroups;for(let Yt=0,An=Ut.length;Yt<An;Yt++){const Cs=Ut[Yt];W.update(Cs,ln),W.bind(Cs,ln)}}return ln}function es(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Rs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,X,ce){Pe.get(R.texture).__webglTexture=X,Pe.get(R.depthTexture).__webglTexture=ce;const ue=Pe.get(R);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=ce===void 0,ue.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){const ce=Pe.get(R);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ce=0){G=R,N=X,U=ce;let ue=!0,Y=null,Re=!1,Ae=!1;if(R){const Xe=Pe.get(R);if(Xe.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(q.FRAMEBUFFER,null),ue=!1;else if(Xe.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Xe.__hasExternalTextures)I.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Qe=R.depthTexture;if(Xe.__boundDepthTexture!==Qe){if(Qe!==null&&Pe.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const ht=R.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ae=!0);const dt=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(dt[X])?Y=dt[X][ce]:Y=dt[X],Re=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?Y=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(dt)?Y=dt[ce]:Y=dt,z.copy(R.viewport),le.copy(R.scissor),ie=R.scissorTest}else z.copy(F).multiplyScalar(B).floor(),le.copy(oe).multiplyScalar(B).floor(),ie=Ie;if(K.bindFramebuffer(q.FRAMEBUFFER,Y)&&ue&&K.drawBuffers(R,Y),K.viewport(z),K.scissor(le),K.setScissorTest(ie),Re){const Xe=Pe.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Xe.__webglTexture,ce)}else if(Ae){const Xe=Pe.get(R.texture),ht=X||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Xe.__webglTexture,ce||0,ht)}L=-1},this.readRenderTargetPixels=function(R,X,ce,ue,Y,Re,Ae){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(qe=qe[Ae]),qe){K.bindFramebuffer(q.FRAMEBUFFER,qe);try{const Xe=R.texture,ht=Xe.format,dt=Xe.type;if(!Et.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-ue&&ce>=0&&ce<=R.height-Y&&q.readPixels(X,ce,ue,Y,at.convert(ht),at.convert(dt),Re)}finally{const Xe=G!==null?Pe.get(G).__webglFramebuffer:null;K.bindFramebuffer(q.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,X,ce,ue,Y,Re,Ae){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(qe=qe[Ae]),qe){const Xe=R.texture,ht=Xe.format,dt=Xe.type;if(!Et.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=R.width-ue&&ce>=0&&ce<=R.height-Y){K.bindFramebuffer(q.FRAMEBUFFER,qe);const Qe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Qe),q.bufferData(q.PIXEL_PACK_BUFFER,Re.byteLength,q.STREAM_READ),q.readPixels(X,ce,ue,Y,at.convert(ht),at.convert(dt),0);const Ve=G!==null?Pe.get(G).__webglFramebuffer:null;K.bindFramebuffer(q.FRAMEBUFFER,Ve);const We=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Uy(q,We,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Qe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Re),q.deleteBuffer(Qe),q.deleteSync(We),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,X=null,ce=0){R.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1]);const ue=Math.pow(2,-ce),Y=Math.floor(R.image.width*ue),Re=Math.floor(R.image.height*ue),Ae=X!==null?X.x:0,qe=X!==null?X.y:0;I.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,ce,0,0,Ae,qe,Y,Re),K.unbindTexture()},this.copyTextureToTexture=function(R,X,ce=null,ue=null,Y=0){R.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,R=arguments[1],X=arguments[2],Y=arguments[3]||0,ce=null);let Re,Ae,qe,Xe,ht,dt,Qe,Ve,We;const et=R.isCompressedTexture?R.mipmaps[Y]:R.image;ce!==null?(Re=ce.max.x-ce.min.x,Ae=ce.max.y-ce.min.y,qe=ce.isBox3?ce.max.z-ce.min.z:1,Xe=ce.min.x,ht=ce.min.y,dt=ce.isBox3?ce.min.z:0):(Re=et.width,Ae=et.height,qe=et.depth||1,Xe=0,ht=0,dt=0),ue!==null?(Qe=ue.x,Ve=ue.y,We=ue.z):(Qe=0,Ve=0,We=0);const st=at.convert(X.format),lt=at.convert(X.type);let Ke;X.isData3DTexture?(I.setTexture3D(X,0),Ke=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Ke=q.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Ke=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const Ht=q.getParameter(q.UNPACK_ROW_LENGTH),Pt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),ln=q.getParameter(q.UNPACK_SKIP_PIXELS),Xn=q.getParameter(q.UNPACK_SKIP_ROWS),vt=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,et.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,et.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Xe),q.pixelStorei(q.UNPACK_SKIP_ROWS,ht),q.pixelStorei(q.UNPACK_SKIP_IMAGES,dt);const Wt=R.isDataArrayTexture||R.isData3DTexture,_t=X.isDataArrayTexture||X.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const $t=Pe.get(R),wn=Pe.get(X),Ut=Pe.get($t.__renderTarget),Yt=Pe.get(wn.__renderTarget);K.bindFramebuffer(q.READ_FRAMEBUFFER,Ut.__webglFramebuffer),K.bindFramebuffer(q.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let An=0;An<qe;An++)Wt&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.get(R).__webglTexture,Y,dt+An),R.isDepthTexture?(_t&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.get(X).__webglTexture,Y,We+An),q.blitFramebuffer(Xe,ht,Re,Ae,Qe,Ve,Re,Ae,q.DEPTH_BUFFER_BIT,q.NEAREST)):_t?q.copyTexSubImage3D(Ke,Y,Qe,Ve,We+An,Xe,ht,Re,Ae):q.copyTexSubImage2D(Ke,Y,Qe,Ve,We+An,Xe,ht,Re,Ae);K.bindFramebuffer(q.READ_FRAMEBUFFER,null),K.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else _t?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Ke,Y,Qe,Ve,We,Re,Ae,qe,st,lt,et.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Ke,Y,Qe,Ve,We,Re,Ae,qe,st,et.data):q.texSubImage3D(Ke,Y,Qe,Ve,We,Re,Ae,qe,st,lt,et):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Y,Qe,Ve,Re,Ae,st,lt,et.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Y,Qe,Ve,et.width,et.height,st,et.data):q.texSubImage2D(q.TEXTURE_2D,Y,Qe,Ve,Re,Ae,st,lt,et);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ht),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ln),q.pixelStorei(q.UNPACK_SKIP_ROWS,Xn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,vt),Y===0&&X.generateMipmaps&&q.generateMipmap(Ke),K.unbindTexture()},this.copyTextureToTexture3D=function(R,X,ce=null,ue=null,Y=0){return R.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,ue=arguments[1]||null,R=arguments[2],X=arguments[3],Y=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,ce,ue,Y)},this.initRenderTarget=function(R){Pe.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){N=0,U=0,G=null,K.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class YT extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hd,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new k;class lf{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),a=Ft(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new lf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Jg=new k,Qg=new Nt,e0=new Nt,KT=new k,t0=new St,oc=new k,Gh=new qi,n0=new St,Wh=new Oa;class $T extends Qt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eg,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vr),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(s),e.ray.intersectsSphere(Gh)!==!1&&(n0.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(n0),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Nt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sy?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;Qg.fromBufferAttribute(s.attributes.skinIndex,e),e0.fromBufferAttribute(s.attributes.skinWeight,e),Jg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const c=e0.getComponent(a);if(c!==0){const u=Qg.getComponent(a);t0.multiplyMatrices(i.bones[u].matrixWorld,i.boneInverses[u]),t.addScaledVector(KT.copy(Jg).applyMatrix4(t0),c)}}return t.applyMatrix4(this.bindMatrixInverse)}}class dv extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}}class fv extends yn{constructor(e=null,t=1,i=1,s,a,c,u,d,f=Gn,p=Gn,m,v){super(null,c,u,d,f,p,s,a,m,v),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const i0=new St,ZT=new St;class cf{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new St;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,c=e.length;a<c;a++){const u=e[a]?e[a].matrixWorld:ZT;i0.multiplyMatrices(u,t[a]),i0.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new fv(t,e,e,Mi,Fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let c=t[a];c===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),c=new dv),this.bones.push(c),this.boneInverses.push(new St().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const c=t[s];e.bones.push(c.uuid);const u=i[s];e.boneInverses.push(u.toArray())}return e}}class Wd extends Dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const po=new St,r0=new St,ac=[],s0=new vr,JT=new St,_a=new Qt,xa=new qi;class QT extends Qt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,JT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,po),s0.copy(e.boundingBox).applyMatrix4(po),this.boundingBox.union(s0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,po),xa.copy(e.boundingSphere).applyMatrix4(po),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,c=e*a+1;for(let u=0;u<i.length;u++)i[u]=s[c+u]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,po),r0.multiplyMatrices(i,po),_a.matrixWorld=r0,_a.raycast(e,ac);for(let c=0,u=ac.length;c<u;c++){const d=ac[c];d.instanceId=a,d.object=this,t.push(d)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fv(new Float32Array(s*this.count),s,this.count,Qd,Fi));const a=this.morphTexture.source.data.data;let c=0;for(let f=0;f<i.length;f++)c+=i[f];const u=this.geometry.morphTargetsRelative?1:1-c,d=s*e;a[d]=u,a.set(i,d+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class pv extends Xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tc=new k,wc=new k,o0=new St,ya=new Oa,lc=new qi,jh=new k,a0=new k;class uf extends en{constructor(e=new ei,t=new pv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Tc.fromBufferAttribute(t,s-1),wc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Tc.distanceTo(wc);e.setAttribute("lineDistance",new Sn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(s),lc.radius+=a,e.ray.intersectsSphere(lc)===!1)return;o0.copy(s).invert(),ya.copy(e.ray).applyMatrix4(o0);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=this.isLineSegments?2:1,p=i.index,v=i.attributes.position;if(p!==null){const _=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=_,S=M-1;E<S;E+=f){const x=p.getX(E),P=p.getX(E+1),C=cc(this,e,ya,d,x,P);C&&t.push(C)}if(this.isLineLoop){const E=p.getX(M-1),S=p.getX(_),x=cc(this,e,ya,d,E,S);x&&t.push(x)}}else{const _=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let E=_,S=M-1;E<S;E+=f){const x=cc(this,e,ya,d,E,E+1);x&&t.push(x)}if(this.isLineLoop){const E=cc(this,e,ya,d,M-1,_);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function cc(o,e,t,i,s,a){const c=o.geometry.attributes.position;if(Tc.fromBufferAttribute(c,s),wc.fromBufferAttribute(c,a),t.distanceSqToSegment(Tc,wc,jh,a0)>i)return;jh.applyMatrix4(o.matrixWorld);const d=e.ray.origin.distanceTo(jh);if(!(d<e.near||d>e.far))return{distance:d,point:a0.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}const l0=new k,c0=new k;class ew extends uf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)l0.fromBufferAttribute(t,s),c0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+l0.distanceTo(c0);e.setAttribute("lineDistance",new Sn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tw extends uf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class hf extends Xi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u0=new St,jd=new Oa,uc=new qi,hc=new k;class mv extends en{constructor(e=new ei,t=new hf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(s),uc.radius+=a,e.ray.intersectsSphere(uc)===!1)return;u0.copy(s).invert(),jd.copy(e.ray).applyMatrix4(u0);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=i.index,m=i.attributes.position;if(f!==null){const v=Math.max(0,c.start),_=Math.min(f.count,c.start+c.count);for(let M=v,E=_;M<E;M++){const S=f.getX(M);hc.fromBufferAttribute(m,S),h0(hc,S,d,s,e,t,this)}}else{const v=Math.max(0,c.start),_=Math.min(m.count,c.start+c.count);for(let M=v,E=_;M<E;M++)hc.fromBufferAttribute(m,M),h0(hc,M,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function h0(o,e,t,i,s,a,c){const u=jd.distanceSqToPoint(o);if(u<t){const d=new k;jd.closestPointToPoint(o,d),d.applyMatrix4(i);const f=s.ray.origin.distanceTo(d);if(f<s.near||f>s.far)return;a.push({distance:f,distanceToRay:Math.sqrt(u),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class _r{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let c=1;c<=e;c++)i=this.getPoint(c/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const a=i.length;let c;t?c=t:c=e*i[a-1];let u=0,d=a-1,f;for(;u<=d;)if(s=Math.floor(u+(d-u)/2),f=i[s]-c,f<0)u=s+1;else if(f>0)d=s-1;else{d=s;break}if(s=d,i[s]===c)return s/(a-1);const p=i[s],v=i[s+1]-p,_=(c-p)/v;return(s+_)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const c=this.getPoint(s),u=this.getPoint(a),d=t||(c.isVector2?new Ze:new k);return d.copy(u).sub(c).normalize(),d}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new k,s=[],a=[],c=[],u=new k,d=new St;for(let _=0;_<=e;_++){const M=_/e;s[_]=this.getTangentAt(M,new k)}a[0]=new k,c[0]=new k;let f=Number.MAX_VALUE;const p=Math.abs(s[0].x),m=Math.abs(s[0].y),v=Math.abs(s[0].z);p<=f&&(f=p,i.set(1,0,0)),m<=f&&(f=m,i.set(0,1,0)),v<=f&&i.set(0,0,1),u.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],u),c[0].crossVectors(s[0],a[0]);for(let _=1;_<=e;_++){if(a[_]=a[_-1].clone(),c[_]=c[_-1].clone(),u.crossVectors(s[_-1],s[_]),u.length()>Number.EPSILON){u.normalize();const M=Math.acos(dn(s[_-1].dot(s[_]),-1,1));a[_].applyMatrix4(d.makeRotationAxis(u,M))}c[_].crossVectors(s[_],a[_])}if(t===!0){let _=Math.acos(dn(a[0].dot(a[e]),-1,1));_/=e,s[0].dot(u.crossVectors(a[0],a[e]))>0&&(_=-_);for(let M=1;M<=e;M++)a[M].applyMatrix4(d.makeRotationAxis(s[M],_*M)),c[M].crossVectors(s[M],a[M])}return{tangents:s,normals:a,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gv extends _r{constructor(e=0,t=0,i=1,s=1,a=0,c=Math.PI*2,u=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=c,this.aClockwise=u,this.aRotation=d}getPoint(e,t=new Ze){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const c=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(c?a=0:a=s),this.aClockwise===!0&&!c&&(a===s?a=-s:a=a-s);const u=this.aStartAngle+e*a;let d=this.aX+this.xRadius*Math.cos(u),f=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),v=d-this.aX,_=f-this.aY;d=v*p-_*m+this.aX,f=v*m+_*p+this.aY}return i.set(d,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nw extends gv{constructor(e,t,i,s,a,c){super(e,t,i,i,s,a,c),this.isArcCurve=!0,this.type="ArcCurve"}}function df(){let o=0,e=0,t=0,i=0;function s(a,c,u,d){o=a,e=u,t=-3*a+3*c-2*u-d,i=2*a-2*c+u+d}return{initCatmullRom:function(a,c,u,d,f){s(c,u,f*(u-a),f*(d-c))},initNonuniformCatmullRom:function(a,c,u,d,f,p,m){let v=(c-a)/f-(u-a)/(f+p)+(u-c)/p,_=(u-c)/p-(d-c)/(p+m)+(d-u)/m;v*=p,_*=p,s(c,u,v,_)},calc:function(a){const c=a*a,u=c*a;return o+e*a+t*c+i*u}}}const dc=new k,Xh=new df,Yh=new df,qh=new df;class vv extends _r{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){const i=t,s=this.points,a=s.length,c=(a-(this.closed?0:1))*e;let u=Math.floor(c),d=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/a)+1)*a:d===0&&u===a-1&&(u=a-2,d=1);let f,p;this.closed||u>0?f=s[(u-1)%a]:(dc.subVectors(s[0],s[1]).add(s[0]),f=dc);const m=s[u%a],v=s[(u+1)%a];if(this.closed||u+2<a?p=s[(u+2)%a]:(dc.subVectors(s[a-1],s[a-2]).add(s[a-1]),p=dc),this.curveType==="centripetal"||this.curveType==="chordal"){const _=this.curveType==="chordal"?.5:.25;let M=Math.pow(f.distanceToSquared(m),_),E=Math.pow(m.distanceToSquared(v),_),S=Math.pow(v.distanceToSquared(p),_);E<1e-4&&(E=1),M<1e-4&&(M=E),S<1e-4&&(S=E),Xh.initNonuniformCatmullRom(f.x,m.x,v.x,p.x,M,E,S),Yh.initNonuniformCatmullRom(f.y,m.y,v.y,p.y,M,E,S),qh.initNonuniformCatmullRom(f.z,m.z,v.z,p.z,M,E,S)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(f.x,m.x,v.x,p.x,this.tension),Yh.initCatmullRom(f.y,m.y,v.y,p.y,this.tension),qh.initCatmullRom(f.z,m.z,v.z,p.z,this.tension));return i.set(Xh.calc(d),Yh.calc(d),qh.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function d0(o,e,t,i,s){const a=(i-e)*.5,c=(s-t)*.5,u=o*o,d=o*u;return(2*t-2*i+a+c)*d+(-3*t+3*i-2*a-c)*u+a*o+t}function iw(o,e){const t=1-o;return t*t*e}function rw(o,e){return 2*(1-o)*o*e}function sw(o,e){return o*o*e}function Ra(o,e,t,i){return iw(o,e)+rw(o,t)+sw(o,i)}function ow(o,e){const t=1-o;return t*t*t*e}function aw(o,e){const t=1-o;return 3*t*t*o*e}function lw(o,e){return 3*(1-o)*o*o*e}function cw(o,e){return o*o*o*e}function Ca(o,e,t,i,s){return ow(o,e)+aw(o,t)+lw(o,i)+cw(o,s)}class uw extends _r{constructor(e=new Ze,t=new Ze,i=new Ze,s=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ze){const i=t,s=this.v0,a=this.v1,c=this.v2,u=this.v3;return i.set(Ca(e,s.x,a.x,c.x,u.x),Ca(e,s.y,a.y,c.y,u.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hw extends _r{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){const i=t,s=this.v0,a=this.v1,c=this.v2,u=this.v3;return i.set(Ca(e,s.x,a.x,c.x,u.x),Ca(e,s.y,a.y,c.y,u.y),Ca(e,s.z,a.z,c.z,u.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dw extends _r{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fw extends _r{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pw extends _r{constructor(e=new Ze,t=new Ze,i=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ze){const i=t,s=this.v0,a=this.v1,c=this.v2;return i.set(Ra(e,s.x,a.x,c.x),Ra(e,s.y,a.y,c.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _v extends _r{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){const i=t,s=this.v0,a=this.v1,c=this.v2;return i.set(Ra(e,s.x,a.x,c.x),Ra(e,s.y,a.y,c.y),Ra(e,s.z,a.z,c.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mw extends _r{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){const i=t,s=this.points,a=(s.length-1)*e,c=Math.floor(a),u=a-c,d=s[c===0?c:c-1],f=s[c],p=s[c>s.length-2?s.length-1:c+1],m=s[c>s.length-3?s.length-1:c+2];return i.set(d0(u,d.x,f.x,p.x,m.x),d0(u,d.y,f.y,p.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Ze().fromArray(s))}return this}}var gw=Object.freeze({__proto__:null,ArcCurve:nw,CatmullRomCurve3:vv,CubicBezierCurve:uw,CubicBezierCurve3:hw,EllipseCurve:gv,LineCurve:dw,LineCurve3:fw,QuadraticBezierCurve:pw,QuadraticBezierCurve3:_v,SplineCurve:mw});class Ac extends ei{constructor(e=.5,t=1,i=32,s=1,a=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);const u=[],d=[],f=[],p=[];let m=e;const v=(t-e)/s,_=new k,M=new Ze;for(let E=0;E<=s;E++){for(let S=0;S<=i;S++){const x=a+S/i*c;_.x=m*Math.cos(x),_.y=m*Math.sin(x),d.push(_.x,_.y,_.z),f.push(0,0,1),M.x=(_.x/t+1)/2,M.y=(_.y/t+1)/2,p.push(M.x,M.y)}m+=v}for(let E=0;E<s;E++){const S=E*(i+1);for(let x=0;x<i;x++){const P=x+S,C=P,w=P+i+1,H=P+i+2,N=P+1;u.push(C,w,N),u.push(w,H,N)}}this.setIndex(u),this.setAttribute("position",new Sn(d,3)),this.setAttribute("normal",new Sn(f,3)),this.setAttribute("uv",new Sn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bc extends ei{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const d=Math.min(c+u,Math.PI);let f=0;const p=[],m=new k,v=new k,_=[],M=[],E=[],S=[];for(let x=0;x<=i;x++){const P=[],C=x/i;let w=0;x===0&&c===0?w=.5/t:x===i&&d===Math.PI&&(w=-.5/t);for(let H=0;H<=t;H++){const N=H/t;m.x=-e*Math.cos(s+N*a)*Math.sin(c+C*u),m.y=e*Math.cos(c+C*u),m.z=e*Math.sin(s+N*a)*Math.sin(c+C*u),M.push(m.x,m.y,m.z),v.copy(m).normalize(),E.push(v.x,v.y,v.z),S.push(N+w,1-C),P.push(f++)}p.push(P)}for(let x=0;x<i;x++)for(let P=0;P<t;P++){const C=p[x][P+1],w=p[x][P],H=p[x+1][P],N=p[x+1][P+1];(x!==0||c>0)&&_.push(C,w,N),(x!==i-1||d<Math.PI)&&_.push(w,H,N)}this.setIndex(_),this.setAttribute("position",new Sn(M,3)),this.setAttribute("normal",new Sn(E,3)),this.setAttribute("uv",new Sn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rc extends ei{constructor(e=new _v(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const c=e.computeFrenetFrames(t,a);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const u=new k,d=new k,f=new Ze;let p=new k;const m=[],v=[],_=[],M=[];E(),this.setIndex(M),this.setAttribute("position",new Sn(m,3)),this.setAttribute("normal",new Sn(v,3)),this.setAttribute("uv",new Sn(_,2));function E(){for(let C=0;C<t;C++)S(C);S(a===!1?t:0),P(),x()}function S(C){p=e.getPointAt(C/t,p);const w=c.normals[C],H=c.binormals[C];for(let N=0;N<=s;N++){const U=N/s*Math.PI*2,G=Math.sin(U),L=-Math.cos(U);d.x=L*w.x+G*H.x,d.y=L*w.y+G*H.y,d.z=L*w.z+G*H.z,d.normalize(),v.push(d.x,d.y,d.z),u.x=p.x+i*d.x,u.y=p.y+i*d.y,u.z=p.z+i*d.z,m.push(u.x,u.y,u.z)}}function x(){for(let C=1;C<=t;C++)for(let w=1;w<=s;w++){const H=(s+1)*(C-1)+(w-1),N=(s+1)*C+(w-1),U=(s+1)*C+w,G=(s+1)*(C-1)+w;M.push(H,N,G),M.push(N,U,G)}}function P(){for(let C=0;C<=t;C++)for(let w=0;w<=s;w++)f.x=C/t,f.y=w/s,_.push(f.x,f.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Rc(new gw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ff extends Xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Y0,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ki extends ff{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function fc(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function vw(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function _w(o){function e(s,a){return o[s]-o[a]}const t=o.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function f0(o,e,t){const i=o.length,s=new o.constructor(i);for(let a=0,c=0;c!==i;++a){const u=t[a]*e;for(let d=0;d!==e;++d)s[c++]=o[u+d]}return s}function xv(o,e,t,i){let s=1,a=o[0];for(;a!==void 0&&a[i]===void 0;)a=o[s++];if(a===void 0)return;let c=a[i];if(c!==void 0)if(Array.isArray(c))do c=a[i],c!==void 0&&(e.push(a.time),t.push.apply(t,c)),a=o[s++];while(a!==void 0);else if(c.toArray!==void 0)do c=a[i],c!==void 0&&(e.push(a.time),c.toArray(t,t.length)),a=o[s++];while(a!==void 0);else do c=a[i],c!==void 0&&(e.push(a.time),t.push(c)),a=o[s++];while(a!==void 0)}class ka{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];e:{t:{let c;n:{i:if(!(e<s)){for(let u=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(a=s,s=t[++i],e<s)break t}c=t.length;break n}if(!(e>=a)){const u=t[1];e<u&&(i=2,a=u);for(let d=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(s=a,a=t[--i-1],e>=a)break t}c=i,i=0;break n}break e}for(;i<c;){const u=i+c>>>1;e<t[u]?c=u:i=u+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let c=0;c!==s;++c)t[c]=i[a+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class xw extends ka{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tg,endingEnd:tg}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,c=e+1,u=s[a],d=s[c];if(u===void 0)switch(this.getSettings_().endingStart){case ng:a=e,u=2*t-i;break;case ig:a=s.length-2,u=t+s[a]-s[a+1];break;default:a=e,u=i}if(d===void 0)switch(this.getSettings_().endingEnd){case ng:c=e,d=2*i-t;break;case ig:c=1,d=i+s[1]-s[0];break;default:c=e-1,d=t}const f=(i-t)*.5,p=this.valueSize;this._weightPrev=f/(t-u),this._weightNext=f/(d-i),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,f=d-u,p=this._offsetPrev,m=this._offsetNext,v=this._weightPrev,_=this._weightNext,M=(i-t)/(s-t),E=M*M,S=E*M,x=-v*S+2*v*E-v*M,P=(1+v)*S+(-1.5-2*v)*E+(-.5+v)*M+1,C=(-1-_)*S+(1.5+_)*E+.5*M,w=_*S-_*E;for(let H=0;H!==u;++H)a[H]=x*c[p+H]+P*c[f+H]+C*c[d+H]+w*c[m+H];return a}}class yw extends ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,f=d-u,p=(i-t)/(s-t),m=1-p;for(let v=0;v!==u;++v)a[v]=c[f+v]*m+c[d+v]*p;return a}}class Sw extends ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class $i{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fc(t,this.TimeBufferType),this.values=fc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fc(e.times,Array),values:fc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xw(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case mh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let a=0,c=s-1;for(;a!==s&&i[a]<e;)++a;for(;c!==-1&&i[c]>t;)--c;if(++c,a!==0||c!==s){a>=c&&(c=Math.max(c,1),a=c-1);const u=this.getValueSize();this.times=i.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==a;u++){const d=i[u];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,d),e=!1;break}if(c!==null&&c>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,d,c),e=!1;break}c=d}if(s!==void 0&&vw(s))for(let u=0,d=s.length;u!==d;++u){const f=s[u];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mh,a=e.length-1;let c=1;for(let u=1;u<a;++u){let d=!1;const f=e[u],p=e[u+1];if(f!==p&&(u!==1||f!==e[0]))if(s)d=!0;else{const m=u*i,v=m-i,_=m+i;for(let M=0;M!==i;++M){const E=t[m+M];if(E!==t[v+M]||E!==t[_+M]){d=!0;break}}}if(d){if(u!==c){e[c]=e[u];const m=u*i,v=c*i;for(let _=0;_!==i;++_)t[v+_]=t[m+_]}++c}}if(a>0){e[c]=e[a];for(let u=a*i,d=c*i,f=0;f!==i;++f)t[d+f]=t[u+f];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=Da;class Do extends $i{constructor(e,t,i){super(e,t,i)}}Do.prototype.ValueTypeName="bool";Do.prototype.ValueBufferType=Array;Do.prototype.DefaultInterpolation=Ia;Do.prototype.InterpolantFactoryMethodLinear=void 0;Do.prototype.InterpolantFactoryMethodSmooth=void 0;class yv extends $i{}yv.prototype.ValueTypeName="color";class Co extends $i{}Co.prototype.ValueTypeName="number";class Mw extends ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=(i-t)/(s-t);let f=e*u;for(let p=f+u;f!==p;f+=4)Ei.slerpFlat(a,0,c,f-u,c,f,d);return a}}class Po extends $i{InterpolantFactoryMethodLinear(e){return new Mw(this.times,this.values,this.getValueSize(),e)}}Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends $i{constructor(e,t,i){super(e,t,i)}}No.prototype.ValueTypeName="string";No.prototype.ValueBufferType=Array;No.prototype.DefaultInterpolation=Ia;No.prototype.InterpolantFactoryMethodLinear=void 0;No.prototype.InterpolantFactoryMethodSmooth=void 0;class Lo extends $i{}Lo.prototype.ValueTypeName="vector";class Ew{constructor(e="",t=-1,i=[],s=oy){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ki(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let c=0,u=i.length;c!==u;++c)t.push(ww(i[c]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,c=i.length;a!==c;++a)t.push($i.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,c=[];for(let u=0;u<a;u++){let d=[],f=[];d.push((u+a-1)%a,u,(u+1)%a),f.push(0,1,0);const p=_w(d);d=f0(d,1,p),f=f0(f,1,p),!s&&d[0]===0&&(d.push(a),f.push(f[0])),c.push(new Co(".morphTargetInfluences["+t[u].name+"]",d,f).scale(1/i))}return new this(e,-1,c)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let u=0,d=e.length;u<d;u++){const f=e[u],p=f.name.match(a);if(p&&p.length>1){const m=p[1];let v=s[m];v||(s[m]=v=[]),v.push(f)}}const c=[];for(const u in s)c.push(this.CreateFromMorphTargetSequence(u,s[u],t,i));return c}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(m,v,_,M,E){if(_.length!==0){const S=[],x=[];xv(_,S,x,M),S.length!==0&&E.push(new m(v,S,x))}},s=[],a=e.name||"default",c=e.fps||30,u=e.blendMode;let d=e.length||-1;const f=e.hierarchy||[];for(let m=0;m<f.length;m++){const v=f[m].keys;if(!(!v||v.length===0))if(v[0].morphTargets){const _={};let M;for(M=0;M<v.length;M++)if(v[M].morphTargets)for(let E=0;E<v[M].morphTargets.length;E++)_[v[M].morphTargets[E]]=-1;for(const E in _){const S=[],x=[];for(let P=0;P!==v[M].morphTargets.length;++P){const C=v[M];S.push(C.time),x.push(C.morphTarget===E?1:0)}s.push(new Co(".morphTargetInfluence["+E+"]",S,x))}d=_.length*c}else{const _=".bones["+t[m].name+"]";i(Lo,_+".position",v,"pos",s),i(Po,_+".quaternion",v,"rot",s),i(Lo,_+".scale",v,"scl",s)}}return s.length===0?null:new this(a,d,s,u)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Tw(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Co;case"vector":case"vector2":case"vector3":case"vector4":return Lo;case"color":return yv;case"quaternion":return Po;case"bool":case"boolean":return Do;case"string":return No}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function ww(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Tw(o.type);if(o.times===void 0){const t=[],i=[];xv(o.keys,t,i,"value"),o.times=t,o.values=i}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const Kr={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Aw{constructor(e,t,i){const s=this;let a=!1,c=0,u=0,d;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(p){u++,a===!1&&s.onStart!==void 0&&s.onStart(p,c,u),a=!0},this.itemEnd=function(p){c++,s.onProgress!==void 0&&s.onProgress(p,c,u),c===u&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,m){return f.push(p,m),this},this.removeHandler=function(p){const m=f.indexOf(p);return m!==-1&&f.splice(m,2),this},this.getHandler=function(p){for(let m=0,v=f.length;m<v;m+=2){const _=f[m],M=f[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return M}return null}}}const bw=new Aw;class Uo{constructor(e){this.manager=e!==void 0?e:bw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ur={};class Rw extends Error{constructor(e,t){super(e),this.response=t}}class Sv extends Uo{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Kr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ur[e]!==void 0){ur[e].push({onLoad:t,onProgress:i,onError:s});return}ur[e]=[],ur[e].push({onLoad:t,onProgress:i,onError:s});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),u=this.mimeType,d=this.responseType;fetch(c).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const p=ur[e],m=f.body.getReader(),v=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),_=v?parseInt(v):0,M=_!==0;let E=0;const S=new ReadableStream({start(x){P();function P(){m.read().then(({done:C,value:w})=>{if(C)x.close();else{E+=w.byteLength;const H=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:_});for(let N=0,U=p.length;N<U;N++){const G=p[N];G.onProgress&&G.onProgress(H)}x.enqueue(w),P()}},C=>{x.error(C)})}}});return new Response(S)}else throw new Rw(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(d){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(p=>new DOMParser().parseFromString(p,u));case"json":return f.json();default:if(u===void 0)return f.text();{const m=/charset="?([^;"\s]*)"?/i.exec(u),v=m&&m[1]?m[1].toLowerCase():void 0,_=new TextDecoder(v);return f.arrayBuffer().then(M=>_.decode(M))}}}).then(f=>{Kr.add(e,f);const p=ur[e];delete ur[e];for(let m=0,v=p.length;m<v;m++){const _=p[m];_.onLoad&&_.onLoad(f)}}).catch(f=>{const p=ur[e];if(p===void 0)throw this.manager.itemError(e),f;delete ur[e];for(let m=0,v=p.length;m<v;m++){const _=p[m];_.onError&&_.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Cw extends Uo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=Kr.get(e);if(c!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c;const u=Na("img");function d(){p(),Kr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function f(m){p(),s&&s(m),a.manager.itemError(e),a.manager.itemEnd(e)}function p(){u.removeEventListener("load",d,!1),u.removeEventListener("error",f,!1)}return u.addEventListener("load",d,!1),u.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),a.manager.itemStart(e),u.src=e,u}}class Pw extends Uo{constructor(e){super(e)}load(e,t,i,s){const a=new yn,c=new Cw(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){a.image=u,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class pf extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Kh=new St,p0=new k,m0=new k;class mf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sf,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;p0.setFromMatrixPosition(e.matrixWorld),t.position.copy(p0),m0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(m0),t.updateMatrixWorld(),Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Lw extends mf{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=bo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Iw extends pf{constructor(e,t,i=0,s=Math.PI/3,a=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=i,this.angle=s,this.penumbra=a,this.decay=c,this.map=null,this.shadow=new Lw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const g0=new St,Sa=new k,$h=new k;class Dw extends mf{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Sa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Sa),$h.copy(i.position),$h.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt($h),i.updateMatrixWorld(),s.makeTranslation(-Sa.x,-Sa.y,-Sa.z),g0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(g0)}}class Nw extends pf{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uw extends mf{constructor(){super(new of(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ow extends pf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Uw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Pa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Fw extends Uo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=Kr.get(e);if(c!==void 0){if(a.manager.itemStart(e),c.then){c.then(f=>{t&&t(f),a.manager.itemEnd(e)}).catch(f=>{s&&s(f)});return}return setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c}const u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader;const d=fetch(e,u).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(f){return Kr.add(e,f),t&&t(f),a.manager.itemEnd(e),f}).catch(function(f){s&&s(f),Kr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Kr.add(e,d),a.manager.itemStart(e)}}const gf="\\[\\]\\.:\\/",kw=new RegExp("["+gf+"]","g"),vf="[^"+gf+"]",Bw="[^"+gf.replace("\\.","")+"]",zw=/((?:WC+[\/:])*)/.source.replace("WC",vf),Vw=/(WCOD+)?/.source.replace("WCOD",Bw),Hw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),Gw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),Ww=new RegExp("^"+zw+Vw+Hw+Gw+"$"),jw=["material","materials","bones","map"];class Xw{constructor(e,t,i){const s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class kt{constructor(e,t,i){this.path=t,this.parsedPath=i||kt.parseTrackName(t),this.node=kt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new kt.Composite(e,t,i):new kt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kw,"")}static parseTrackName(e){const t=Ww.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);jw.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let c=0;c<a.length;c++){const u=a[c];if(u.name===t||u.uuid===t)return u;const d=i(u.children);if(d)return d}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=kt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===f){f=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const c=e[s];if(c===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}kt.Composite=Xw;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class v0{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(dn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Yw extends As{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kd);function _0(o,e){if(e===ay)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Vd||e===X0){let t=o.getIndex();if(t===null){const c=[],u=o.getAttribute("position");if(u!==void 0){for(let d=0;d<u.count;d++)c.push(d);o.setIndex(c),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const i=t.count-2,s=[];if(e===Vd)for(let c=1;c<=i;c++)s.push(t.getX(0)),s.push(t.getX(c)),s.push(t.getX(c+1));else for(let c=0;c<i;c++)c%2===0?(s.push(t.getX(c)),s.push(t.getX(c+1)),s.push(t.getX(c+2))):(s.push(t.getX(c+2)),s.push(t.getX(c+1)),s.push(t.getX(c)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=o.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class qw extends Uo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qw(t)}),this.register(function(t){return new eA(t)}),this.register(function(t){return new cA(t)}),this.register(function(t){return new uA(t)}),this.register(function(t){return new hA(t)}),this.register(function(t){return new nA(t)}),this.register(function(t){return new iA(t)}),this.register(function(t){return new rA(t)}),this.register(function(t){return new sA(t)}),this.register(function(t){return new Jw(t)}),this.register(function(t){return new oA(t)}),this.register(function(t){return new tA(t)}),this.register(function(t){return new lA(t)}),this.register(function(t){return new aA(t)}),this.register(function(t){return new $w(t)}),this.register(function(t){return new dA(t)}),this.register(function(t){return new fA(t)})}load(e,t,i,s){const a=this;let c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){const f=Pa.extractUrlBase(e);c=Pa.resolveURL(f,this.path)}else c=Pa.extractUrlBase(e);this.manager.itemStart(e);const u=function(f){s?s(f):console.error(f),a.manager.itemError(e),a.manager.itemEnd(e)},d=new Sv(this.manager);d.setPath(this.path),d.setResponseType("arraybuffer"),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(f){try{a.parse(f,c,function(p){t(p),a.manager.itemEnd(e)},u)}catch(p){u(p)}},i,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const c={},u={},d=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(d.decode(new Uint8Array(e,0,4))===Mv){try{c[bt.KHR_BINARY_GLTF]=new pA(e)}catch(m){s&&s(m);return}a=JSON.parse(c[bt.KHR_BINARY_GLTF].content)}else a=JSON.parse(d.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new bA(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const m=this.pluginCallbacks[p](f);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[m.name]=m,c[m.name]=!0}if(a.extensionsUsed)for(let p=0;p<a.extensionsUsed.length;++p){const m=a.extensionsUsed[p],v=a.extensionsRequired||[];switch(m){case bt.KHR_MATERIALS_UNLIT:c[m]=new Zw;break;case bt.KHR_DRACO_MESH_COMPRESSION:c[m]=new mA(a,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:c[m]=new gA;break;case bt.KHR_MESH_QUANTIZATION:c[m]=new vA;break;default:v.indexOf(m)>=0&&u[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}f.setExtensions(c),f.setPlugins(u),f.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function Kw(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $w{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,d=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let f;const p=new xt(16777215);d.color!==void 0&&p.setRGB(d.color[0],d.color[1],d.color[2],Wn);const m=d.range!==void 0?d.range:0;switch(d.type){case"directional":f=new Ow(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Nw(p),f.distance=m;break;case"spot":f=new Iw(p),f.distance=m,d.spot=d.spot||{},d.spot.innerConeAngle=d.spot.innerConeAngle!==void 0?d.spot.innerConeAngle:0,d.spot.outerConeAngle=d.spot.outerConeAngle!==void 0?d.spot.outerConeAngle:Math.PI/4,f.angle=d.spot.outerConeAngle,f.penumbra=1-d.spot.innerConeAngle/d.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+d.type)}return f.position.set(0,0,0),f.decay=2,dr(f,d),d.intensity!==void 0&&(f.intensity=d.intensity),f.name=t.createUniqueName(d.name||"light_"+e),s=Promise.resolve(f),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],u=(a.extensions&&a.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(d){return i._getNodeRef(t.cache,u,d)})}}class Zw{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Si}extendParams(e,t,i){const s=[];e.color=new xt(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const c=a.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],Wn),e.opacity=c[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,Tn))}return Promise.all(s)}}class Jw{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class Qw{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];if(c.clearcoatFactor!==void 0&&(t.clearcoat=c.clearcoatFactor),c.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",c.clearcoatTexture)),c.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=c.clearcoatRoughnessFactor),c.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",c.clearcoatRoughnessTexture)),c.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",c.clearcoatNormalTexture)),c.clearcoatNormalTexture.scale!==void 0)){const u=c.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(u,u)}return Promise.all(a)}}class eA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class tA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.iridescenceFactor!==void 0&&(t.iridescence=c.iridescenceFactor),c.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",c.iridescenceTexture)),c.iridescenceIor!==void 0&&(t.iridescenceIOR=c.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),c.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=c.iridescenceThicknessMinimum),c.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=c.iridescenceThicknessMaximum),c.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",c.iridescenceThicknessTexture)),Promise.all(a)}}class nA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new xt(0,0,0),t.sheenRoughness=0,t.sheen=1;const c=s.extensions[this.name];if(c.sheenColorFactor!==void 0){const u=c.sheenColorFactor;t.sheenColor.setRGB(u[0],u[1],u[2],Wn)}return c.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=c.sheenRoughnessFactor),c.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",c.sheenColorTexture,Tn)),c.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",c.sheenRoughnessTexture)),Promise.all(a)}}class iA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.transmissionFactor!==void 0&&(t.transmission=c.transmissionFactor),c.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",c.transmissionTexture)),Promise.all(a)}}class rA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.thickness=c.thicknessFactor!==void 0?c.thicknessFactor:0,c.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",c.thicknessTexture)),t.attenuationDistance=c.attenuationDistance||1/0;const u=c.attenuationColor||[1,1,1];return t.attenuationColor=new xt().setRGB(u[0],u[1],u[2],Wn),Promise.all(a)}}class sA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class oA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.specularIntensity=c.specularFactor!==void 0?c.specularFactor:1,c.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",c.specularTexture));const u=c.specularColorFactor||[1,1,1];return t.specularColor=new xt().setRGB(u[0],u[1],u[2],Wn),c.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",c.specularColorTexture,Tn)),Promise.all(a)}}class aA{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return t.bumpScale=c.bumpFactor!==void 0?c.bumpFactor:1,c.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",c.bumpTexture)),Promise.all(a)}}class lA{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ki}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.anisotropyStrength!==void 0&&(t.anisotropy=c.anisotropyStrength),c.anisotropyRotation!==void 0&&(t.anisotropyRotation=c.anisotropyRotation),c.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",c.anisotropyTexture)),Promise.all(a)}}class cA{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,c)}}class uA{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let d=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(d=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class hA{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let d=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(d=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class dA{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(u){const d=s.byteOffset||0,f=s.byteLength||0,p=s.count,m=s.byteStride,v=new Uint8Array(u,d,f);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(p,m,v,s.mode,s.filter).then(function(_){return _.buffer}):c.ready.then(function(){const _=new ArrayBuffer(p*m);return c.decodeGltfBuffer(new Uint8Array(_),p,m,v,s.mode,s.filter),_})})}else return null}}class fA{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const f of s.primitives)if(f.mode!==yi.TRIANGLES&&f.mode!==yi.TRIANGLE_STRIP&&f.mode!==yi.TRIANGLE_FAN&&f.mode!==void 0)return null;const c=i.extensions[this.name].attributes,u=[],d={};for(const f in c)u.push(this.parser.getDependency("accessor",c[f]).then(p=>(d[f]=p,d[f])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(f=>{const p=f.pop(),m=p.isGroup?p.children:[p],v=f[0].count,_=[];for(const M of m){const E=new St,S=new k,x=new Ei,P=new k(1,1,1),C=new QT(M.geometry,M.material,v);for(let w=0;w<v;w++)d.TRANSLATION&&S.fromBufferAttribute(d.TRANSLATION,w),d.ROTATION&&x.fromBufferAttribute(d.ROTATION,w),d.SCALE&&P.fromBufferAttribute(d.SCALE,w),C.setMatrixAt(w,E.compose(S,x,P));for(const w in d)if(w==="_COLOR_0"){const H=d[w];C.instanceColor=new Wd(H.array,H.itemSize,H.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&M.geometry.setAttribute(w,d[w]);en.prototype.copy.call(C,M),this.parser.assignFinalMaterial(C),_.push(C)}return p.isGroup?(p.clear(),p.add(..._),p):_[0]}))}}const Mv="glTF",Ma=12,x0={JSON:1313821514,BIN:5130562};class pA{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ma),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ma,a=new DataView(e,Ma);let c=0;for(;c<s;){const u=a.getUint32(c,!0);c+=4;const d=a.getUint32(c,!0);if(c+=4,d===x0.JSON){const f=new Uint8Array(e,Ma+c,u);this.content=i.decode(f)}else if(d===x0.BIN){const f=Ma+c;this.body=e.slice(f,f+u)}c+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mA{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,u={},d={},f={};for(const p in c){const m=Xd[p]||p.toLowerCase();u[m]=c[p]}for(const p in e.attributes){const m=Xd[p]||p.toLowerCase();if(c[p]!==void 0){const v=i.accessors[e.attributes[p]],_=yo[v.componentType];f[m]=_.name,d[m]=v.normalized===!0}}return t.getDependency("bufferView",a).then(function(p){return new Promise(function(m,v){s.decodeDracoFile(p,function(_){for(const M in _.attributes){const E=_.attributes[M],S=d[M];S!==void 0&&(E.normalized=S)}m(_)},u,f,Wn,v)})})}}class gA{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class vA{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}}class Ev extends ka{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let c=0;c!==s;c++)t[c]=i[a+c];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=u*2,f=u*3,p=s-t,m=(i-t)/p,v=m*m,_=v*m,M=e*f,E=M-f,S=-2*_+3*v,x=_-v,P=1-S,C=x-v+m;for(let w=0;w!==u;w++){const H=c[E+w+u],N=c[E+w+d]*p,U=c[M+w+u],G=c[M+w]*p;a[w]=P*H+C*N+S*U+x*G}return a}}const _A=new Ei;class xA extends Ev{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return _A.fromArray(a).normalize().toArray(a),a}}const yi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},y0={9728:Gn,9729:ci,9984:O0,9985:mc,9986:Ea,9987:fr},S0={33071:qr,33648:Mc,10497:To},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yA={CUBICSPLINE:void 0,LINEAR:Da,STEP:Ia},Jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SA(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new ff({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bi})),o.DefaultMaterial}function xs(o,e,t){for(const i in t.extensions)o[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function dr(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MA(o,e,t){let i=!1,s=!1,a=!1;for(let f=0,p=e.length;f<p;f++){const m=e[f];if(m.POSITION!==void 0&&(i=!0),m.NORMAL!==void 0&&(s=!0),m.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(o);const c=[],u=[],d=[];for(let f=0,p=e.length;f<p;f++){const m=e[f];if(i){const v=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):o.attributes.position;c.push(v)}if(s){const v=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):o.attributes.normal;u.push(v)}if(a){const v=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):o.attributes.color;d.push(v)}}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(d)]).then(function(f){const p=f[0],m=f[1],v=f[2];return i&&(o.morphAttributes.position=p),s&&(o.morphAttributes.normal=m),a&&(o.morphAttributes.color=v),o.morphTargetsRelative=!0,o})}function EA(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)o.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TA(o){let e;const t=o.extensions&&o.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qh(t.attributes):e=o.indices+":"+Qh(o.attributes)+":"+o.mode,o.targets!==void 0)for(let i=0,s=o.targets.length;i<s;i++)e+=":"+Qh(o.targets[i]);return e}function Qh(o){let e="";const t=Object.keys(o).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+o[t[i]]+";";return e}function Yd(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wA(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const AA=new St;class bA{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Kw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,c=-1;if(typeof navigator<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const d=u.match(/Version\/(\d+)/);s=i&&d?parseInt(d[1],10):-1,a=u.indexOf("Firefox")>-1,c=a?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&c<98?this.textureLoader=new Pw(this.options.manager):this.textureLoader=new Fw(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sv(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(c){const u={scene:c[0][s.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:s.asset,parser:i,userData:{}};return xs(a,u,s),dr(u,s),Promise.all(i._invokeAll(function(d){return d.afterRoot&&d.afterRoot(u)})).then(function(){for(const d of u.scenes)d.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const c=t[s].joints;for(let u=0,d=c.length;u<d;u++)e[c[u]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const c=e[s];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(i[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(c,u)=>{const d=this.associations.get(c);d!=null&&this.associations.set(u,d);for(const[f,p]of c.children.entries())a(p,u.children[f])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,c){return i.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,c){i.load(Pa.resolveURL(t.uri,s.path),a,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const c=Zh[s.type],u=yo[s.componentType],d=s.normalized===!0,f=new u(s.count*c);return Promise.resolve(new Dn(f,c,d))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(c){const u=c[0],d=Zh[s.type],f=yo[s.componentType],p=f.BYTES_PER_ELEMENT,m=p*d,v=s.byteOffset||0,_=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,M=s.normalized===!0;let E,S;if(_&&_!==m){const x=Math.floor(v/_),P="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count;let C=t.cache.get(P);C||(E=new f(u,x*_,s.count*_/p),C=new qT(E,_/p),t.cache.add(P,C)),S=new lf(C,d,v%_/p,M)}else u===null?E=new f(s.count*d):E=new f(u,v,s.count*d),S=new Dn(E,d,M);if(s.sparse!==void 0){const x=Zh.SCALAR,P=yo[s.sparse.indices.componentType],C=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,H=new P(c[1],C,s.sparse.count*x),N=new f(c[2],w,s.sparse.count*d);u!==null&&(S=new Dn(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let U=0,G=H.length;U<G;U++){const L=H[U];if(S.setX(L,N[U*d]),d>=2&&S.setY(L,N[U*d+1]),d>=3&&S.setZ(L,N[U*d+2]),d>=4&&S.setW(L,N[U*d+3]),d>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=M}return S})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,c=t.images[a];let u=this.textureLoader;if(c.uri){const d=i.manager.getHandler(c.uri);d!==null&&(u=d)}return this.loadTextureImage(e,a,u)}loadTextureImage(e,t,i){const s=this,a=this.json,c=a.textures[e],u=a.images[t],d=(u.uri||u.bufferView)+":"+c.sampler;if(this.textureCache[d])return this.textureCache[d];const f=this.loadImageSource(t,i).then(function(p){p.flipY=!1,p.name=c.name||u.name||"",p.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(p.name=u.uri);const v=(a.samplers||{})[c.sampler]||{};return p.magFilter=y0[v.magFilter]||ci,p.minFilter=y0[v.minFilter]||fr,p.wrapS=S0[v.wrapS]||To,p.wrapT=S0[v.wrapT]||To,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==Gn&&p.minFilter!==ci,s.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[d]=f,f}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());const c=s.images[e],u=self.URL||self.webkitURL;let d=c.uri||"",f=!1;if(c.bufferView!==void 0)d=i.getDependency("bufferView",c.bufferView).then(function(m){f=!0;const v=new Blob([m],{type:c.mimeType});return d=u.createObjectURL(v),d});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const p=Promise.resolve(d).then(function(m){return new Promise(function(v,_){let M=v;t.isImageBitmapLoader===!0&&(M=function(E){const S=new yn(E);S.needsUpdate=!0,v(S)}),t.load(Pa.resolveURL(m,a.path),M,void 0,_)})}).then(function(m){return f===!0&&u.revokeObjectURL(d),dr(m,c),m.userData.mimeType=c.mimeType||wA(c.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",d),m});return this.sourceCache[e]=p,p}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(c){if(!c)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(c=c.clone(),c.channel=i.texCoord),a.extensions[bt.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const d=a.associations.get(c);c=a.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(c,u),a.associations.set(c,d)}}return s!==void 0&&(c.colorSpace=s),e[t]=c,c})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+i.uuid;let d=this.cache.get(u);d||(d=new hf,Xi.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,d.sizeAttenuation=!1,this.cache.add(u,d)),i=d}else if(e.isLine){const u="LineBasicMaterial:"+i.uuid;let d=this.cache.get(u);d||(d=new pv,Xi.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,this.cache.add(u,d)),i=d}if(s||a||c){let u="ClonedMaterial:"+i.uuid+":";s&&(u+="derivative-tangents:"),a&&(u+="vertex-colors:"),c&&(u+="flat-shading:");let d=this.cache.get(u);d||(d=i.clone(),a&&(d.vertexColors=!0),c&&(d.flatShading=!0),s&&(d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(u,d),this.associations.set(d,this.associations.get(i))),i=d}e.material=i}getMaterialType(){return ff}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let c;const u={},d=a.extensions||{},f=[];if(d[bt.KHR_MATERIALS_UNLIT]){const m=s[bt.KHR_MATERIALS_UNLIT];c=m.getMaterialType(),f.push(m.extendParams(u,a,t))}else{const m=a.pbrMetallicRoughness||{};if(u.color=new xt(1,1,1),u.opacity=1,Array.isArray(m.baseColorFactor)){const v=m.baseColorFactor;u.color.setRGB(v[0],v[1],v[2],Wn),u.opacity=v[3]}m.baseColorTexture!==void 0&&f.push(t.assignTexture(u,"map",m.baseColorTexture,Tn)),u.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,u.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(u,"metalnessMap",m.metallicRoughnessTexture)),f.push(t.assignTexture(u,"roughnessMap",m.metallicRoughnessTexture))),c=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(e,u)})))}a.doubleSided===!0&&(u.side=li);const p=a.alphaMode||Jh.OPAQUE;if(p===Jh.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,p===Jh.MASK&&(u.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&c!==Si&&(f.push(t.assignTexture(u,"normalMap",a.normalTexture)),u.normalScale=new Ze(1,1),a.normalTexture.scale!==void 0)){const m=a.normalTexture.scale;u.normalScale.set(m,m)}if(a.occlusionTexture!==void 0&&c!==Si&&(f.push(t.assignTexture(u,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&c!==Si){const m=a.emissiveFactor;u.emissive=new xt().setRGB(m[0],m[1],m[2],Wn)}return a.emissiveTexture!==void 0&&c!==Si&&f.push(t.assignTexture(u,"emissiveMap",a.emissiveTexture,Tn)),Promise.all(f).then(function(){const m=new c(u);return a.name&&(m.name=a.name),dr(m,a),t.associations.set(m,{materials:e}),a.extensions&&xs(s,m,a),m})}createUniqueName(e){const t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(u){return i[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(d){return M0(d,u,t)})}const c=[];for(let u=0,d=e.length;u<d;u++){const f=e[u],p=TA(f),m=s[p];if(m)c.push(m.promise);else{let v;f.extensions&&f.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?v=a(f):v=M0(new ei,f,t),s[p]={primitive:f,promise:v},c.push(v)}}return Promise.all(c)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],c=a.primitives,u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d].material===void 0?SA(this.cache):this.getDependency("material",c[d].material);u.push(p)}return u.push(t.loadGeometries(c)),Promise.all(u).then(function(d){const f=d.slice(0,d.length-1),p=d[d.length-1],m=[];for(let _=0,M=p.length;_<M;_++){const E=p[_],S=c[_];let x;const P=f[_];if(S.mode===yi.TRIANGLES||S.mode===yi.TRIANGLE_STRIP||S.mode===yi.TRIANGLE_FAN||S.mode===void 0)x=a.isSkinnedMesh===!0?new $T(E,P):new Qt(E,P),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),S.mode===yi.TRIANGLE_STRIP?x.geometry=_0(x.geometry,X0):S.mode===yi.TRIANGLE_FAN&&(x.geometry=_0(x.geometry,Vd));else if(S.mode===yi.LINES)x=new ew(E,P);else if(S.mode===yi.LINE_STRIP)x=new uf(E,P);else if(S.mode===yi.LINE_LOOP)x=new tw(E,P);else if(S.mode===yi.POINTS)x=new mv(E,P);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(x.geometry.morphAttributes).length>0&&EA(x,a),x.name=t.createUniqueName(a.name||"mesh_"+e),dr(x,a),S.extensions&&xs(s,x,S),t.assignFinalMaterial(x),m.push(x)}for(let _=0,M=m.length;_<M;_++)t.associations.set(m[_],{meshes:e,primitives:_});if(m.length===1)return a.extensions&&xs(s,m[0],a),m[0];const v=new ai;a.extensions&&xs(s,v,a),t.associations.set(v,{meshes:e});for(let _=0,M=m.length;_<M;_++)v.add(m[_]);return v})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Vn(K0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new of(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),dr(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),c=s,u=[],d=[];for(let f=0,p=c.length;f<p;f++){const m=c[f];if(m){u.push(m);const v=new St;a!==null&&v.fromArray(a.array,f*16),d.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new cf(u,d)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,c=[],u=[],d=[],f=[],p=[];for(let m=0,v=s.channels.length;m<v;m++){const _=s.channels[m],M=s.samplers[_.sampler],E=_.target,S=E.node,x=s.parameters!==void 0?s.parameters[M.input]:M.input,P=s.parameters!==void 0?s.parameters[M.output]:M.output;E.node!==void 0&&(c.push(this.getDependency("node",S)),u.push(this.getDependency("accessor",x)),d.push(this.getDependency("accessor",P)),f.push(M),p.push(E))}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(d),Promise.all(f),Promise.all(p)]).then(function(m){const v=m[0],_=m[1],M=m[2],E=m[3],S=m[4],x=[];for(let P=0,C=v.length;P<C;P++){const w=v[P],H=_[P],N=M[P],U=E[P],G=S[P];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const L=i._createAnimationTracks(w,H,N,U,G);if(L)for(let b=0;b<L.length;b++)x.push(L[b])}return new Ew(a,void 0,x)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const c=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&c.traverse(function(u){if(u.isMesh)for(let d=0,f=s.weights.length;d<f;d++)u.morphTargetInfluences[d]=s.weights[d]}),c})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),c=[],u=s.children||[];for(let f=0,p=u.length;f<p;f++)c.push(i.getDependency("node",u[f]));const d=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(c),d]).then(function(f){const p=f[0],m=f[1],v=f[2];v!==null&&p.traverse(function(_){_.isSkinnedMesh&&_.bind(v,AA)});for(let _=0,M=m.length;_<M;_++)p.add(m[_]);return p})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],c=a.name?s.createUniqueName(a.name):"",u=[],d=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return d&&u.push(d),a.camera!==void 0&&u.push(s.getDependency("camera",a.camera).then(function(f){return s._getNodeRef(s.cameraCache,a.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){u.push(f)}),this.nodeCache[e]=Promise.all(u).then(function(f){let p;if(a.isBone===!0?p=new dv:f.length>1?p=new ai:f.length===1?p=f[0]:p=new en,p!==f[0])for(let m=0,v=f.length;m<v;m++)p.add(f[m]);if(a.name&&(p.userData.name=a.name,p.name=c),dr(p,a),a.extensions&&xs(i,p,a),a.matrix!==void 0){const m=new St;m.fromArray(a.matrix),p.applyMatrix4(m)}else a.translation!==void 0&&p.position.fromArray(a.translation),a.rotation!==void 0&&p.quaternion.fromArray(a.rotation),a.scale!==void 0&&p.scale.fromArray(a.scale);return s.associations.has(p)||s.associations.set(p,{}),s.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new ai;i.name&&(a.name=s.createUniqueName(i.name)),dr(a,i),i.extensions&&xs(t,a,i);const c=i.nodes||[],u=[];for(let d=0,f=c.length;d<f;d++)u.push(s.getDependency("node",c[d]));return Promise.all(u).then(function(d){for(let p=0,m=d.length;p<m;p++)a.add(d[p]);const f=p=>{const m=new Map;for(const[v,_]of s.associations)(v instanceof Xi||v instanceof yn)&&m.set(v,_);return p.traverse(v=>{const _=s.associations.get(v);_!=null&&m.set(v,_)}),m};return s.associations=f(a),a})}_createAnimationTracks(e,t,i,s,a){const c=[],u=e.name?e.name:e.uuid,d=[];jr[a.path]===jr.weights?e.traverse(function(v){v.morphTargetInfluences&&d.push(v.name?v.name:v.uuid)}):d.push(u);let f;switch(jr[a.path]){case jr.weights:f=Co;break;case jr.rotation:f=Po;break;case jr.position:case jr.scale:f=Lo;break;default:switch(i.itemSize){case 1:f=Co;break;case 2:case 3:default:f=Lo;break}break}const p=s.interpolation!==void 0?yA[s.interpolation]:Da,m=this._getArrayFromAccessor(i);for(let v=0,_=d.length;v<_;v++){const M=new f(d[v]+"."+jr[a.path],t.array,m,p);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),c.push(M)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Yd(t.constructor),s=new Float32Array(t.length);for(let a=0,c=t.length;a<c;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Po?xA:Ev;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function RA(o,e,t){const i=e.attributes,s=new vr;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],d=u.min,f=u.max;if(d!==void 0&&f!==void 0){if(s.set(new k(d[0],d[1],d[2]),new k(f[0],f[1],f[2])),u.normalized){const p=Yd(yo[u.componentType]);s.min.multiplyScalar(p),s.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const u=new k,d=new k;for(let f=0,p=a.length;f<p;f++){const m=a[f];if(m.POSITION!==void 0){const v=t.json.accessors[m.POSITION],_=v.min,M=v.max;if(_!==void 0&&M!==void 0){if(d.setX(Math.max(Math.abs(_[0]),Math.abs(M[0]))),d.setY(Math.max(Math.abs(_[1]),Math.abs(M[1]))),d.setZ(Math.max(Math.abs(_[2]),Math.abs(M[2]))),v.normalized){const E=Yd(yo[v.componentType]);d.multiplyScalar(E)}u.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(u)}o.boundingBox=s;const c=new qi;s.getCenter(c.center),c.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=c}function M0(o,e,t){const i=e.attributes,s=[];function a(c,u){return t.getDependency("accessor",c).then(function(d){o.setAttribute(u,d)})}for(const c in i){const u=Xd[c]||c.toLowerCase();u in o.attributes||s.push(a(i[c],u))}if(e.indices!==void 0&&!o.index){const c=t.getDependency("accessor",e.indices).then(function(u){o.setIndex(u)});s.push(c)}return Ct.workingColorSpace!==Wn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),dr(o,e),RA(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?MA(o,e.targets,t):o})}const E0={type:"change"},_f={type:"start"},Tv={type:"end"},pc=new Oa,T0=new Xr,CA=Math.cos(70*K0.DEG2RAD),hn=new k,Qn=2*Math.PI,zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6;class PA extends Yw{constructor(e,t=null){super(e,t),this.state=zt.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vo.ROTATE,MIDDLE:vo.DOLLY,RIGHT:vo.PAN},this.touches={ONE:mo.ROTATE,TWO:mo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ei,this._lastTargetPosition=new k,this._quat=new Ei().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new v0,this._sphericalDelta=new v0,this._scale=1,this._panOffset=new k,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new k,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=IA.bind(this),this._onPointerDown=LA.bind(this),this._onPointerUp=DA.bind(this),this._onContextMenu=zA.bind(this),this._onMouseWheel=OA.bind(this),this._onKeyDown=FA.bind(this),this._onTouchStart=kA.bind(this),this._onTouchMove=BA.bind(this),this._onMouseDown=NA.bind(this),this._onMouseMove=UA.bind(this),this._interceptControlDown=VA.bind(this),this._interceptControlUp=HA.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(E0),this.update(),this.state=zt.NONE}update(e=null){const t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Qn:i>Math.PI&&(i-=Qn),s<-Math.PI?s+=Qn:s>Math.PI&&(s-=Qn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const u=hn.length();c=this._clampDistance(u*this._scale);const d=u-c;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),a=!!d}else if(this.object.isOrthographicCamera){const u=new k(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=d!==this.object.zoom;const f=new k(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),c=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(pc.origin.copy(this.object.position),pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pc.direction))<CA?this.object.lookAt(this.target):(T0.setFromNormalAndCoplanarPoint(this.object.up,this.target),pc.intersectPlane(T0,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(E0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qn/60*this.autoRotateSpeed*e:Qn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;hn.copy(s).sub(this.target);let a=hn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,c=i.width,u=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function LA(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function IA(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function DA(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tv),this.state=zt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function NA(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case vo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=zt.DOLLY;break;case vo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=zt.ROTATE}break;case vo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=zt.PAN}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(_f)}function UA(o){switch(this.state){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function OA(o){this.enabled===!1||this.enableZoom===!1||this.state!==zt.NONE||(o.preventDefault(),this.dispatchEvent(_f),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Tv))}function FA(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function kA(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case mo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=zt.TOUCH_ROTATE;break;case mo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=zt.TOUCH_PAN;break;default:this.state=zt.NONE}break;case 2:switch(this.touches.TWO){case mo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=zt.TOUCH_DOLLY_PAN;break;case mo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=zt.TOUCH_DOLLY_ROTATE;break;default:this.state=zt.NONE}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(_f)}function BA(o){switch(this._trackPointer(o),this.state){case zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=zt.NONE}}function zA(o){this.enabled!==!1&&o.preventDefault()}function VA(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function HA(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function GA(){return new ui({side:Hn,uniforms:{uLightPos:{value:new k},uLightDir:{value:new k(0,-1,0)},uCarinaY:{value:-12},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      varying vec3 vWorldPos;
      varying vec3 vNormal;

      void main() {
        // Subtle live physiological breathing expansion + faint cardiac pulsation near left main bronchus
        float breath = sin(uTime * 1.45) * 0.22 * uMotionScale;
        float heartbeat = pow(max(0.0, sin(uTime * 3.8)), 6.0) * 0.14 * uMotionScale;
        vec3 displaced = position + normal * (breath + heartbeat * smoothstep(-10.0, 30.0, position.x));

        vec4 wp = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = wp.xyz;
        // Flip normal inward for interior bronchoscopy lumen lighting
        vNormal = normalize(mat3(modelMatrix) * (-normal));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;

      uniform vec3 uLightPos;
      uniform vec3 uLightDir;
      uniform float uCarinaY;
      uniform float uTime;

      varying vec3 vWorldPos;
      varying vec3 vNormal;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise3(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
              mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
              mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      // Fast 2-octave fbm (keeps GPU locked at 60fps on every laptop & phone!)
      float fbm2(vec3 p) {
        return noise3(p) * 0.67 + noise3(p * 2.05 + vec3(7.3, 4.1, 2.9)) * 0.33;
      }

      // Ultra-fast delicate organic submucosal micro-capillaries (2 noise taps total)
      float microCapillaries(vec3 p, float mottle) {
        vec3 q = p * 0.26 + vec3(mottle * 1.4, -mottle * 1.1, mottle * 0.9);
        float n1 = abs(noise3(q) - 0.5) * 2.0;
        float n2 = abs(noise3(q * 2.1 + vec3(3.7, 8.1, 1.4)) - 0.5) * 2.0;
        float mask = smoothstep(0.35, 0.72, mottle);
        float fine1 = smoothstep(0.068, 0.0, n1) * 0.58;
        float fine2 = smoothstep(0.052, 0.0, n2) * 0.32;
        return clamp((fine1 + fine2) * mask, 0.0, 1.0);
      }

      void main() {
        vec3 N = normalize(vNormal);
        vec3 toLight = uLightPos - vWorldPos;
        float dist = length(toLight);
        vec3 L = toLight / max(dist, 0.001);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // --- Textbook Anatomy: C-shaped Cartilage Rings (Anterior/Lateral) vs Flat Membranous Wall (Posterior) ---
        float posteriorWall = smoothstep(0.28, 0.76, N.z);
        float anteriorArch = 1.0 - posteriorWall;
        float tracheaZone = smoothstep(uCarinaY - 48.0, uCarinaY + 18.0, vWorldPos.y);

        // Single shared 2-octave organic tissue mottling sample
        float mottling = fbm2(vWorldPos * 0.14);

        // 15 C-shaped cartilage rings along the anterior/lateral arch
        float ringFreq = 1.18;
        float ringPhase = vWorldPos.y * ringFreq + mottling * 0.75;
        float ringSin = sin(ringPhase);
        float ringWave = pow(ringSin * 0.5 + 0.5, 1.6);
        float cartilageRing = ringWave * anteriorArch * mix(0.24, 0.85, tracheaZone);

        // Subtle longitudinal mucosal folds on the flat posterior membranous wall (气管膜壁纵行皱襞)
        float foldPhase = vWorldPos.x * 2.8 + mottling * 1.8;
        float longFolds = (sin(foldPhase) * 0.5 + 0.5) * posteriorWall * tracheaZone;

        // Analytic normal perturbation (ZERO extra fbm finite-difference loops — 9x faster!)
        float ringDerivY = cos(ringPhase) * ringFreq * 0.42 * anteriorArch * mix(0.24, 0.85, tracheaZone);
        float foldDerivX = cos(foldPhase) * 0.34 * posteriorWall * tracheaZone;
        float microBump = (noise3(vWorldPos * 0.45) - 0.5) * 0.18;
        N = normalize(N - vec3(foldDerivX + microBump, ringDerivY + microBump * 0.5, microBump));

        // --- Luminous Healthy Clinical Bronchoscopy Palette ---
        vec3 deepCoral  = vec3(0.84, 0.36, 0.36);
        vec3 warmSalmon = vec3(0.97, 0.60, 0.56);
        vec3 basePink = mix(deepCoral, warmSalmon, mottling);

        // Pearlescent pale-peach highlights over C-shaped cartilage rings
        vec3 cartilageTint = vec3(0.99, 0.80, 0.74);
        basePink = mix(basePink, cartilageTint, cartilageRing * 0.44);
        // Slightly richer vascular pink on the posterior membranous wall
        basePink = mix(basePink, vec3(0.88, 0.42, 0.43), posteriorWall * tracheaZone * 0.25);
        basePink += vec3(0.05, 0.02, 0.02) * longFolds;

        // Delicate translucent submucosal micro-capillaries
        float cap = microCapillaries(vWorldPos, mottling);
        basePink = mix(basePink, vec3(0.72, 0.16, 0.20), cap * 0.42);

        // --- Coaxial Olympus Video Bronchoscope Illumination ---
        float spotCos = dot(-L, normalize(uLightDir));
        float spot = smoothstep(0.05, 0.82, spotCos);
        float atten = 1.0 / (1.0 + 0.00095 * dist * dist + 0.015 * dist);
        float lightPower = atten * mix(0.72, 1.75, spot);

        // Warm biological wrap diffuse + reddish translucent subsurface scatter
        float ndl = dot(N, L);
        float wrapDiff = clamp((ndl + 0.48) / 1.48, 0.0, 1.0);
        float rimView = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 2.2);
        vec3 sss = vec3(0.96, 0.30, 0.24) * (rimView * 0.34 + 0.08);

        // Wet mucus film clearcoat specular (broad wet sheen + crisp pinpoint liquid glint!)
        vec3 H = normalize(L + V);
        float ndh = max(dot(N, H), 0.0);
        float specBroad = pow(ndh, 22.0) * 0.30;
        float specSharp = pow(ndh, 140.0) * 1.35;
        vec3 specular = vec3(1.0, 0.95, 0.94) * (specBroad + specSharp);

        vec3 color = (basePink * (0.18 + wrapDiff * 1.12) + sss + specular) * lightPower;

        // Smooth atmospheric falloff into dark distal bronchial orifices
        float lumenFog = exp(-dist * 0.021);
        vec3 deepLumen = vec3(0.04, 0.008, 0.012);
        color = mix(deepLumen, color, clamp(lumenFog, 0.0, 1.0));

        // Clean ACES-like filmic response (keeps luminous salmon tones vibrant!)
        color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
      }
    `})}function WA(){return new ui({side:Bi,transparent:!0,depthWrite:!0,uniforms:{uOpacity:{value:1},uTime:{value:0},uCarinaY:{value:-12},uMotionScale:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        // Gentle physiological breathing flex in distal bronchial tree (anchored near trachea top)
        float breath = sin(uTime * 1.45) * 0.012 * uMotionScale;
        float distWeight = smoothstep(55.0, -95.0, position.y);
        vec3 p = position * vec3(1.0 + breath * distWeight, 1.0 - breath * 0.4 * distWeight, 1.0 + breath * distWeight);

        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uOpacity;
      uniform float uCarinaY;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        vec3 L1 = normalize(vec3(0.45, 0.72, 0.85));
        vec3 L2 = normalize(vec3(-0.75, -0.25, 0.45));

        float d1 = max(dot(N, L1), 0.0);
        float d2 = max(dot(N, L2), 0.0);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);

        // Textbook pearlescent C-shaped tracheal cartilage rings on anterior/lateral trachea & main bronchi
        float tracheaZone = smoothstep(uCarinaY - 38.0, uCarinaY + 12.0, vWorldPos.y);
        float anteriorMask = smoothstep(-0.45, 0.25, N.z);
        float rings = pow(sin(vWorldPos.y * 1.25) * 0.5 + 0.5, 2.2) * tracheaZone * anteriorMask;

        vec3 core = vec3(0.86, 0.42, 0.24);
        vec3 lit  = vec3(1.0, 0.72, 0.48);
        vec3 pearl = vec3(0.98, 0.90, 0.84);
        vec3 rim  = vec3(1.0, 0.86, 0.68);

        vec3 base = mix(core, pearl, rings * 0.52);
        vec3 col = base * 0.44 + mix(lit, pearl, rings * 0.45) * (d1 * 0.68 + d2 * 0.24) + rim * fresnel * 0.74;

        vec3 H = normalize(L1 + V);
        col += vec3(1.0, 0.94, 0.88) * pow(max(dot(N, H), 0.0), 54.0) * (0.28 + rings * 0.25);

        gl_FragColor = vec4(col, uOpacity);
      }
    `})}function jA(){return new ui({transparent:!0,depthWrite:!1,side:li,blending:Es,uniforms:{uOpacity:{value:.78},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        // Calm living respiratory expansion (~14 breaths/min), strongest at lower lung bases
        float breath = sin(uTime * 1.45) * 0.018 * uMotionScale;
        float baseWeight = smoothstep(70.0, -110.0, position.y);
        vec3 p = position * vec3(1.0 + breath * (0.5 + 0.7 * baseWeight), 1.0 + breath * 0.35, 1.0 + breath * (0.5 + 0.8 * baseWeight));
        p.y -= breath * 14.0 * baseWeight; // gentle diaphragm descent on inspiration!

        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        float ndv = abs(dot(N, V));
        float fresnel = pow(1.0 - ndv, 1.9);
        float shimmer = 0.94 + 0.06 * sin(uTime * 1.45 + vWorldPos.y * 0.02);

        vec3 innerCol = vec3(0.04, 0.24, 0.46);
        vec3 edgeCol  = vec3(0.28, 0.80, 1.0);
        vec3 col = mix(innerCol, edgeCol, fresnel) * shimmer;
        float alpha = mix(0.09, 0.54, fresnel) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function XA(){return new ui({transparent:!0,depthWrite:!0,side:Bi,uniforms:{uOpacity:{value:.86},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        float breath = sin(uTime * 1.45) * 0.014 * uMotionScale;
        float baseWeight = smoothstep(65.0, -105.0, position.y);
        vec3 p = position * vec3(1.0 + breath * baseWeight, 1.0, 1.0 + breath * baseWeight);
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        vec3 L = normalize(vec3(0.4, 0.72, 0.88));
        float diff = max(dot(N, L), 0.0);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 2.1);

        // Subtle arterial crimson vs venous cobalt-rose depth variation (inspired by Nature Medicine render)
        float veinMix = smoothstep(-25.0, 28.0, vWorldPos.z + sin(vWorldPos.y * 0.08) * 14.0) * 0.48;
        vec3 arteryCol = vec3(0.92, 0.24, 0.34);
        vec3 veinCol   = vec3(0.28, 0.44, 0.88);
        vec3 base = mix(arteryCol, veinCol, veinMix);

        float pulse = 0.96 + 0.05 * pow(max(0.0, sin(uTime * 3.8)), 4.0);
        vec3 col = (base * (0.34 + diff * 0.78) + vec3(0.78, 0.88, 1.0) * fres * 0.38) * pulse;
        gl_FragColor = vec4(col, uOpacity);
      }
    `})}function YA(){return new ui({transparent:!0,depthTest:!1,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        // Flowing bioluminescent energy wave streaming down the airway path
        float wave = pow(0.5 + 0.5 * sin(vUv.x * 26.0 - uTime * 4.2), 3.0);
        vec3 base = vec3(0.38, 0.95, 0.84);
        vec3 peak = vec3(0.95, 1.0, 0.99);
        vec3 col = mix(base, peak, wave * 0.75);
        gl_FragColor = vec4(col, 0.95);
      }
    `})}class qA{constructor(e){this.tree=e,this.byId=new Map;for(const t of e.branches)this.byId.set(t.id,t);this.activeRoute=[...e.defaultPath],this.selectedChild=new Map;for(let t=0;t<this.activeRoute.length-1;t++)this.selectedChild.set(this.activeRoute[t],this.activeRoute[t+1]);for(const t of e.branches)if(t.childrenIds.length>0&&!this.selectedChild.has(t.id)){let i=t.childrenIds[0];for(const s of t.childrenIds)this.byId.get(s).subtreeLengthMm>this.byId.get(i).subtreeLengthMm&&(i=s);this.selectedChild.set(t.id,i)}this.routeVersion=0,this.routeCurve=null,this.routeSamples=[],this.totalCurveLen=1,this.branchSpans=[],this.distMm=14,this.targetDistMm=14,this.velocity=0,this.smoothPos=new k,this.smoothTangent=new k(0,-1,0),this.smoothUp=new k(0,0,1),this.initialized=!1,this.rebuildRouteCurve(),this.resetToStart()}rebuildRouteCurve(){const e=[],t=[],i=[];let s=0;for(let a=0;a<this.activeRoute.length;a++){const c=this.byId.get(this.activeRoute[a]),u=s,d=c.points,f=a===0?0:1;for(let p=f;p<d.length;p++){const m=d[p],v=new k(m.p[0],m.p[1],m.p[2]);if(e.length>0){const _=v.distanceTo(e[e.length-1]);if(_<.25)continue;s+=_}e.push(v),t.push({s,pos:v,r:m.r,uvw:m.uvw,branchId:c.id,localT:p/Math.max(d.length-1,1)})}i.push({branchId:c.id,startS:u,endS:s})}if(e.length>=5)for(let a=0;a<2;a++)for(let c=1;c<e.length-1;c++)e[c].lerpVectors(e[c],e[c-1].clone().add(e[c+1]).multiplyScalar(.5),.22);this.routeCurve=new vv(e,!1,"centripetal",.5),this.routeSamples=t,this.totalCurveLen=Math.max(s,1),this.branchSpans=i,this.routeVersion++}resetToStart(){this.activeRoute=[...this.tree.defaultPath],this.rebuildRouteCurve(),this.distMm=Math.min(14,this.totalCurveLen*.1),this.targetDistMm=this.distMm,this.velocity=0,this.initialized=!1,this.getState(.016,0)}getBranchSpanAtDist(e){for(let t=0;t<this.branchSpans.length;t++){const i=this.branchSpans[t];if(e<=i.endS||t===this.branchSpans.length-1)return{index:t,...i}}return{index:0,branchId:this.activeRoute[0],startS:0,endS:this.totalCurveLen}}rebuildRouteTail(e){const t=this.activeRoute.slice(0,e+1);let i=t[t.length-1];for(;;){const s=this.byId.get(i);if(!s||s.childrenIds.length===0)break;const a=this.selectedChild.get(i)??s.childrenIds[0];t.push(a),i=a}this.activeRoute=t,this.rebuildRouteCurve(),this.distMm=Math.min(this.distMm,this.totalCurveLen-2),this.targetDistMm=Math.min(this.targetDistMm,this.totalCurveLen-2)}selectBranchStep(e){const t=this.getBranchSpanAtDist(this.distMm),i=this.byId.get(t.branchId);if(!i||i.childrenIds.length<2)return!1;const s=this.selectedChild.get(i.id)??i.childrenIds[0],c=(i.childrenIds.indexOf(s)+e+i.childrenIds.length)%i.childrenIds.length;return this.selectedChild.set(i.id,i.childrenIds[c]),this.rebuildRouteTail(t.index),!0}selectBranchById(e){const t=this.getBranchSpanAtDist(this.distMm),i=this.byId.get(t.branchId);return!i||!i.childrenIds.includes(e)?!1:(this.selectedChild.set(i.id,e),this.rebuildRouteTail(t.index),!0)}jumpToBranch(e,t=.5){if(!this.byId.has(e))return!1;const i=[];let s=e;for(;s!==-1&&s!==void 0;){i.push(s);const d=this.byId.get(s);s=d?d.parentId:-1}const a=i.reverse();for(let d=0;d<a.length-1;d++)this.selectedChild.set(a[d],a[d+1]);let c=e;for(;;){const d=this.byId.get(c);if(!d||!d.childrenIds||d.childrenIds.length===0)break;const f=this.selectedChild.get(c)??d.childrenIds[0];a.push(f),c=f}this.activeRoute=a,this.rebuildRouteCurve();const u=this.branchSpans.find(d=>d.branchId===e);return u&&(this.distMm=u.startS+(u.endS-u.startS)*Math.max(.05,Math.min(.92,t)),this.targetDistMm=this.distMm,this.velocity=0,this.initialized=!1),!0}nudge(e){this.targetDistMm=Math.max(4,Math.min(this.totalCurveLen-3,this.targetDistMm+e))}sampleMeta(e){const t=this.routeSamples;if(t.length===0)return{r:5,uvw:[.5,.5,.5]};if(e<=t[0].s)return{r:t[0].r,uvw:t[0].uvw};if(e>=t[t.length-1].s)return{r:t[t.length-1].r,uvw:t[t.length-1].uvw};let i=0,s=t.length-1;for(;i+1<s;){const d=i+s>>1;t[d].s<=e?i=d:s=d}const a=t[i],c=t[s],u=(e-a.s)/Math.max(c.s-a.s,1e-5);return{r:a.r+(c.r-a.r)*u,uvw:[a.uvw[0]+(c.uvw[0]-a.uvw[0])*u,a.uvw[1]+(c.uvw[1]-a.uvw[1])*u,a.uvw[2]+(c.uvw[2]-a.uvw[2])*u]}}getState(e=.016,t=0){if(Math.abs(t)>.01){const E=1-Math.exp(-e*6.5);this.velocity+=(t-this.velocity)*E,this.distMm=Math.max(4,Math.min(this.totalCurveLen-3,this.distMm+this.velocity*e)),this.targetDistMm=this.distMm}else{this.velocity*=Math.exp(-e*8.5),this.distMm=Math.max(4,Math.min(this.totalCurveLen-3,this.distMm+this.velocity*e));const E=this.targetDistMm-this.distMm;Math.abs(E)>.01?this.distMm+=E*(1-Math.exp(-e*11)):this.targetDistMm=this.distMm}const i=Math.max(.001,Math.min(.999,this.distMm/this.totalCurveLen)),s=Math.max(.002,Math.min(.9995,(this.distMm+11)/this.totalCurveLen)),a=this.routeCurve.getPoint(i),u=this.routeCurve.getPoint(s).sub(a);if(u.lengthSq()<1e-6&&u.copy(this.routeCurve.getTangent(i)),u.normalize(),!this.initialized)this.smoothPos.copy(a),this.smoothTangent.copy(u),this.smoothUp.set(0,0,1),this.initialized=!0;else{const E=1-Math.exp(-e*14),S=1-Math.exp(-e*6.5);this.smoothPos.lerp(a,E),this.smoothTangent.lerp(u,S).normalize();const x=new k(0,0,1),P=this.smoothTangent.clone().multiplyScalar(x.dot(this.smoothTangent));x.sub(P),x.lengthSq()>.01&&(x.normalize(),this.smoothUp.lerp(x,1-Math.exp(-e*4)).normalize());const C=new k().crossVectors(this.smoothTangent,this.smoothUp).normalize();this.smoothUp.crossVectors(C,this.smoothTangent).normalize()}const d=this.sampleMeta(this.distMm),f=this.getBranchSpanAtDist(this.distMm),p=this.byId.get(f.branchId),m=Math.max(0,f.endS-this.distMm),_=p.id===this.tree.carinaBranchId&&m<26?"隆嵴前":p.name||"支气管",M=[];if(p.childrenIds.length>=2&&m<40){const E=this.selectedChild.get(p.id)??p.childrenIds[0];p.id===this.tree.carinaBranchId&&M.push({id:"carina",label:"隆嵴",pos:new k(...this.tree.carinaPos),isCarina:!0,selected:!1,branchId:null});for(const S of p.childrenIds){const x=this.byId.get(S),P=Math.min(3,x.points.length-1),C=x.points[P].p;M.push({id:`br-${S}`,label:x.shortName||x.name,pos:new k(C[0],C[1],C[2]),isCarina:!1,selected:S===E,branchId:S})}}return{pos:this.smoothPos.clone(),tangent:this.smoothTangent.clone(),up:this.smoothUp.clone(),radiusMm:d.r,arcLengthMm:this.distMm,totalRouteMm:this.totalCurveLen,routeFraction:i,uvw:d.uvw,branchId:p.id,displayName:_,upcomingLabels:M}}}const KA=[{id:"trachea",label:"气管与隆嵴",color:"#f5b87c"},{id:"main",label:"左右主支气管",color:"#f09c5a"},{id:"right",label:"右肺叶段 (3叶10段)",color:"#7cf0d4"},{id:"left",label:"左肺叶段 (2叶8-10段)",color:"#60a5fa"},{id:"vessels",label:"双肺、胸膜与血管",color:"#f472b6"}];function $A(o){var L,b,z,le,ie,ge,re,$,se,B,J,Z,F,oe,Ie,Q,me;const e=(o==null?void 0:o.branches)||[],t=e[(o==null?void 0:o.carinaBranchId)??0];t!=null&&t.points;const i=(o==null?void 0:o.carinaPos)||[0,-12,-5],s=(de,ve=.5)=>{if(!de||!de.points||!de.points.length)return null;const Te=Math.max(0,Math.min(de.points.length-1,Math.round(ve*(de.points.length-1))));return de.points[Te]},a=(de,ve=null)=>e.find(Te=>(!ve||Te.side===ve)&&((Te.name||"").includes(de)||(Te.shortName||"").includes(de))),c=(de,ve)=>{const Te=e.filter(rt=>{var ft;return rt.side===de&&((ft=rt.points)==null?void 0:ft.length)>1});if(!Te.length)return null;let Ne=Te[0],Fe=-1/0;for(const rt of Te){const ft=s(rt,.65),It=ve(ft.p,rt);It>Fe&&(Fe=It,Ne=rt)}return Ne},u=((L=s(t,.14))==null?void 0:L.p)||[0,72,0],d=((b=s(t,.48))==null?void 0:b.p)||[0,36,-2],f=(z=s(t,.68))!=null&&z.p?[s(t,.68).p[0],s(t,.68).p[1],s(t,.68).p[2]-7.5]:[0,14,-12],p=a("右主支气管","right")||c("right",(de,ve)=>-ve.generation*50+ve.subtreeLengthMm),m=a("左主支气管","left")||c("left",(de,ve)=>-ve.generation*50+ve.subtreeLengthMm),v=a("右上叶","right")||c("right",de=>de[1]*2),_=a("右中间","right")||c("right",(de,ve)=>(ve.generation===2?100:0)-de[1]),M=a("右中叶","right")||c("right",de=>de[2]*2-Math.abs(de[1]+45)),E=a("右下叶支气管","right")||c("right",de=>-de[1]-de[2]*.5),S=a("背段","right")||c("right",de=>-de[2]*2-Math.abs(de[1]+55)),x=a("右下叶基底","right")||c("right",de=>-de[1]*2),P=a("左上叶","left")||c("left",de=>de[1]*2),C=a("舌叶","left")||c("left",de=>de[2]*2-Math.abs(de[1]+35)),w=a("左下叶支气管","left")||c("left",de=>-de[1]-de[2]*.4),H=a("背段","left")||c("left",de=>-de[2]*2-Math.abs(de[1]+50)),N=a("左下叶基底","left")||c("left",de=>-de[1]*1.8),U=a("B9","left")||c("left",de=>-de[1]*2+de[0]*.8);return[{id:"trachea-c6",name:"气管（颈胸段）",en:"Trachea (C6–T4)",category:"trachea",tier:1,side:"right",pos:d,branchId:(t==null?void 0:t.id)??0,branchFrac:.45,metrics:"男均长 10.3 cm · 女 9.7 cm · 平 C6–T4 下缘",textbook:"上接环状软骨下缘（约平第 6 颈椎下缘），下行至胸骨角平面（平第 4 胸椎体下缘）分为左、右主支气管。",imaging:"轴位 CT 呈马蹄形或椭圆形低密度气体影，居中线略偏右，横径 15–20 mm，后壁紧邻食管。"},{id:"trachea-rings",name:"气管软骨环与环状韧带",en:"Tracheal Cartilages & Annular Ligaments",category:"trachea",tier:2,side:"left",pos:u,branchId:(t==null?void 0:t.id)??0,branchFrac:.18,metrics:"14–17 个 C 形透明软骨环（缺口向后）",textbook:"由 14–17 个缺口向后的“C”形透明软骨环作支架，相邻软骨环间借弹性纤维构成的环状韧带相连，维持管腔通畅。",imaging:"支气管镜下前壁与侧壁呈规则拱起的苍白/珠光色半环形隆起，是腔内定向前壁的重要标志。"},{id:"trachea-membranous",name:"气管膜壁（气管肌）",en:"Membranous Wall / Trachealis Muscle",category:"trachea",tier:3,side:"left",pos:f,branchId:(t==null?void 0:t.id)??0,branchFrac:.66,metrics:"占气管周径后 1/3 · 平滑肌 + 纵行皱襞",textbook:"封闭 C 形气管软骨后方缺口，由平滑肌（气管肌）和结缔组织构成；吞咽时可向气管腔略微膨出以利食团通过。",imaging:"虚拟支气管镜下呈平坦、带细微纵行黏膜皱襞的后壁面；吸气相平坦，呼气/咳嗽时可轻度向腔内隆起。"},{id:"carina",name:"气管隆嵴",en:"Carina of Trachea",category:"trachea",tier:1,side:"right",pos:i,branchId:(t==null?void 0:t.id)??0,branchFrac:.92,metrics:"平胸骨角 / T4 下缘 · 略偏向左侧",textbook:"气管杈内面向上凸出的矢状位半月状锋利嵴，通常略偏向中线左侧，是支气管镜检查辨认左、右主支气管的最核心解剖标志。",imaging:"轴位 CT 气管隆嵴层面可见主动脉弓下方、奇静脉弓入上腔静脉；隆嵴钝圆增宽常提示隆嵴下淋巴结（7区）肿大。"},{id:"rmb",name:"右主支气管",en:"Right Principal Bronchus",category:"main",tier:1,side:"left",pos:((le=s(p,.5))==null?void 0:le.p)||[-22,-26,-6],branchId:(p==null?void 0:p.id)??0,branchFrac:.5,metrics:"短粗陡直 · 长约 2.1 cm · 嵴下角 22°–25° · 3–4 软骨环",textbook:"较左主支气管短而粗，走行较陡直，几乎为气管的直接延续，故经气管坠入的异物更易落入右主支气管及右下叶。",imaging:"右侧肺根自上而下依次为：右上叶支气管 → 右肺动脉 → 右中/下叶支气管 → 右肺静脉。"},{id:"lmb",name:"左主支气管",en:"Left Principal Bronchus",category:"main",tier:1,side:"right",pos:((ie=s(m,.5))==null?void 0:ie.p)||[26,-32,-8],branchId:(m==null?void 0:m.id)??0,branchFrac:.5,metrics:"细长斜行 · 长约 4.8 cm · 嵴下角 36°–39° · 7–8 软骨环",textbook:"较右主支气管细而长，斜行向外下方，在主动脉弓下方与食管、胸主动脉前方经左肺门入左肺。",imaging:"左侧肺根自上而下依次为：左肺动脉（弓跨左主支气管上方）→ 左主支气管 → 左上/下肺静脉。"},{id:"rul",name:"右上叶支气管 (B1–B3)",en:"Right Upper Lobe Bronchus",category:"right",tier:2,side:"left",pos:((ge=s(v,.55))==null?void 0:ge.p)||[-42,-16,-8],branchId:(v==null?void 0:v.id)??(p==null?void 0:p.id)??0,branchFrac:.5,metrics:"尖段 B1(SⅠ) · 后段 B2(SⅡ) · 前段 B3(SⅢ)",textbook:"在右主支气管距隆嵴约 2 cm 处向外上方分出，随即呈经典“三叉”分为尖段（SⅠ）、后段（SⅡ）和前段（SⅢ）支气管。",imaging:"轴位 CT 在隆嵴下方 1–2 层可见右上叶支气管呈水平条状向外侧走行，后方见后段 B2、前方见前段 B3。"},{id:"rbi",name:"右中间支气管",en:"Bronchus Intermedius",category:"right",tier:2,side:"left",pos:((re=s(_,.5))==null?void 0:re.p)||[-32,-40,-6],branchId:(_==null?void 0:_.id)??(p==null?void 0:p.id)??0,branchFrac:.5,metrics:"长约 2.5–3.5 cm · 右侧独有结构",textbook:"右上叶支气管开口以下至右中叶支气管开口以上的管段，为右肺特有，向下分为右中叶与右下叶支气管。",imaging:"轴位 CT 呈圆形气腔，后壁紧贴奇静脉食管隐窝，管壁菲薄光滑（后壁厚 ≤ 3 mm）。"},{id:"rml",name:"右中叶支气管 (B4–B5)",en:"Right Middle Lobe Bronchus",category:"right",tier:2,side:"left",pos:(($=s(M,.55))==null?void 0:$.p)||[-46,-54,18],branchId:(M==null?void 0:M.id)??(_==null?void 0:_.id)??0,branchFrac:.5,metrics:"外侧段 B4(SⅣ) · 内侧段 B5(SⅤ)",textbook:"自中间支气管前壁向前下外方斜行分出，分为外侧段（SⅣ）与内侧段（SⅤ），开口狭长，周围淋巴结丰富。",imaging:"位于水平裂下方、斜裂前方；因管腔细长且紧邻肺门淋巴结，临床易发生“右中叶综合征”。"},{id:"rll",name:"右下叶支气管与背段 (B6)",en:"Right Lower Lobe & Superior Segment (B6)",category:"right",tier:2,side:"left",pos:((se=s(S||E,.55))==null?void 0:se.p)||[-42,-62,-26],branchId:((B=S||E)==null?void 0:B.id)??(_==null?void 0:_.id)??0,branchFrac:.5,metrics:"背段 B6(SⅥ) · 平对右中叶开口向后分出",textbook:"在右中叶支气管开口同一水平或略下方，直接向正后方分出背段支气管（SⅥ），支配下叶上部。",imaging:"CT 上背段 B6 呈向后走行管状影，其伴行肺动脉位于支气管外侧，斜裂位于其前方。"},{id:"rbasal",name:"右下叶基底段群 (B7–B10)",en:"Right Basal Segments (Medial/Ant/Lat/Post)",category:"right",tier:3,side:"left",pos:((J=s(x,.7))==null?void 0:J.p)||[-52,-92,-16],branchId:(x==null?void 0:x.id)??(E==null?void 0:E.id)??0,branchFrac:.65,metrics:"内侧底 B7 · 前底 B8 · 外侧底 B9 · 后底 B10",textbook:"右下叶基底干依次分出 4 个基底段支气管：内侧底段（SⅦ）、前底段（SⅧ）、外侧底段（SⅨ）及最大最靠后的后底段（SⅩ）。",imaging:"轴位下肺野 CT 可见 4 支基底段支气管及其伴行肺动脉呈圆形“望远镜/印戒”配对断面。"},{id:"lul",name:"左上叶固有支气管 (B1+2, B3)",en:"Left Upper Division Bronchus",category:"left",tier:2,side:"right",pos:((Z=s(P,.55))==null?void 0:Z.p)||[48,-26,2],branchId:(P==null?void 0:P.id)??(m==null?void 0:m.id)??0,branchFrac:.5,metrics:"尖后段 B1+2(SⅠ+Ⅱ) · 前段 B3(SⅢ)",textbook:"左上叶支气管分为上干（固有上叶支气管）和下干（舌叶支气管）；固有上叶常以尖后段共干（SⅠ+Ⅱ）与前段（SⅢ）分支。",imaging:"CT 上左肺动脉自上方跨越左主支气管后下行于左上叶支气管后方，形成清晰的左肺门影。"},{id:"lingula",name:"左舌叶支气管 (B4–B5)",en:"Left Lingular Bronchus (Superior/Inferior)",category:"left",tier:3,side:"right",pos:((F=s(C,.6))==null?void 0:F.p)||[54,-52,22],branchId:(C==null?void 0:C.id)??(P==null?void 0:P.id)??0,branchFrac:.55,metrics:"上舌段 B4(SⅣ) · 下舌段 B5(SⅤ)",textbook:"左上叶下干相当于右肺中叶，向下前外方延伸至左肺心切迹下方的肺小舌，分为上舌段（SⅣ）与下舌段（SⅤ）。",imaging:"在轴位 CT 上呈斜向前外下方走行的分支，前内侧紧邻左心室边缘，后方以斜裂与左下叶分界。"},{id:"lll",name:"左下叶支气管",en:"Left Lower Lobe Bronchus",category:"left",tier:2,side:"right",pos:((oe=s(w,.5))==null?void 0:oe.p)||[42,-52,-14],branchId:(w==null?void 0:w.id)??(m==null?void 0:m.id)??0,branchFrac:.5,metrics:"左主支气管延续 · 分出 B6 及基底干",textbook:"左主支气管分出左上叶支气管后直接延续为左下叶支气管，向后下外方深入左下肺叶。",imaging:"冠状位 CT 清晰可见左下叶支气管沿左肺动脉内侧斜行向下，管腔光滑对称。"},{id:"lb6",name:"左下叶背段支气管 (B6)",en:"Left Superior Segmental Bronchus (B6)",category:"left",tier:2,side:"right",pos:((Ie=s(H,.55))==null?void 0:Ie.p)||[48,-62,-32],branchId:(H==null?void 0:H.id)??(w==null?void 0:w.id)??0,branchFrac:.5,metrics:"背段 B6(SⅥ) · 仰卧位误吸好发部位",textbook:"自左下叶支气管后壁水平向后分出，支配左下叶上部；因仰卧位开口朝下，与右 B6 同为吸入性肺炎好发肺段。",imaging:"在左下叶支气管起始处紧贴斜裂后方发出，支气管镜下在进入左下叶后立即于后壁可见其开口。"},{id:"lbasal",name:"左下叶基底段群 (B7+8, B9, B10)",en:"Left Basal Segments (Anteromedial/Lat/Post)",category:"left",tier:2,side:"right",pos:((Q=s(U||N,.65))==null?void 0:Q.p)||[56,-92,-20],branchId:((me=U||N)==null?void 0:me.id)??(w==null?void 0:w.id)??0,branchFrac:.65,metrics:"前内底段 B7+8 · 外侧底段 B9 · 后底段 B10",textbook:"因心脏偏向左侧挤压，左下叶内侧底段与前底段常共干形成前内底段（SⅦ+Ⅷ），连同外侧底段（SⅨ）与后底段（SⅩ）共 3 个基底干。",imaging:"虚拟支气管镜深入至约 180–230 mm 处可见清晰的基底段三叉或四叉远端开口。"},{id:"lung-fissures",name:"双肺轮廓与叶间裂 / 心切迹",en:"Lungs, Interlobar Fissures & Cardiac Notch",category:"vessels",tier:3,side:"left",pos:[-96,12,16],branchId:(t==null?void 0:t.id)??0,branchFrac:.35,requiresGlobal:!0,metrics:"右 3 叶（斜裂+水平裂）· 左 2 叶（斜裂+心切迹）",textbook:"右肺宽短分上/中/下三叶；左肺狭长分上/下两叶，前缘下部有明显心切迹及下方肺小舌。胸膜顶高出锁骨内 1/3 上方约 2.5 cm。",imaging:"薄层 HRCT 上斜裂和水平裂呈极细无血管带或线状高密度影，是精准界定病灶所属肺叶与肺段的核心标志。"},{id:"pulmonary-vessels",name:"肺动静脉与支气管血管束",en:"Pulmonary Arteries, Veins & Bronchovascular Bundles",category:"vessels",tier:3,side:"right",pos:[74,-22,14],branchId:(m==null?void 0:m.id)??0,branchFrac:.4,requiresGlobal:!0,enablesVessels:!0,metrics:"肺动脉伴行支气管 · 肺静脉行于肺段之间",textbook:"肺具双重血供：肺动脉分支始终与支气管树紧密伴行（功能血管），肺静脉则走行于相邻肺段之间的段间平面内（肺段切除术的天然界标）；支气管动脉营养气道壁。",imaging:"本模型中的红色肺血管直接提取自 AeroPath 增强胸部 CTA 真实体数据，与支气管树呈现真实的伴行拓扑关系。"}]}function ZA({volumeBytes:o,meta:e,initialUvw:t,syncRef:i,triplanar:s,onToggleTriplanar:a,onWheelScrub:c}){const u=ze.useRef(null),d=ze.useRef(null),f=ze.useRef(null),p=ze.useRef(null),m=ze.useRef({axial:null,coronal:null,sagittal:null}),v=ze.useRef(t||[.5,.5,.5]),_=e.origShape[2],E=typeof window<"u"&&window.innerWidth<768?s?108:132:s?168:196;ze.useEffect(()=>{if(!o)return;const x=Math.min(window.devicePixelRatio||1,2),P=Math.round(E*x),C=G=>G?(G.width=P,G.height=P,new L0(G,o,e)):null,w=C(u.current),H=s?C(d.current):null,N=s?C(f.current):null;m.current={axial:w,coronal:H,sagittal:N};const U=G=>{v.current=G;const[L,b,z]=G,le=e.defaultWW||1400,ie=e.defaultWL||-300;if(w&&w.render({plane:0,slice:z,ww:le,wl:ie,zoom:1,pan:[0,0],showCrosshair:!0,crossUV:[1-L,1-b]}),H&&H.render({plane:1,slice:b,ww:le,wl:ie,zoom:1,pan:[0,0],showCrosshair:!0,crossUV:[1-L,1-z]}),N&&N.render({plane:2,slice:L,ww:le,wl:ie,zoom:1,pan:[0,0],showCrosshair:!0,crossUV:[1-b,1-z]}),p.current){const ge=Math.max(1,Math.min(_,Math.round((1-z)*(_-1))+1));p.current.textContent=`${ge}/${_}`}};return i&&(i.current=U),U(v.current),()=>{i&&i.current===U&&(i.current=null),w==null||w.dispose(),H==null||H.dispose(),N==null||N.dispose(),m.current={axial:null,coronal:null,sagittal:null}}},[o,e,s,E,_,i]);const S=x=>{x.preventDefault(),x.stopPropagation();const P=Math.sign(x.deltaY)*(Math.abs(x.deltaY)>35?6.5:2.8);c==null||c(P)};return D.jsxs("div",{className:"glass-card",title:"在同步 CT 上滑动滚轮，可双向联动气道漫游与全局透视位置",onWheel:S,style:{position:"absolute",right:20,bottom:20,padding:10,width:E+22,display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:20,borderColor:"rgba(255,255,255,0.14)",boxShadow:"0 12px 40px rgba(0,0,0,0.65)",transition:"width 0.22s ease",cursor:"ns-resize"},children:[D.jsxs("div",{style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontSize:11,whiteSpace:"nowrap"},children:[D.jsx("span",{style:{color:"var(--mint)"},children:"◇"}),D.jsx("span",{style:{fontWeight:500,color:"rgba(255,255,255,0.9)"},children:"同步 CT"}),D.jsxs("span",{ref:p,className:"mono",style:{fontSize:10,color:"var(--text-secondary)"},children:["1/",_]})]}),D.jsxs("button",{onClick:a,style:{display:"inline-flex",alignItems:"center",gap:3,padding:"2px 7px",borderRadius:999,border:"1px solid",borderColor:s?"var(--mint)":"rgba(255,255,255,0.18)",background:s?"var(--mint)":"rgba(255,255,255,0.08)",color:s?"#051f1a":"rgba(255,255,255,0.85)",fontSize:10.5,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",transition:"all 0.16s ease"},children:[s?D.jsx(Sx,{size:10}):D.jsx(Ax,{size:10}),D.jsx("span",{children:"三平面"})]})]}),D.jsxs("div",{style:{position:"relative",width:E,height:E},children:[D.jsx("canvas",{ref:u,style:{width:E,height:E,display:"block",borderRadius:8,background:"#000"}}),D.jsx("span",{className:"mono",style:{position:"absolute",left:6,top:4,fontSize:9.5,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"R"}),D.jsx("span",{className:"mono",style:{position:"absolute",right:6,top:4,fontSize:9.5,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"L"}),s&&D.jsx("span",{style:{position:"absolute",left:6,bottom:5,fontSize:10,color:"rgba(255,255,255,0.82)",textShadow:"0 1px 3px #000"},children:"轴位"})]}),s&&D.jsxs(D.Fragment,{children:[D.jsxs("div",{style:{position:"relative",width:E,height:E},children:[D.jsx("canvas",{ref:d,style:{width:E,height:E,display:"block",borderRadius:8,background:"#000"}}),D.jsx("span",{className:"mono",style:{position:"absolute",left:6,top:4,fontSize:9.5,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"R"}),D.jsx("span",{className:"mono",style:{position:"absolute",right:6,top:4,fontSize:9.5,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"L"}),D.jsx("span",{style:{position:"absolute",left:6,bottom:5,fontSize:10,color:"rgba(255,255,255,0.82)",textShadow:"0 1px 3px #000"},children:"冠状位"})]}),D.jsxs("div",{style:{position:"relative",width:E,height:E},children:[D.jsx("canvas",{ref:f,style:{width:E,height:E,display:"block",borderRadius:8,background:"#000"}}),D.jsx("span",{className:"mono",style:{position:"absolute",left:6,top:4,fontSize:9.5,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"A"}),D.jsx("span",{className:"mono",style:{position:"absolute",right:6,top:4,fontSize:9.5,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"P"}),D.jsx("span",{style:{position:"absolute",left:6,bottom:5,fontSize:10,color:"rgba(255,255,255,0.82)",textShadow:"0 1px 3px #000"},children:"矢状位"})]})]})]})}function JA({mode:o,setMode:e,treeData:t,meta:i,volumeBytes:s,showHud:a,portalActive:c=!1}){const u=ze.useRef(null),d=ze.useRef(null),f=ze.useRef(null),p=ze.useRef(null),m=ze.useRef(null),v=ze.useRef(o);v.current=o;const _=ze.useRef(c);_.current=c;const M=ze.useMemo(()=>$A(t),[t]),E=ze.useRef(M);E.current=M;const[S,x]=ze.useState("core"),P=ze.useRef("core");P.current=S;const[C,w]=ze.useState(!1),[H,N]=ze.useState("all"),[U,G]=ze.useState(null),L=ze.useRef(null);L.current=U;const[b,z]=ze.useState({displayName:"气管",initialUvw:[.5,.5,.5],upcomingLabels:[],atlasPins:[],currentPosScreen:null}),[le,ie]=ze.useState({airway:!0,vessels:!0,lungs:!0,airflow:!0}),ge=ze.useRef(le);ge.current=le;const[re,$]=ze.useState(!1),se=ze.useRef({w:!1,s:!1}),[B,J]=ze.useState({w:!1,s:!1,left:!1,right:!1,drag:!1,space:!1}),[Z,F]=ze.useState(0),[oe,Ie]=ze.useState(!1),[Q,me]=ze.useState(!1),de=ze.useRef(!1);de.current=Q;const[ve,Te]=ze.useState(!1),Ne=ze.useRef(!1);Ne.current=ve;const Fe=ze.useRef({active:!1,targetPos:new k(0,12,325),targetLook:new k(0,-10,0)}),rt=ze.useRef({yaw:0,pitch:0,targetYaw:0,targetPitch:0,dragging:!1,lastX:0,lastY:0}),ft=ze.useRef(null);!d.current&&t&&(d.current=new qA(t));const It=ze.useCallback(K=>{G(K),Te(!1),K.requiresGlobal&&v.current!=="global"?e("global"):(v.current==="broncho"||v.current==="ct")&&e("3d"),K.enablesVessels&&ie(I=>({...I,vessels:!0,lungs:!0}));const Je=new k(...K.pos),Pe=new k(K.side==="left"?-38:38,18,K.requiresGlobal?255:175);if(Fe.current={active:!0,targetPos:Je.clone().add(Pe),targetLook:Je.clone()},i&&f.current){const[I,A,ne]=i.zooms,[ee,_e,pe]=i.centerRasMm,[je,Ce,ye]=i.origShape,ot=Math.max(.01,Math.min(.99,(ee-Je.x)/I/(je-1))),Se=Math.max(.01,Math.min(.99,(_e+Je.z)/A/(Ce-1))),De=Math.max(.01,Math.min(.99,(pe+Je.y)/ne/(ye-1)));f.current([ot,Se,De])}},[i,e]),q=ze.useCallback(K=>{d.current&&K.branchId!==void 0&&d.current.jumpToBranch(K.branchId,K.branchFrac??.5),w(!1),G(null),e("broncho")},[e]);ze.useEffect(()=>{const K=Pe=>{var A,ne;if(v.current==="ct")return;const I=Pe.key.toLowerCase();I==="w"||Pe.key==="ArrowUp"?(se.current.w=!0,me(!1),J(ee=>ee.w?ee:{...ee,w:!0})):I==="s"||Pe.key==="ArrowDown"?(se.current.s=!0,me(!1),J(ee=>ee.s?ee:{...ee,s:!0})):Pe.key==="ArrowLeft"?(Pe.preventDefault(),(A=d.current)==null||A.selectBranchStep(-1),J(ee=>({...ee,left:!0})),setTimeout(()=>J(ee=>({...ee,left:!1})),180)):Pe.key==="ArrowRight"?(Pe.preventDefault(),(ne=d.current)==null||ne.selectBranchStep(1),J(ee=>({...ee,right:!0})),setTimeout(()=>J(ee=>({...ee,right:!1})),180)):Pe.code==="Space"&&(Pe.preventDefault(),v.current==="broncho"?e("global"):v.current==="global"&&e("broncho"),J(ee=>({...ee,space:!0})),setTimeout(()=>J(ee=>({...ee,space:!1})),200))},Je=Pe=>{const I=Pe.key.toLowerCase();I==="w"||Pe.key==="ArrowUp"?(se.current.w=!1,J(A=>({...A,w:!1}))):(I==="s"||Pe.key==="ArrowDown")&&(se.current.s=!1,J(A=>({...A,s:!1})))};return window.addEventListener("keydown",K),window.addEventListener("keyup",Je),()=>{window.removeEventListener("keydown",K),window.removeEventListener("keyup",Je)}},[e]),ze.useEffect(()=>{var Qe;const K=u.current;if(!K||!t)return;const Pe=((Qe=window.matchMedia)==null?void 0:Qe.call(window,"(prefers-reduced-motion: reduce)").matches)?0:1,I=new YT;I.background=new xt(329482);const A=K.clientWidth||window.innerWidth,ne=K.clientHeight||window.innerHeight,ee=new Vn(46,A/ne,.35,2200);ee.position.set(0,14,330);const _e=new XT({antialias:!0,alpha:!1,powerPreference:"high-performance"});_e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),_e.setSize(A,ne),_e.toneMapping=N0,_e.toneMappingExposure=1.06,K.appendChild(_e.domElement);const pe=new PA(ee,_e.domElement);pe.enableDamping=!0,pe.dampingFactor=.065,pe.minDistance=75,pe.maxDistance=680,pe.target.set(0,-12,0);const je=()=>{Fe.current.active=!1};pe.addEventListener("start",je),ft.current=()=>{ee.up.set(0,1,0),Fe.current={active:!0,targetPos:new k(0,14,v.current==="global"?380:320),targetLook:new k(0,-14,0)},G(null)};const Ce=GA();Ce.uniforms.uCarinaY.value=t.carinaPos[1],Ce.uniforms.uMotionScale.value=Pe;const ye=WA();ye.uniforms.uCarinaY.value=t.carinaPos[1],ye.uniforms.uMotionScale.value=Pe;const ot=jA();ot.uniforms.uMotionScale.value=Pe;const Se=XA();Se.uniforms.uMotionScale.value=Pe;const De=YA(),it=new ai,Ge=new ai,be=new ai,pt=new ai,at=new ai;I.add(it,Ge,be,pt,at);let wt=null,W=null,Ue=-1,fe=0;const xe=new Si({color:3003583,transparent:!0,opacity:.28,depthTest:!1}),Be=Ve=>{if(Ue===Ve.routeVersion||!Ve.routeCurve)return;Ue=Ve.routeVersion,wt&&(at.remove(wt),wt.geometry.dispose()),W&&(at.remove(W),W.geometry.dispose());const We=220,et=8,st=new Rc(Ve.routeCurve,We,1.35,et,!1),lt=new Rc(Ve.routeCurve,We,2.9,et,!1);fe=st.index?st.index.count:st.attributes.position.count,wt=new Qt(st,De),W=new Qt(lt,xe),wt.renderOrder=16,W.renderOrder=15,at.add(W,wt)},Oe=120,gt=new Float32Array(Oe*3),Vt=Array.from({length:Oe},(Ve,We)=>({offset:We/Oe,speed:.14+We%7*.015,jitterAngle:We*2.39996,jitterRad:.4+We%5*.35})),Kt=new ei;Kt.setAttribute("position",new Dn(gt,3));const Rt=new hf({color:11006928,size:2.6,transparent:!0,opacity:.72,blending:id,depthWrite:!1}),on=new mv(Kt,Rt);on.renderOrder=18,I.add(on);const an=new Qt(new bc(3,20,20),new Si({color:16777215,depthTest:!1}));an.renderOrder=20;const hi=new Qt(new Ac(4.5,6.2,32),new Si({color:8188116,side:li,transparent:!0,opacity:.9,depthTest:!1}));hi.renderOrder=21,at.add(an,hi);const Un=new ai,di=new Qt(new bc(3.4,20,20),new Si({color:16639626,depthTest:!1})),jn=new Qt(new Ac(5.5,7.6,36),new Si({color:8188116,side:li,transparent:!0,opacity:.95,depthTest:!1}));di.renderOrder=24,jn.renderOrder=25,Un.add(di,jn),Un.visible=!1,I.add(Un);const Ti=new qw;Ti.load("./data/airway.glb",Ve=>{Ve.scene.traverse(We=>{We.isMesh&&(We.geometry.computeVertexNormals(),it.add(new Qt(We.geometry,Ce)),Ge.add(new Qt(We.geometry,ye)))})});let zi=!1,wi=!1;const bs=()=>{zi||(zi=!0,Ti.load("./data/lungs.glb",Ve=>{Ve.scene.traverse(We=>{if(We.isMesh){We.geometry.computeVertexNormals();const et=new Qt(We.geometry,ot);et.renderOrder=2,be.add(et)}})}))},xr=()=>{wi||(wi=!0,Ti.load("./data/vessels.glb",Ve=>{Ve.scene.traverse(We=>{if(We.isMesh){We.geometry.computeVertexNormals();const et=new Qt(We.geometry,Se);et.renderOrder=1,pt.add(et)}})},void 0,()=>{}))},Jr=()=>{const Ve=K.clientWidth||window.innerWidth,We=K.clientHeight||window.innerHeight;ee.aspect=Ve/We,ee.updateProjectionMatrix(),_e.setSize(Ve,We)};window.addEventListener("resize",Jr);const On=_e.domElement,Qr=Ve=>{v.current==="broncho"&&(rt.current.dragging=!0,rt.current.lastX=Ve.clientX,rt.current.lastY=Ve.clientY,Ie(!0),J(We=>({...We,drag:!0})))},es=Ve=>{if(!rt.current.dragging||v.current!=="broncho")return;const We=Ve.clientX-rt.current.lastX,et=Ve.clientY-rt.current.lastY;rt.current.lastX=Ve.clientX,rt.current.lastY=Ve.clientY;const st=55*Math.PI/180;rt.current.targetYaw=Math.max(-st,Math.min(st,rt.current.targetYaw-We*.005)),rt.current.targetPitch=Math.max(-st*.7,Math.min(st*.7,rt.current.targetPitch-et*.0045)),F(Math.round(-rt.current.targetYaw*180/Math.PI))},Rs=()=>{rt.current.dragging&&(rt.current.dragging=!1,Ie(!1),J(Ve=>({...Ve,drag:!1})))};On.addEventListener("pointerdown",Qr),window.addEventListener("pointermove",es),window.addEventListener("pointerup",Rs);let R=v.current,X=0,ce=0,ue=performance.now(),Y=0,Re=performance.now(),Ae=60;const qe=new k,Xe=new k,ht=Ve=>{if(qe.copy(Ve).project(ee),qe.z>1)return null;const We=K.clientWidth||window.innerWidth,et=K.clientHeight||window.innerHeight;return{x:(qe.x*.5+.5)*We,y:(-qe.y*.5+.5)*et}},dt=Ve=>{var Xn;ce=requestAnimationFrame(dt);const We=Math.min(.05,(Ve-ue)/1e3);ue=Ve;const et=Ve*.001,st=v.current,lt=d.current;Ce.uniforms.uTime.value=et,ye.uniforms.uTime.value=et,ot.uniforms.uTime.value=et,Se.uniforms.uTime.value=et,De.uniforms.uTime.value=et,st!==R&&(st==="3d"?(ee.up.set(0,1,0),ee.fov=44,ee.updateProjectionMatrix(),(R==="broncho"||R==="ct")&&(ee.position.set(0,6,130),pe.target.set(0,-10,0)),Fe.current={active:!0,targetPos:new k(0,12,325),targetLook:new k(0,-10,0)}):st==="global"?(ee.up.set(0,1,0),ee.fov=46,ee.updateProjectionMatrix(),R==="broncho"&&(ee.position.set(lt.smoothPos.x*.5,lt.smoothPos.y+15,165),pe.target.copy(lt.smoothPos)),Fe.current={active:!0,targetPos:new k(0,14,385),targetLook:new k(0,-14,0)}):st==="broncho"&&(Fe.current.active=!1,ee.fov=68,ee.updateProjectionMatrix(),rt.current.targetYaw=0,rt.current.targetPitch=0,F(0)),R=st);let Ke=0;(st==="broncho"||st==="global")&&(se.current.w?Ke=28:se.current.s?Ke=-28:de.current&&st==="broncho"&&(Ke=16.5));const Ht=lt.getState(We,Ke),Pt=st==="broncho"||st==="ct"&&_.current;it.visible=Pt,Ge.visible=st==="3d"||st==="global"&&ge.current.airway,be.visible=st==="global"&&ge.current.lungs,pt.visible=st==="global"&&ge.current.vessels,at.visible=st==="global",on.visible=st==="global"&&ge.current.airflow&&Pe>0,pe.enabled=st==="3d"||st==="global",be.visible&&bs(),pt.visible&&xr();const ln=L.current;if(ln&&(st==="3d"||st==="global")?(Un.visible=!0,Un.position.set(...ln.pos),jn.lookAt(ee.position),jn.scale.setScalar(1+Math.sin(et*4.5)*.16)):Un.visible=!1,st==="ct"){ee.fov=64,ee.updateProjectionMatrix();const vt=new k(...t.carinaPos),Wt=vt.clone().add(new k(0,26,0));ee.position.copy(Wt),ee.up.set(0,0,1),ee.lookAt(vt.clone().add(new k(0,-10,0))),Ce.uniforms.uLightPos.value.copy(Wt),Ce.uniforms.uLightDir.value.set(0,-1,0)}else if(st==="broncho"){const vt=rt.current;!vt.dragging&&Math.abs(Ke)>.1&&(vt.targetYaw*=Math.exp(-We*2.5),vt.targetPitch*=Math.exp(-We*2.5)),vt.yaw+=(vt.targetYaw-vt.yaw)*Math.min(1,We*11),vt.pitch+=(vt.targetPitch-vt.pitch)*Math.min(1,We*11);const Wt=Ht.tangent.clone().normalize(),_t=Ht.up.clone().normalize(),$t=new k().crossVectors(Wt,_t).normalize(),wn=Math.sin(et*1.45)*.18*Pe,Ut=Math.cos(et*1.45)*.14*Pe,Yt=Ht.pos.clone().addScaledVector($t,wn).addScaledVector(_t,Ut),An=new Ei().setFromAxisAngle(_t,vt.yaw),Cs=new Ei().setFromAxisAngle($t,vt.pitch),Ps=Wt.clone().applyQuaternion(An).applyQuaternion(Cs).normalize();ee.position.copy(Yt),ee.up.copy(_t),ee.lookAt(Yt.clone().addScaledVector(Ps,25)),Ce.uniforms.uLightPos.value.copy(Yt),Ce.uniforms.uLightDir.value.copy(Ps)}else{if(Fe.current.active){const vt=1-Math.exp(-We*5.8);ee.position.lerp(Fe.current.targetPos,vt),pe.target.lerp(Fe.current.targetLook,vt),ee.position.distanceTo(Fe.current.targetPos)<.6&&pe.target.distanceTo(Fe.current.targetLook)<.6&&(Fe.current.active=!1)}if(pe.autoRotate=st==="3d"&&Ne.current&&!Fe.current.active,pe.autoRotateSpeed=.65,pe.update(),st==="global"){if(Be(lt),wt&&W){const Wt=Math.max(2,Math.floor(fe/48*Ht.routeFraction)),_t=Math.min(fe,Wt*48);wt.geometry.setDrawRange(0,_t),W.geometry.setDrawRange(0,_t)}if(an.position.copy(Ht.pos),hi.position.copy(Ht.pos),hi.lookAt(ee.position),hi.scale.setScalar(1+Math.sin(et*4.5)*.18),on.visible&&lt.routeCurve){const vt=Kt.attributes.position,Wt=vt.array;for(let _t=0;_t<Oe;_t++){const $t=Vt[_t],wn=($t.offset+et*$t.speed)%1;lt.routeCurve.getPoint(wn,Xe);const Ut=(1-wn*.65)*$t.jitterRad;Wt[_t*3]=Xe.x+Math.cos($t.jitterAngle+et*2)*Ut,Wt[_t*3+1]=Xe.y,Wt[_t*3+2]=Xe.z+Math.sin($t.jitterAngle+et*2)*Ut}vt.needsUpdate=!0}}}if(_e.render(I,ee),Y++,Ve-Re>=750&&(Ae=Math.round(Y*1e3/(Ve-Re)),Y=0,Re=Ve),(st==="broncho"||st==="global")&&(L.current||(Xn=f.current)==null||Xn.call(f,Ht.uvw),p.current&&(p.current.textContent=`沿程 ${Ht.arcLengthMm.toFixed(1)} mm · ${Ae} FPS`),m.current)){const vt=Math.max(.04,Math.min(1,Ht.arcLengthMm/Math.max(Ht.totalRouteMm,1)));m.current.style.transform=`scaleX(${vt})`}if(Ve-X>80){X=Ve;const vt=st==="broncho"?Ht.upcomingLabels.map(Ut=>{const Yt=ht(Ut.pos);return Yt?{...Ut,sx:Yt.x,sy:Yt.y}:null}).filter(Boolean):[],Wt=P.current,_t=Wt==="off"?0:Wt==="core"?1:2,$t=(st==="3d"||st==="global")&&_t>0?E.current.filter(Ut=>Ut.tier<=_t&&(!Ut.requiresGlobal||st==="global")).map(Ut=>{const Yt=ht(new k(...Ut.pos));return Yt?{...Ut,sx:Yt.x,sy:Yt.y}:null}).filter(Boolean):[],wn=st==="global"?ht(Ht.pos):null;z(Ut=>({displayName:Ht.displayName,initialUvw:Ht.uvw,upcomingLabels:vt,atlasPins:$t,currentPosScreen:wn}))}};return ce=requestAnimationFrame(dt),()=>{cancelAnimationFrame(ce),pe.removeEventListener("start",je),window.removeEventListener("resize",Jr),On.removeEventListener("pointerdown",Qr),window.removeEventListener("pointermove",es),window.removeEventListener("pointerup",Rs),pe.dispose(),_e.dispose(),On.parentNode===K&&K.removeChild(On)}},[t]);const mn=ze.useCallback(K=>{me(!1),se.current[K]=!0,J(Je=>({...Je,[K]:!0}))},[]),yt=ze.useCallback(K=>{se.current[K]=!1,J(Je=>({...Je,[K]:!1}))},[]),Et=ze.useMemo(()=>H==="all"?M:M.filter(K=>K.category===H),[M,H]);return D.jsxs("div",{style:{position:"absolute",inset:0,overflow:"hidden"},children:[D.jsx("div",{ref:u,style:{position:"absolute",inset:0,cursor:o==="broncho"?oe?"grabbing":"grab":"default"}}),o==="broncho"&&D.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",background:"radial-gradient(circle at center, transparent 54%, rgba(0,0,0,0.44) 100%)"}}),(o==="3d"||o==="global")&&a&&b.atlasPins.length>0&&(()=>{const K=window.innerWidth,Je=window.innerHeight,Pe=C?350:o==="global"?236:24,I=o==="global"?K-228:K-24,A=82,ne=Je-96,ee=b.atlasPins.filter(ye=>ye.sx>30&&ye.sx<K-30&&ye.sy>60&&ye.sy<Je-50),_e=(ye,ot)=>{const Se=[...ye].sort((be,pt)=>be.sy-pt.sy),De=28,it=o==="global"&&ot==="right"&&!re?Math.min(ne,Je-275):ne,Ge=Se.map(be=>({...be,ly:Math.max(A,Math.min(it,be.sy))}));for(let be=1;be<Ge.length;be++)Ge[be].ly-Ge[be-1].ly<De&&(Ge[be].ly=Ge[be-1].ly+De);if(Ge.length>0&&Ge[Ge.length-1].ly>it){Ge[Ge.length-1].ly=it;for(let be=Ge.length-2;be>=0;be--)Ge[be+1].ly-Ge[be].ly<De&&(Ge[be].ly=Ge[be+1].ly-De)}return Ge.map(be=>{const pt=be.tier===1,at=ot==="left"?Math.max(Pe+125,Math.min(be.sx-(pt?78:44),K*.44)):Math.min(I-125,Math.max(be.sx+(pt?78:44),K*.56));return{...be,lx:at}})},pe=_e(ee.filter(ye=>ye.side==="left"),"left"),je=_e(ee.filter(ye=>ye.side!=="left"),"right"),Ce=[...pe,...je];return D.jsxs("div",{style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:11},children:[D.jsx("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},children:Ce.map(ye=>{const ot=(U==null?void 0:U.id)===ye.id,Se=ye.tier===1,De=ye.side==="left"?Math.min(ye.sx-12,(ye.sx+ye.lx)*.5):Math.max(ye.sx+12,(ye.sx+ye.lx)*.5);return D.jsxs("g",{children:[D.jsx("polyline",{points:`${ye.sx},${ye.sy} ${De},${ye.ly} ${ye.lx},${ye.ly}`,fill:"none",stroke:ot?"rgba(253,230,138,0.88)":Se?"rgba(255,255,255,0.48)":"rgba(124,240,212,0.38)",strokeWidth:"1"}),D.jsx("circle",{cx:ye.sx,cy:ye.sy,r:ot?4.5:3.5,fill:ot?"#fde68a":Se?"#ffffff":"#7cf0d4",stroke:"#05070a",strokeWidth:"1.4"})]},`ln-${ye.id}`)})}),Ce.map(ye=>{const ot=(U==null?void 0:U.id)===ye.id,Se=ye.tier===1,De=ye.side==="left";return D.jsx("button",{onClick:()=>It(ye),style:{position:"absolute",left:De?ye.lx-6:ye.lx+6,top:ye.ly,transform:De?"translate(-100%, -50%)":"translate(0, -50%)",whiteSpace:"nowrap",padding:Se?"3px 9px":"2px 8px",borderRadius:999,border:"1px solid",borderColor:ot?"rgba(253,230,138,0.85)":Se?"rgba(255,255,255,0.22)":"rgba(124,240,212,0.28)",background:ot?"rgba(253,230,138,0.18)":"rgba(8, 12, 18, 0.80)",color:ot?"#fde68a":Se?"rgba(255,255,255,0.94)":"rgba(220,248,242,0.88)",fontSize:Se?11.5:10.5,fontWeight:ot||Se?500:400,backdropFilter:"blur(8px)",pointerEvents:"auto",cursor:"pointer",transition:"border-color 140ms ease, background-color 140ms ease"},children:ye.name},ye.id)})]})})(),(o==="3d"||o==="global")&&a&&C&&D.jsxs("aside",{className:"glass-card fade-in",style:{position:"absolute",left:24,top:72,bottom:84,width:310,display:"flex",flexDirection:"column",zIndex:25,overflow:"hidden",borderColor:"rgba(124,240,212,0.22)"},children:[D.jsxs("div",{style:{padding:"14px 16px 10px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[D.jsxs("div",{children:[D.jsxs("div",{style:{fontSize:13.5,fontWeight:600,display:"flex",alignItems:"center",gap:6},children:[D.jsx(ph,{size:14,color:"#7cf0d4"}),D.jsx("span",{children:"呼吸系统解剖图谱"})]}),D.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginTop:2},children:"系统解剖学(第10版) · 影像解剖学(第3版)"})]}),D.jsx("button",{className:"btn-pill",style:{padding:5},onClick:()=>w(!1),children:D.jsx(nd,{size:13})})]}),D.jsxs("div",{style:{padding:"8px 12px",display:"flex",flexWrap:"wrap",gap:5,borderBottom:"1px solid rgba(255,255,255,0.06)"},children:[D.jsxs("button",{onClick:()=>N("all"),style:{padding:"3px 8px",borderRadius:999,border:"1px solid",borderColor:H==="all"?"var(--mint)":"rgba(255,255,255,0.12)",background:H==="all"?"var(--mint-soft)":"transparent",color:H==="all"?"var(--mint)":"var(--text-secondary)",fontSize:10.5,cursor:"pointer"},children:["全部 (",M.length,")"]}),KA.map(K=>D.jsx("button",{onClick:()=>N(K.id),style:{padding:"3px 8px",borderRadius:999,border:"1px solid",borderColor:H===K.id?K.color:"rgba(255,255,255,0.12)",background:H===K.id?"rgba(255,255,255,0.10)":"transparent",color:H===K.id?K.color:"var(--text-secondary)",fontSize:10.5,cursor:"pointer"},children:K.label},K.id))]}),D.jsx("div",{className:"atlas-scroll",style:{flex:1,padding:"8px 10px",display:"flex",flexDirection:"column",gap:6},children:Et.map(K=>{const Je=(U==null?void 0:U.id)===K.id;return D.jsxs("button",{onClick:()=>It(K),style:{textAlign:"left",padding:"9px 11px",borderRadius:10,border:"1px solid",borderColor:Je?"rgba(124,240,212,0.65)":"rgba(255,255,255,0.07)",background:Je?"rgba(124,240,212,0.12)":"rgba(255,255,255,0.03)",cursor:"pointer",transition:"border-color 140ms ease, background-color 140ms ease"},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[D.jsx("span",{style:{fontSize:12.5,fontWeight:500,color:Je?"#7cf0d4":"#ffffff"},children:K.name}),D.jsx(xx,{size:12,color:Je?"#7cf0d4":"rgba(255,255,255,0.3)"})]}),D.jsx("div",{className:"mono",style:{fontSize:10,color:"var(--text-muted)",marginTop:2},children:K.en}),D.jsx("div",{style:{fontSize:10.5,color:"var(--text-secondary)",marginTop:4},children:K.metrics})]},K.id)})})]}),(o==="3d"||o==="global")&&a&&U&&D.jsxs("div",{className:"glass-card fade-in",style:{position:"absolute",left:C?348:24,bottom:84,width:320,padding:"14px 16px",zIndex:24,borderColor:"rgba(253,230,138,0.38)",boxShadow:"0 14px 40px rgba(0,0,0,0.65)"},children:[D.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8},children:[D.jsxs("div",{children:[D.jsx("div",{style:{fontSize:15,fontWeight:600,color:"#fde68a"},children:U.name}),D.jsx("div",{className:"mono",style:{fontSize:10.5,color:"var(--text-muted)",marginTop:2},children:U.en})]}),D.jsx("button",{className:"btn-pill",style:{padding:4},onClick:()=>G(null),children:D.jsx(nd,{size:12})})]}),D.jsx("div",{className:"mono",style:{marginTop:8,padding:"5px 8px",borderRadius:6,background:"rgba(124,240,212,0.10)",border:"1px solid rgba(124,240,212,0.22)",fontSize:11,color:"#7cf0d4"},children:U.metrics}),D.jsxs("div",{style:{marginTop:10,fontSize:12,lineHeight:1.55,color:"rgba(255,255,255,0.88)"},children:[D.jsx("span",{style:{color:"#f5b87c",fontWeight:600},children:"系统解剖："}),U.textbook]}),D.jsxs("div",{style:{marginTop:7,fontSize:12,lineHeight:1.55,color:"rgba(255,255,255,0.75)"},children:[D.jsx("span",{style:{color:"#60a5fa",fontWeight:600},children:"影像与内镜："}),U.imaging]}),!U.requiresGlobal&&D.jsx("button",{className:"btn-mint",style:{marginTop:12,width:"100%",justifyContent:"center",padding:"7px 14px",fontSize:12},onClick:()=>q(U),children:"进入此处虚拟支气管镜 →"})]}),o==="3d"&&a&&D.jsxs(D.Fragment,{children:[!C&&D.jsxs("div",{style:{position:"absolute",left:28,bottom:28,zIndex:12},children:[D.jsxs("div",{className:"mono",style:{fontSize:11.5,color:"var(--text-secondary)",letterSpacing:"0.06em"},children:[i.origShape[2]," 层 CT · 精细解剖三维重建"]}),D.jsx("div",{style:{fontSize:21,fontWeight:500,marginTop:4,letterSpacing:"0.02em"},children:"气管与支气管树（18 项教材解剖）"}),D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:10},children:[D.jsxs("button",{className:"btn-pill",onClick:()=>w(!0),style:{borderColor:"rgba(124,240,212,0.45)",color:"#7cf0d4",fontSize:12},children:[D.jsx(ph,{size:13}),D.jsx("span",{children:"打开解剖图谱"})]}),D.jsx("div",{className:"glass-pill",style:{display:"flex",padding:2,gap:2},children:[{id:"core",label:"精简"},{id:"lobar",label:"叶段标注"},{id:"off",label:"纯净"}].map(K=>D.jsx("button",{onClick:()=>x(K.id),style:{padding:"3px 9px",borderRadius:999,border:"none",fontSize:11,cursor:"pointer",background:S===K.id?"rgba(124,240,212,0.22)":"transparent",color:S===K.id?"var(--mint)":"var(--text-secondary)"},children:K.label},K.id))})]})]}),D.jsxs("div",{style:{position:"absolute",right:28,bottom:28,display:"flex",alignItems:"center",gap:12,zIndex:12},children:[D.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:4,gap:2},children:[D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"重置视角",onClick:()=>{var K;return(K=ft.current)==null?void 0:K.call(ft)},children:D.jsx(C0,{size:15})}),D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px",color:ve?"var(--mint)":void 0},title:ve?"暂停自动旋转":"开启自动旋转",onClick:()=>Te(K=>!K),children:D.jsx(P0,{size:15})})]}),D.jsx("button",{className:"btn-mint",onClick:()=>{var K;(K=d.current)==null||K.resetToStart(),w(!1),G(null),e("broncho")},children:"进入气道 →"})]})]}),(o==="broncho"||o==="global")&&a&&D.jsxs(D.Fragment,{children:[!C&&D.jsxs("div",{style:{position:"absolute",left:28,top:72,zIndex:18,pointerEvents:"none"},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[D.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:"#ffffff",boxShadow:"0 0 10px rgba(255,255,255,0.85)"}}),D.jsx("span",{style:{fontSize:16,fontWeight:500,letterSpacing:"0.02em",textShadow:"0 2px 10px rgba(0,0,0,0.8)"},children:b.displayName})]}),D.jsx("div",{ref:p,className:"mono",style:{fontSize:12,color:"rgba(255,255,255,0.72)",marginTop:4,marginLeft:15},children:"沿程 14.0 mm"}),D.jsx("div",{style:{width:118,height:2,background:"rgba(255,255,255,0.18)",borderRadius:2,marginTop:8,marginLeft:15,overflow:"hidden"},children:D.jsx("div",{ref:m,style:{width:"100%",height:"100%",transformOrigin:"left center",transform:"scaleX(0.08)",background:"var(--mint)",boxShadow:"0 0 8px var(--mint)"}})}),o==="broncho"&&D.jsx("div",{style:{marginTop:14,marginLeft:15,pointerEvents:"auto",display:"flex",gap:8},children:D.jsxs("button",{className:"btn-pill",style:{fontSize:11.5,padding:"5px 12px",background:"rgba(8, 12, 18, 0.78)",backdropFilter:"blur(12px)",borderColor:Q?"var(--mint)":"rgba(255,255,255,0.24)",color:Q?"var(--mint)":"#ffffff"},onClick:()=>me(K=>!K),children:[Q?D.jsx(Ex,{size:12}):D.jsx(Tx,{size:12}),D.jsx("span",{children:Q?"暂停自动漫游":"自动漫游"})]})})]}),o==="global"&&!C&&D.jsxs("div",{className:"glass-card fade-in",style:{position:"absolute",left:28,top:162,width:196,padding:"14px 15px",zIndex:20},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"var(--text-secondary)"},children:[D.jsx("span",{children:"❖"}),D.jsx("span",{children:"显示图层"})]}),D.jsxs("button",{onClick:()=>w(!0),style:{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 7px",borderRadius:999,border:"1px solid rgba(124,240,212,0.4)",background:"rgba(124,240,212,0.12)",color:"#7cf0d4",fontSize:10.5,cursor:"pointer"},children:[D.jsx(ph,{size:10}),D.jsx("span",{children:"解剖图谱"})]})]}),D.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:[{key:"airway",label:"支气管树",color:"#f09c5a"},{key:"vessels",label:"肺动静脉",color:"#e25c75"},{key:"lungs",label:"双肺轮廓",color:"#45c7f5"},{key:"airflow",label:"呼吸气流粒子",color:"#7cf0d4"}].map(K=>D.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12},children:[D.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:K.color}}),D.jsx("span",{style:{color:le[K.key]?"var(--text-primary)":"var(--text-muted)"},children:K.label})]}),D.jsx("button",{"aria-label":`切换${K.label}`,className:`toggle-switch ${le[K.key]?"on":""}`,onClick:()=>ie(Je=>({...Je,[K.key]:!Je[K.key]}))})]},K.key))}),D.jsxs("div",{style:{marginTop:12,paddingTop:10,borderTop:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[D.jsx("span",{style:{fontSize:11,color:"var(--text-secondary)"},children:"标注密度"}),D.jsx("button",{onClick:()=>x(K=>K==="lobar"?"core":K==="core"?"off":"lobar"),style:{padding:"2px 8px",borderRadius:999,border:"1px solid rgba(255,255,255,0.16)",background:"rgba(255,255,255,0.06)",color:"var(--text-primary)",fontSize:10.5,cursor:"pointer"},children:S==="lobar"?"叶段全览":S==="core"?"精简主干":"已隐藏"})]})]}),o==="global"&&b.currentPosScreen&&!U&&(()=>{const K=b.currentPosScreen,Je=K.x>window.innerWidth*.48,Pe=Je?-82:76,I=Je?K.x+Pe-64:K.x+Pe;return D.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:15},children:[D.jsx("line",{x1:K.x,y1:K.y,x2:K.x+Pe,y2:K.y+30,stroke:"rgba(124,240,212,0.75)",strokeWidth:"1"}),D.jsx("rect",{x:I,y:K.y+18,width:"64",height:"22",rx:"6",fill:"rgba(10,16,22,0.88)",stroke:"rgba(124,240,212,0.55)"}),D.jsx("text",{x:I+32,y:K.y+33,textAnchor:"middle",fill:"#ffffff",fontSize:"11",children:"当前位置"})]})})(),o==="broncho"&&b.upcomingLabels.length>0&&D.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:16},children:b.upcomingLabels.map((K,Je)=>{const Pe=K.isCarina?-56:Je%2===0?-42:34,I=K.isCarina?0:K.sx<window.innerWidth*.5?-54:54;return D.jsxs("div",{style:{position:"absolute",left:K.sx,top:K.sy},children:[D.jsx("div",{style:{position:"absolute",left:-4,top:-4,width:8,height:8,borderRadius:"50%",background:K.selected?"var(--mint)":"#ffffff",boxShadow:K.selected?"0 0 12px var(--mint)":"0 0 8px rgba(255,255,255,0.8)",border:"1.5px solid rgba(0,0,0,0.6)"}}),D.jsx("svg",{style:{position:"absolute",left:-120,top:-120,width:240,height:240,overflow:"visible",pointerEvents:"none"},children:D.jsx("line",{x1:"120",y1:"120",x2:120+I,y2:120+Pe,stroke:K.selected?"rgba(124,240,212,0.85)":"rgba(255,255,255,0.5)",strokeWidth:"1"})}),D.jsxs("button",{onClick:()=>{var A;K.branchId!==null&&((A=d.current)==null||A.selectBranchById(K.branchId))},style:{position:"absolute",left:I,top:Pe,transform:"translate(-50%, -50%)",whiteSpace:"nowrap",padding:K.isCarina?"3px 9px":"4px 12px",borderRadius:999,border:"1px solid",borderColor:K.selected?"var(--mint)":"rgba(255,255,255,0.28)",background:K.selected?"var(--mint)":"rgba(12, 16, 22, 0.72)",color:K.selected?"#051f1a":"#ffffff",fontSize:12,fontWeight:K.selected?600:400,backdropFilter:"blur(10px)",pointerEvents:K.branchId!==null?"auto":"none",cursor:K.branchId!==null?"pointer":"default",boxShadow:K.selected?"0 0 18px rgba(124,240,212,0.4)":"0 4px 14px rgba(0,0,0,0.45)"},children:[K.label," ",K.selected?"→":""]})]},K.id)})}),o==="broncho"&&(oe||Math.abs(Z)>=2)&&D.jsxs("div",{className:"glass-pill fade-in",style:{position:"absolute",left:"50%",bottom:28,transform:"translateX(-50%)",padding:"7px 16px",display:"flex",alignItems:"center",gap:12,fontSize:12,zIndex:20},children:[D.jsx(td,{size:13,color:"#7cf0d4"}),D.jsx("span",{className:"mono",style:{minWidth:66},children:Z===0?"正前方 0°":Z>0?`向右 ${Z}°`:`向左 ${Math.abs(Z)}°`}),D.jsx("div",{style:{position:"relative",width:72,height:2,background:"rgba(255,255,255,0.2)"},children:D.jsx("div",{style:{position:"absolute",left:`${50+Z/55*45}%`,top:-3,width:8,height:8,borderRadius:"50%",background:"var(--mint)",transform:"translateX(-50%)"}})})]}),o==="global"&&D.jsxs("button",{className:"glass-pill fade-in",onClick:()=>e("broncho"),style:{position:"absolute",left:"50%",top:66,transform:"translateX(-50%)",padding:"6px 15px",display:"flex",alignItems:"center",gap:7,fontSize:11.5,color:"rgba(255,255,255,0.90)",whiteSpace:"nowrap",cursor:"pointer",zIndex:20},children:[D.jsx(R0,{size:13,color:"#7cf0d4"}),D.jsx("span",{children:"全局视角 · 空格返回镜内"})]}),D.jsxs("div",{style:{position:"absolute",left:28,bottom:24,display:"grid",gridTemplateColumns:"auto auto",gap:"8px 20px",alignItems:"center",fontSize:11.5,color:"rgba(255,255,255,0.72)",zIndex:20},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[D.jsx("button",{className:`key-cap ${B.w?"active":""}`,onPointerDown:()=>mn("w"),onPointerUp:()=>yt("w"),onPointerLeave:()=>yt("w"),children:"W"}),D.jsx("button",{className:`key-cap ${B.s?"active":""}`,onPointerDown:()=>mn("s"),onPointerUp:()=>yt("s"),onPointerLeave:()=>yt("s"),children:"S"}),D.jsx("span",{style:{marginLeft:4},children:"前进 / 后退"})]}),D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[D.jsx("span",{className:`key-cap ${B.drag?"active":""}`,children:D.jsx(td,{size:12})}),D.jsx("span",{style:{marginLeft:4},children:"转动视角"})]}),D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[D.jsx("button",{className:`key-cap ${B.left?"active":""}`,onClick:()=>{var K;return(K=d.current)==null?void 0:K.selectBranchStep(-1)},children:"←"}),D.jsx("button",{className:`key-cap ${B.right?"active":""}`,onClick:()=>{var K;return(K=d.current)==null?void 0:K.selectBranchStep(1)},children:"→"}),D.jsx("span",{style:{marginLeft:4},children:"选择分支"})]}),D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[D.jsx("button",{className:`key-cap ${o==="global"||B.space?"active":""}`,style:{padding:"0 10px"},onClick:()=>e(o==="global"?"broncho":"global"),children:"空格"}),D.jsx("span",{style:{marginLeft:4},children:o==="global"?"返回镜内":"全局视角"})]})]}),D.jsx(ZA,{volumeBytes:s,meta:i,initialUvw:b.initialUvw,syncRef:f,triplanar:re,onToggleTriplanar:()=>$(K=>!K),onWheelScrub:K=>{var Je;me(!1),G(null),(Je=d.current)==null||Je.nudge(K)}})]})]})}function w0(){return D.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round",children:[D.jsx("path",{d:"M12 2v8"}),D.jsx("path",{d:"M12 10l-5 5"}),D.jsx("path",{d:"M12 10l5 5"}),D.jsx("path",{d:"M7 15l-3 4"}),D.jsx("path",{d:"M7 15l1 5"}),D.jsx("path",{d:"M17 15l3 4"}),D.jsx("path",{d:"M17 15l-1 5"}),D.jsx("path",{d:"M10 4h4",opacity:"0.5"}),D.jsx("path",{d:"M10 7h4",opacity:"0.5"})]})}function QA(){const[o,e]=ze.useState({done:!1,pct:0,msg:"正在加载胸部 CT 元数据..."}),[t,i]=ze.useState(null),[s,a]=ze.useState(null),[c,u]=ze.useState(null),[d,f]=ze.useState(null),[p,m]=ze.useState("ct"),[v,_]=ze.useState(!0),[M,E]=ze.useState(!1),[S,x]=ze.useState(!1);ze.useEffect(()=>{let N=!1;async function U(b,z){const le=await fetch(b);if(!le.ok)throw new Error(`HTTP ${le.status}: ${b}`);const ie=Number(le.headers.get("content-length"))||0;if(!le.body||!ie)return new Uint8Array(await le.arrayBuffer());const ge=le.body.getReader(),re=[];let $=0;for(;;){const{done:J,value:Z}=await ge.read();if(J)break;re.push(Z),$+=Z.length,z==null||z($,ie)}const se=new Uint8Array($);let B=0;for(const J of re)se.set(J,B),B+=J.length;return se}async function G(b){const z=new DecompressionStream("gzip"),le=new Blob([b]).stream().pipeThrough(z),ie=await new Response(le).arrayBuffer();return new Uint8Array(ie)}async function L(){try{e({done:!1,pct:12,msg:"加载 AeroPath 胸部 CT 元数据与中心线树..."});const[b,z]=await Promise.all([fetch("./data/ct_meta.json"),fetch("./data/centerline.json")]);if(!b.ok||!z.ok)throw new Error("预处理数据尚未就绪，请先运行 preprocess.py");const le=await b.json(),ie=await z.json();if(N)return;u(ie);const ge=window.location.hostname,re=ge==="localhost"||ge==="127.0.0.1"||ge.startsWith("192.168.")||ge.startsWith("100."),$=window.innerWidth<900;if(typeof DecompressionStream<"u"&&($||!re)){e({done:!1,pct:22,msg:"加载轻量化三维 CT 体积（约 3.1 MB）..."});const J=await fetch("./data/ct_mob_manifest.json");if(!J.ok)throw new Error("无法读取轻量化 CT 清单");const Z=await J.json(),F=Z.totalBytes,oe=new Uint8Array(F);let Ie=0;for(let me=0;me<Z.chunks.length;me++){const de=Z.chunks[me];let ve=null;for(let Te=0;Te<3;Te++)try{ve=await U(`./data/${de.name}`,Ne=>{if(N)return;const Fe=Ie+Ne,rt=22+Math.round(Fe/F*70);e({done:!1,pct:rt,msg:`下载三维 CT ${(Fe/1e6).toFixed(1)} / ${(F/1e6).toFixed(1)} MB (${me+1}/${Z.chunks.length})...`})});break}catch(Ne){if(Te===2)throw Ne;await new Promise(Fe=>setTimeout(Fe,600))}if(N)return;oe.set(ve,Ie),Ie+=ve.length}e({done:!1,pct:94,msg:"正在解压三维 CT 体积..."});const Q=await G(oe);if(N)return;a({...le,texShape:Z.texShape}),f(Q)}else{a(le),e({done:!1,pct:30,msg:"加载 575 层高清三维 CT 体积..."});const J=await U("./data/ct_volume.bin",(Z,F)=>{if(N)return;const oe=30+Math.round(Z/F*65);e({done:!1,pct:oe,msg:`加载高清三维 CT ${(Z/1e6).toFixed(1)} / ${(F/1e6).toFixed(1)} MB...`})});if(N)return;f(J)}e({done:!0,pct:100,msg:"就绪"})}catch(b){N||i(b.message||String(b))}}return L(),()=>{N=!0}},[]);const P=()=>{var N,U,G;document.fullscreenElement?(G=document.exitFullscreen)==null||G.call(document):(U=(N=document.documentElement).requestFullscreen)==null||U.call(N)},C=()=>{p==="global"?m("broncho"):p==="broncho"?m("3d"):p==="3d"&&m("ct")},w=p==="broncho"?"虚拟支气管镜":"气道漫游",H=p==="ct"?"CHEST CT":p==="3d"||p==="global"?"3D VIEW":"";return t?D.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12},children:[D.jsx("div",{style:{fontSize:18,color:"#f87171"},children:"加载失败"}),D.jsx("div",{className:"mono",style:{fontSize:13,color:"var(--text-secondary)"},children:t})]}):!o.done||!s||!c||!d?D.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:18,background:"#05070a"},children:[D.jsx("div",{style:{color:"var(--mint)"},children:D.jsx(w0,{})}),D.jsx("div",{style:{fontSize:16,fontWeight:500,letterSpacing:"0.04em"},children:"气道漫游 · AeroPath 实景三维重建"}),D.jsx("div",{style:{width:240,height:3,background:"rgba(255,255,255,0.12)",borderRadius:4,overflow:"hidden"},children:D.jsx("div",{style:{width:`${o.pct}%`,height:"100%",background:"var(--mint)",transition:"width 0.3s ease"}})}),D.jsx("div",{className:"mono",style:{fontSize:12,color:"var(--text-secondary)"},children:o.msg})]}):D.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",background:"#05070a",overflow:"hidden"},children:[D.jsx(JA,{mode:p,setMode:m,treeData:c,meta:s,volumeBytes:d,showHud:v,portalActive:S}),p==="ct"&&D.jsx(Cx,{volumeBytes:d,meta:s,showHud:v,onPortalProgress:N=>x(N>0),onTriggerEnter3D:()=>{x(!1),m("3d")}}),D.jsxs("header",{style:{position:"absolute",top:0,left:0,right:0,height:60,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,zIndex:30,pointerEvents:"none",whiteSpace:"nowrap"},children:[D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,pointerEvents:"auto",flexShrink:0},children:[D.jsxs("button",{className:"btn-pill",onClick:C,style:{opacity:p==="ct"?.55:1,padding:"5px 11px",whiteSpace:"nowrap"},children:[D.jsx(vx,{size:13}),D.jsx("span",{children:p==="ct"?"退出":"返回"})]}),D.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,whiteSpace:"nowrap"},children:[D.jsx("span",{style:{color:"rgba(255,255,255,0.9)",display:"inline-flex"},children:D.jsx(w0,{})}),D.jsx("span",{style:{fontSize:15,fontWeight:500,letterSpacing:"0.02em"},children:w}),H&&D.jsxs(D.Fragment,{children:[D.jsx("span",{style:{color:"rgba(255,255,255,0.22)"},children:"|"}),D.jsx("span",{className:"mono",style:{fontSize:11,letterSpacing:"0.12em",color:"var(--text-secondary)"},children:H})]})]}),D.jsx("div",{className:"glass-pill",style:{display:"flex",padding:3,gap:2,marginLeft:6},children:[{id:"ct",label:"CT 阅片"},{id:"3d",label:"3D 气道树"},{id:"broncho",label:"虚拟支气管镜"},{id:"global",label:"全局透视"}].map(N=>D.jsx("button",{onClick:()=>m(N.id),style:{padding:"4px 9px",borderRadius:999,border:"none",fontSize:11.5,whiteSpace:"nowrap",cursor:"pointer",background:p===N.id?"rgba(124,240,212,0.2)":"transparent",color:p===N.id?"var(--mint)":"var(--text-secondary)",fontWeight:p===N.id?600:400,transition:"all 0.15s ease"},children:N.label},N.id))})]}),D.jsx("div",{style:{display:"flex",alignItems:"center",gap:8,pointerEvents:"auto",flexShrink:0},children:D.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:3,gap:2},children:[D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 8px"},title:"操作指南",onClick:()=>E(N=>!N),children:D.jsx(_x,{size:15})}),D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 8px"},title:v?"隐藏界面元素":"显示界面元素",onClick:()=>_(N=>!N),children:v?D.jsx(R0,{size:15}):D.jsx(yx,{size:15})}),D.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 8px"},title:"全屏",onClick:P,children:D.jsx(Mx,{size:15})})]})})]}),M&&D.jsx("div",{style:{position:"absolute",inset:0,background:"rgba(0,0,0,0.65)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:50},onClick:()=>E(!1),children:D.jsxs("div",{className:"glass-card",style:{width:420,padding:24},onClick:N=>N.stopPropagation(),children:[D.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[D.jsx("span",{style:{fontSize:16,fontWeight:600},children:"操作指南 · 气道漫游"}),D.jsx("button",{className:"btn-pill",style:{padding:6},onClick:()=>E(!1),children:D.jsx(nd,{size:14})})]}),D.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10,fontSize:13,color:"var(--text-secondary)",lineHeight:1.6},children:[D.jsxs("div",{children:["• ",D.jsx("strong",{style:{color:"#fff"},children:"CT 阅片模式"}),"：鼠标滚轮翻层，右侧标尺拖动，",D.jsx("strong",{children:"双击或点击发光的气管截面"}),"穿入三维气道。"]}),D.jsxs("div",{children:["• ",D.jsx("strong",{style:{color:"#fff"},children:"3D 气道树模式"}),"：鼠标拖拽 360° 旋转、滚轮缩放，点击「进入气道 →」开启虚拟支气管镜。"]}),D.jsxs("div",{children:["• ",D.jsx("strong",{style:{color:"#fff"},children:"虚拟支气管镜"}),"：按住 ",D.jsx("code",{className:"mono",children:"W / S"})," 沿气道前进或后退；遇分叉时按 ",D.jsx("code",{className:"mono",children:"← / →"})," 或直接点击悬浮标签切换分支；鼠标拖拽转动内镜视角。"]}),D.jsxs("div",{children:["• ",D.jsx("strong",{style:{color:"#fff"},children:"三平面联动 & 全局视角"}),"：右下角点击「三平面」展开轴/冠/矢 MPR 实时联动；按 ",D.jsx("code",{className:"mono",children:"空格"})," 切换全局三维透视并开关支气管树、肺血管、双肺轮廓图层。"]})]})]})})]})}fx.createRoot(document.getElementById("root")).render(D.jsx(ox.StrictMode,{children:D.jsx(QA,{})}));
