(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function G0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Rd={exports:{}},Oa={},Pd={exports:{}},Rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jm;function px(){if(Jm)return Rt;Jm=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),p=Symbol.iterator;function v(O){return O===null||typeof O!="object"?null:(O=p&&O[p]||O["@@iterator"],typeof O=="function"?O:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(O,ne,He){this.props=O,this.context=ne,this.refs=E,this.updater=He||_}S.prototype.isReactComponent={},S.prototype.setState=function(O,ne){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ne,"setState")},S.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function x(){}x.prototype=S.prototype;function N(O,ne,He){this.props=O,this.context=ne,this.refs=E,this.updater=He||_}var P=N.prototype=new x;P.constructor=N,M(P,S.prototype),P.isPureReactComponent=!0;var A=Array.isArray,V=Object.prototype.hasOwnProperty,F={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function G(O,ne,He){var Q,pe={},we=null,ye=null;if(ne!=null)for(Q in ne.ref!==void 0&&(ye=ne.ref),ne.key!==void 0&&(we=""+ne.key),ne)V.call(ne,Q)&&!D.hasOwnProperty(Q)&&(pe[Q]=ne[Q]);var De=arguments.length-2;if(De===1)pe.children=He;else if(1<De){for(var Be=Array(De),Ke=0;Ke<De;Ke++)Be[Ke]=arguments[Ke+2];pe.children=Be}if(O&&O.defaultProps)for(Q in De=O.defaultProps,De)pe[Q]===void 0&&(pe[Q]=De[Q]);return{$$typeof:o,type:O,key:we,ref:ye,props:pe,_owner:F.current}}function I(O,ne){return{$$typeof:o,type:O.type,key:ne,ref:O.ref,props:O.props,_owner:O._owner}}function C(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function B(O){var ne={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(He){return ne[He]})}var he=/\/+/g;function te(O,ne){return typeof O=="object"&&O!==null&&O.key!=null?B(""+O.key):ne.toString(36)}function ge(O,ne,He,Q,pe){var we=typeof O;(we==="undefined"||we==="boolean")&&(O=null);var ye=!1;if(O===null)ye=!0;else switch(we){case"string":case"number":ye=!0;break;case"object":switch(O.$$typeof){case o:case e:ye=!0}}if(ye)return ye=O,pe=pe(ye),O=Q===""?"."+te(ye,0):Q,A(pe)?(He="",O!=null&&(He=O.replace(he,"$&/")+"/"),ge(pe,ne,He,"",function(Ke){return Ke})):pe!=null&&(C(pe)&&(pe=I(pe,He+(!pe.key||ye&&ye.key===pe.key?"":(""+pe.key).replace(he,"$&/")+"/")+O)),ne.push(pe)),1;if(ye=0,Q=Q===""?".":Q+":",A(O))for(var De=0;De<O.length;De++){we=O[De];var Be=Q+te(we,De);ye+=ge(we,ne,He,Be,pe)}else if(Be=v(O),typeof Be=="function")for(O=Be.call(O),De=0;!(we=O.next()).done;)we=we.value,Be=Q+te(we,De++),ye+=ge(we,ne,He,Be,pe);else if(we==="object")throw ne=String(O),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return ye}function $(O,ne,He){if(O==null)return O;var Q=[],pe=0;return ge(O,Q,"","",function(we){return ne.call(He,we,pe++)}),Q}function fe(O){if(O._status===-1){var ne=O._result;ne=ne(),ne.then(function(He){(O._status===0||O._status===-1)&&(O._status=1,O._result=He)},function(He){(O._status===0||O._status===-1)&&(O._status=2,O._result=He)}),O._status===-1&&(O._status=0,O._result=ne)}if(O._status===1)return O._result.default;throw O._result}var ce={current:null},W={transition:null},ue={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:W,ReactCurrentOwner:F};function oe(){throw Error("act(...) is not supported in production builds of React.")}return Rt.Children={map:$,forEach:function(O,ne,He){$(O,function(){ne.apply(this,arguments)},He)},count:function(O){var ne=0;return $(O,function(){ne++}),ne},toArray:function(O){return $(O,function(ne){return ne})||[]},only:function(O){if(!C(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},Rt.Component=S,Rt.Fragment=t,Rt.Profiler=s,Rt.PureComponent=N,Rt.StrictMode=i,Rt.Suspense=d,Rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,Rt.act=oe,Rt.cloneElement=function(O,ne,He){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var Q=M({},O.props),pe=O.key,we=O.ref,ye=O._owner;if(ne!=null){if(ne.ref!==void 0&&(we=ne.ref,ye=F.current),ne.key!==void 0&&(pe=""+ne.key),O.type&&O.type.defaultProps)var De=O.type.defaultProps;for(Be in ne)V.call(ne,Be)&&!D.hasOwnProperty(Be)&&(Q[Be]=ne[Be]===void 0&&De!==void 0?De[Be]:ne[Be])}var Be=arguments.length-2;if(Be===1)Q.children=He;else if(1<Be){De=Array(Be);for(var Ke=0;Ke<Be;Ke++)De[Ke]=arguments[Ke+2];Q.children=De}return{$$typeof:o,type:O.type,key:pe,ref:we,props:Q,_owner:ye}},Rt.createContext=function(O){return O={$$typeof:c,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:a,_context:O},O.Consumer=O},Rt.createElement=G,Rt.createFactory=function(O){var ne=G.bind(null,O);return ne.type=O,ne},Rt.createRef=function(){return{current:null}},Rt.forwardRef=function(O){return{$$typeof:u,render:O}},Rt.isValidElement=C,Rt.lazy=function(O){return{$$typeof:m,_payload:{_status:-1,_result:O},_init:fe}},Rt.memo=function(O,ne){return{$$typeof:f,type:O,compare:ne===void 0?null:ne}},Rt.startTransition=function(O){var ne=W.transition;W.transition={};try{O()}finally{W.transition=ne}},Rt.unstable_act=oe,Rt.useCallback=function(O,ne){return ce.current.useCallback(O,ne)},Rt.useContext=function(O){return ce.current.useContext(O)},Rt.useDebugValue=function(){},Rt.useDeferredValue=function(O){return ce.current.useDeferredValue(O)},Rt.useEffect=function(O,ne){return ce.current.useEffect(O,ne)},Rt.useId=function(){return ce.current.useId()},Rt.useImperativeHandle=function(O,ne,He){return ce.current.useImperativeHandle(O,ne,He)},Rt.useInsertionEffect=function(O,ne){return ce.current.useInsertionEffect(O,ne)},Rt.useLayoutEffect=function(O,ne){return ce.current.useLayoutEffect(O,ne)},Rt.useMemo=function(O,ne){return ce.current.useMemo(O,ne)},Rt.useReducer=function(O,ne,He){return ce.current.useReducer(O,ne,He)},Rt.useRef=function(O){return ce.current.useRef(O)},Rt.useState=function(O){return ce.current.useState(O)},Rt.useSyncExternalStore=function(O,ne,He){return ce.current.useSyncExternalStore(O,ne,He)},Rt.useTransition=function(){return ce.current.useTransition()},Rt.version="18.3.1",Rt}var Qm;function vf(){return Qm||(Qm=1,Pd.exports=px()),Pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eg;function mx(){if(eg)return Oa;eg=1;var o=vf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,f){var m,p={},v=null,_=null;f!==void 0&&(v=""+f),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(_=d.ref);for(m in d)i.call(d,m)&&!a.hasOwnProperty(m)&&(p[m]=d[m]);if(u&&u.defaultProps)for(m in d=u.defaultProps,d)p[m]===void 0&&(p[m]=d[m]);return{$$typeof:e,type:u,key:v,ref:_,props:p,_owner:s.current}}return Oa.Fragment=t,Oa.jsx=c,Oa.jsxs=c,Oa}var tg;function gx(){return tg||(tg=1,Rd.exports=mx()),Rd.exports}var w=gx(),Ne=vf();const vx=G0(Ne);var lc={},Ld={exports:{}},fi={},Id={exports:{}},Nd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ng;function _x(){return ng||(ng=1,(function(o){function e(W,ue){var oe=W.length;W.push(ue);e:for(;0<oe;){var O=oe-1>>>1,ne=W[O];if(0<s(ne,ue))W[O]=ue,W[oe]=ne,oe=O;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var ue=W[0],oe=W.pop();if(oe!==ue){W[0]=oe;e:for(var O=0,ne=W.length,He=ne>>>1;O<He;){var Q=2*(O+1)-1,pe=W[Q],we=Q+1,ye=W[we];if(0>s(pe,oe))we<ne&&0>s(ye,pe)?(W[O]=ye,W[we]=oe,O=we):(W[O]=pe,W[Q]=oe,O=Q);else if(we<ne&&0>s(ye,oe))W[O]=ye,W[we]=oe,O=we;else break e}}return ue}function s(W,ue){var oe=W.sortIndex-ue.sortIndex;return oe!==0?oe:W.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();o.unstable_now=function(){return c.now()-u}}var d=[],f=[],m=1,p=null,v=3,_=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(W){for(var ue=t(f);ue!==null;){if(ue.callback===null)i(f);else if(ue.startTime<=W)i(f),ue.sortIndex=ue.expirationTime,e(d,ue);else break;ue=t(f)}}function A(W){if(E=!1,P(W),!M)if(t(d)!==null)M=!0,fe(V);else{var ue=t(f);ue!==null&&ce(A,ue.startTime-W)}}function V(W,ue){M=!1,E&&(E=!1,x(G),G=-1),_=!0;var oe=v;try{for(P(ue),p=t(d);p!==null&&(!(p.expirationTime>ue)||W&&!B());){var O=p.callback;if(typeof O=="function"){p.callback=null,v=p.priorityLevel;var ne=O(p.expirationTime<=ue);ue=o.unstable_now(),typeof ne=="function"?p.callback=ne:p===t(d)&&i(d),P(ue)}else i(d);p=t(d)}if(p!==null)var He=!0;else{var Q=t(f);Q!==null&&ce(A,Q.startTime-ue),He=!1}return He}finally{p=null,v=oe,_=!1}}var F=!1,D=null,G=-1,I=5,C=-1;function B(){return!(o.unstable_now()-C<I)}function he(){if(D!==null){var W=o.unstable_now();C=W;var ue=!0;try{ue=D(!0,W)}finally{ue?te():(F=!1,D=null)}}else F=!1}var te;if(typeof N=="function")te=function(){N(he)};else if(typeof MessageChannel<"u"){var ge=new MessageChannel,$=ge.port2;ge.port1.onmessage=he,te=function(){$.postMessage(null)}}else te=function(){S(he,0)};function fe(W){D=W,F||(F=!0,te())}function ce(W,ue){G=S(function(){W(o.unstable_now())},ue)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_continueExecution=function(){M||_||(M=!0,fe(V))},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_getFirstCallbackNode=function(){return t(d)},o.unstable_next=function(W){switch(v){case 1:case 2:case 3:var ue=3;break;default:ue=v}var oe=v;v=ue;try{return W()}finally{v=oe}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(W,ue){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var oe=v;v=W;try{return ue()}finally{v=oe}},o.unstable_scheduleCallback=function(W,ue,oe){var O=o.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?O+oe:O):oe=O,W){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=oe+ne,W={id:m++,callback:ue,priorityLevel:W,startTime:oe,expirationTime:ne,sortIndex:-1},oe>O?(W.sortIndex=oe,e(f,W),t(d)===null&&W===t(f)&&(E?(x(G),G=-1):E=!0,ce(A,oe-O))):(W.sortIndex=ne,e(d,W),M||_||(M=!0,fe(V))),W},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(W){var ue=v;return function(){var oe=v;v=ue;try{return W.apply(this,arguments)}finally{v=oe}}}})(Nd)),Nd}var ig;function xx(){return ig||(ig=1,Id.exports=_x()),Id.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rg;function yx(){if(rg)return fi;rg=1;var o=vf(),e=xx();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function a(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},p={};function v(n){return d.call(p,n)?!0:d.call(m,n)?!1:f.test(n)?p[n]=!0:(m[n]=!0,!1)}function _(n,r,l,h){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return h?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,l,h){if(r===null||typeof r>"u"||_(n,r,l,h))return!0;if(h)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,h,g,y,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=h,this.attributeNamespace=g,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=y,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(x,N);S[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(x,N);S[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(x,N);S[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,r,l,h){var g=S.hasOwnProperty(r)?S[r]:null;(g!==null?g.type!==0:h||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,l,g,h)&&(l=null),h||g===null?v(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):g.mustUseProperty?n[g.propertyName]=l===null?g.type===3?!1:"":l:(r=g.attributeName,h=g.attributeNamespace,l===null?n.removeAttribute(r):(g=g.type,l=g===3||g===4&&l===!0?"":""+l,h?n.setAttributeNS(h,r,l):n.setAttribute(r,l))))}var A=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),F=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),I=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),B=Symbol.for("react.context"),he=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),ge=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),W=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var oe=Object.assign,O;function ne(n){if(O===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);O=r&&r[1]||""}return`
`+O+n}var He=!1;function Q(n,r){if(!n||He)return"";He=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(le){var h=le}Reflect.construct(n,[],r)}else{try{r.call()}catch(le){h=le}n.call(r.prototype)}else{try{throw Error()}catch(le){h=le}n()}}catch(le){if(le&&h&&typeof le.stack=="string"){for(var g=le.stack.split(`
`),y=h.stack.split(`
`),T=g.length-1,k=y.length-1;1<=T&&0<=k&&g[T]!==y[k];)k--;for(;1<=T&&0<=k;T--,k--)if(g[T]!==y[k]){if(T!==1||k!==1)do if(T--,k--,0>k||g[T]!==y[k]){var j=`
`+g[T].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=T&&0<=k);break}}}finally{He=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?ne(n):""}function pe(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=Q(n.type,!1),n;case 11:return n=Q(n.type.render,!1),n;case 1:return n=Q(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case F:return"Portal";case I:return"Profiler";case G:return"StrictMode";case te:return"Suspense";case ge:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case he:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case $:return r=n.displayName||null,r!==null?r:we(n.type)||"Memo";case fe:r=n._payload,n=n._init;try{return we(n(r))}catch{}}return null}function ye(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(r);case 8:return r===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function De(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Be(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Ke(n){var r=Be(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),h=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var g=l.get,y=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return g.call(this)},set:function(T){h=""+T,y.call(this,T)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return h},setValue:function(T){h=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function yt(n){n._valueTracker||(n._valueTracker=Ke(n))}function lt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),h="";return n&&(h=Be(n)?n.checked?"true":"false":n.value),n=h,n!==l?(r.setValue(n),!0):!1}function wt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,r){var l=r.checked;return oe({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function jt(n,r){var l=r.defaultValue==null?"":r.defaultValue,h=r.checked!=null?r.checked:r.defaultChecked;l=De(r.value!=null?r.value:l),n._wrapperState={initialChecked:h,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function dt(n,r){r=r.checked,r!=null&&P(n,"checked",r,!1)}function Z(n,r){dt(n,r);var l=De(r.value),h=r.type;if(l!=null)h==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(h==="submit"||h==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?ke(n,r.type,l):r.hasOwnProperty("defaultValue")&&ke(n,r.type,De(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function me(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var h=r.type;if(!(h!=="submit"&&h!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function ke(n,r,l){(r!=="number"||wt(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var be=Array.isArray;function L(n,r,l,h){if(n=n.options,r){r={};for(var g=0;g<l.length;g++)r["$"+l[g]]=!0;for(l=0;l<n.length;l++)g=r.hasOwnProperty("$"+n[l].value),n[l].selected!==g&&(n[l].selected=g),g&&h&&(n[l].defaultSelected=!0)}else{for(l=""+De(l),r=null,g=0;g<n.length;g++){if(n[g].value===l){n[g].selected=!0,h&&(n[g].defaultSelected=!0);return}r!==null||n[g].disabled||(r=n[g])}r!==null&&(r.selected=!0)}}function b(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function J(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(be(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:De(l)}}function ve(n,r){var l=De(r.value),h=De(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),h!=null&&(n.defaultValue=""+h)}function Ee(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function xe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?xe(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var U,Te=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,h,g){MSApp.execUnsafeLocalFunction(function(){return n(r,l,h,g)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(U=U||document.createElement("div"),U.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=U.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function ze(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pe=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Pe.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Me[r]=Me[n]})});function qe(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Me.hasOwnProperty(n)&&Me[n]?(""+r).trim():r+"px"}function Ve(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var h=l.indexOf("--")===0,g=qe(l,r[l],h);l==="float"&&(l="cssFloat"),h?n.setProperty(l,g):n[l]=g}}var Ge=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(n,r){if(r){if(Ge[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Se(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ot=null;function H(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,ie=null,de=null;function Ae(n){if(n=Ma(n)){if(typeof Le!="function")throw Error(t(280));var r=n.stateNode;r&&(r=El(r),Le(n.stateNode,n.type,r))}}function _e(n){ie?de?de.push(n):de=[n]:ie=n}function $e(){if(ie){var n=ie,r=de;if(de=ie=null,Ae(n),r)for(n=0;n<r.length;n++)Ae(r[n])}}function _t(n,r){return n(r)}function Xt(){}var bt=!1;function $t(n,r,l){if(bt)return n(r,l);bt=!0;try{return _t(n,r,l)}finally{bt=!1,(ie!==null||de!==null)&&(Xt(),$e())}}function on(n,r){var l=n.stateNode;if(l===null)return null;var h=El(l);if(h===null)return null;l=h[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(h=!h.disabled)||(n=n.type,h=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!h;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var vi=!1;if(u)try{var Li={};Object.defineProperty(Li,"passive",{get:function(){vi=!0}}),window.addEventListener("test",Li,Li),window.removeEventListener("test",Li,Li)}catch{vi=!1}function _i(n,r,l,h,g,y,T,k,j){var le=Array.prototype.slice.call(arguments,3);try{r.apply(l,le)}catch(Re){this.onError(Re)}}var ti=!1,xi=null,Ii=!1,ni=null,yr={onError:function(n){ti=!0,xi=n}};function Xi(n,r,l,h,g,y,T,k,j){ti=!1,xi=null,_i.apply(yr,arguments)}function Ni(n,r,l,h,g,y,T,k,j){if(Xi.apply(this,arguments),ti){if(ti){var le=xi;ti=!1,xi=null}else throw Error(t(198));Ii||(Ii=!0,ni=le)}}function In(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function $s(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Zs(n){if(In(n)!==n)throw Error(t(188))}function Ss(n){var r=n.alternate;if(!r){if(r=In(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,h=r;;){var g=l.return;if(g===null)break;var y=g.alternate;if(y===null){if(h=g.return,h!==null){l=h;continue}break}if(g.child===y.child){for(y=g.child;y;){if(y===l)return Zs(g),n;if(y===h)return Zs(g),r;y=y.sibling}throw Error(t(188))}if(l.return!==h.return)l=g,h=y;else{for(var T=!1,k=g.child;k;){if(k===l){T=!0,l=g,h=y;break}if(k===h){T=!0,h=g,l=y;break}k=k.sibling}if(!T){for(k=y.child;k;){if(k===l){T=!0,l=y,h=g;break}if(k===h){T=!0,h=y,l=g;break}k=k.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==h)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function R(n){return n=Ss(n),n!==null?q(n):null}function q(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=q(n);if(r!==null)return r;n=n.sibling}return null}var se=e.unstable_scheduleCallback,ae=e.unstable_cancelCallback,K=e.unstable_shouldYield,Oe=e.unstable_requestPaint,Ue=e.unstable_now,Je=e.unstable_getCurrentPriorityLevel,tt=e.unstable_ImmediatePriority,pt=e.unstable_UserBlockingPriority,ht=e.unstable_NormalPriority,Qe=e.unstable_LowPriority,Ct=e.unstable_IdlePriority,Pt=null,Mt=null;function pn(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Pt,n,void 0,(n.current.flags&128)===128)}catch{}}var mt=Math.clz32?Math.clz32:Nt,et=Math.log,ii=Math.LN2;function Nt(n){return n>>>=0,n===0?32:31-(et(n)/ii|0)|0}var mn=64,ri=4194304;function an(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Di(n,r){var l=n.pendingLanes;if(l===0)return 0;var h=0,g=n.suspendedLanes,y=n.pingedLanes,T=l&268435455;if(T!==0){var k=T&~g;k!==0?h=an(k):(y&=T,y!==0&&(h=an(y)))}else T=l&~g,T!==0?h=an(T):y!==0&&(h=an(y));if(h===0)return 0;if(r!==0&&r!==h&&(r&g)===0&&(g=h&-h,y=r&-r,g>=y||g===16&&(y&4194240)!==0))return r;if((h&4)!==0&&(h|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=h;0<r;)l=31-mt(r),g=1<<l,h|=n[l],r&=~g;return h}function Bt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function si(n,r){for(var l=n.suspendedLanes,h=n.pingedLanes,g=n.expirationTimes,y=n.pendingLanes;0<y;){var T=31-mt(y),k=1<<T,j=g[T];j===-1?((k&l)===0||(k&h)!==0)&&(g[T]=Bt(k,r)):j<=r&&(n.expiredLanes|=k),y&=~k}}function Yi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Nn(){var n=mn;return mn<<=1,(mn&4194240)===0&&(mn=64),n}function jn(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function gn(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-mt(r),n[r]=l}function Ms(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var h=n.eventTimes;for(n=n.expirationTimes;0<l;){var g=31-mt(l),y=1<<g;r[g]=0,h[g]=-1,n[g]=-1,l&=~y}}function Js(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var h=31-mt(l),g=1<<h;g&r|n[h]&r&&(n[h]|=r),l&=~g}}var kt=0;function Wr(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var ca,Es,ua,Qs,eo,to=!1,Sr=[],yi=null,Ui=null,qi=null,jr=new Map,at=new Map,We=[],gt="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function It(n,r){switch(n){case"focusin":case"focusout":yi=null;break;case"dragenter":case"dragleave":Ui=null;break;case"mouseover":case"mouseout":qi=null;break;case"pointerover":case"pointerout":jr.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":at.delete(r.pointerId)}}function Yt(n,r,l,h,g,y){return n===null||n.nativeEvent!==y?(n={blockedOn:r,domEventName:l,eventSystemFlags:h,nativeEvent:y,targetContainers:[g]},r!==null&&(r=Ma(r),r!==null&&Es(r)),n):(n.eventSystemFlags|=h,r=n.targetContainers,g!==null&&r.indexOf(g)===-1&&r.push(g),n)}function vn(n,r,l,h,g){switch(r){case"focusin":return yi=Yt(yi,n,r,l,h,g),!0;case"dragenter":return Ui=Yt(Ui,n,r,l,h,g),!0;case"mouseover":return qi=Yt(qi,n,r,l,h,g),!0;case"pointerover":var y=g.pointerId;return jr.set(y,Yt(jr.get(y)||null,n,r,l,h,g)),!0;case"gotpointercapture":return y=g.pointerId,at.set(y,Yt(at.get(y)||null,n,r,l,h,g)),!0}return!1}function Si(n){var r=ws(n.target);if(r!==null){var l=In(r);if(l!==null){if(r=l.tag,r===13){if(r=$s(l),r!==null){n.blockedOn=r,eo(n.priority,function(){ua(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function cn(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Xn(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var h=new l.constructor(l.type,l);ot=h,l.target.dispatchEvent(h),ot=null}else return r=Ma(l),r!==null&&Es(r),n.blockedOn=l,!1;r.shift()}return!0}function ul(n,r,l){cn(n)&&l.delete(r)}function un(){to=!1,yi!==null&&cn(yi)&&(yi=null),Ui!==null&&cn(Ui)&&(Ui=null),qi!==null&&cn(qi)&&(qi=null),jr.forEach(ul),at.forEach(ul)}function oi(n,r){n.blockedOn===r&&(n.blockedOn=null,to||(to=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,un)))}function Xr(n){function r(g){return oi(g,n)}if(0<Sr.length){oi(Sr[0],n);for(var l=1;l<Sr.length;l++){var h=Sr[l];h.blockedOn===n&&(h.blockedOn=null)}}for(yi!==null&&oi(yi,n),Ui!==null&&oi(Ui,n),qi!==null&&oi(qi,n),jr.forEach(r),at.forEach(r),l=0;l<We.length;l++)h=We[l],h.blockedOn===n&&(h.blockedOn=null);for(;0<We.length&&(l=We[0],l.blockedOn===null);)Si(l),l.blockedOn===null&&We.shift()}var St=A.ReactCurrentBatchConfig,qt=!0;function Zt(n,r,l,h){var g=kt,y=St.transition;St.transition=null;try{kt=1,lr(n,r,l,h)}finally{kt=g,St.transition=y}}function ai(n,r,l,h){var g=kt,y=St.transition;St.transition=null;try{kt=4,lr(n,r,l,h)}finally{kt=g,St.transition=y}}function lr(n,r,l,h){if(qt){var g=Xn(n,r,l,h);if(g===null)xu(n,r,h,_n,l),It(n,h);else if(vn(g,n,r,l,h))h.stopPropagation();else if(It(n,h),r&4&&-1<gt.indexOf(n)){for(;g!==null;){var y=Ma(g);if(y!==null&&ca(y),y=Xn(n,r,l,h),y===null&&xu(n,r,h,_n,l),y===g)break;g=y}g!==null&&h.stopPropagation()}else xu(n,r,h,null,l)}}var _n=null;function Xn(n,r,l,h){if(_n=null,n=H(h),n=ws(n),n!==null)if(r=In(n),r===null)n=null;else if(l=r.tag,l===13){if(n=$s(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return _n=n,null}function dl(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Je()){case tt:return 1;case pt:return 4;case ht:case Qe:return 16;case Ct:return 536870912;default:return 16}default:return 16}}var cr=null,no=null,hl=null;function zf(){if(hl)return hl;var n,r=no,l=r.length,h,g="value"in cr?cr.value:cr.textContent,y=g.length;for(n=0;n<l&&r[n]===g[n];n++);var T=l-n;for(h=1;h<=T&&r[l-h]===g[y-h];h++);return hl=g.slice(n,1<h?1-h:void 0)}function fl(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function pl(){return!0}function Bf(){return!1}function Mi(n){function r(l,h,g,y,T){this._reactName=l,this._targetInst=g,this.type=h,this.nativeEvent=y,this.target=T,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(l=n[k],this[k]=l?l(y):y[k]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?pl:Bf,this.isPropagationStopped=Bf,this}return oe(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),r}var io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ru=Mi(io),da=oe({},io,{view:0,detail:0}),Vv=Mi(da),su,ou,ha,ml=oe({},da,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ha&&(ha&&n.type==="mousemove"?(su=n.screenX-ha.screenX,ou=n.screenY-ha.screenY):ou=su=0,ha=n),su)},movementY:function(n){return"movementY"in n?n.movementY:ou}}),Vf=Mi(ml),Hv=oe({},ml,{dataTransfer:0}),Gv=Mi(Hv),Wv=oe({},da,{relatedTarget:0}),au=Mi(Wv),jv=oe({},io,{animationName:0,elapsedTime:0,pseudoElement:0}),Xv=Mi(jv),Yv=oe({},io,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qv=Mi(Yv),Kv=oe({},io,{data:0}),Hf=Mi(Kv),$v={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Jv[n])?!!r[n]:!1}function lu(){return Qv}var e_=oe({},da,{key:function(n){if(n.key){var r=$v[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=fl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Zv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lu,charCode:function(n){return n.type==="keypress"?fl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?fl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),t_=Mi(e_),n_=oe({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gf=Mi(n_),i_=oe({},da,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lu}),r_=Mi(i_),s_=oe({},io,{propertyName:0,elapsedTime:0,pseudoElement:0}),o_=Mi(s_),a_=oe({},ml,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),l_=Mi(a_),c_=[9,13,27,32],cu=u&&"CompositionEvent"in window,fa=null;u&&"documentMode"in document&&(fa=document.documentMode);var u_=u&&"TextEvent"in window&&!fa,Wf=u&&(!cu||fa&&8<fa&&11>=fa),jf=" ",Xf=!1;function Yf(n,r){switch(n){case"keyup":return c_.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ro=!1;function d_(n,r){switch(n){case"compositionend":return qf(r);case"keypress":return r.which!==32?null:(Xf=!0,jf);case"textInput":return n=r.data,n===jf&&Xf?null:n;default:return null}}function h_(n,r){if(ro)return n==="compositionend"||!cu&&Yf(n,r)?(n=zf(),hl=no=cr=null,ro=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Wf&&r.locale!=="ko"?null:r.data;default:return null}}var f_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!f_[n.type]:r==="textarea"}function $f(n,r,l,h){_e(h),r=yl(r,"onChange"),0<r.length&&(l=new ru("onChange","change",null,l,h),n.push({event:l,listeners:r}))}var pa=null,ma=null;function p_(n){pp(n,0)}function gl(n){var r=co(n);if(lt(r))return n}function m_(n,r){if(n==="change")return r}var Zf=!1;if(u){var uu;if(u){var du="oninput"in document;if(!du){var Jf=document.createElement("div");Jf.setAttribute("oninput","return;"),du=typeof Jf.oninput=="function"}uu=du}else uu=!1;Zf=uu&&(!document.documentMode||9<document.documentMode)}function Qf(){pa&&(pa.detachEvent("onpropertychange",ep),ma=pa=null)}function ep(n){if(n.propertyName==="value"&&gl(ma)){var r=[];$f(r,ma,n,H(n)),$t(p_,r)}}function g_(n,r,l){n==="focusin"?(Qf(),pa=r,ma=l,pa.attachEvent("onpropertychange",ep)):n==="focusout"&&Qf()}function v_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return gl(ma)}function __(n,r){if(n==="click")return gl(r)}function x_(n,r){if(n==="input"||n==="change")return gl(r)}function y_(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Ki=typeof Object.is=="function"?Object.is:y_;function ga(n,r){if(Ki(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),h=Object.keys(r);if(l.length!==h.length)return!1;for(h=0;h<l.length;h++){var g=l[h];if(!d.call(r,g)||!Ki(n[g],r[g]))return!1}return!0}function tp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function np(n,r){var l=tp(n);n=0;for(var h;l;){if(l.nodeType===3){if(h=n+l.textContent.length,n<=r&&h>=r)return{node:l,offset:r-n};n=h}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=tp(l)}}function ip(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?ip(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function rp(){for(var n=window,r=wt();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=wt(n.document)}return r}function hu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function S_(n){var r=rp(),l=n.focusedElem,h=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&ip(l.ownerDocument.documentElement,l)){if(h!==null&&hu(l)){if(r=h.start,n=h.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var g=l.textContent.length,y=Math.min(h.start,g);h=h.end===void 0?y:Math.min(h.end,g),!n.extend&&y>h&&(g=h,h=y,y=g),g=np(l,y);var T=np(l,h);g&&T&&(n.rangeCount!==1||n.anchorNode!==g.node||n.anchorOffset!==g.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(g.node,g.offset),n.removeAllRanges(),y>h?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var M_=u&&"documentMode"in document&&11>=document.documentMode,so=null,fu=null,va=null,pu=!1;function sp(n,r,l){var h=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;pu||so==null||so!==wt(h)||(h=so,"selectionStart"in h&&hu(h)?h={start:h.selectionStart,end:h.selectionEnd}:(h=(h.ownerDocument&&h.ownerDocument.defaultView||window).getSelection(),h={anchorNode:h.anchorNode,anchorOffset:h.anchorOffset,focusNode:h.focusNode,focusOffset:h.focusOffset}),va&&ga(va,h)||(va=h,h=yl(fu,"onSelect"),0<h.length&&(r=new ru("onSelect","select",null,r,l),n.push({event:r,listeners:h}),r.target=so)))}function vl(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var oo={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},mu={},op={};u&&(op=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function _l(n){if(mu[n])return mu[n];if(!oo[n])return n;var r=oo[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in op)return mu[n]=r[l];return n}var ap=_l("animationend"),lp=_l("animationiteration"),cp=_l("animationstart"),up=_l("transitionend"),dp=new Map,hp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(n,r){dp.set(n,r),a(r,[n])}for(var gu=0;gu<hp.length;gu++){var vu=hp[gu],E_=vu.toLowerCase(),w_=vu[0].toUpperCase()+vu.slice(1);Yr(E_,"on"+w_)}Yr(ap,"onAnimationEnd"),Yr(lp,"onAnimationIteration"),Yr(cp,"onAnimationStart"),Yr("dblclick","onDoubleClick"),Yr("focusin","onFocus"),Yr("focusout","onBlur"),Yr(up,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),T_=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function fp(n,r,l){var h=n.type||"unknown-event";n.currentTarget=l,Ni(h,r,void 0,n),n.currentTarget=null}function pp(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var h=n[l],g=h.event;h=h.listeners;e:{var y=void 0;if(r)for(var T=h.length-1;0<=T;T--){var k=h[T],j=k.instance,le=k.currentTarget;if(k=k.listener,j!==y&&g.isPropagationStopped())break e;fp(g,k,le),y=j}else for(T=0;T<h.length;T++){if(k=h[T],j=k.instance,le=k.currentTarget,k=k.listener,j!==y&&g.isPropagationStopped())break e;fp(g,k,le),y=j}}}if(Ii)throw n=ni,Ii=!1,ni=null,n}function Jt(n,r){var l=r[Tu];l===void 0&&(l=r[Tu]=new Set);var h=n+"__bubble";l.has(h)||(mp(r,n,2,!1),l.add(h))}function _u(n,r,l){var h=0;r&&(h|=4),mp(l,n,h,r)}var xl="_reactListening"+Math.random().toString(36).slice(2);function xa(n){if(!n[xl]){n[xl]=!0,i.forEach(function(l){l!=="selectionchange"&&(T_.has(l)||_u(l,!1,n),_u(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[xl]||(r[xl]=!0,_u("selectionchange",!1,r))}}function mp(n,r,l,h){switch(dl(r)){case 1:var g=Zt;break;case 4:g=ai;break;default:g=lr}l=g.bind(null,r,l,n),g=void 0,!vi||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(g=!0),h?g!==void 0?n.addEventListener(r,l,{capture:!0,passive:g}):n.addEventListener(r,l,!0):g!==void 0?n.addEventListener(r,l,{passive:g}):n.addEventListener(r,l,!1)}function xu(n,r,l,h,g){var y=h;if((r&1)===0&&(r&2)===0&&h!==null)e:for(;;){if(h===null)return;var T=h.tag;if(T===3||T===4){var k=h.stateNode.containerInfo;if(k===g||k.nodeType===8&&k.parentNode===g)break;if(T===4)for(T=h.return;T!==null;){var j=T.tag;if((j===3||j===4)&&(j=T.stateNode.containerInfo,j===g||j.nodeType===8&&j.parentNode===g))return;T=T.return}for(;k!==null;){if(T=ws(k),T===null)return;if(j=T.tag,j===5||j===6){h=y=T;continue e}k=k.parentNode}}h=h.return}$t(function(){var le=y,Re=H(l),Ie=[];e:{var Ce=dp.get(n);if(Ce!==void 0){var Ye=ru,nt=n;switch(n){case"keypress":if(fl(l)===0)break e;case"keydown":case"keyup":Ye=t_;break;case"focusin":nt="focus",Ye=au;break;case"focusout":nt="blur",Ye=au;break;case"beforeblur":case"afterblur":Ye=au;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ye=Vf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ye=Gv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ye=r_;break;case ap:case lp:case cp:Ye=Xv;break;case up:Ye=o_;break;case"scroll":Ye=Vv;break;case"wheel":Ye=l_;break;case"copy":case"cut":case"paste":Ye=qv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ye=Gf}var rt=(r&4)!==0,dn=!rt&&n==="scroll",ee=rt?Ce!==null?Ce+"Capture":null:Ce;rt=[];for(var X=le,re;X!==null;){re=X;var Fe=re.stateNode;if(re.tag===5&&Fe!==null&&(re=Fe,ee!==null&&(Fe=on(X,ee),Fe!=null&&rt.push(ya(X,Fe,re)))),dn)break;X=X.return}0<rt.length&&(Ce=new Ye(Ce,nt,null,l,Re),Ie.push({event:Ce,listeners:rt}))}}if((r&7)===0){e:{if(Ce=n==="mouseover"||n==="pointerover",Ye=n==="mouseout"||n==="pointerout",Ce&&l!==ot&&(nt=l.relatedTarget||l.fromElement)&&(ws(nt)||nt[Mr]))break e;if((Ye||Ce)&&(Ce=Re.window===Re?Re:(Ce=Re.ownerDocument)?Ce.defaultView||Ce.parentWindow:window,Ye?(nt=l.relatedTarget||l.toElement,Ye=le,nt=nt?ws(nt):null,nt!==null&&(dn=In(nt),nt!==dn||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(Ye=null,nt=le),Ye!==nt)){if(rt=Vf,Fe="onMouseLeave",ee="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(rt=Gf,Fe="onPointerLeave",ee="onPointerEnter",X="pointer"),dn=Ye==null?Ce:co(Ye),re=nt==null?Ce:co(nt),Ce=new rt(Fe,X+"leave",Ye,l,Re),Ce.target=dn,Ce.relatedTarget=re,Fe=null,ws(Re)===le&&(rt=new rt(ee,X+"enter",nt,l,Re),rt.target=re,rt.relatedTarget=dn,Fe=rt),dn=Fe,Ye&&nt)t:{for(rt=Ye,ee=nt,X=0,re=rt;re;re=ao(re))X++;for(re=0,Fe=ee;Fe;Fe=ao(Fe))re++;for(;0<X-re;)rt=ao(rt),X--;for(;0<re-X;)ee=ao(ee),re--;for(;X--;){if(rt===ee||ee!==null&&rt===ee.alternate)break t;rt=ao(rt),ee=ao(ee)}rt=null}else rt=null;Ye!==null&&gp(Ie,Ce,Ye,rt,!1),nt!==null&&dn!==null&&gp(Ie,dn,nt,rt,!0)}}e:{if(Ce=le?co(le):window,Ye=Ce.nodeName&&Ce.nodeName.toLowerCase(),Ye==="select"||Ye==="input"&&Ce.type==="file")var st=m_;else if(Kf(Ce))if(Zf)st=x_;else{st=v_;var ct=g_}else(Ye=Ce.nodeName)&&Ye.toLowerCase()==="input"&&(Ce.type==="checkbox"||Ce.type==="radio")&&(st=__);if(st&&(st=st(n,le))){$f(Ie,st,l,Re);break e}ct&&ct(n,Ce,le),n==="focusout"&&(ct=Ce._wrapperState)&&ct.controlled&&Ce.type==="number"&&ke(Ce,"number",Ce.value)}switch(ct=le?co(le):window,n){case"focusin":(Kf(ct)||ct.contentEditable==="true")&&(so=ct,fu=le,va=null);break;case"focusout":va=fu=so=null;break;case"mousedown":pu=!0;break;case"contextmenu":case"mouseup":case"dragend":pu=!1,sp(Ie,l,Re);break;case"selectionchange":if(M_)break;case"keydown":case"keyup":sp(Ie,l,Re)}var ut;if(cu)e:{switch(n){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else ro?Yf(n,l)&&(vt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(vt="onCompositionStart");vt&&(Wf&&l.locale!=="ko"&&(ro||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&ro&&(ut=zf()):(cr=Re,no="value"in cr?cr.value:cr.textContent,ro=!0)),ct=yl(le,vt),0<ct.length&&(vt=new Hf(vt,n,null,l,Re),Ie.push({event:vt,listeners:ct}),ut?vt.data=ut:(ut=qf(l),ut!==null&&(vt.data=ut)))),(ut=u_?d_(n,l):h_(n,l))&&(le=yl(le,"onBeforeInput"),0<le.length&&(Re=new Hf("onBeforeInput","beforeinput",null,l,Re),Ie.push({event:Re,listeners:le}),Re.data=ut))}pp(Ie,r)})}function ya(n,r,l){return{instance:n,listener:r,currentTarget:l}}function yl(n,r){for(var l=r+"Capture",h=[];n!==null;){var g=n,y=g.stateNode;g.tag===5&&y!==null&&(g=y,y=on(n,l),y!=null&&h.unshift(ya(n,y,g)),y=on(n,r),y!=null&&h.push(ya(n,y,g))),n=n.return}return h}function ao(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function gp(n,r,l,h,g){for(var y=r._reactName,T=[];l!==null&&l!==h;){var k=l,j=k.alternate,le=k.stateNode;if(j!==null&&j===h)break;k.tag===5&&le!==null&&(k=le,g?(j=on(l,y),j!=null&&T.unshift(ya(l,j,k))):g||(j=on(l,y),j!=null&&T.push(ya(l,j,k)))),l=l.return}T.length!==0&&n.push({event:r,listeners:T})}var b_=/\r\n?/g,A_=/\u0000|\uFFFD/g;function vp(n){return(typeof n=="string"?n:""+n).replace(b_,`
`).replace(A_,"")}function Sl(n,r,l){if(r=vp(r),vp(n)!==r&&l)throw Error(t(425))}function Ml(){}var yu=null,Su=null;function Mu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Eu=typeof setTimeout=="function"?setTimeout:void 0,C_=typeof clearTimeout=="function"?clearTimeout:void 0,_p=typeof Promise=="function"?Promise:void 0,R_=typeof queueMicrotask=="function"?queueMicrotask:typeof _p<"u"?function(n){return _p.resolve(null).then(n).catch(P_)}:Eu;function P_(n){setTimeout(function(){throw n})}function wu(n,r){var l=r,h=0;do{var g=l.nextSibling;if(n.removeChild(l),g&&g.nodeType===8)if(l=g.data,l==="/$"){if(h===0){n.removeChild(g),Xr(r);return}h--}else l!=="$"&&l!=="$?"&&l!=="$!"||h++;l=g}while(l);Xr(r)}function qr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function xp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var lo=Math.random().toString(36).slice(2),ur="__reactFiber$"+lo,Sa="__reactProps$"+lo,Mr="__reactContainer$"+lo,Tu="__reactEvents$"+lo,L_="__reactListeners$"+lo,I_="__reactHandles$"+lo;function ws(n){var r=n[ur];if(r)return r;for(var l=n.parentNode;l;){if(r=l[Mr]||l[ur]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=xp(n);n!==null;){if(l=n[ur])return l;n=xp(n)}return r}n=l,l=n.parentNode}return null}function Ma(n){return n=n[ur]||n[Mr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function co(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function El(n){return n[Sa]||null}var bu=[],uo=-1;function Kr(n){return{current:n}}function Qt(n){0>uo||(n.current=bu[uo],bu[uo]=null,uo--)}function Kt(n,r){uo++,bu[uo]=n.current,n.current=r}var $r={},On=Kr($r),li=Kr(!1),Ts=$r;function ho(n,r){var l=n.type.contextTypes;if(!l)return $r;var h=n.stateNode;if(h&&h.__reactInternalMemoizedUnmaskedChildContext===r)return h.__reactInternalMemoizedMaskedChildContext;var g={},y;for(y in l)g[y]=r[y];return h&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=g),g}function ci(n){return n=n.childContextTypes,n!=null}function wl(){Qt(li),Qt(On)}function yp(n,r,l){if(On.current!==$r)throw Error(t(168));Kt(On,r),Kt(li,l)}function Sp(n,r,l){var h=n.stateNode;if(r=r.childContextTypes,typeof h.getChildContext!="function")return l;h=h.getChildContext();for(var g in h)if(!(g in r))throw Error(t(108,ye(n)||"Unknown",g));return oe({},l,h)}function Tl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,Ts=On.current,Kt(On,n),Kt(li,li.current),!0}function Mp(n,r,l){var h=n.stateNode;if(!h)throw Error(t(169));l?(n=Sp(n,r,Ts),h.__reactInternalMemoizedMergedChildContext=n,Qt(li),Qt(On),Kt(On,n)):Qt(li),Kt(li,l)}var Er=null,bl=!1,Au=!1;function Ep(n){Er===null?Er=[n]:Er.push(n)}function N_(n){bl=!0,Ep(n)}function Zr(){if(!Au&&Er!==null){Au=!0;var n=0,r=kt;try{var l=Er;for(kt=1;n<l.length;n++){var h=l[n];do h=h(!0);while(h!==null)}Er=null,bl=!1}catch(g){throw Er!==null&&(Er=Er.slice(n+1)),se(tt,Zr),g}finally{kt=r,Au=!1}}return null}var fo=[],po=0,Al=null,Cl=0,ki=[],Oi=0,bs=null,wr=1,Tr="";function As(n,r){fo[po++]=Cl,fo[po++]=Al,Al=n,Cl=r}function wp(n,r,l){ki[Oi++]=wr,ki[Oi++]=Tr,ki[Oi++]=bs,bs=n;var h=wr;n=Tr;var g=32-mt(h)-1;h&=~(1<<g),l+=1;var y=32-mt(r)+g;if(30<y){var T=g-g%5;y=(h&(1<<T)-1).toString(32),h>>=T,g-=T,wr=1<<32-mt(r)+g|l<<g|h,Tr=y+n}else wr=1<<y|l<<g|h,Tr=n}function Cu(n){n.return!==null&&(As(n,1),wp(n,1,0))}function Ru(n){for(;n===Al;)Al=fo[--po],fo[po]=null,Cl=fo[--po],fo[po]=null;for(;n===bs;)bs=ki[--Oi],ki[Oi]=null,Tr=ki[--Oi],ki[Oi]=null,wr=ki[--Oi],ki[Oi]=null}var Ei=null,wi=null,en=!1,$i=null;function Tp(n,r){var l=Vi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function bp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,Ei=n,wi=qr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,Ei=n,wi=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=bs!==null?{id:wr,overflow:Tr}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=Vi(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,Ei=n,wi=null,!0):!1;default:return!1}}function Pu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Lu(n){if(en){var r=wi;if(r){var l=r;if(!bp(n,r)){if(Pu(n))throw Error(t(418));r=qr(l.nextSibling);var h=Ei;r&&bp(n,r)?Tp(h,l):(n.flags=n.flags&-4097|2,en=!1,Ei=n)}}else{if(Pu(n))throw Error(t(418));n.flags=n.flags&-4097|2,en=!1,Ei=n}}}function Ap(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Ei=n}function Rl(n){if(n!==Ei)return!1;if(!en)return Ap(n),en=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!Mu(n.type,n.memoizedProps)),r&&(r=wi)){if(Pu(n))throw Cp(),Error(t(418));for(;r;)Tp(n,r),r=qr(r.nextSibling)}if(Ap(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){wi=qr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}wi=null}}else wi=Ei?qr(n.stateNode.nextSibling):null;return!0}function Cp(){for(var n=wi;n;)n=qr(n.nextSibling)}function mo(){wi=Ei=null,en=!1}function Iu(n){$i===null?$i=[n]:$i.push(n)}var D_=A.ReactCurrentBatchConfig;function Ea(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var h=l.stateNode}if(!h)throw Error(t(147,n));var g=h,y=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===y?r.ref:(r=function(T){var k=g.refs;T===null?delete k[y]:k[y]=T},r._stringRef=y,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function Pl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Rp(n){var r=n._init;return r(n._payload)}function Pp(n){function r(ee,X){if(n){var re=ee.deletions;re===null?(ee.deletions=[X],ee.flags|=16):re.push(X)}}function l(ee,X){if(!n)return null;for(;X!==null;)r(ee,X),X=X.sibling;return null}function h(ee,X){for(ee=new Map;X!==null;)X.key!==null?ee.set(X.key,X):ee.set(X.index,X),X=X.sibling;return ee}function g(ee,X){return ee=ss(ee,X),ee.index=0,ee.sibling=null,ee}function y(ee,X,re){return ee.index=re,n?(re=ee.alternate,re!==null?(re=re.index,re<X?(ee.flags|=2,X):re):(ee.flags|=2,X)):(ee.flags|=1048576,X)}function T(ee){return n&&ee.alternate===null&&(ee.flags|=2),ee}function k(ee,X,re,Fe){return X===null||X.tag!==6?(X=Ed(re,ee.mode,Fe),X.return=ee,X):(X=g(X,re),X.return=ee,X)}function j(ee,X,re,Fe){var st=re.type;return st===D?Re(ee,X,re.props.children,Fe,re.key):X!==null&&(X.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===fe&&Rp(st)===X.type)?(Fe=g(X,re.props),Fe.ref=Ea(ee,X,re),Fe.return=ee,Fe):(Fe=ec(re.type,re.key,re.props,null,ee.mode,Fe),Fe.ref=Ea(ee,X,re),Fe.return=ee,Fe)}function le(ee,X,re,Fe){return X===null||X.tag!==4||X.stateNode.containerInfo!==re.containerInfo||X.stateNode.implementation!==re.implementation?(X=wd(re,ee.mode,Fe),X.return=ee,X):(X=g(X,re.children||[]),X.return=ee,X)}function Re(ee,X,re,Fe,st){return X===null||X.tag!==7?(X=Us(re,ee.mode,Fe,st),X.return=ee,X):(X=g(X,re),X.return=ee,X)}function Ie(ee,X,re){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Ed(""+X,ee.mode,re),X.return=ee,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case V:return re=ec(X.type,X.key,X.props,null,ee.mode,re),re.ref=Ea(ee,null,X),re.return=ee,re;case F:return X=wd(X,ee.mode,re),X.return=ee,X;case fe:var Fe=X._init;return Ie(ee,Fe(X._payload),re)}if(be(X)||ue(X))return X=Us(X,ee.mode,re,null),X.return=ee,X;Pl(ee,X)}return null}function Ce(ee,X,re,Fe){var st=X!==null?X.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return st!==null?null:k(ee,X,""+re,Fe);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case V:return re.key===st?j(ee,X,re,Fe):null;case F:return re.key===st?le(ee,X,re,Fe):null;case fe:return st=re._init,Ce(ee,X,st(re._payload),Fe)}if(be(re)||ue(re))return st!==null?null:Re(ee,X,re,Fe,null);Pl(ee,re)}return null}function Ye(ee,X,re,Fe,st){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return ee=ee.get(re)||null,k(X,ee,""+Fe,st);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case V:return ee=ee.get(Fe.key===null?re:Fe.key)||null,j(X,ee,Fe,st);case F:return ee=ee.get(Fe.key===null?re:Fe.key)||null,le(X,ee,Fe,st);case fe:var ct=Fe._init;return Ye(ee,X,re,ct(Fe._payload),st)}if(be(Fe)||ue(Fe))return ee=ee.get(re)||null,Re(X,ee,Fe,st,null);Pl(X,Fe)}return null}function nt(ee,X,re,Fe){for(var st=null,ct=null,ut=X,vt=X=0,Cn=null;ut!==null&&vt<re.length;vt++){ut.index>vt?(Cn=ut,ut=null):Cn=ut.sibling;var Ot=Ce(ee,ut,re[vt],Fe);if(Ot===null){ut===null&&(ut=Cn);break}n&&ut&&Ot.alternate===null&&r(ee,ut),X=y(Ot,X,vt),ct===null?st=Ot:ct.sibling=Ot,ct=Ot,ut=Cn}if(vt===re.length)return l(ee,ut),en&&As(ee,vt),st;if(ut===null){for(;vt<re.length;vt++)ut=Ie(ee,re[vt],Fe),ut!==null&&(X=y(ut,X,vt),ct===null?st=ut:ct.sibling=ut,ct=ut);return en&&As(ee,vt),st}for(ut=h(ee,ut);vt<re.length;vt++)Cn=Ye(ut,ee,vt,re[vt],Fe),Cn!==null&&(n&&Cn.alternate!==null&&ut.delete(Cn.key===null?vt:Cn.key),X=y(Cn,X,vt),ct===null?st=Cn:ct.sibling=Cn,ct=Cn);return n&&ut.forEach(function(os){return r(ee,os)}),en&&As(ee,vt),st}function rt(ee,X,re,Fe){var st=ue(re);if(typeof st!="function")throw Error(t(150));if(re=st.call(re),re==null)throw Error(t(151));for(var ct=st=null,ut=X,vt=X=0,Cn=null,Ot=re.next();ut!==null&&!Ot.done;vt++,Ot=re.next()){ut.index>vt?(Cn=ut,ut=null):Cn=ut.sibling;var os=Ce(ee,ut,Ot.value,Fe);if(os===null){ut===null&&(ut=Cn);break}n&&ut&&os.alternate===null&&r(ee,ut),X=y(os,X,vt),ct===null?st=os:ct.sibling=os,ct=os,ut=Cn}if(Ot.done)return l(ee,ut),en&&As(ee,vt),st;if(ut===null){for(;!Ot.done;vt++,Ot=re.next())Ot=Ie(ee,Ot.value,Fe),Ot!==null&&(X=y(Ot,X,vt),ct===null?st=Ot:ct.sibling=Ot,ct=Ot);return en&&As(ee,vt),st}for(ut=h(ee,ut);!Ot.done;vt++,Ot=re.next())Ot=Ye(ut,ee,vt,Ot.value,Fe),Ot!==null&&(n&&Ot.alternate!==null&&ut.delete(Ot.key===null?vt:Ot.key),X=y(Ot,X,vt),ct===null?st=Ot:ct.sibling=Ot,ct=Ot);return n&&ut.forEach(function(fx){return r(ee,fx)}),en&&As(ee,vt),st}function dn(ee,X,re,Fe){if(typeof re=="object"&&re!==null&&re.type===D&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case V:e:{for(var st=re.key,ct=X;ct!==null;){if(ct.key===st){if(st=re.type,st===D){if(ct.tag===7){l(ee,ct.sibling),X=g(ct,re.props.children),X.return=ee,ee=X;break e}}else if(ct.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===fe&&Rp(st)===ct.type){l(ee,ct.sibling),X=g(ct,re.props),X.ref=Ea(ee,ct,re),X.return=ee,ee=X;break e}l(ee,ct);break}else r(ee,ct);ct=ct.sibling}re.type===D?(X=Us(re.props.children,ee.mode,Fe,re.key),X.return=ee,ee=X):(Fe=ec(re.type,re.key,re.props,null,ee.mode,Fe),Fe.ref=Ea(ee,X,re),Fe.return=ee,ee=Fe)}return T(ee);case F:e:{for(ct=re.key;X!==null;){if(X.key===ct)if(X.tag===4&&X.stateNode.containerInfo===re.containerInfo&&X.stateNode.implementation===re.implementation){l(ee,X.sibling),X=g(X,re.children||[]),X.return=ee,ee=X;break e}else{l(ee,X);break}else r(ee,X);X=X.sibling}X=wd(re,ee.mode,Fe),X.return=ee,ee=X}return T(ee);case fe:return ct=re._init,dn(ee,X,ct(re._payload),Fe)}if(be(re))return nt(ee,X,re,Fe);if(ue(re))return rt(ee,X,re,Fe);Pl(ee,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,X!==null&&X.tag===6?(l(ee,X.sibling),X=g(X,re),X.return=ee,ee=X):(l(ee,X),X=Ed(re,ee.mode,Fe),X.return=ee,ee=X),T(ee)):l(ee,X)}return dn}var go=Pp(!0),Lp=Pp(!1),Ll=Kr(null),Il=null,vo=null,Nu=null;function Du(){Nu=vo=Il=null}function Uu(n){var r=Ll.current;Qt(Ll),n._currentValue=r}function ku(n,r,l){for(;n!==null;){var h=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,h!==null&&(h.childLanes|=r)):h!==null&&(h.childLanes&r)!==r&&(h.childLanes|=r),n===l)break;n=n.return}}function _o(n,r){Il=n,Nu=vo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(ui=!0),n.firstContext=null)}function Fi(n){var r=n._currentValue;if(Nu!==n)if(n={context:n,memoizedValue:r,next:null},vo===null){if(Il===null)throw Error(t(308));vo=n,Il.dependencies={lanes:0,firstContext:n}}else vo=vo.next=n;return r}var Cs=null;function Ou(n){Cs===null?Cs=[n]:Cs.push(n)}function Ip(n,r,l,h){var g=r.interleaved;return g===null?(l.next=l,Ou(r)):(l.next=g.next,g.next=l),r.interleaved=l,br(n,h)}function br(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Jr=!1;function Fu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Np(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ar(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Qr(n,r,l){var h=n.updateQueue;if(h===null)return null;if(h=h.shared,(Ut&2)!==0){var g=h.pending;return g===null?r.next=r:(r.next=g.next,g.next=r),h.pending=r,br(n,l)}return g=h.interleaved,g===null?(r.next=r,Ou(h)):(r.next=g.next,g.next=r),h.interleaved=r,br(n,l)}function Nl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var h=r.lanes;h&=n.pendingLanes,l|=h,r.lanes=l,Js(n,l)}}function Dp(n,r){var l=n.updateQueue,h=n.alternate;if(h!==null&&(h=h.updateQueue,l===h)){var g=null,y=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};y===null?g=y=T:y=y.next=T,l=l.next}while(l!==null);y===null?g=y=r:y=y.next=r}else g=y=r;l={baseState:h.baseState,firstBaseUpdate:g,lastBaseUpdate:y,shared:h.shared,effects:h.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function Dl(n,r,l,h){var g=n.updateQueue;Jr=!1;var y=g.firstBaseUpdate,T=g.lastBaseUpdate,k=g.shared.pending;if(k!==null){g.shared.pending=null;var j=k,le=j.next;j.next=null,T===null?y=le:T.next=le,T=j;var Re=n.alternate;Re!==null&&(Re=Re.updateQueue,k=Re.lastBaseUpdate,k!==T&&(k===null?Re.firstBaseUpdate=le:k.next=le,Re.lastBaseUpdate=j))}if(y!==null){var Ie=g.baseState;T=0,Re=le=j=null,k=y;do{var Ce=k.lane,Ye=k.eventTime;if((h&Ce)===Ce){Re!==null&&(Re=Re.next={eventTime:Ye,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var nt=n,rt=k;switch(Ce=r,Ye=l,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){Ie=nt.call(Ye,Ie,Ce);break e}Ie=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,Ce=typeof nt=="function"?nt.call(Ye,Ie,Ce):nt,Ce==null)break e;Ie=oe({},Ie,Ce);break e;case 2:Jr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Ce=g.effects,Ce===null?g.effects=[k]:Ce.push(k))}else Ye={eventTime:Ye,lane:Ce,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Re===null?(le=Re=Ye,j=Ie):Re=Re.next=Ye,T|=Ce;if(k=k.next,k===null){if(k=g.shared.pending,k===null)break;Ce=k,k=Ce.next,Ce.next=null,g.lastBaseUpdate=Ce,g.shared.pending=null}}while(!0);if(Re===null&&(j=Ie),g.baseState=j,g.firstBaseUpdate=le,g.lastBaseUpdate=Re,r=g.shared.interleaved,r!==null){g=r;do T|=g.lane,g=g.next;while(g!==r)}else y===null&&(g.shared.lanes=0);Ls|=T,n.lanes=T,n.memoizedState=Ie}}function Up(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var h=n[r],g=h.callback;if(g!==null){if(h.callback=null,h=l,typeof g!="function")throw Error(t(191,g));g.call(h)}}}var wa={},dr=Kr(wa),Ta=Kr(wa),ba=Kr(wa);function Rs(n){if(n===wa)throw Error(t(174));return n}function zu(n,r){switch(Kt(ba,r),Kt(Ta,n),Kt(dr,wa),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Xe(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Xe(r,n)}Qt(dr),Kt(dr,r)}function xo(){Qt(dr),Qt(Ta),Qt(ba)}function kp(n){Rs(ba.current);var r=Rs(dr.current),l=Xe(r,n.type);r!==l&&(Kt(Ta,n),Kt(dr,l))}function Bu(n){Ta.current===n&&(Qt(dr),Qt(Ta))}var rn=Kr(0);function Ul(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Vu=[];function Hu(){for(var n=0;n<Vu.length;n++)Vu[n]._workInProgressVersionPrimary=null;Vu.length=0}var kl=A.ReactCurrentDispatcher,Gu=A.ReactCurrentBatchConfig,Ps=0,sn=null,xn=null,bn=null,Ol=!1,Aa=!1,Ca=0,U_=0;function Fn(){throw Error(t(321))}function Wu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Ki(n[l],r[l]))return!1;return!0}function ju(n,r,l,h,g,y){if(Ps=y,sn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,kl.current=n===null||n.memoizedState===null?z_:B_,n=l(h,g),Aa){y=0;do{if(Aa=!1,Ca=0,25<=y)throw Error(t(301));y+=1,bn=xn=null,r.updateQueue=null,kl.current=V_,n=l(h,g)}while(Aa)}if(kl.current=Bl,r=xn!==null&&xn.next!==null,Ps=0,bn=xn=sn=null,Ol=!1,r)throw Error(t(300));return n}function Xu(){var n=Ca!==0;return Ca=0,n}function hr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return bn===null?sn.memoizedState=bn=n:bn=bn.next=n,bn}function zi(){if(xn===null){var n=sn.alternate;n=n!==null?n.memoizedState:null}else n=xn.next;var r=bn===null?sn.memoizedState:bn.next;if(r!==null)bn=r,xn=n;else{if(n===null)throw Error(t(310));xn=n,n={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},bn===null?sn.memoizedState=bn=n:bn=bn.next=n}return bn}function Ra(n,r){return typeof r=="function"?r(n):r}function Yu(n){var r=zi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var h=xn,g=h.baseQueue,y=l.pending;if(y!==null){if(g!==null){var T=g.next;g.next=y.next,y.next=T}h.baseQueue=g=y,l.pending=null}if(g!==null){y=g.next,h=h.baseState;var k=T=null,j=null,le=y;do{var Re=le.lane;if((Ps&Re)===Re)j!==null&&(j=j.next={lane:0,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),h=le.hasEagerState?le.eagerState:n(h,le.action);else{var Ie={lane:Re,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null};j===null?(k=j=Ie,T=h):j=j.next=Ie,sn.lanes|=Re,Ls|=Re}le=le.next}while(le!==null&&le!==y);j===null?T=h:j.next=k,Ki(h,r.memoizedState)||(ui=!0),r.memoizedState=h,r.baseState=T,r.baseQueue=j,l.lastRenderedState=h}if(n=l.interleaved,n!==null){g=n;do y=g.lane,sn.lanes|=y,Ls|=y,g=g.next;while(g!==n)}else g===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function qu(n){var r=zi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var h=l.dispatch,g=l.pending,y=r.memoizedState;if(g!==null){l.pending=null;var T=g=g.next;do y=n(y,T.action),T=T.next;while(T!==g);Ki(y,r.memoizedState)||(ui=!0),r.memoizedState=y,r.baseQueue===null&&(r.baseState=y),l.lastRenderedState=y}return[y,h]}function Op(){}function Fp(n,r){var l=sn,h=zi(),g=r(),y=!Ki(h.memoizedState,g);if(y&&(h.memoizedState=g,ui=!0),h=h.queue,Ku(Vp.bind(null,l,h,n),[n]),h.getSnapshot!==r||y||bn!==null&&bn.memoizedState.tag&1){if(l.flags|=2048,Pa(9,Bp.bind(null,l,h,g,r),void 0,null),An===null)throw Error(t(349));(Ps&30)!==0||zp(l,r,g)}return g}function zp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=sn.updateQueue,r===null?(r={lastEffect:null,stores:null},sn.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Bp(n,r,l,h){r.value=l,r.getSnapshot=h,Hp(r)&&Gp(n)}function Vp(n,r,l){return l(function(){Hp(r)&&Gp(n)})}function Hp(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Ki(n,l)}catch{return!0}}function Gp(n){var r=br(n,1);r!==null&&er(r,n,1,-1)}function Wp(n){var r=hr();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:n},r.queue=n,n=n.dispatch=F_.bind(null,sn,n),[r.memoizedState,n]}function Pa(n,r,l,h){return n={tag:n,create:r,destroy:l,deps:h,next:null},r=sn.updateQueue,r===null?(r={lastEffect:null,stores:null},sn.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(h=l.next,l.next=n,n.next=h,r.lastEffect=n)),n}function jp(){return zi().memoizedState}function Fl(n,r,l,h){var g=hr();sn.flags|=n,g.memoizedState=Pa(1|r,l,void 0,h===void 0?null:h)}function zl(n,r,l,h){var g=zi();h=h===void 0?null:h;var y=void 0;if(xn!==null){var T=xn.memoizedState;if(y=T.destroy,h!==null&&Wu(h,T.deps)){g.memoizedState=Pa(r,l,y,h);return}}sn.flags|=n,g.memoizedState=Pa(1|r,l,y,h)}function Xp(n,r){return Fl(8390656,8,n,r)}function Ku(n,r){return zl(2048,8,n,r)}function Yp(n,r){return zl(4,2,n,r)}function qp(n,r){return zl(4,4,n,r)}function Kp(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function $p(n,r,l){return l=l!=null?l.concat([n]):null,zl(4,4,Kp.bind(null,r,n),l)}function $u(){}function Zp(n,r){var l=zi();r=r===void 0?null:r;var h=l.memoizedState;return h!==null&&r!==null&&Wu(r,h[1])?h[0]:(l.memoizedState=[n,r],n)}function Jp(n,r){var l=zi();r=r===void 0?null:r;var h=l.memoizedState;return h!==null&&r!==null&&Wu(r,h[1])?h[0]:(n=n(),l.memoizedState=[n,r],n)}function Qp(n,r,l){return(Ps&21)===0?(n.baseState&&(n.baseState=!1,ui=!0),n.memoizedState=l):(Ki(l,r)||(l=Nn(),sn.lanes|=l,Ls|=l,n.baseState=!0),r)}function k_(n,r){var l=kt;kt=l!==0&&4>l?l:4,n(!0);var h=Gu.transition;Gu.transition={};try{n(!1),r()}finally{kt=l,Gu.transition=h}}function em(){return zi().memoizedState}function O_(n,r,l){var h=is(n);if(l={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null},tm(n))nm(r,l);else if(l=Ip(n,r,l,h),l!==null){var g=qn();er(l,n,h,g),im(l,r,h)}}function F_(n,r,l){var h=is(n),g={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null};if(tm(n))nm(r,g);else{var y=n.alternate;if(n.lanes===0&&(y===null||y.lanes===0)&&(y=r.lastRenderedReducer,y!==null))try{var T=r.lastRenderedState,k=y(T,l);if(g.hasEagerState=!0,g.eagerState=k,Ki(k,T)){var j=r.interleaved;j===null?(g.next=g,Ou(r)):(g.next=j.next,j.next=g),r.interleaved=g;return}}catch{}finally{}l=Ip(n,r,g,h),l!==null&&(g=qn(),er(l,n,h,g),im(l,r,h))}}function tm(n){var r=n.alternate;return n===sn||r!==null&&r===sn}function nm(n,r){Aa=Ol=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function im(n,r,l){if((l&4194240)!==0){var h=r.lanes;h&=n.pendingLanes,l|=h,r.lanes=l,Js(n,l)}}var Bl={readContext:Fi,useCallback:Fn,useContext:Fn,useEffect:Fn,useImperativeHandle:Fn,useInsertionEffect:Fn,useLayoutEffect:Fn,useMemo:Fn,useReducer:Fn,useRef:Fn,useState:Fn,useDebugValue:Fn,useDeferredValue:Fn,useTransition:Fn,useMutableSource:Fn,useSyncExternalStore:Fn,useId:Fn,unstable_isNewReconciler:!1},z_={readContext:Fi,useCallback:function(n,r){return hr().memoizedState=[n,r===void 0?null:r],n},useContext:Fi,useEffect:Xp,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,Fl(4194308,4,Kp.bind(null,r,n),l)},useLayoutEffect:function(n,r){return Fl(4194308,4,n,r)},useInsertionEffect:function(n,r){return Fl(4,2,n,r)},useMemo:function(n,r){var l=hr();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var h=hr();return r=l!==void 0?l(r):r,h.memoizedState=h.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},h.queue=n,n=n.dispatch=O_.bind(null,sn,n),[h.memoizedState,n]},useRef:function(n){var r=hr();return n={current:n},r.memoizedState=n},useState:Wp,useDebugValue:$u,useDeferredValue:function(n){return hr().memoizedState=n},useTransition:function(){var n=Wp(!1),r=n[0];return n=k_.bind(null,n[1]),hr().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var h=sn,g=hr();if(en){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),An===null)throw Error(t(349));(Ps&30)!==0||zp(h,r,l)}g.memoizedState=l;var y={value:l,getSnapshot:r};return g.queue=y,Xp(Vp.bind(null,h,y,n),[n]),h.flags|=2048,Pa(9,Bp.bind(null,h,y,l,r),void 0,null),l},useId:function(){var n=hr(),r=An.identifierPrefix;if(en){var l=Tr,h=wr;l=(h&~(1<<32-mt(h)-1)).toString(32)+l,r=":"+r+"R"+l,l=Ca++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=U_++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},B_={readContext:Fi,useCallback:Zp,useContext:Fi,useEffect:Ku,useImperativeHandle:$p,useInsertionEffect:Yp,useLayoutEffect:qp,useMemo:Jp,useReducer:Yu,useRef:jp,useState:function(){return Yu(Ra)},useDebugValue:$u,useDeferredValue:function(n){var r=zi();return Qp(r,xn.memoizedState,n)},useTransition:function(){var n=Yu(Ra)[0],r=zi().memoizedState;return[n,r]},useMutableSource:Op,useSyncExternalStore:Fp,useId:em,unstable_isNewReconciler:!1},V_={readContext:Fi,useCallback:Zp,useContext:Fi,useEffect:Ku,useImperativeHandle:$p,useInsertionEffect:Yp,useLayoutEffect:qp,useMemo:Jp,useReducer:qu,useRef:jp,useState:function(){return qu(Ra)},useDebugValue:$u,useDeferredValue:function(n){var r=zi();return xn===null?r.memoizedState=n:Qp(r,xn.memoizedState,n)},useTransition:function(){var n=qu(Ra)[0],r=zi().memoizedState;return[n,r]},useMutableSource:Op,useSyncExternalStore:Fp,useId:em,unstable_isNewReconciler:!1};function Zi(n,r){if(n&&n.defaultProps){r=oe({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Zu(n,r,l,h){r=n.memoizedState,l=l(h,r),l=l==null?r:oe({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Vl={isMounted:function(n){return(n=n._reactInternals)?In(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var h=qn(),g=is(n),y=Ar(h,g);y.payload=r,l!=null&&(y.callback=l),r=Qr(n,y,g),r!==null&&(er(r,n,g,h),Nl(r,n,g))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var h=qn(),g=is(n),y=Ar(h,g);y.tag=1,y.payload=r,l!=null&&(y.callback=l),r=Qr(n,y,g),r!==null&&(er(r,n,g,h),Nl(r,n,g))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=qn(),h=is(n),g=Ar(l,h);g.tag=2,r!=null&&(g.callback=r),r=Qr(n,g,h),r!==null&&(er(r,n,h,l),Nl(r,n,h))}};function rm(n,r,l,h,g,y,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(h,y,T):r.prototype&&r.prototype.isPureReactComponent?!ga(l,h)||!ga(g,y):!0}function sm(n,r,l){var h=!1,g=$r,y=r.contextType;return typeof y=="object"&&y!==null?y=Fi(y):(g=ci(r)?Ts:On.current,h=r.contextTypes,y=(h=h!=null)?ho(n,g):$r),r=new r(l,y),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Vl,n.stateNode=r,r._reactInternals=n,h&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=g,n.__reactInternalMemoizedMaskedChildContext=y),r}function om(n,r,l,h){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,h),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,h),r.state!==n&&Vl.enqueueReplaceState(r,r.state,null)}function Ju(n,r,l,h){var g=n.stateNode;g.props=l,g.state=n.memoizedState,g.refs={},Fu(n);var y=r.contextType;typeof y=="object"&&y!==null?g.context=Fi(y):(y=ci(r)?Ts:On.current,g.context=ho(n,y)),g.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(Zu(n,r,y,l),g.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(r=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),r!==g.state&&Vl.enqueueReplaceState(g,g.state,null),Dl(n,l,g,h),g.state=n.memoizedState),typeof g.componentDidMount=="function"&&(n.flags|=4194308)}function yo(n,r){try{var l="",h=r;do l+=pe(h),h=h.return;while(h);var g=l}catch(y){g=`
Error generating stack: `+y.message+`
`+y.stack}return{value:n,source:r,stack:g,digest:null}}function Qu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function ed(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var H_=typeof WeakMap=="function"?WeakMap:Map;function am(n,r,l){l=Ar(-1,l),l.tag=3,l.payload={element:null};var h=r.value;return l.callback=function(){ql||(ql=!0,md=h),ed(n,r)},l}function lm(n,r,l){l=Ar(-1,l),l.tag=3;var h=n.type.getDerivedStateFromError;if(typeof h=="function"){var g=r.value;l.payload=function(){return h(g)},l.callback=function(){ed(n,r)}}var y=n.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(l.callback=function(){ed(n,r),typeof h!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),l}function cm(n,r,l){var h=n.pingCache;if(h===null){h=n.pingCache=new H_;var g=new Set;h.set(r,g)}else g=h.get(r),g===void 0&&(g=new Set,h.set(r,g));g.has(l)||(g.add(l),n=nx.bind(null,n,r,l),r.then(n,n))}function um(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function dm(n,r,l,h,g){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=Ar(-1,1),r.tag=2,Qr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=g,n)}var G_=A.ReactCurrentOwner,ui=!1;function Yn(n,r,l,h){r.child=n===null?Lp(r,null,l,h):go(r,n.child,l,h)}function hm(n,r,l,h,g){l=l.render;var y=r.ref;return _o(r,g),h=ju(n,r,l,h,y,g),l=Xu(),n!==null&&!ui?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~g,Cr(n,r,g)):(en&&l&&Cu(r),r.flags|=1,Yn(n,r,h,g),r.child)}function fm(n,r,l,h,g){if(n===null){var y=l.type;return typeof y=="function"&&!Md(y)&&y.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=y,pm(n,r,y,h,g)):(n=ec(l.type,null,h,r,r.mode,g),n.ref=r.ref,n.return=r,r.child=n)}if(y=n.child,(n.lanes&g)===0){var T=y.memoizedProps;if(l=l.compare,l=l!==null?l:ga,l(T,h)&&n.ref===r.ref)return Cr(n,r,g)}return r.flags|=1,n=ss(y,h),n.ref=r.ref,n.return=r,r.child=n}function pm(n,r,l,h,g){if(n!==null){var y=n.memoizedProps;if(ga(y,h)&&n.ref===r.ref)if(ui=!1,r.pendingProps=h=y,(n.lanes&g)!==0)(n.flags&131072)!==0&&(ui=!0);else return r.lanes=n.lanes,Cr(n,r,g)}return td(n,r,l,h,g)}function mm(n,r,l){var h=r.pendingProps,g=h.children,y=n!==null?n.memoizedState:null;if(h.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Kt(Mo,Ti),Ti|=l;else{if((l&1073741824)===0)return n=y!==null?y.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Kt(Mo,Ti),Ti|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},h=y!==null?y.baseLanes:l,Kt(Mo,Ti),Ti|=h}else y!==null?(h=y.baseLanes|l,r.memoizedState=null):h=l,Kt(Mo,Ti),Ti|=h;return Yn(n,r,g,l),r.child}function gm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function td(n,r,l,h,g){var y=ci(l)?Ts:On.current;return y=ho(r,y),_o(r,g),l=ju(n,r,l,h,y,g),h=Xu(),n!==null&&!ui?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~g,Cr(n,r,g)):(en&&h&&Cu(r),r.flags|=1,Yn(n,r,l,g),r.child)}function vm(n,r,l,h,g){if(ci(l)){var y=!0;Tl(r)}else y=!1;if(_o(r,g),r.stateNode===null)Gl(n,r),sm(r,l,h),Ju(r,l,h,g),h=!0;else if(n===null){var T=r.stateNode,k=r.memoizedProps;T.props=k;var j=T.context,le=l.contextType;typeof le=="object"&&le!==null?le=Fi(le):(le=ci(l)?Ts:On.current,le=ho(r,le));var Re=l.getDerivedStateFromProps,Ie=typeof Re=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ie||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==h||j!==le)&&om(r,T,h,le),Jr=!1;var Ce=r.memoizedState;T.state=Ce,Dl(r,h,T,g),j=r.memoizedState,k!==h||Ce!==j||li.current||Jr?(typeof Re=="function"&&(Zu(r,l,Re,h),j=r.memoizedState),(k=Jr||rm(r,l,k,h,Ce,j,le))?(Ie||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=h,r.memoizedState=j),T.props=h,T.state=j,T.context=le,h=k):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),h=!1)}else{T=r.stateNode,Np(n,r),k=r.memoizedProps,le=r.type===r.elementType?k:Zi(r.type,k),T.props=le,Ie=r.pendingProps,Ce=T.context,j=l.contextType,typeof j=="object"&&j!==null?j=Fi(j):(j=ci(l)?Ts:On.current,j=ho(r,j));var Ye=l.getDerivedStateFromProps;(Re=typeof Ye=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==Ie||Ce!==j)&&om(r,T,h,j),Jr=!1,Ce=r.memoizedState,T.state=Ce,Dl(r,h,T,g);var nt=r.memoizedState;k!==Ie||Ce!==nt||li.current||Jr?(typeof Ye=="function"&&(Zu(r,l,Ye,h),nt=r.memoizedState),(le=Jr||rm(r,l,le,h,Ce,nt,j)||!1)?(Re||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(h,nt,j),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(h,nt,j)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(r.flags|=1024),r.memoizedProps=h,r.memoizedState=nt),T.props=h,T.state=nt,T.context=j,h=le):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(r.flags|=1024),h=!1)}return nd(n,r,l,h,y,g)}function nd(n,r,l,h,g,y){gm(n,r);var T=(r.flags&128)!==0;if(!h&&!T)return g&&Mp(r,l,!1),Cr(n,r,y);h=r.stateNode,G_.current=r;var k=T&&typeof l.getDerivedStateFromError!="function"?null:h.render();return r.flags|=1,n!==null&&T?(r.child=go(r,n.child,null,y),r.child=go(r,null,k,y)):Yn(n,r,k,y),r.memoizedState=h.state,g&&Mp(r,l,!0),r.child}function _m(n){var r=n.stateNode;r.pendingContext?yp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&yp(n,r.context,!1),zu(n,r.containerInfo)}function xm(n,r,l,h,g){return mo(),Iu(g),r.flags|=256,Yn(n,r,l,h),r.child}var id={dehydrated:null,treeContext:null,retryLane:0};function rd(n){return{baseLanes:n,cachePool:null,transitions:null}}function ym(n,r,l){var h=r.pendingProps,g=rn.current,y=!1,T=(r.flags&128)!==0,k;if((k=T)||(k=n!==null&&n.memoizedState===null?!1:(g&2)!==0),k?(y=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(g|=1),Kt(rn,g&1),n===null)return Lu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=h.children,n=h.fallback,y?(h=r.mode,y=r.child,T={mode:"hidden",children:T},(h&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=T):y=tc(T,h,0,null),n=Us(n,h,l,null),y.return=r,n.return=r,y.sibling=n,r.child=y,r.child.memoizedState=rd(l),r.memoizedState=id,n):sd(r,T));if(g=n.memoizedState,g!==null&&(k=g.dehydrated,k!==null))return W_(n,r,T,h,k,g,l);if(y){y=h.fallback,T=r.mode,g=n.child,k=g.sibling;var j={mode:"hidden",children:h.children};return(T&1)===0&&r.child!==g?(h=r.child,h.childLanes=0,h.pendingProps=j,r.deletions=null):(h=ss(g,j),h.subtreeFlags=g.subtreeFlags&14680064),k!==null?y=ss(k,y):(y=Us(y,T,l,null),y.flags|=2),y.return=r,h.return=r,h.sibling=y,r.child=h,h=y,y=r.child,T=n.child.memoizedState,T=T===null?rd(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},y.memoizedState=T,y.childLanes=n.childLanes&~l,r.memoizedState=id,h}return y=n.child,n=y.sibling,h=ss(y,{mode:"visible",children:h.children}),(r.mode&1)===0&&(h.lanes=l),h.return=r,h.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=h,r.memoizedState=null,h}function sd(n,r){return r=tc({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Hl(n,r,l,h){return h!==null&&Iu(h),go(r,n.child,null,l),n=sd(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function W_(n,r,l,h,g,y,T){if(l)return r.flags&256?(r.flags&=-257,h=Qu(Error(t(422))),Hl(n,r,T,h)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(y=h.fallback,g=r.mode,h=tc({mode:"visible",children:h.children},g,0,null),y=Us(y,g,T,null),y.flags|=2,h.return=r,y.return=r,h.sibling=y,r.child=h,(r.mode&1)!==0&&go(r,n.child,null,T),r.child.memoizedState=rd(T),r.memoizedState=id,y);if((r.mode&1)===0)return Hl(n,r,T,null);if(g.data==="$!"){if(h=g.nextSibling&&g.nextSibling.dataset,h)var k=h.dgst;return h=k,y=Error(t(419)),h=Qu(y,h,void 0),Hl(n,r,T,h)}if(k=(T&n.childLanes)!==0,ui||k){if(h=An,h!==null){switch(T&-T){case 4:g=2;break;case 16:g=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:g=32;break;case 536870912:g=268435456;break;default:g=0}g=(g&(h.suspendedLanes|T))!==0?0:g,g!==0&&g!==y.retryLane&&(y.retryLane=g,br(n,g),er(h,n,g,-1))}return Sd(),h=Qu(Error(t(421))),Hl(n,r,T,h)}return g.data==="$?"?(r.flags|=128,r.child=n.child,r=ix.bind(null,n),g._reactRetry=r,null):(n=y.treeContext,wi=qr(g.nextSibling),Ei=r,en=!0,$i=null,n!==null&&(ki[Oi++]=wr,ki[Oi++]=Tr,ki[Oi++]=bs,wr=n.id,Tr=n.overflow,bs=r),r=sd(r,h.children),r.flags|=4096,r)}function Sm(n,r,l){n.lanes|=r;var h=n.alternate;h!==null&&(h.lanes|=r),ku(n.return,r,l)}function od(n,r,l,h,g){var y=n.memoizedState;y===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:h,tail:l,tailMode:g}:(y.isBackwards=r,y.rendering=null,y.renderingStartTime=0,y.last=h,y.tail=l,y.tailMode=g)}function Mm(n,r,l){var h=r.pendingProps,g=h.revealOrder,y=h.tail;if(Yn(n,r,h.children,l),h=rn.current,(h&2)!==0)h=h&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Sm(n,l,r);else if(n.tag===19)Sm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}h&=1}if(Kt(rn,h),(r.mode&1)===0)r.memoizedState=null;else switch(g){case"forwards":for(l=r.child,g=null;l!==null;)n=l.alternate,n!==null&&Ul(n)===null&&(g=l),l=l.sibling;l=g,l===null?(g=r.child,r.child=null):(g=l.sibling,l.sibling=null),od(r,!1,g,l,y);break;case"backwards":for(l=null,g=r.child,r.child=null;g!==null;){if(n=g.alternate,n!==null&&Ul(n)===null){r.child=g;break}n=g.sibling,g.sibling=l,l=g,g=n}od(r,!0,l,null,y);break;case"together":od(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Gl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function Cr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),Ls|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=ss(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=ss(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function j_(n,r,l){switch(r.tag){case 3:_m(r),mo();break;case 5:kp(r);break;case 1:ci(r.type)&&Tl(r);break;case 4:zu(r,r.stateNode.containerInfo);break;case 10:var h=r.type._context,g=r.memoizedProps.value;Kt(Ll,h._currentValue),h._currentValue=g;break;case 13:if(h=r.memoizedState,h!==null)return h.dehydrated!==null?(Kt(rn,rn.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?ym(n,r,l):(Kt(rn,rn.current&1),n=Cr(n,r,l),n!==null?n.sibling:null);Kt(rn,rn.current&1);break;case 19:if(h=(l&r.childLanes)!==0,(n.flags&128)!==0){if(h)return Mm(n,r,l);r.flags|=128}if(g=r.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),Kt(rn,rn.current),h)break;return null;case 22:case 23:return r.lanes=0,mm(n,r,l)}return Cr(n,r,l)}var Em,ad,wm,Tm;Em=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},ad=function(){},wm=function(n,r,l,h){var g=n.memoizedProps;if(g!==h){n=r.stateNode,Rs(dr.current);var y=null;switch(l){case"input":g=Y(n,g),h=Y(n,h),y=[];break;case"select":g=oe({},g,{value:void 0}),h=oe({},h,{value:void 0}),y=[];break;case"textarea":g=b(n,g),h=b(n,h),y=[];break;default:typeof g.onClick!="function"&&typeof h.onClick=="function"&&(n.onclick=Ml)}ft(l,h);var T;l=null;for(le in g)if(!h.hasOwnProperty(le)&&g.hasOwnProperty(le)&&g[le]!=null)if(le==="style"){var k=g[le];for(T in k)k.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else le!=="dangerouslySetInnerHTML"&&le!=="children"&&le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&le!=="autoFocus"&&(s.hasOwnProperty(le)?y||(y=[]):(y=y||[]).push(le,null));for(le in h){var j=h[le];if(k=g!=null?g[le]:void 0,h.hasOwnProperty(le)&&j!==k&&(j!=null||k!=null))if(le==="style")if(k){for(T in k)!k.hasOwnProperty(T)||j&&j.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in j)j.hasOwnProperty(T)&&k[T]!==j[T]&&(l||(l={}),l[T]=j[T])}else l||(y||(y=[]),y.push(le,l)),l=j;else le==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,k=k?k.__html:void 0,j!=null&&k!==j&&(y=y||[]).push(le,j)):le==="children"?typeof j!="string"&&typeof j!="number"||(y=y||[]).push(le,""+j):le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&(s.hasOwnProperty(le)?(j!=null&&le==="onScroll"&&Jt("scroll",n),y||k===j||(y=[])):(y=y||[]).push(le,j))}l&&(y=y||[]).push("style",l);var le=y;(r.updateQueue=le)&&(r.flags|=4)}},Tm=function(n,r,l,h){l!==h&&(r.flags|=4)};function La(n,r){if(!en)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var h=null;l!==null;)l.alternate!==null&&(h=l),l=l.sibling;h===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:h.sibling=null}}function zn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,h=0;if(r)for(var g=n.child;g!==null;)l|=g.lanes|g.childLanes,h|=g.subtreeFlags&14680064,h|=g.flags&14680064,g.return=n,g=g.sibling;else for(g=n.child;g!==null;)l|=g.lanes|g.childLanes,h|=g.subtreeFlags,h|=g.flags,g.return=n,g=g.sibling;return n.subtreeFlags|=h,n.childLanes=l,r}function X_(n,r,l){var h=r.pendingProps;switch(Ru(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zn(r),null;case 1:return ci(r.type)&&wl(),zn(r),null;case 3:return h=r.stateNode,xo(),Qt(li),Qt(On),Hu(),h.pendingContext&&(h.context=h.pendingContext,h.pendingContext=null),(n===null||n.child===null)&&(Rl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,$i!==null&&(_d($i),$i=null))),ad(n,r),zn(r),null;case 5:Bu(r);var g=Rs(ba.current);if(l=r.type,n!==null&&r.stateNode!=null)wm(n,r,l,h,g),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!h){if(r.stateNode===null)throw Error(t(166));return zn(r),null}if(n=Rs(dr.current),Rl(r)){h=r.stateNode,l=r.type;var y=r.memoizedProps;switch(h[ur]=r,h[Sa]=y,n=(r.mode&1)!==0,l){case"dialog":Jt("cancel",h),Jt("close",h);break;case"iframe":case"object":case"embed":Jt("load",h);break;case"video":case"audio":for(g=0;g<_a.length;g++)Jt(_a[g],h);break;case"source":Jt("error",h);break;case"img":case"image":case"link":Jt("error",h),Jt("load",h);break;case"details":Jt("toggle",h);break;case"input":jt(h,y),Jt("invalid",h);break;case"select":h._wrapperState={wasMultiple:!!y.multiple},Jt("invalid",h);break;case"textarea":J(h,y),Jt("invalid",h)}ft(l,y),g=null;for(var T in y)if(y.hasOwnProperty(T)){var k=y[T];T==="children"?typeof k=="string"?h.textContent!==k&&(y.suppressHydrationWarning!==!0&&Sl(h.textContent,k,n),g=["children",k]):typeof k=="number"&&h.textContent!==""+k&&(y.suppressHydrationWarning!==!0&&Sl(h.textContent,k,n),g=["children",""+k]):s.hasOwnProperty(T)&&k!=null&&T==="onScroll"&&Jt("scroll",h)}switch(l){case"input":yt(h),me(h,y,!0);break;case"textarea":yt(h),Ee(h);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(h.onclick=Ml)}h=g,r.updateQueue=h,h!==null&&(r.flags|=4)}else{T=g.nodeType===9?g:g.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=xe(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof h.is=="string"?n=T.createElement(l,{is:h.is}):(n=T.createElement(l),l==="select"&&(T=n,h.multiple?T.multiple=!0:h.size&&(T.size=h.size))):n=T.createElementNS(n,l),n[ur]=r,n[Sa]=h,Em(n,r,!1,!1),r.stateNode=n;e:{switch(T=Se(l,h),l){case"dialog":Jt("cancel",n),Jt("close",n),g=h;break;case"iframe":case"object":case"embed":Jt("load",n),g=h;break;case"video":case"audio":for(g=0;g<_a.length;g++)Jt(_a[g],n);g=h;break;case"source":Jt("error",n),g=h;break;case"img":case"image":case"link":Jt("error",n),Jt("load",n),g=h;break;case"details":Jt("toggle",n),g=h;break;case"input":jt(n,h),g=Y(n,h),Jt("invalid",n);break;case"option":g=h;break;case"select":n._wrapperState={wasMultiple:!!h.multiple},g=oe({},h,{value:void 0}),Jt("invalid",n);break;case"textarea":J(n,h),g=b(n,h),Jt("invalid",n);break;default:g=h}ft(l,g),k=g;for(y in k)if(k.hasOwnProperty(y)){var j=k[y];y==="style"?Ve(n,j):y==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Te(n,j)):y==="children"?typeof j=="string"?(l!=="textarea"||j!=="")&&ze(n,j):typeof j=="number"&&ze(n,""+j):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(s.hasOwnProperty(y)?j!=null&&y==="onScroll"&&Jt("scroll",n):j!=null&&P(n,y,j,T))}switch(l){case"input":yt(n),me(n,h,!1);break;case"textarea":yt(n),Ee(n);break;case"option":h.value!=null&&n.setAttribute("value",""+De(h.value));break;case"select":n.multiple=!!h.multiple,y=h.value,y!=null?L(n,!!h.multiple,y,!1):h.defaultValue!=null&&L(n,!!h.multiple,h.defaultValue,!0);break;default:typeof g.onClick=="function"&&(n.onclick=Ml)}switch(l){case"button":case"input":case"select":case"textarea":h=!!h.autoFocus;break e;case"img":h=!0;break e;default:h=!1}}h&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return zn(r),null;case 6:if(n&&r.stateNode!=null)Tm(n,r,n.memoizedProps,h);else{if(typeof h!="string"&&r.stateNode===null)throw Error(t(166));if(l=Rs(ba.current),Rs(dr.current),Rl(r)){if(h=r.stateNode,l=r.memoizedProps,h[ur]=r,(y=h.nodeValue!==l)&&(n=Ei,n!==null))switch(n.tag){case 3:Sl(h.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Sl(h.nodeValue,l,(n.mode&1)!==0)}y&&(r.flags|=4)}else h=(l.nodeType===9?l:l.ownerDocument).createTextNode(h),h[ur]=r,r.stateNode=h}return zn(r),null;case 13:if(Qt(rn),h=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(en&&wi!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Cp(),mo(),r.flags|=98560,y=!1;else if(y=Rl(r),h!==null&&h.dehydrated!==null){if(n===null){if(!y)throw Error(t(318));if(y=r.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[ur]=r}else mo(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;zn(r),y=!1}else $i!==null&&(_d($i),$i=null),y=!0;if(!y)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(h=h!==null,h!==(n!==null&&n.memoizedState!==null)&&h&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(rn.current&1)!==0?yn===0&&(yn=3):Sd())),r.updateQueue!==null&&(r.flags|=4),zn(r),null);case 4:return xo(),ad(n,r),n===null&&xa(r.stateNode.containerInfo),zn(r),null;case 10:return Uu(r.type._context),zn(r),null;case 17:return ci(r.type)&&wl(),zn(r),null;case 19:if(Qt(rn),y=r.memoizedState,y===null)return zn(r),null;if(h=(r.flags&128)!==0,T=y.rendering,T===null)if(h)La(y,!1);else{if(yn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=Ul(n),T!==null){for(r.flags|=128,La(y,!1),h=T.updateQueue,h!==null&&(r.updateQueue=h,r.flags|=4),r.subtreeFlags=0,h=l,l=r.child;l!==null;)y=l,n=h,y.flags&=14680066,T=y.alternate,T===null?(y.childLanes=0,y.lanes=n,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=T.childLanes,y.lanes=T.lanes,y.child=T.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=T.memoizedProps,y.memoizedState=T.memoizedState,y.updateQueue=T.updateQueue,y.type=T.type,n=T.dependencies,y.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Kt(rn,rn.current&1|2),r.child}n=n.sibling}y.tail!==null&&Ue()>Eo&&(r.flags|=128,h=!0,La(y,!1),r.lanes=4194304)}else{if(!h)if(n=Ul(T),n!==null){if(r.flags|=128,h=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),La(y,!0),y.tail===null&&y.tailMode==="hidden"&&!T.alternate&&!en)return zn(r),null}else 2*Ue()-y.renderingStartTime>Eo&&l!==1073741824&&(r.flags|=128,h=!0,La(y,!1),r.lanes=4194304);y.isBackwards?(T.sibling=r.child,r.child=T):(l=y.last,l!==null?l.sibling=T:r.child=T,y.last=T)}return y.tail!==null?(r=y.tail,y.rendering=r,y.tail=r.sibling,y.renderingStartTime=Ue(),r.sibling=null,l=rn.current,Kt(rn,h?l&1|2:l&1),r):(zn(r),null);case 22:case 23:return yd(),h=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==h&&(r.flags|=8192),h&&(r.mode&1)!==0?(Ti&1073741824)!==0&&(zn(r),r.subtreeFlags&6&&(r.flags|=8192)):zn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Y_(n,r){switch(Ru(r),r.tag){case 1:return ci(r.type)&&wl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return xo(),Qt(li),Qt(On),Hu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Bu(r),null;case 13:if(Qt(rn),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));mo()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Qt(rn),null;case 4:return xo(),null;case 10:return Uu(r.type._context),null;case 22:case 23:return yd(),null;case 24:return null;default:return null}}var Wl=!1,Bn=!1,q_=typeof WeakSet=="function"?WeakSet:Set,Ze=null;function So(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(h){ln(n,r,h)}else l.current=null}function ld(n,r,l){try{l()}catch(h){ln(n,r,h)}}var bm=!1;function K_(n,r){if(yu=qt,n=rp(),hu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var h=l.getSelection&&l.getSelection();if(h&&h.rangeCount!==0){l=h.anchorNode;var g=h.anchorOffset,y=h.focusNode;h=h.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var T=0,k=-1,j=-1,le=0,Re=0,Ie=n,Ce=null;t:for(;;){for(var Ye;Ie!==l||g!==0&&Ie.nodeType!==3||(k=T+g),Ie!==y||h!==0&&Ie.nodeType!==3||(j=T+h),Ie.nodeType===3&&(T+=Ie.nodeValue.length),(Ye=Ie.firstChild)!==null;)Ce=Ie,Ie=Ye;for(;;){if(Ie===n)break t;if(Ce===l&&++le===g&&(k=T),Ce===y&&++Re===h&&(j=T),(Ye=Ie.nextSibling)!==null)break;Ie=Ce,Ce=Ie.parentNode}Ie=Ye}l=k===-1||j===-1?null:{start:k,end:j}}else l=null}l=l||{start:0,end:0}}else l=null;for(Su={focusedElem:n,selectionRange:l},qt=!1,Ze=r;Ze!==null;)if(r=Ze,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Ze=n;else for(;Ze!==null;){r=Ze;try{var nt=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,dn=nt.memoizedState,ee=r.stateNode,X=ee.getSnapshotBeforeUpdate(r.elementType===r.type?rt:Zi(r.type,rt),dn);ee.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var re=r.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){ln(r,r.return,Fe)}if(n=r.sibling,n!==null){n.return=r.return,Ze=n;break}Ze=r.return}return nt=bm,bm=!1,nt}function Ia(n,r,l){var h=r.updateQueue;if(h=h!==null?h.lastEffect:null,h!==null){var g=h=h.next;do{if((g.tag&n)===n){var y=g.destroy;g.destroy=void 0,y!==void 0&&ld(r,l,y)}g=g.next}while(g!==h)}}function jl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var h=l.create;l.destroy=h()}l=l.next}while(l!==r)}}function cd(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function Am(n){var r=n.alternate;r!==null&&(n.alternate=null,Am(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[ur],delete r[Sa],delete r[Tu],delete r[L_],delete r[I_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Cm(n){return n.tag===5||n.tag===3||n.tag===4}function Rm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Cm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ud(n,r,l){var h=n.tag;if(h===5||h===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=Ml));else if(h!==4&&(n=n.child,n!==null))for(ud(n,r,l),n=n.sibling;n!==null;)ud(n,r,l),n=n.sibling}function dd(n,r,l){var h=n.tag;if(h===5||h===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(h!==4&&(n=n.child,n!==null))for(dd(n,r,l),n=n.sibling;n!==null;)dd(n,r,l),n=n.sibling}var Dn=null,Ji=!1;function es(n,r,l){for(l=l.child;l!==null;)Pm(n,r,l),l=l.sibling}function Pm(n,r,l){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Pt,l)}catch{}switch(l.tag){case 5:Bn||So(l,r);case 6:var h=Dn,g=Ji;Dn=null,es(n,r,l),Dn=h,Ji=g,Dn!==null&&(Ji?(n=Dn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Dn.removeChild(l.stateNode));break;case 18:Dn!==null&&(Ji?(n=Dn,l=l.stateNode,n.nodeType===8?wu(n.parentNode,l):n.nodeType===1&&wu(n,l),Xr(n)):wu(Dn,l.stateNode));break;case 4:h=Dn,g=Ji,Dn=l.stateNode.containerInfo,Ji=!0,es(n,r,l),Dn=h,Ji=g;break;case 0:case 11:case 14:case 15:if(!Bn&&(h=l.updateQueue,h!==null&&(h=h.lastEffect,h!==null))){g=h=h.next;do{var y=g,T=y.destroy;y=y.tag,T!==void 0&&((y&2)!==0||(y&4)!==0)&&ld(l,r,T),g=g.next}while(g!==h)}es(n,r,l);break;case 1:if(!Bn&&(So(l,r),h=l.stateNode,typeof h.componentWillUnmount=="function"))try{h.props=l.memoizedProps,h.state=l.memoizedState,h.componentWillUnmount()}catch(k){ln(l,r,k)}es(n,r,l);break;case 21:es(n,r,l);break;case 22:l.mode&1?(Bn=(h=Bn)||l.memoizedState!==null,es(n,r,l),Bn=h):es(n,r,l);break;default:es(n,r,l)}}function Lm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new q_),r.forEach(function(h){var g=rx.bind(null,n,h);l.has(h)||(l.add(h),h.then(g,g))})}}function Qi(n,r){var l=r.deletions;if(l!==null)for(var h=0;h<l.length;h++){var g=l[h];try{var y=n,T=r,k=T;e:for(;k!==null;){switch(k.tag){case 5:Dn=k.stateNode,Ji=!1;break e;case 3:Dn=k.stateNode.containerInfo,Ji=!0;break e;case 4:Dn=k.stateNode.containerInfo,Ji=!0;break e}k=k.return}if(Dn===null)throw Error(t(160));Pm(y,T,g),Dn=null,Ji=!1;var j=g.alternate;j!==null&&(j.return=null),g.return=null}catch(le){ln(g,r,le)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Im(r,n),r=r.sibling}function Im(n,r){var l=n.alternate,h=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Qi(r,n),fr(n),h&4){try{Ia(3,n,n.return),jl(3,n)}catch(rt){ln(n,n.return,rt)}try{Ia(5,n,n.return)}catch(rt){ln(n,n.return,rt)}}break;case 1:Qi(r,n),fr(n),h&512&&l!==null&&So(l,l.return);break;case 5:if(Qi(r,n),fr(n),h&512&&l!==null&&So(l,l.return),n.flags&32){var g=n.stateNode;try{ze(g,"")}catch(rt){ln(n,n.return,rt)}}if(h&4&&(g=n.stateNode,g!=null)){var y=n.memoizedProps,T=l!==null?l.memoizedProps:y,k=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{k==="input"&&y.type==="radio"&&y.name!=null&&dt(g,y),Se(k,T);var le=Se(k,y);for(T=0;T<j.length;T+=2){var Re=j[T],Ie=j[T+1];Re==="style"?Ve(g,Ie):Re==="dangerouslySetInnerHTML"?Te(g,Ie):Re==="children"?ze(g,Ie):P(g,Re,Ie,le)}switch(k){case"input":Z(g,y);break;case"textarea":ve(g,y);break;case"select":var Ce=g._wrapperState.wasMultiple;g._wrapperState.wasMultiple=!!y.multiple;var Ye=y.value;Ye!=null?L(g,!!y.multiple,Ye,!1):Ce!==!!y.multiple&&(y.defaultValue!=null?L(g,!!y.multiple,y.defaultValue,!0):L(g,!!y.multiple,y.multiple?[]:"",!1))}g[Sa]=y}catch(rt){ln(n,n.return,rt)}}break;case 6:if(Qi(r,n),fr(n),h&4){if(n.stateNode===null)throw Error(t(162));g=n.stateNode,y=n.memoizedProps;try{g.nodeValue=y}catch(rt){ln(n,n.return,rt)}}break;case 3:if(Qi(r,n),fr(n),h&4&&l!==null&&l.memoizedState.isDehydrated)try{Xr(r.containerInfo)}catch(rt){ln(n,n.return,rt)}break;case 4:Qi(r,n),fr(n);break;case 13:Qi(r,n),fr(n),g=n.child,g.flags&8192&&(y=g.memoizedState!==null,g.stateNode.isHidden=y,!y||g.alternate!==null&&g.alternate.memoizedState!==null||(pd=Ue())),h&4&&Lm(n);break;case 22:if(Re=l!==null&&l.memoizedState!==null,n.mode&1?(Bn=(le=Bn)||Re,Qi(r,n),Bn=le):Qi(r,n),fr(n),h&8192){if(le=n.memoizedState!==null,(n.stateNode.isHidden=le)&&!Re&&(n.mode&1)!==0)for(Ze=n,Re=n.child;Re!==null;){for(Ie=Ze=Re;Ze!==null;){switch(Ce=Ze,Ye=Ce.child,Ce.tag){case 0:case 11:case 14:case 15:Ia(4,Ce,Ce.return);break;case 1:So(Ce,Ce.return);var nt=Ce.stateNode;if(typeof nt.componentWillUnmount=="function"){h=Ce,l=Ce.return;try{r=h,nt.props=r.memoizedProps,nt.state=r.memoizedState,nt.componentWillUnmount()}catch(rt){ln(h,l,rt)}}break;case 5:So(Ce,Ce.return);break;case 22:if(Ce.memoizedState!==null){Um(Ie);continue}}Ye!==null?(Ye.return=Ce,Ze=Ye):Um(Ie)}Re=Re.sibling}e:for(Re=null,Ie=n;;){if(Ie.tag===5){if(Re===null){Re=Ie;try{g=Ie.stateNode,le?(y=g.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(k=Ie.stateNode,j=Ie.memoizedProps.style,T=j!=null&&j.hasOwnProperty("display")?j.display:null,k.style.display=qe("display",T))}catch(rt){ln(n,n.return,rt)}}}else if(Ie.tag===6){if(Re===null)try{Ie.stateNode.nodeValue=le?"":Ie.memoizedProps}catch(rt){ln(n,n.return,rt)}}else if((Ie.tag!==22&&Ie.tag!==23||Ie.memoizedState===null||Ie===n)&&Ie.child!==null){Ie.child.return=Ie,Ie=Ie.child;continue}if(Ie===n)break e;for(;Ie.sibling===null;){if(Ie.return===null||Ie.return===n)break e;Re===Ie&&(Re=null),Ie=Ie.return}Re===Ie&&(Re=null),Ie.sibling.return=Ie.return,Ie=Ie.sibling}}break;case 19:Qi(r,n),fr(n),h&4&&Lm(n);break;case 21:break;default:Qi(r,n),fr(n)}}function fr(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(Cm(l)){var h=l;break e}l=l.return}throw Error(t(160))}switch(h.tag){case 5:var g=h.stateNode;h.flags&32&&(ze(g,""),h.flags&=-33);var y=Rm(n);dd(n,y,g);break;case 3:case 4:var T=h.stateNode.containerInfo,k=Rm(n);ud(n,k,T);break;default:throw Error(t(161))}}catch(j){ln(n,n.return,j)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function $_(n,r,l){Ze=n,Nm(n)}function Nm(n,r,l){for(var h=(n.mode&1)!==0;Ze!==null;){var g=Ze,y=g.child;if(g.tag===22&&h){var T=g.memoizedState!==null||Wl;if(!T){var k=g.alternate,j=k!==null&&k.memoizedState!==null||Bn;k=Wl;var le=Bn;if(Wl=T,(Bn=j)&&!le)for(Ze=g;Ze!==null;)T=Ze,j=T.child,T.tag===22&&T.memoizedState!==null?km(g):j!==null?(j.return=T,Ze=j):km(g);for(;y!==null;)Ze=y,Nm(y),y=y.sibling;Ze=g,Wl=k,Bn=le}Dm(n)}else(g.subtreeFlags&8772)!==0&&y!==null?(y.return=g,Ze=y):Dm(n)}}function Dm(n){for(;Ze!==null;){var r=Ze;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Bn||jl(5,r);break;case 1:var h=r.stateNode;if(r.flags&4&&!Bn)if(l===null)h.componentDidMount();else{var g=r.elementType===r.type?l.memoizedProps:Zi(r.type,l.memoizedProps);h.componentDidUpdate(g,l.memoizedState,h.__reactInternalSnapshotBeforeUpdate)}var y=r.updateQueue;y!==null&&Up(r,y,h);break;case 3:var T=r.updateQueue;if(T!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Up(r,T,l)}break;case 5:var k=r.stateNode;if(l===null&&r.flags&4){l=k;var j=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&l.focus();break;case"img":j.src&&(l.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var le=r.alternate;if(le!==null){var Re=le.memoizedState;if(Re!==null){var Ie=Re.dehydrated;Ie!==null&&Xr(Ie)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Bn||r.flags&512&&cd(r)}catch(Ce){ln(r,r.return,Ce)}}if(r===n){Ze=null;break}if(l=r.sibling,l!==null){l.return=r.return,Ze=l;break}Ze=r.return}}function Um(n){for(;Ze!==null;){var r=Ze;if(r===n){Ze=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Ze=l;break}Ze=r.return}}function km(n){for(;Ze!==null;){var r=Ze;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{jl(4,r)}catch(j){ln(r,l,j)}break;case 1:var h=r.stateNode;if(typeof h.componentDidMount=="function"){var g=r.return;try{h.componentDidMount()}catch(j){ln(r,g,j)}}var y=r.return;try{cd(r)}catch(j){ln(r,y,j)}break;case 5:var T=r.return;try{cd(r)}catch(j){ln(r,T,j)}}}catch(j){ln(r,r.return,j)}if(r===n){Ze=null;break}var k=r.sibling;if(k!==null){k.return=r.return,Ze=k;break}Ze=r.return}}var Z_=Math.ceil,Xl=A.ReactCurrentDispatcher,hd=A.ReactCurrentOwner,Bi=A.ReactCurrentBatchConfig,Ut=0,An=null,hn=null,Un=0,Ti=0,Mo=Kr(0),yn=0,Na=null,Ls=0,Yl=0,fd=0,Da=null,di=null,pd=0,Eo=1/0,Rr=null,ql=!1,md=null,ts=null,Kl=!1,ns=null,$l=0,Ua=0,gd=null,Zl=-1,Jl=0;function qn(){return(Ut&6)!==0?Ue():Zl!==-1?Zl:Zl=Ue()}function is(n){return(n.mode&1)===0?1:(Ut&2)!==0&&Un!==0?Un&-Un:D_.transition!==null?(Jl===0&&(Jl=Nn()),Jl):(n=kt,n!==0||(n=window.event,n=n===void 0?16:dl(n.type)),n)}function er(n,r,l,h){if(50<Ua)throw Ua=0,gd=null,Error(t(185));gn(n,l,h),((Ut&2)===0||n!==An)&&(n===An&&((Ut&2)===0&&(Yl|=l),yn===4&&rs(n,Un)),hi(n,h),l===1&&Ut===0&&(r.mode&1)===0&&(Eo=Ue()+500,bl&&Zr()))}function hi(n,r){var l=n.callbackNode;si(n,r);var h=Di(n,n===An?Un:0);if(h===0)l!==null&&ae(l),n.callbackNode=null,n.callbackPriority=0;else if(r=h&-h,n.callbackPriority!==r){if(l!=null&&ae(l),r===1)n.tag===0?N_(Fm.bind(null,n)):Ep(Fm.bind(null,n)),R_(function(){(Ut&6)===0&&Zr()}),l=null;else{switch(Wr(h)){case 1:l=tt;break;case 4:l=pt;break;case 16:l=ht;break;case 536870912:l=Ct;break;default:l=ht}l=Xm(l,Om.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Om(n,r){if(Zl=-1,Jl=0,(Ut&6)!==0)throw Error(t(327));var l=n.callbackNode;if(wo()&&n.callbackNode!==l)return null;var h=Di(n,n===An?Un:0);if(h===0)return null;if((h&30)!==0||(h&n.expiredLanes)!==0||r)r=Ql(n,h);else{r=h;var g=Ut;Ut|=2;var y=Bm();(An!==n||Un!==r)&&(Rr=null,Eo=Ue()+500,Ns(n,r));do try{ex();break}catch(k){zm(n,k)}while(!0);Du(),Xl.current=y,Ut=g,hn!==null?r=0:(An=null,Un=0,r=yn)}if(r!==0){if(r===2&&(g=Yi(n),g!==0&&(h=g,r=vd(n,g))),r===1)throw l=Na,Ns(n,0),rs(n,h),hi(n,Ue()),l;if(r===6)rs(n,h);else{if(g=n.current.alternate,(h&30)===0&&!J_(g)&&(r=Ql(n,h),r===2&&(y=Yi(n),y!==0&&(h=y,r=vd(n,y))),r===1))throw l=Na,Ns(n,0),rs(n,h),hi(n,Ue()),l;switch(n.finishedWork=g,n.finishedLanes=h,r){case 0:case 1:throw Error(t(345));case 2:Ds(n,di,Rr);break;case 3:if(rs(n,h),(h&130023424)===h&&(r=pd+500-Ue(),10<r)){if(Di(n,0)!==0)break;if(g=n.suspendedLanes,(g&h)!==h){qn(),n.pingedLanes|=n.suspendedLanes&g;break}n.timeoutHandle=Eu(Ds.bind(null,n,di,Rr),r);break}Ds(n,di,Rr);break;case 4:if(rs(n,h),(h&4194240)===h)break;for(r=n.eventTimes,g=-1;0<h;){var T=31-mt(h);y=1<<T,T=r[T],T>g&&(g=T),h&=~y}if(h=g,h=Ue()-h,h=(120>h?120:480>h?480:1080>h?1080:1920>h?1920:3e3>h?3e3:4320>h?4320:1960*Z_(h/1960))-h,10<h){n.timeoutHandle=Eu(Ds.bind(null,n,di,Rr),h);break}Ds(n,di,Rr);break;case 5:Ds(n,di,Rr);break;default:throw Error(t(329))}}}return hi(n,Ue()),n.callbackNode===l?Om.bind(null,n):null}function vd(n,r){var l=Da;return n.current.memoizedState.isDehydrated&&(Ns(n,r).flags|=256),n=Ql(n,r),n!==2&&(r=di,di=l,r!==null&&_d(r)),n}function _d(n){di===null?di=n:di.push.apply(di,n)}function J_(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var h=0;h<l.length;h++){var g=l[h],y=g.getSnapshot;g=g.value;try{if(!Ki(y(),g))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function rs(n,r){for(r&=~fd,r&=~Yl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-mt(r),h=1<<l;n[l]=-1,r&=~h}}function Fm(n){if((Ut&6)!==0)throw Error(t(327));wo();var r=Di(n,0);if((r&1)===0)return hi(n,Ue()),null;var l=Ql(n,r);if(n.tag!==0&&l===2){var h=Yi(n);h!==0&&(r=h,l=vd(n,h))}if(l===1)throw l=Na,Ns(n,0),rs(n,r),hi(n,Ue()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,Ds(n,di,Rr),hi(n,Ue()),null}function xd(n,r){var l=Ut;Ut|=1;try{return n(r)}finally{Ut=l,Ut===0&&(Eo=Ue()+500,bl&&Zr())}}function Is(n){ns!==null&&ns.tag===0&&(Ut&6)===0&&wo();var r=Ut;Ut|=1;var l=Bi.transition,h=kt;try{if(Bi.transition=null,kt=1,n)return n()}finally{kt=h,Bi.transition=l,Ut=r,(Ut&6)===0&&Zr()}}function yd(){Ti=Mo.current,Qt(Mo)}function Ns(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,C_(l)),hn!==null)for(l=hn.return;l!==null;){var h=l;switch(Ru(h),h.tag){case 1:h=h.type.childContextTypes,h!=null&&wl();break;case 3:xo(),Qt(li),Qt(On),Hu();break;case 5:Bu(h);break;case 4:xo();break;case 13:Qt(rn);break;case 19:Qt(rn);break;case 10:Uu(h.type._context);break;case 22:case 23:yd()}l=l.return}if(An=n,hn=n=ss(n.current,null),Un=Ti=r,yn=0,Na=null,fd=Yl=Ls=0,di=Da=null,Cs!==null){for(r=0;r<Cs.length;r++)if(l=Cs[r],h=l.interleaved,h!==null){l.interleaved=null;var g=h.next,y=l.pending;if(y!==null){var T=y.next;y.next=g,h.next=T}l.pending=h}Cs=null}return n}function zm(n,r){do{var l=hn;try{if(Du(),kl.current=Bl,Ol){for(var h=sn.memoizedState;h!==null;){var g=h.queue;g!==null&&(g.pending=null),h=h.next}Ol=!1}if(Ps=0,bn=xn=sn=null,Aa=!1,Ca=0,hd.current=null,l===null||l.return===null){yn=1,Na=r,hn=null;break}e:{var y=n,T=l.return,k=l,j=r;if(r=Un,k.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var le=j,Re=k,Ie=Re.tag;if((Re.mode&1)===0&&(Ie===0||Ie===11||Ie===15)){var Ce=Re.alternate;Ce?(Re.updateQueue=Ce.updateQueue,Re.memoizedState=Ce.memoizedState,Re.lanes=Ce.lanes):(Re.updateQueue=null,Re.memoizedState=null)}var Ye=um(T);if(Ye!==null){Ye.flags&=-257,dm(Ye,T,k,y,r),Ye.mode&1&&cm(y,le,r),r=Ye,j=le;var nt=r.updateQueue;if(nt===null){var rt=new Set;rt.add(j),r.updateQueue=rt}else nt.add(j);break e}else{if((r&1)===0){cm(y,le,r),Sd();break e}j=Error(t(426))}}else if(en&&k.mode&1){var dn=um(T);if(dn!==null){(dn.flags&65536)===0&&(dn.flags|=256),dm(dn,T,k,y,r),Iu(yo(j,k));break e}}y=j=yo(j,k),yn!==4&&(yn=2),Da===null?Da=[y]:Da.push(y),y=T;do{switch(y.tag){case 3:y.flags|=65536,r&=-r,y.lanes|=r;var ee=am(y,j,r);Dp(y,ee);break e;case 1:k=j;var X=y.type,re=y.stateNode;if((y.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(ts===null||!ts.has(re)))){y.flags|=65536,r&=-r,y.lanes|=r;var Fe=lm(y,k,r);Dp(y,Fe);break e}}y=y.return}while(y!==null)}Hm(l)}catch(st){r=st,hn===l&&l!==null&&(hn=l=l.return);continue}break}while(!0)}function Bm(){var n=Xl.current;return Xl.current=Bl,n===null?Bl:n}function Sd(){(yn===0||yn===3||yn===2)&&(yn=4),An===null||(Ls&268435455)===0&&(Yl&268435455)===0||rs(An,Un)}function Ql(n,r){var l=Ut;Ut|=2;var h=Bm();(An!==n||Un!==r)&&(Rr=null,Ns(n,r));do try{Q_();break}catch(g){zm(n,g)}while(!0);if(Du(),Ut=l,Xl.current=h,hn!==null)throw Error(t(261));return An=null,Un=0,yn}function Q_(){for(;hn!==null;)Vm(hn)}function ex(){for(;hn!==null&&!K();)Vm(hn)}function Vm(n){var r=jm(n.alternate,n,Ti);n.memoizedProps=n.pendingProps,r===null?Hm(n):hn=r,hd.current=null}function Hm(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=X_(l,r,Ti),l!==null){hn=l;return}}else{if(l=Y_(l,r),l!==null){l.flags&=32767,hn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,hn=null;return}}if(r=r.sibling,r!==null){hn=r;return}hn=r=n}while(r!==null);yn===0&&(yn=5)}function Ds(n,r,l){var h=kt,g=Bi.transition;try{Bi.transition=null,kt=1,tx(n,r,l,h)}finally{Bi.transition=g,kt=h}return null}function tx(n,r,l,h){do wo();while(ns!==null);if((Ut&6)!==0)throw Error(t(327));l=n.finishedWork;var g=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var y=l.lanes|l.childLanes;if(Ms(n,y),n===An&&(hn=An=null,Un=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Kl||(Kl=!0,Xm(ht,function(){return wo(),null})),y=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||y){y=Bi.transition,Bi.transition=null;var T=kt;kt=1;var k=Ut;Ut|=4,hd.current=null,K_(n,l),Im(l,n),S_(Su),qt=!!yu,Su=yu=null,n.current=l,$_(l),Oe(),Ut=k,kt=T,Bi.transition=y}else n.current=l;if(Kl&&(Kl=!1,ns=n,$l=g),y=n.pendingLanes,y===0&&(ts=null),pn(l.stateNode),hi(n,Ue()),r!==null)for(h=n.onRecoverableError,l=0;l<r.length;l++)g=r[l],h(g.value,{componentStack:g.stack,digest:g.digest});if(ql)throw ql=!1,n=md,md=null,n;return($l&1)!==0&&n.tag!==0&&wo(),y=n.pendingLanes,(y&1)!==0?n===gd?Ua++:(Ua=0,gd=n):Ua=0,Zr(),null}function wo(){if(ns!==null){var n=Wr($l),r=Bi.transition,l=kt;try{if(Bi.transition=null,kt=16>n?16:n,ns===null)var h=!1;else{if(n=ns,ns=null,$l=0,(Ut&6)!==0)throw Error(t(331));var g=Ut;for(Ut|=4,Ze=n.current;Ze!==null;){var y=Ze,T=y.child;if((Ze.flags&16)!==0){var k=y.deletions;if(k!==null){for(var j=0;j<k.length;j++){var le=k[j];for(Ze=le;Ze!==null;){var Re=Ze;switch(Re.tag){case 0:case 11:case 15:Ia(8,Re,y)}var Ie=Re.child;if(Ie!==null)Ie.return=Re,Ze=Ie;else for(;Ze!==null;){Re=Ze;var Ce=Re.sibling,Ye=Re.return;if(Am(Re),Re===le){Ze=null;break}if(Ce!==null){Ce.return=Ye,Ze=Ce;break}Ze=Ye}}}var nt=y.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var dn=rt.sibling;rt.sibling=null,rt=dn}while(rt!==null)}}Ze=y}}if((y.subtreeFlags&2064)!==0&&T!==null)T.return=y,Ze=T;else e:for(;Ze!==null;){if(y=Ze,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:Ia(9,y,y.return)}var ee=y.sibling;if(ee!==null){ee.return=y.return,Ze=ee;break e}Ze=y.return}}var X=n.current;for(Ze=X;Ze!==null;){T=Ze;var re=T.child;if((T.subtreeFlags&2064)!==0&&re!==null)re.return=T,Ze=re;else e:for(T=X;Ze!==null;){if(k=Ze,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:jl(9,k)}}catch(st){ln(k,k.return,st)}if(k===T){Ze=null;break e}var Fe=k.sibling;if(Fe!==null){Fe.return=k.return,Ze=Fe;break e}Ze=k.return}}if(Ut=g,Zr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Pt,n)}catch{}h=!0}return h}finally{kt=l,Bi.transition=r}}return!1}function Gm(n,r,l){r=yo(l,r),r=am(n,r,1),n=Qr(n,r,1),r=qn(),n!==null&&(gn(n,1,r),hi(n,r))}function ln(n,r,l){if(n.tag===3)Gm(n,n,l);else for(;r!==null;){if(r.tag===3){Gm(r,n,l);break}else if(r.tag===1){var h=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof h.componentDidCatch=="function"&&(ts===null||!ts.has(h))){n=yo(l,n),n=lm(r,n,1),r=Qr(r,n,1),n=qn(),r!==null&&(gn(r,1,n),hi(r,n));break}}r=r.return}}function nx(n,r,l){var h=n.pingCache;h!==null&&h.delete(r),r=qn(),n.pingedLanes|=n.suspendedLanes&l,An===n&&(Un&l)===l&&(yn===4||yn===3&&(Un&130023424)===Un&&500>Ue()-pd?Ns(n,0):fd|=l),hi(n,r)}function Wm(n,r){r===0&&((n.mode&1)===0?r=1:(r=ri,ri<<=1,(ri&130023424)===0&&(ri=4194304)));var l=qn();n=br(n,r),n!==null&&(gn(n,r,l),hi(n,l))}function ix(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),Wm(n,l)}function rx(n,r){var l=0;switch(n.tag){case 13:var h=n.stateNode,g=n.memoizedState;g!==null&&(l=g.retryLane);break;case 19:h=n.stateNode;break;default:throw Error(t(314))}h!==null&&h.delete(r),Wm(n,l)}var jm;jm=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||li.current)ui=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return ui=!1,j_(n,r,l);ui=(n.flags&131072)!==0}else ui=!1,en&&(r.flags&1048576)!==0&&wp(r,Cl,r.index);switch(r.lanes=0,r.tag){case 2:var h=r.type;Gl(n,r),n=r.pendingProps;var g=ho(r,On.current);_o(r,l),g=ju(null,r,h,n,g,l);var y=Xu();return r.flags|=1,typeof g=="object"&&g!==null&&typeof g.render=="function"&&g.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,ci(h)?(y=!0,Tl(r)):y=!1,r.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,Fu(r),g.updater=Vl,r.stateNode=g,g._reactInternals=r,Ju(r,h,n,l),r=nd(null,r,h,!0,y,l)):(r.tag=0,en&&y&&Cu(r),Yn(null,r,g,l),r=r.child),r;case 16:h=r.elementType;e:{switch(Gl(n,r),n=r.pendingProps,g=h._init,h=g(h._payload),r.type=h,g=r.tag=ox(h),n=Zi(h,n),g){case 0:r=td(null,r,h,n,l);break e;case 1:r=vm(null,r,h,n,l);break e;case 11:r=hm(null,r,h,n,l);break e;case 14:r=fm(null,r,h,Zi(h.type,n),l);break e}throw Error(t(306,h,""))}return r;case 0:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Zi(h,g),td(n,r,h,g,l);case 1:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Zi(h,g),vm(n,r,h,g,l);case 3:e:{if(_m(r),n===null)throw Error(t(387));h=r.pendingProps,y=r.memoizedState,g=y.element,Np(n,r),Dl(r,h,null,l);var T=r.memoizedState;if(h=T.element,y.isDehydrated)if(y={element:h,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=y,r.memoizedState=y,r.flags&256){g=yo(Error(t(423)),r),r=xm(n,r,h,l,g);break e}else if(h!==g){g=yo(Error(t(424)),r),r=xm(n,r,h,l,g);break e}else for(wi=qr(r.stateNode.containerInfo.firstChild),Ei=r,en=!0,$i=null,l=Lp(r,null,h,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(mo(),h===g){r=Cr(n,r,l);break e}Yn(n,r,h,l)}r=r.child}return r;case 5:return kp(r),n===null&&Lu(r),h=r.type,g=r.pendingProps,y=n!==null?n.memoizedProps:null,T=g.children,Mu(h,g)?T=null:y!==null&&Mu(h,y)&&(r.flags|=32),gm(n,r),Yn(n,r,T,l),r.child;case 6:return n===null&&Lu(r),null;case 13:return ym(n,r,l);case 4:return zu(r,r.stateNode.containerInfo),h=r.pendingProps,n===null?r.child=go(r,null,h,l):Yn(n,r,h,l),r.child;case 11:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Zi(h,g),hm(n,r,h,g,l);case 7:return Yn(n,r,r.pendingProps,l),r.child;case 8:return Yn(n,r,r.pendingProps.children,l),r.child;case 12:return Yn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(h=r.type._context,g=r.pendingProps,y=r.memoizedProps,T=g.value,Kt(Ll,h._currentValue),h._currentValue=T,y!==null)if(Ki(y.value,T)){if(y.children===g.children&&!li.current){r=Cr(n,r,l);break e}}else for(y=r.child,y!==null&&(y.return=r);y!==null;){var k=y.dependencies;if(k!==null){T=y.child;for(var j=k.firstContext;j!==null;){if(j.context===h){if(y.tag===1){j=Ar(-1,l&-l),j.tag=2;var le=y.updateQueue;if(le!==null){le=le.shared;var Re=le.pending;Re===null?j.next=j:(j.next=Re.next,Re.next=j),le.pending=j}}y.lanes|=l,j=y.alternate,j!==null&&(j.lanes|=l),ku(y.return,l,r),k.lanes|=l;break}j=j.next}}else if(y.tag===10)T=y.type===r.type?null:y.child;else if(y.tag===18){if(T=y.return,T===null)throw Error(t(341));T.lanes|=l,k=T.alternate,k!==null&&(k.lanes|=l),ku(T,l,r),T=y.sibling}else T=y.child;if(T!==null)T.return=y;else for(T=y;T!==null;){if(T===r){T=null;break}if(y=T.sibling,y!==null){y.return=T.return,T=y;break}T=T.return}y=T}Yn(n,r,g.children,l),r=r.child}return r;case 9:return g=r.type,h=r.pendingProps.children,_o(r,l),g=Fi(g),h=h(g),r.flags|=1,Yn(n,r,h,l),r.child;case 14:return h=r.type,g=Zi(h,r.pendingProps),g=Zi(h.type,g),fm(n,r,h,g,l);case 15:return pm(n,r,r.type,r.pendingProps,l);case 17:return h=r.type,g=r.pendingProps,g=r.elementType===h?g:Zi(h,g),Gl(n,r),r.tag=1,ci(h)?(n=!0,Tl(r)):n=!1,_o(r,l),sm(r,h,g),Ju(r,h,g,l),nd(null,r,h,!0,n,l);case 19:return Mm(n,r,l);case 22:return mm(n,r,l)}throw Error(t(156,r.tag))};function Xm(n,r){return se(n,r)}function sx(n,r,l,h){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=h,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vi(n,r,l,h){return new sx(n,r,l,h)}function Md(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ox(n){if(typeof n=="function")return Md(n)?1:0;if(n!=null){if(n=n.$$typeof,n===he)return 11;if(n===$)return 14}return 2}function ss(n,r){var l=n.alternate;return l===null?(l=Vi(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function ec(n,r,l,h,g,y){var T=2;if(h=n,typeof n=="function")Md(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case D:return Us(l.children,g,y,r);case G:T=8,g|=8;break;case I:return n=Vi(12,l,r,g|2),n.elementType=I,n.lanes=y,n;case te:return n=Vi(13,l,r,g),n.elementType=te,n.lanes=y,n;case ge:return n=Vi(19,l,r,g),n.elementType=ge,n.lanes=y,n;case ce:return tc(l,g,y,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case B:T=9;break e;case he:T=11;break e;case $:T=14;break e;case fe:T=16,h=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=Vi(T,l,r,g),r.elementType=n,r.type=h,r.lanes=y,r}function Us(n,r,l,h){return n=Vi(7,n,h,r),n.lanes=l,n}function tc(n,r,l,h){return n=Vi(22,n,h,r),n.elementType=ce,n.lanes=l,n.stateNode={isHidden:!1},n}function Ed(n,r,l){return n=Vi(6,n,null,r),n.lanes=l,n}function wd(n,r,l){return r=Vi(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function ax(n,r,l,h,g){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jn(0),this.expirationTimes=jn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jn(0),this.identifierPrefix=h,this.onRecoverableError=g,this.mutableSourceEagerHydrationData=null}function Td(n,r,l,h,g,y,T,k,j){return n=new ax(n,r,l,k,j),r===1?(r=1,y===!0&&(r|=8)):r=0,y=Vi(3,null,null,r),n.current=y,y.stateNode=n,y.memoizedState={element:h,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fu(y),n}function lx(n,r,l){var h=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:h==null?null:""+h,children:n,containerInfo:r,implementation:l}}function Ym(n){if(!n)return $r;n=n._reactInternals;e:{if(In(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(ci(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(ci(l))return Sp(n,l,r)}return r}function qm(n,r,l,h,g,y,T,k,j){return n=Td(l,h,!0,n,g,y,T,k,j),n.context=Ym(null),l=n.current,h=qn(),g=is(l),y=Ar(h,g),y.callback=r??null,Qr(l,y,g),n.current.lanes=g,gn(n,g,h),hi(n,h),n}function nc(n,r,l,h){var g=r.current,y=qn(),T=is(g);return l=Ym(l),r.context===null?r.context=l:r.pendingContext=l,r=Ar(y,T),r.payload={element:n},h=h===void 0?null:h,h!==null&&(r.callback=h),n=Qr(g,r,T),n!==null&&(er(n,g,T,y),Nl(n,g,T)),T}function ic(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Km(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function bd(n,r){Km(n,r),(n=n.alternate)&&Km(n,r)}function cx(){return null}var $m=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ad(n){this._internalRoot=n}rc.prototype.render=Ad.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));nc(n,r,null,null)},rc.prototype.unmount=Ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;Is(function(){nc(null,n,null,null)}),r[Mr]=null}};function rc(n){this._internalRoot=n}rc.prototype.unstable_scheduleHydration=function(n){if(n){var r=Qs();n={blockedOn:null,target:n,priority:r};for(var l=0;l<We.length&&r!==0&&r<We[l].priority;l++);We.splice(l,0,n),l===0&&Si(n)}};function Cd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function sc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function ux(n,r,l,h,g){if(g){if(typeof h=="function"){var y=h;h=function(){var le=ic(T);y.call(le)}}var T=qm(r,h,n,0,null,!1,!1,"",Zm);return n._reactRootContainer=T,n[Mr]=T.current,xa(n.nodeType===8?n.parentNode:n),Is(),T}for(;g=n.lastChild;)n.removeChild(g);if(typeof h=="function"){var k=h;h=function(){var le=ic(j);k.call(le)}}var j=Td(n,0,!1,null,null,!1,!1,"",Zm);return n._reactRootContainer=j,n[Mr]=j.current,xa(n.nodeType===8?n.parentNode:n),Is(function(){nc(r,j,l,h)}),j}function oc(n,r,l,h,g){var y=l._reactRootContainer;if(y){var T=y;if(typeof g=="function"){var k=g;g=function(){var j=ic(T);k.call(j)}}nc(r,T,n,g)}else T=ux(l,r,n,g,h);return ic(T)}ca=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=an(r.pendingLanes);l!==0&&(Js(r,l|1),hi(r,Ue()),(Ut&6)===0&&(Eo=Ue()+500,Zr()))}break;case 13:Is(function(){var h=br(n,1);if(h!==null){var g=qn();er(h,n,1,g)}}),bd(n,1)}},Es=function(n){if(n.tag===13){var r=br(n,134217728);if(r!==null){var l=qn();er(r,n,134217728,l)}bd(n,134217728)}},ua=function(n){if(n.tag===13){var r=is(n),l=br(n,r);if(l!==null){var h=qn();er(l,n,r,h)}bd(n,r)}},Qs=function(){return kt},eo=function(n,r){var l=kt;try{return kt=n,r()}finally{kt=l}},Le=function(n,r,l){switch(r){case"input":if(Z(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var h=l[r];if(h!==n&&h.form===n.form){var g=El(h);if(!g)throw Error(t(90));lt(h),Z(h,g)}}}break;case"textarea":ve(n,l);break;case"select":r=l.value,r!=null&&L(n,!!l.multiple,r,!1)}},_t=xd,Xt=Is;var dx={usingClientEntryPoint:!1,Events:[Ma,co,El,_e,$e,xd]},ka={findFiberByHostInstance:ws,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hx={bundleType:ka.bundleType,version:ka.version,rendererPackageName:ka.rendererPackageName,rendererConfig:ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:ka.findFiberByHostInstance||cx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ac.isDisabled&&ac.supportsFiber)try{Pt=ac.inject(hx),Mt=ac}catch{}}return fi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dx,fi.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cd(r))throw Error(t(200));return lx(n,r,null,l)},fi.createRoot=function(n,r){if(!Cd(n))throw Error(t(299));var l=!1,h="",g=$m;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),r=Td(n,1,!1,null,null,l,!1,h,g),n[Mr]=r.current,xa(n.nodeType===8?n.parentNode:n),new Ad(r)},fi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(r),n=n===null?null:n.stateNode,n},fi.flushSync=function(n){return Is(n)},fi.hydrate=function(n,r,l){if(!sc(r))throw Error(t(200));return oc(null,n,r,!0,l)},fi.hydrateRoot=function(n,r,l){if(!Cd(n))throw Error(t(405));var h=l!=null&&l.hydratedSources||null,g=!1,y="",T=$m;if(l!=null&&(l.unstable_strictMode===!0&&(g=!0),l.identifierPrefix!==void 0&&(y=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),r=qm(r,null,n,1,l??null,g,!1,y,T),n[Mr]=r.current,xa(n),h)for(n=0;n<h.length;n++)l=h[n],g=l._getVersion,g=g(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,g]:r.mutableSourceEagerHydrationData.push(l,g);return new rc(r)},fi.render=function(n,r,l){if(!sc(r))throw Error(t(200));return oc(null,n,r,!1,l)},fi.unmountComponentAtNode=function(n){if(!sc(n))throw Error(t(40));return n._reactRootContainer?(Is(function(){oc(null,null,n,!1,function(){n._reactRootContainer=null,n[Mr]=null})}),!0):!1},fi.unstable_batchedUpdates=xd,fi.unstable_renderSubtreeIntoContainer=function(n,r,l,h){if(!sc(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return oc(n,r,l,!1,h)},fi.version="18.3.1-next-f1338f8080-20240426",fi}var sg;function Sx(){if(sg)return Ld.exports;sg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ld.exports=yx(),Ld.exports}var og;function Mx(){if(og)return lc;og=1;var o=Sx();return lc.createRoot=o.createRoot,lc.hydrateRoot=o.hydrateRoot,lc}var Ex=Mx();const wx=G0(Ex);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),W0=(...o)=>o.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=Ne.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:s="",children:a,iconNode:c,...u},d)=>Ne.createElement("svg",{ref:d,...bx,width:e,height:e,stroke:o,strokeWidth:i?Number(t)*24/Number(e):t,className:W0("lucide",s),...u},[...c.map(([f,m])=>Ne.createElement(f,m)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=(o,e)=>{const t=Ne.forwardRef(({className:i,...s},a)=>Ne.createElement(Ax,{ref:a,iconNode:e,className:W0(`lucide-${Tx(o)}`,i),...s}));return t.displayName=`${o}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=nn("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=nn("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=nn("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ms=nn("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=nn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=nn("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=nn("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=nn("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=nn("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=nn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=nn("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=nn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zc=nn("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=nn("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=nn("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=nn("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=nn("Mouse",[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7",key:"11ol66"}],["path",{d:"M12 6v4",key:"16clxf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=nn("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=nn("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=nn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=nn("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=nn("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=nn("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Go=nn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Vx=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Hx=`#version 300 es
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
`;function ug(o,e,t){const i=o.createShader(e);if(o.shaderSource(i,t),o.compileShader(i),!o.getShaderParameter(i,o.COMPILE_STATUS))throw new Error("Shader compile error: "+o.getShaderInfoLog(i));return i}class X0{constructor(e,t,i){this.canvas=e,this.meta=i;const s=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!s)throw new Error("WebGL2 is required for CT MPR rendering");this.gl=s;const a=ug(s,s.VERTEX_SHADER,Vx),c=ug(s,s.FRAGMENT_SHADER,Hx),u=s.createProgram();if(s.attachShader(u,a),s.attachShader(u,c),s.linkProgram(u),!s.getProgramParameter(u,s.LINK_STATUS))throw new Error("Program link error: "+s.getProgramInfoLog(u));this.prog=u;const d=s.createVertexArray();s.bindVertexArray(d);const f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW);const m=s.getAttribLocation(u,"aPos");s.enableVertexAttribArray(m),s.vertexAttribPointer(m,2,s.FLOAT,!1,0,0),this.vao=d;const[p,v,_]=i.texShape,M=s.createTexture();s.bindTexture(s.TEXTURE_3D,M),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage3D(s.TEXTURE_3D,0,s.R8,p,v,_,0,s.RED,s.UNSIGNED_BYTE,t),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),this.tex=M,this.u={uVolume:s.getUniformLocation(u,"uVolume"),uPlane:s.getUniformLocation(u,"uPlane"),uSlice:s.getUniformLocation(u,"uSlice"),uWW:s.getUniformLocation(u,"uWW"),uWL:s.getUniformLocation(u,"uWL"),uHuRange:s.getUniformLocation(u,"uHuRange"),uZoom:s.getUniformLocation(u,"uZoom"),uPan:s.getUniformLocation(u,"uPan"),uAspectScale:s.getUniformLocation(u,"uAspectScale"),uShowCrosshair:s.getUniformLocation(u,"uShowCrosshair"),uCrossUV:s.getUniformLocation(u,"uCrossUV"),uPortalRadius:s.getUniformLocation(u,"uPortalRadius"),uPortalCenter:s.getUniformLocation(u,"uPortalCenter")}}getAspectScale(e,t,i){const[s,a,c]=this.meta.origShape,[u,d,f]=this.meta.zooms,m=s*u,p=a*d,v=c*f;let _,M;e===0?(_=m,M=p):e===1?(_=m,M=v):(_=p,M=v);const E=_/M,S=t/Math.max(i,1);return S>E?[S/E,1]:[1,E/S]}render({plane:e=0,slice:t=.5,ww:i=1400,wl:s=-300,zoom:a=1,pan:c=[0,0],showCrosshair:u=!1,crossUV:d=[.5,.5],portalRadius:f=0,portalCenter:m=[.5,.5]}){const p=this.gl,v=this.canvas.width,_=this.canvas.height;p.viewport(0,0,v,_),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT),p.useProgram(this.prog),p.bindVertexArray(this.vao),p.activeTexture(p.TEXTURE0),p.bindTexture(p.TEXTURE_3D,this.tex);const[M,E]=this.getAspectScale(e,v,_);p.uniform1i(this.u.uVolume,0),p.uniform1i(this.u.uPlane,e),p.uniform1f(this.u.uSlice,t),p.uniform1f(this.u.uWW,i),p.uniform1f(this.u.uWL,s),p.uniform2f(this.u.uHuRange,this.meta.huRange[0],this.meta.huRange[1]),p.uniform1f(this.u.uZoom,a),p.uniform2f(this.u.uPan,c[0],c[1]),p.uniform2f(this.u.uAspectScale,M,E),p.uniform1i(this.u.uShowCrosshair,u?1:0),p.uniform2f(this.u.uCrossUV,d[0],d[1]),p.uniform1f(this.u.uPortalRadius,f),p.uniform2f(this.u.uPortalCenter,m[0],m[1]),p.drawArrays(p.TRIANGLE_STRIP,0,4)}dispose(){const e=this.gl;e.deleteTexture(this.tex),e.deleteProgram(this.prog),e.deleteVertexArray(this.vao)}}const Y0=[{id:"trachea",label:"气管主干",color:"#f5b87c"},{id:"right_seg",label:"右肺10段",color:"#5eead4"},{id:"left_seg",label:"左肺8段",color:"#60a5fa"},{id:"lobes",label:"五叶与叶裂",color:"#38bdf8"},{id:"vessels",label:"心与大血管",color:"#fb7185"},{id:"lymph",label:"IASLC淋巴结",color:"#fbbf24"},{id:"mediastinum",label:"食管与胸廓",color:"#c4b5fd"}],Gx=[{id:"airway",label:"气道与肺段",color:"#5eead4"},{id:"vessels",label:"心脏与大血管",color:"#fb7185"},{id:"lymph",label:"IASLC淋巴结",color:"#fbbf24"},{id:"organ",label:"肺叶/食管/骨标",color:"#c4b5fd"}],dg=[{key:"lobe_rul",label:"右肺上叶",short:"RUL",color:"#38bdf8",hex:3718648},{key:"lobe_rml",label:"右肺中叶",short:"RML",color:"#34d399",hex:3462041},{key:"lobe_rll",label:"右肺下叶",short:"RLL",color:"#a78bfa",hex:10980346},{key:"lobe_lul",label:"左肺上叶",short:"LUL",color:"#60a5fa",hex:6333946},{key:"lobe_lll",label:"左肺下叶",short:"LLL",color:"#f472b6",hex:16020150}];function Wx(o,e){if(!o||!e)return null;const[t,i,s]=o,[a,c,u]=e.zooms,[d,f,m]=e.centerRasMm,[p,v,_]=e.origShape,M=Math.max(.01,Math.min(.99,(d-t)/a/Math.max(p-1,1))),E=Math.max(.01,Math.min(.99,(f+s)/c/Math.max(v-1,1))),S=Math.max(0,Math.min(1,(m+i)/u/Math.max(_-1,1))),x=Math.max(1,Math.min(_,Math.round((1-S)*(_-1))+1));return{u:M,v:E,w:S,sx:1-M,sy:1-E,sliceIdx:x}}function jx(o,e=null){var me,ke,be,L,b,J,ve,Ee,xe,Xe,U,Te,ze,Me,Pe,qe,Ve,Ge,ft,Se,ot,H,Le,ie,de,Ae;const t=(o==null?void 0:o.branches)||[],i=t[(o==null?void 0:o.carinaBranchId)??0],s=(o==null?void 0:o.carinaPos)||[-1.3,-12.2,-5.6],a=(_e,$e=.5)=>{if(!_e||!_e.points||!_e.points.length)return null;const _t=Math.max(0,Math.min(_e.points.length-1,Math.round($e*(_e.points.length-1))));return _e.points[_t]},c=(_e,$e=null)=>t.find(_t=>(!$e||_t.side===$e)&&((_t.name||"").includes(_e)||(_t.shortName||"").includes(_e))),u=(_e,$e)=>{const _t=t.filter($t=>{var on;return $t.side===_e&&((on=$t.points)==null?void 0:on.length)>1});if(!_t.length)return null;let Xt=_t[0],bt=-1/0;for(const $t of _t){const on=a($t,.72),vi=$e(on.p,$t);vi>bt&&(bt=vi,Xt=$t)}return Xt},d=(_e,$e,_t,Xt)=>[Number((_e[0]+$e).toFixed(1)),Number((_e[1]+_t).toFixed(1)),Number((_e[2]+Xt).toFixed(1))],f=((me=a(i,.16))==null?void 0:me.p)||[0,62,28],m=((ke=a(i,.48))==null?void 0:ke.p)||[-2,32,12],p=((be=a(i,.72))==null?void 0:be.p)||[-1.5,10,0],v=d(p,0,0,-8.5),_=c("右主支气管","right")||u("right",(_e,$e)=>-$e.generation*50+$e.subtreeLengthMm),M=c("左主支气管","left")||u("left",(_e,$e)=>-$e.generation*50+$e.subtreeLengthMm),E=c("右上叶","right")||u("right",_e=>_e[1]*2),S=c("右中间","right")||u("right",(_e,$e)=>($e.generation===2?100:0)-_e[1]),x=c("右中叶","right")||u("right",_e=>_e[2]*2-Math.abs(_e[1]+45)),N=c("右下叶支气管","right")||u("right",_e=>-_e[1]-_e[2]*.5),P=c("背段","right")||u("right",_e=>-_e[2]*2-Math.abs(_e[1]+55)),A=c("右下叶基底","right")||u("right",_e=>-_e[1]*2),V=c("左上叶","left")||u("left",_e=>_e[1]*2),F=c("舌叶","left")||u("left",_e=>_e[2]*2-Math.abs(_e[1]+35)),D=c("左下叶支气管","left")||u("left",_e=>-_e[1]-_e[2]*.4),G=c("背段","left")||u("left",_e=>-_e[2]*2-Math.abs(_e[1]+50)),I=c("左下叶基底","left")||u("left",_e=>-_e[1]*1.8),C=c("B9","left")||u("left",_e=>-_e[1]*2+_e[0]*.8),B=c("B7+8","left")||u("left",_e=>-_e[1]*1.8+_e[2]*1.4),he=((L=a(_,.5))==null?void 0:L.p)||[-20,-24,-10],te=((b=a(M,.5))==null?void 0:b.p)||[18,-28,-14],ge=((J=a(E,.65))==null?void 0:J.p)||[-44,-18,-10],$=((ve=a(S,.5))==null?void 0:ve.p)||[-30,-38,-12],fe=((Ee=a(x,.65))==null?void 0:Ee.p)||[-48,-56,16];(xe=a(N,.55))!=null&&xe.p;const ce=((Xe=a(P||N,.72))==null?void 0:Xe.p)||[-48,-56,-40],W=((U=a(A||N,.75))==null?void 0:U.p)||[-48,-86,-24],ue=((Te=a(V,.65))==null?void 0:Te.p)||[46,-34,-16],oe=((ze=a(F,.75))==null?void 0:ze.p)||[56,-54,10];(Me=a(D,.5))!=null&&Me.p;const O=((Pe=a(G||D,.75))==null?void 0:Pe.p)||[50,-52,-44],ne=((qe=a(B||I,.75))==null?void 0:qe.p)||[58,-76,-16],He=((Ve=a(C||I,.75))==null?void 0:Ve.p)||[60,-84,-32],Q=(e==null?void 0:e.lobes)||{lobe_rul:[-76,12,8],lobe_rml:[-74,-56,42],lobe_rll:[-74,-82,-38],lobe_lul:[78,2,16],lobe_lll:[74,-82,-38]},pe=(e==null?void 0:e.aorticArch)||d(s,18,24,4),we=(e==null?void 0:e.descendingAorta)||d(s,22,-48,-32),ye=(e==null?void 0:e.svc)||d(s,-24,12,20),De=(e==null?void 0:e.pulmonaryTrunk)||d(s,14,-16,32),Be=(e==null?void 0:e.heart)||d(s,22,-72,38),Ke=(e==null?void 0:e.esophagus)||d(s,4,-18,-16),yt=(e==null?void 0:e.t4Spine)||d(s,0,0,-58),lt=(e==null?void 0:e.sternalAngle)||d(s,0,6,86),wt=(e==null?void 0:e.azygosArch)||d(s,-14,10,5),Y=(e==null?void 0:e.rightObliqueFissure)||d(s,-68,-32,-2),jt=(e==null?void 0:e.rightHorizontalFissure)||d(s,-72,-26,34),dt=(e==null?void 0:e.leftObliqueFissure)||d(s,68,-24,-4);return[{id:"trachea-c6",name:"气管（颈胸段）",en:"Trachea (C6–T4)",latin:"Trachea (Pars cervicalis et thoracica)",category:"trachea",ctLayer:"airway",preferredWindow:"lung",tier:1,side:"right",pos:m,branchId:(i==null?void 0:i.id)??0,branchFrac:.45,metrics:"长约 10 cm · 平 C6 下缘至 T4 下缘",textbook:"上接环状软骨下缘（平第 6 颈椎），向下经胸廓上口入上纵隔，至胸骨角平面（第 4 胸椎体下缘）分为左、右主支气管。",imaging:"轴位 CT 呈马蹄形或椭圆形含气腔，居中线略偏右，横径 15–20 mm，后壁紧邻食管前壁。"},{id:"trachea-rings",name:"气管软骨环与环状韧带",en:"Tracheal Cartilages & Annular Ligaments",latin:"Cartilagines tracheales et ligamenta anularia",category:"trachea",ctLayer:"airway",preferredWindow:"lung",tier:2,side:"left",pos:f,branchId:(i==null?void 0:i.id)??0,branchFrac:.18,metrics:"14–17 个 C 形透明软骨环（缺口朝向后方）",textbook:"C 形软骨环构成气管前壁与侧壁支架，相邻软骨环借弹性的环状韧带相连，防止吸气负压导致管腔塌陷。",imaging:"支气管镜下前壁与侧壁可见规则弓形苍白/珠光色隆起，是腔内分辨前后方位的关键标志。"},{id:"trachea-membranous",name:"气管膜壁（气管肌）",en:"Membranous Wall / Trachealis Muscle",latin:"Paries membranaceus (Musculus trachealis)",category:"trachea",ctLayer:"airway",preferredWindow:"lung",tier:3,side:"left",pos:v,branchId:(i==null?void 0:i.id)??0,branchFrac:.72,metrics:"占周径后 1/3 · 平滑肌 + 纵行黏膜皱襞",textbook:"封闭 C 形软骨后方缺口，由气管平滑肌与弹性纤维膜组成，吞咽时可轻度前凸便于食团通过。",imaging:"虚拟支气管镜下呈平坦带纵行皱襞的后壁；呼气或咳嗽时向腔内弓出。"},{id:"carina",name:"气管隆嵴",en:"Carina of Trachea",latin:"Carina tracheae",category:"trachea",ctLayer:"airway",preferredWindow:"lung",tier:1,side:"right",pos:s,branchId:(i==null?void 0:i.id)??0,branchFrac:.94,metrics:"平胸骨角 / T4 下缘 · 略偏中线左侧",textbook:"气管杈内面向上凸出的矢状位半月状锋利嵴，为支气管镜检查辨认左、右主支气管开口的核心地标。",imaging:"CT 气管隆嵴层面可见主动脉弓下方、奇静脉弓汇入上腔静脉；隆嵴钝圆增宽提示 7 区淋巴结肿大。"},{id:"rmb",name:"右主支气管",en:"Right Principal Bronchus",latin:"Bronchus principalis dexter",category:"trachea",ctLayer:"airway",preferredWindow:"lung",tier:1,side:"left",pos:he,branchId:(_==null?void 0:_.id)??0,branchFrac:.5,metrics:"短粗陡直 · 长约 2.1 cm · 嵴下角 22°–25°",textbook:"较左侧短粗陡直，几乎为气管直接延续，气管异物更易坠入右主支气管及右下叶。",imaging:"右侧肺根自上而下：右上叶支气管 → 右肺动脉 → 右中间支气管 → 右肺静脉。"},{id:"lmb",name:"左主支气管",en:"Left Principal Bronchus",latin:"Bronchus principalis sinister",category:"trachea",ctLayer:"airway",preferredWindow:"lung",tier:1,side:"right",pos:te,branchId:(M==null?void 0:M.id)??0,branchFrac:.5,metrics:"细长斜行 · 长约 4.8 cm · 嵴下角 36°–39°",textbook:"在主动脉弓下方、食管与降主动脉前方斜向外下方入左肺门，全长约为右侧的两倍。",imaging:"左侧肺根自上而下：左肺动脉（弓跨其上方）→ 左主支气管 → 左肺静脉。"},{id:"rul",name:"右上叶支气管总干",en:"Right Upper Lobe Bronchus",latin:"Bronchus lobaris superior dexter",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rul",tier:2,side:"left",pos:ge,branchId:(E==null?void 0:E.id)??(_==null?void 0:_.id)??0,branchFrac:.45,metrics:"距隆嵴约 2 cm · 三叉分出 B1 / B2 / B3",textbook:"自右主支气管外侧壁水平向外上方发出，呈经典“奔驰标志”三叉分支为尖、后、前段支气管。",imaging:"隆嵴下 1–2 层轴位 CT 呈水平条状透亮管腔，向外分叉进入右肺上叶。"},{id:"rb1",name:"右上叶尖段 B1 (SⅠ)",en:"Right Apical Segmental Bronchus (B1)",latin:"Bronchus segmentalis apicalis [B I]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rul",tier:3,side:"left",pos:d(ge,-12,28,2),branchId:(E==null?void 0:E.id)??(_==null?void 0:_.id)??0,branchFrac:.7,metrics:"右肺上叶 SⅠ · 垂直向上通向肺尖",textbook:"自右上叶支气管向上垂直走行，支配右肺尖部，为继发性肺结核好发部位之一。",imaging:"轴位 CT 在肺尖至气管上段层面呈圆形断面，常与伴行尖段肺动脉形成“印戒”对偶。"},{id:"rb2",name:"右上叶后段 B2 (SⅡ)",en:"Right Posterior Segmental Bronchus (B2)",latin:"Bronchus segmentalis posterior [B II]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rul",tier:3,side:"left",pos:d(ge,-18,10,-24),branchId:(E==null?void 0:E.id)??(_==null?void 0:_.id)??0,branchFrac:.72,metrics:"右肺上叶 SⅡ · 向后外上方走行",textbook:"向后外上方分布于右上叶后部，紧邻斜裂上部前方；与尖段同为结核与仰卧位误吸常见区域。",imaging:"轴位 CT 见右上叶支气管向后分出细长分支，其后缘即以右斜裂与下叶背段 SⅥ 相隔。"},{id:"rb3",name:"右上叶前段 B3 (SⅢ)",en:"Right Anterior Segmental Bronchus (B3)",latin:"Bronchus segmentalis anterior [B III]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rul",tier:3,side:"left",pos:d(ge,-16,4,28),branchId:(E==null?void 0:E.id)??(_==null?void 0:_.id)??0,branchFrac:.72,metrics:"右肺上叶 SⅢ · 向前外方走行至水平裂上方",textbook:"向前外方延伸至右上叶前部，下界紧贴右水平裂，与右中叶相邻。",imaging:"轴位 CT 上呈向前外方斜行的清晰管影，前方指向前胸壁第 2–3 肋间隙。"},{id:"rbi",name:"右中间支气管",en:"Bronchus Intermedius",latin:"Bronchus intermedius",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rml",tier:2,side:"left",pos:$,branchId:(S==null?void 0:S.id)??(_==null?void 0:_.id)??0,branchFrac:.5,metrics:"右侧独有 · 长 2.5–3.5 cm · 后壁厚 ≤ 3 mm",textbook:"右上叶支气管开口以下至右中叶开口以上的管段，为右肺特有结构，下续右中叶与右下叶支气管。",imaging:"轴位 CT 呈规则圆形气腔，后壁紧邻奇静脉食管隐窝，后壁增厚常提示纵隔病变或淋巴结受累。"},{id:"rb4",name:"右中叶外侧段 B4 (SⅣ)",en:"Right Lateral Segmental Bronchus (B4)",latin:"Bronchus segmentalis lateralis [B IV]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rml",tier:2,side:"left",pos:d(fe,-14,-4,8),branchId:(x==null?void 0:x.id)??(S==null?void 0:S.id)??0,branchFrac:.6,metrics:"右肺中叶 SⅣ · 水平裂下、斜裂前外侧",textbook:"右中叶支气管自中间支气管前壁分出后分为外侧段（SⅣ）与内侧段（SⅤ）；因开口狭长且淋巴结包绕，易发右中叶综合征。",imaging:"轴位 CT 位于中叶后外侧部，后界斜裂清晰，侧方邻近腋中线胸壁。"},{id:"rb5",name:"右中叶内侧段 B5 (SⅤ)",en:"Right Medial Segmental Bronchus (B5)",latin:"Bronchus segmentalis medialis [B V]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rml",tier:3,side:"left",pos:d(fe,10,-10,26),branchId:(x==null?void 0:x.id)??(S==null?void 0:S.id)??0,branchFrac:.72,metrics:"右肺中叶 SⅤ · 紧贴右心缘（剪影征定位）",textbook:"向前内下方走行并紧邻右心房外缘；临床右中叶内侧段实变在胸片上可致右心缘模糊（剪影征）。",imaging:"轴位 CT 贴靠右心缘前外侧与前胸壁之间，位于水平裂下方。"},{id:"rb6",name:"右下叶背段 B6 (SⅥ)",en:"Right Superior Segmental Bronchus (B6)",latin:"Bronchus segmentalis superior [B VI]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rll",tier:2,side:"left",pos:ce,branchId:((Ge=P||N)==null?void 0:Ge.id)??(S==null?void 0:S.id)??0,branchFrac:.65,metrics:"右肺下叶 SⅥ · 平对中叶开口直向后方",textbook:"几乎与右中叶开口处于同一平面，自右下叶支气管后壁水平向后发出，支配下叶上部。",imaging:"轴位 CT 呈正后方走行的分支，前方紧邻斜裂；仰卧位误吸极易累及此段。"},{id:"rb7",name:"右下叶内侧底段 B7 (SⅦ)",en:"Right Medial Basal Segment (B7)",latin:"Bronchus segmentalis basalis medialis [B VII]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rll",tier:3,side:"left",pos:d(W,18,-8,6),branchId:((ft=A||N)==null?void 0:ft.id)??(S==null?void 0:S.id)??0,branchFrac:.58,metrics:"右肺下叶 SⅦ · 基底干最先发出的内侧支",textbook:"为右下叶基底干发出的第一支，向内下方贴近下腔静脉与右心房后缘分布（左肺因心脏占据常与 B8 共干）。",imaging:"下肺野轴位 CT 位于下腔静脉后外侧、右下叶最内侧区域。"},{id:"rb8",name:"右下叶前底段 B8 (SⅧ)",en:"Right Anterior Basal Segment (B8)",latin:"Bronchus segmentalis basalis anterior [B VIII]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rll",tier:3,side:"left",pos:d(W,-8,-14,22),branchId:((Se=A||N)==null?void 0:Se.id)??(S==null?void 0:S.id)??0,branchFrac:.68,metrics:"右肺下叶 SⅧ · 紧靠斜裂后下方",textbook:"向前外下方分布于右下叶前底区，前方以右斜裂与右中叶分界。",imaging:"下肺轴位 CT 上位于四个基底段的最前方、外侧底段之前。"},{id:"rb9",name:"右下叶外侧底段 B9 (SⅨ)",en:"Right Lateral Basal Segment (B9)",latin:"Bronchus segmentalis basalis lateralis [B IX]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rll",tier:3,side:"left",pos:d(W,-24,-18,-4),branchId:((ot=A||N)==null?void 0:ot.id)??(S==null?void 0:S.id)??0,branchFrac:.74,metrics:"右肺下叶 SⅨ · 位于前底与后底段之间",textbook:"向外下方伸向右侧肋膈隐窝外侧部，居于前底段与后底段之间。",imaging:"下肺轴位 CT 位于右胸壁侧缘内侧、B8 后方与 B10 外侧。"},{id:"rb10",name:"右下叶后底段 B10 (SⅩ)",en:"Right Posterior Basal Segment (B10)",latin:"Bronchus segmentalis basalis posterior [B X]",category:"right_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_rll",tier:3,side:"left",pos:d(W,-8,-22,-26),branchId:((H=A||N)==null?void 0:H.id)??(S==null?void 0:S.id)??0,branchFrac:.82,metrics:"右肺下叶 SⅩ · 体积最大且最靠后的基底段",textbook:"是右下叶基底干的直接延续，体积最大，向下后方充填后肋膈窦。",imaging:"下胸椎旁轴位 CT 最靠后方的肺基底段，紧贴脊柱旁沟与后膈面。"},{id:"lul",name:"左上叶固有支气管",en:"Left Upper Division Bronchus",latin:"Bronchus divisionis superioris sinister",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lul",tier:2,side:"right",pos:ue,branchId:(V==null?void 0:V.id)??(M==null?void 0:M.id)??0,branchFrac:.48,metrics:"左上叶上干 · 分出尖后段 B1+2 与前段 B3",textbook:"左上叶支气管分为上干（固有上叶）与下干（舌叶）；固有上叶相当于右肺上叶。",imaging:"左肺动脉自上方跨越左主支气管后绕行于左上叶支气管后方。"},{id:"lb12",name:"左上叶尖后段 B1+2 (SⅠ+Ⅱ)",en:"Left Apicoposterior Segment (B1+2)",latin:"Bronchus segmentalis apicoposterior [B I+II]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lul",tier:3,side:"right",pos:d(ue,10,26,-12),branchId:(V==null?void 0:V.id)??(M==null?void 0:M.id)??0,branchFrac:.72,metrics:"左肺上叶 SⅠ+Ⅱ · 尖段与后段常共干",textbook:"由左肺尖段与后段合并共干发出，分别向上至左肺尖、向后至左斜裂上部前方。",imaging:"左上肺野轴位 CT 后上部呈分叉管影，为左肺继发性肺结核好发区。"},{id:"lb3",name:"左上叶前段 B3 (SⅢ)",en:"Left Anterior Segment (B3)",latin:"Bronchus segmentalis anterior [B III]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lul",tier:3,side:"right",pos:d(ue,14,4,28),branchId:(V==null?void 0:V.id)??(M==null?void 0:M.id)??0,branchFrac:.75,metrics:"左肺上叶 SⅢ · 向前外方分布",textbook:"向前方延伸至左上叶前胸壁区域，下方与上舌段（SⅣ）直接相连（左肺无水平裂）。",imaging:"轴位 CT 呈向前方延伸的水平/微斜分支，内侧邻近主动脉弓与肺动脉干。"},{id:"lb4",name:"左舌叶上舌段 B4 (SⅣ)",en:"Left Superior Lingular Segment (B4)",latin:"Bronchus lingularis superior [B IV]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lul",tier:2,side:"right",pos:oe,branchId:(F==null?void 0:F.id)??(V==null?void 0:V.id)??0,branchFrac:.62,metrics:"左肺上叶舌部 SⅣ · 相当于右中叶位置",textbook:"左舌叶支气管向下前外方分出上、下舌段，解剖功能上对应右肺中叶。",imaging:"轴位 CT 位于左心缘外前方、左斜裂前方，呈前外下斜行支气管影。"},{id:"lb5",name:"左舌叶下舌段 B5 (SⅤ)",en:"Left Inferior Lingular Segment (B5)",latin:"Bronchus lingularis inferior [B V]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lul",tier:3,side:"right",pos:d(oe,-2,-18,16),branchId:(F==null?void 0:F.id)??(V==null?void 0:V.id)??0,branchFrac:.85,metrics:"左肺上叶舌部 SⅤ · 紧贴左心室心尖缘",textbook:"延伸至左肺心切迹下方的肺小舌，内侧紧贴左心室边界（病变时产生左心缘剪影征）。",imaging:"下肺前部轴位 CT 居于左心室前外侧与前胸壁之间的尖端区域。"},{id:"lb6",name:"左下叶背段 B6 (SⅥ)",en:"Left Superior Segmental Bronchus (B6)",latin:"Bronchus segmentalis superior [B VI]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lll",tier:2,side:"right",pos:O,branchId:((Le=G||D)==null?void 0:Le.id)??(M==null?void 0:M.id)??0,branchFrac:.65,metrics:"左肺下叶 SⅥ · 向正后方发出",textbook:"自左下叶支气管起始处后壁水平向后分出，支配左下叶上部，仰卧位易发坠积性/吸入性肺炎。",imaging:"支气管镜进入左下叶后立即于后壁可见其开口，CT 紧邻左斜裂后方。"},{id:"lb78",name:"左下叶前内底段 B7+8 (SⅦ+Ⅷ)",en:"Left Anteromedial Basal Segment (B7+8)",latin:"Bronchus segmentalis basalis anteromedialis [B VII+VIII]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lll",tier:3,side:"right",pos:ne,branchId:((ie=B||I)==null?void 0:ie.id)??(D==null?void 0:D.id)??0,branchFrac:.72,metrics:"左肺下叶 SⅦ+Ⅷ · 因心脏占据故 B7 与 B8 共干",textbook:"因心脏偏向左侧挤压左肺前内底空间，内侧底段与前底段合并共干为前内底段。",imaging:"下肺野轴位 CT 位于左斜裂后方、外侧底段之前内侧。"},{id:"lb9",name:"左下叶外侧底段 B9 (SⅨ)",en:"Left Lateral Basal Segment (B9)",latin:"Bronchus segmentalis basalis lateralis [B IX]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lll",tier:2,side:"right",pos:He,branchId:((de=C||I)==null?void 0:de.id)??(D==null?void 0:D.id)??0,branchFrac:.72,metrics:"左肺下叶 SⅨ · 本系统默认支气管镜漫游终点",textbook:"向外下方伸展至左侧外下胸壁与肋膈角，居于前内底段与后底段之间。",imaging:"虚拟支气管镜沿默认路径深入约 220–240 mm 即可抵达外侧底段远端亚段开口。"},{id:"lb10",name:"左下叶后底段 B10 (SⅩ)",en:"Left Posterior Basal Segment (B10)",latin:"Bronchus segmentalis basalis posterior [B X]",category:"left_seg",ctLayer:"airway",preferredWindow:"lung",lobeKey:"lobe_lll",tier:3,side:"right",pos:d(He,-12,-8,-18),branchId:((Ae=I||D)==null?void 0:Ae.id)??(M==null?void 0:M.id)??0,branchFrac:.85,metrics:"左肺下叶 SⅩ · 邻降主动脉与后肋膈窦",textbook:"向左后下方分布于左下叶最深后部，内侧紧邻降胸主动脉，后方贴脊柱旁沟。",imaging:"下肺轴位 CT 位于降胸主动脉外后方，是最靠后的左肺基底段。"},{id:"lobe-rul",name:"右肺上叶",en:"Right Upper Lobe (RUL)",latin:"Lobus superior pulmonis dextri",category:"lobes",ctLayer:"organ",preferredWindow:"lung",lobeKey:"lobe_rul",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"left",pos:Q.lobe_rul,metrics:"含 B1/B2/B3 三肺段 · 水平裂上方与斜裂前上方",textbook:"占右肺上部，上端（肺尖）高出锁骨内侧 1/3 上方 2–3 cm，下方以水平裂与右中叶分界。",imaging:"在「全局透视」开启「五叶分色」后以天蓝色独立显示，可单独勾选显隐。"},{id:"lobe-rml",name:"右肺中叶",en:"Right Middle Lobe (RML)",latin:"Lobus medius pulmonis dextri",category:"lobes",ctLayer:"organ",preferredWindow:"lung",lobeKey:"lobe_rml",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"left",pos:Q.lobe_rml,metrics:"含 B4/B5 两肺段 · 夹于水平裂与斜裂之间",textbook:"呈楔形位于右肺前下部，上界为水平裂，后下界为斜裂，内侧紧贴右心房。",imaging:"轴位 CT 上位于右前胸壁后方、右心缘外侧，在五叶分色中以翠绿色高亮显示。"},{id:"lobe-rll",name:"右肺下叶",en:"Right Lower Lobe (RLL)",latin:"Lobus inferior pulmonis dextri",category:"lobes",ctLayer:"organ",preferredWindow:"lung",lobeKey:"lobe_rll",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"left",pos:Q.lobe_rll,metrics:"含 B6–B10 五肺段 · 位于右斜裂后下方",textbook:"右肺体积最大的肺叶，几乎构成整个右肺后部与膈面，上端可达第 3–4 胸椎棘突水平。",imaging:"五叶分色中以紫罗兰色显示，可清晰观察与上/中叶间的斜裂走向。"},{id:"lobe-lul",name:"左肺上叶（含肺小舌）",en:"Left Upper Lobe & Lingula (LUL)",latin:"Lobus superior pulmonis sinistri (Lingula)",category:"lobes",ctLayer:"organ",preferredWindow:"lung",lobeKey:"lobe_lul",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"right",pos:Q.lobe_lul,metrics:"含 B1+2/B3/B4/B5 · 前缘具心切迹与肺小舌",textbook:"左肺无水平裂，由固有上叶与下方舌部共同组成左肺上叶，前下缘凹陷形成心切迹。",imaging:"五叶分色中以钴蓝色显示，可直观对比左心室嵌入心切迹的毗邻关系。"},{id:"lobe-lll",name:"左肺下叶",en:"Left Lower Lobe (LLL)",latin:"Lobus inferior pulmonis sinistri",category:"lobes",ctLayer:"organ",preferredWindow:"lung",lobeKey:"lobe_lll",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"right",pos:Q.lobe_lll,metrics:"含 B6/B7+8/B9/B10 · 位于左斜裂后下方",textbook:"位于左斜裂后下方，前内下方贴靠左膈穹窿与心包后缘，内侧紧邻降胸主动脉。",imaging:"五叶分色中以玫粉色显示，完整呈现左斜裂的陡直走形。"},{id:"fissure-r-oblique",name:"右斜裂（主裂）",en:"Right Oblique (Major) Fissure",latin:"Fissura obliqua pulmonis dextri",category:"lobes",ctLayer:"organ",preferredWindow:"lung",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"left",pos:Y,metrics:"后上 T4 → 前下第 6 肋软骨 · 分隔下叶与上/中叶",textbook:"由后上方向前下方斜切右肺，将右肺下叶与上叶、中叶完全分隔。",imaging:"薄层肺窗 CT 呈细线状高密度影或“无血管乏血带”，向下逐层由后向前移动。"},{id:"fissure-r-horiz",name:"右水平裂（次裂）",en:"Right Horizontal (Minor) Fissure",latin:"Fissura horizontalis pulmonis dextri",category:"lobes",ctLayer:"organ",preferredWindow:"lung",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"left",pos:jt,metrics:"右肺特有 · 平第 4 肋软骨 · 分隔右上与右中叶",textbook:"自右斜裂中部近水平向前切至右肺前缘，将右上叶与右中叶分开。",imaging:"因与轴位扫描平面近平行，轴位 CT 上常表现为三角形或椭圆形“无血管乏血区”。"},{id:"fissure-l-oblique",name:"左斜裂与左肺心切迹",en:"Left Oblique Fissure & Cardiac Notch",latin:"Fissura obliqua sinistra et incisura cardiaca",category:"lobes",ctLayer:"organ",preferredWindow:"lung",requiresGlobal:!0,enablesLobeColor:!0,tier:3,side:"right",pos:dt,metrics:"后上 T3/T4 → 前下第 6 肋软骨 · 较右侧更陡直",textbook:"左斜裂起点略高于右侧且走行更陡，将左肺分为上、下两叶；前下缘受心脏压迹形成心切迹。",imaging:"HRCT 轴位与矢状位均可清晰识别左斜裂线，是精准定位肺结节归属叶段的关键。"},{id:"aortic-arch",name:"主动脉弓",en:"Aortic Arch",latin:"Arcus aortae",category:"vessels",ctLayer:"vessels",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,tier:3,side:"right",pos:pe,metrics:"平 T4 上缘 · 从气管前右向左后弓跨左主支气管",textbook:"自胸骨角平面续于升主动脉，向左后上方弓跨左主支气管与左肺动脉，在 T4 下缘续为降胸主动脉，凸侧分出头臂干、左颈总与左锁骨下动脉。",imaging:"纵隔窗轴位 CT 呈典型斜向“腊肠形”高密度强化影，位于气管左侧；下方即主肺动脉窗（5区）。"},{id:"desc-aorta",name:"降胸主动脉",en:"Descending Thoracic Aorta",latin:"Aorta descendens (Pars thoracica)",category:"vessels",ctLayer:"vessels",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,tier:3,side:"right",pos:we,metrics:"T4 下缘 → T12 主动脉裂孔 · 居胸椎左前方",textbook:"位于后纵隔，起自 T4 下缘沿脊柱左前方下行，逐渐移至胸椎体正前方穿膈肌主动脉裂孔入腹腔。",imaging:"纵隔窗轴位 CT 呈紧贴胸椎左前缘的圆形高亮强化影，是辨认后纵隔与 8 区食管旁的关键标志。"},{id:"pulmonary-trunk",name:"肺动脉干与左右肺动脉",en:"Pulmonary Trunk & Left/Right PAs",latin:"Truncus pulmonalis (A. pulmonalis dextra et sinistra)",category:"vessels",ctLayer:"vessels",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,enablesVessels:!0,tier:3,side:"right",pos:De,metrics:"主干正常内径 ≤ 29 mm · 呈“人字形”分叉",textbook:"起自右心室动脉圆锥，行向左上后方，在主动脉弓下方分为右肺动脉（经升主动脉与上腔静脉后方入右肺门）和左肺动脉（跨左主支气管上方入左肺门）。",imaging:"纵隔窗 CT 肺动脉分叉层面呈标志性“人字形”，与升主动脉直径比 > 1 提示肺动脉高压。"},{id:"svc",name:"上腔静脉 (SVC)",en:"Superior Vena Cava",latin:"Vena cava superior",category:"vessels",ctLayer:"vessels",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,tier:3,side:"left",pos:ye,metrics:"位于升主动脉右后方、气管右前方 · 汇入右心房",textbook:"由左、右头臂静脉在右侧第 1 胸肋结合处汇合而成，垂直下行于升主动脉右侧，接受奇静脉弓后注入右心房。",imaging:"纵隔窗轴位 CT 呈卵圆形影，位于升主动脉右外侧与气管右前方（4R 淋巴结即位于其后方与气管之间）。"},{id:"azygos-arch",name:"奇静脉弓",en:"Arch of Azygos Vein",latin:"Arcus venae azygos",category:"vessels",ctLayer:"vessels",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,tier:3,side:"left",pos:wt,metrics:"平 T4/T5 · 跨右主支气管上方注入 SVC",textbook:"奇静脉沿胸椎右前方上行至 T4–T5 平面向前弓跨右主支气管上方，汇入上腔静脉后壁。",imaging:"气管隆嵴略上方 CT 可见奇静脉弓自脊柱右旁向前汇入上腔静脉，其下缘是区分 4R 与 10R 淋巴结的解剖界线。"},{id:"heart-pericardium",name:"心脏与心包轮廓",en:"Heart & Pericardium",latin:"Cor et Pericardium",category:"vessels",ctLayer:"vessels",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,tier:3,side:"right",pos:Be,metrics:"中纵隔核心 · 2/3 居正中线左侧 · 左心房后邻食管",textbook:"居于中纵隔心包腔内，约 2/3 偏左侧；右心房构成右心缘，左心室构成左心缘及心尖，左心房居心底部后方紧贴食管与降主动脉。",imaging:"本三维心脏轮廓直接提取自 Case 06 真实增强胸部 CTA 体数据，与左肺心切迹和右中叶精确吻合。"},{id:"pulmonary-vessels",name:"肺动静脉与支气管血管束",en:"Pulmonary Vessels & Bronchovascular Bundles",latin:"Vasa pulmonalia (Arteriae et venae pulmonales)",category:"vessels",ctLayer:"vessels",preferredWindow:"lung",requiresGlobal:!0,enablesVessels:!0,tier:3,side:"right",pos:d(te,32,0,12),metrics:"肺动脉伴行支气管 · 肺静脉走行于肺段之间",textbook:"肺动脉分支与支气管树严格伴行构成支气管血管束；肺静脉则在相邻肺段间的段间平面汇集回左心房，是解剖性肺段切除术的天然界标。",imaging:"模型内红色血管树直接提取自真实增强 CTA，在全局透视下可与支气管树重叠对照。"},{id:"iaslc-2r",name:"IASLC 2R · 右上气管旁淋巴结",en:"Station 2R · Right Upper Paratracheal Nodes",latin:"Nodi paratracheales superiores dextri (2R)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"2R",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"left",pos:d(m,-15,16,4),metrics:"肺尖至无名静脉跨越气管上缘 · 中线延伸至气管左侧壁",textbook:"IASLC 规定 2R/2L 分界线不在气管中线而在气管左侧壁，故气管前间隙淋巴结归入 2R 区。",imaging:"纵隔窗位于上纵隔气管右前方、无名动脉与右头臂静脉后方；短径 > 10 mm 需警惕转移。"},{id:"iaslc-4r",name:"IASLC 4R · 右下气管旁淋巴结",en:"Station 4R · Right Lower Paratracheal Nodes",latin:"Nodi paratracheales inferiores dextri (4R)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"4R",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"left",pos:d(s,-14,18,10),metrics:"无名静脉下缘 → 奇静脉弓下缘 · 气管腔静脉后间隙核心",textbook:"涵盖右侧气管旁及气管前淋巴结，自左无名静脉与气管交界延伸至奇静脉弓下缘，是 EBUS-TBNA 最常穿刺的纵隔站之一。",imaging:"纵隔窗 CT 位于上腔静脉后方、升主动脉右后方与气管右前壁围成的三角形“腔静脉后气管前间隙”。"},{id:"iaslc-4l",name:"IASLC 4L · 左下气管旁淋巴结",en:"Station 4L · Left Lower Paratracheal Nodes",latin:"Nodi paratracheales inferiores sinistri (4L)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"4L",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"right",pos:d(s,14,16,4),metrics:"主动脉弓上缘 → 左肺动脉上缘 · 动脉韧带内侧",textbook:"位于气管左侧壁外侧、主动脉弓深面与动脉韧带内侧，紧邻左喉返神经。",imaging:"纵隔窗位于气管左侧与主动脉弓/左肺动脉之间的深隙内，与外侧的 5 区以动脉韧带分界。"},{id:"iaslc-5",name:"IASLC 5区 · 主动脉弓下（主肺动脉窗）",en:"Station 5 · Subaortic (AP Window) Nodes",latin:"Nodi subaortici (Fenestra aortopulmonalis, 5)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"5",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"right",pos:d(pe,6,-18,4),metrics:"主动脉弓下缘 → 左肺动脉上缘 · 动脉韧带外侧",textbook:"位于主肺动脉窗（AP Window）内、动脉韧带外侧，是左上叶肺癌最常见的纵隔转移站。",imaging:"纵隔窗在主动脉弓下方与左肺动脉上方之间的脂肪间隙清晰可见，肿大时可压迫左喉返神经致声嘶。"},{id:"iaslc-6",name:"IASLC 6区 · 主动脉旁淋巴结",en:"Station 6 · Para-aortic Nodes",latin:"Nodi paraaortici (6)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"6",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"right",pos:d(pe,16,-2,18),metrics:"升主动脉及主动脉弓前外侧 · 沿膈神经走行",textbook:"分布于升主动脉与主动脉弓的前方和外侧，上界平主动脉弓顶切线，下界至主动脉弓下缘。",imaging:"纵隔窗位于主动脉弓外侧缘与纵隔胸膜之间的脂肪间隙内。"},{id:"iaslc-7",name:"IASLC 7区 · 隆嵴下淋巴结",en:"Station 7 · Subcarinal Nodes",latin:"Nodi subcarinales (7)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"7",requiresGlobal:!0,enablesLymph:!0,tier:2,side:"right",pos:d(s,2,-16,-2),metrics:"气管隆嵴正下方 → 右中间支气管下缘 / 左下叶上缘",textbook:"位于气管隆嵴下方、左/右主支气管夹角内，引流双侧下叶及中叶/舌叶淋巴，是肺癌 N2 分期与 EBUS 穿刺的必检金标准站。",imaging:"纵隔窗位于隆嵴下方、左右主支气管之间与食管前方；明显肿大时可使隆嵴变钝、夹角增宽。"},{id:"iaslc-8",name:"IASLC 8区 · 食管旁淋巴结",en:"Station 8 · Paraesophageal Nodes",latin:"Nodi paraesophageales (8)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"8",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"right",pos:d(Ke,4,-26,-2),metrics:"隆嵴下 7 区下缘以下 · 紧邻胸段食管壁",textbook:"分布于隆嵴下区以下至膈肌之间的食管两侧及前后壁，常经超声内镜（EUS）评估。",imaging:"纵隔窗位于左心房后方、降胸主动脉前内侧的食管周围脂肪间隙。"},{id:"iaslc-10",name:"IASLC 10R/10L · 双侧肺门淋巴结",en:"Station 10R/10L · Hilar Nodes (N1)",latin:"Nodi hilares pulmonales (10R / 10L)",category:"lymph",ctLayer:"lymph",preferredWindow:"mediastinum",isLymphNode:!0,station:"10R",requiresGlobal:!0,enablesLymph:!0,tier:3,side:"left",pos:d(he,-12,-4,6),metrics:"肺门区主支气管及肺血管旁 · 属 N1 淋巴结站",textbook:"位于纵隔胸膜反折外侧、紧邻主支气管与肺动静脉主干（右侧起于奇静脉弓下缘，左侧起于左肺动脉上缘），向下延续为 11 区叶间淋巴结。",imaging:"纵隔窗位于双侧肺门支气管血管分叉夹角处，区分 N1（10–14区）与 N2（1–9区）决定手术策略。"},{id:"esophagus",name:"胸段食管",en:"Thoracic Esophagus",latin:"Oesophagus (Pars thoracica)",category:"mediastinum",ctLayer:"organ",preferredWindow:"mediastinum",requiresGlobal:!0,enablesMediastinum:!0,tier:3,side:"right",pos:Ke,metrics:"紧贴气管膜壁后方 → 左主支气管后方 → T10 食管裂孔",textbook:"上接颈段食管，在上纵隔紧贴气管后壁（膜壁）下行，经左主支气管后方形成第 2 生理性狭窄，在后纵隔居左心房后方并跨降主动脉前方入腹。",imaging:"轴位纵隔窗位于气管正后方或略偏左，呈扁圆形软组织影，腔内偶见少量气泡影。"},{id:"sternal-angle",name:"胸骨角（Louis 角 / T4 平面）",en:"Sternal Angle (Angle of Louis / T4–T5)",latin:"Angulus sterni (Planum thoracis transversum)",category:"mediastinum",ctLayer:"organ",preferredWindow:"bone",requiresGlobal:!0,enablesSkeleton:!0,tier:3,side:"left",pos:lt,metrics:"体表平第 2 肋软骨 · 内部对应气管杈与主动脉弓起止",textbook:"胸骨柄与胸骨体连接处微向前凸的标志线，平对第 2 肋软骨，向后平第 4 胸椎体下缘，是划分上/下纵隔与定位气管隆嵴的核心解剖平面。",imaging:"骨窗 CT 清晰可见胸骨柄-体联合，正后方同层面即为气管隆嵴与主动脉弓下缘。"},{id:"thoracic-cage",name:"胸廓骨骼（胸椎 T1–T12 与肋廓）",en:"Thoracic Cage (T1–T12 Vertebrae & Ribs)",latin:"Cavea thoracis (Vertebrae thoracicae et Costae)",category:"mediastinum",ctLayer:"organ",preferredWindow:"bone",requiresGlobal:!0,enablesSkeleton:!0,tier:3,side:"left",pos:yt,metrics:"12 块胸椎 · 12 对肋骨 · 胸骨（真实 CT 骨阈值 >300 HU 重建）",textbook:"由 12 个胸椎、12 对肋与胸骨共同围成弹性骨性胸廓，保护心、肺与纵隔大血管，并通过肋间肌升降参与呼吸运动。",imaging:"本 3D 胸廓骨骼直接由 AeroPath Case 06 真实 CT 骨窗（>300 HU）提取，可在骨窗或全局透视中与气道、肺叶精确配准对照。"}]}const cc=[{id:"lung",label:"肺窗",ww:1400,wl:-300},{id:"mediastinum",label:"纵隔窗",ww:400,wl:40},{id:"bone",label:"骨窗",ww:1800,wl:400}],hg={airway:"#5eead4",vessels:"#fb7185",lymph:"#fbbf24",organ:"#c4b5fd"};function Xx({volumeBytes:o,meta:e,atlasItems:t=[],onLocateIn3D:i,onTriggerEnter3D:s,onPortalProgress:a,showHud:c,isMobile:u=!1}){var jt,dt;const d=Ne.useRef(null),f=Ne.useRef(null),m=e.origShape[2],[p,v]=Ne.useState(e.initialSlice||Math.round(m*.35)),[_,M]=Ne.useState(1),[E,S]=Ne.useState(e.defaultWW||1400),[x,N]=Ne.useState(e.defaultWL||-300),[P,A]=Ne.useState(!1),[V,F]=Ne.useState({active:!1,progress:0,center:[.5,.5]}),[D,G]=Ne.useState(!0),[I,C]=Ne.useState({airway:!0,vessels:!0,lymph:!0,organ:!1}),[B,he]=Ne.useState(null),[te,ge]=Ne.useState(!1),[$,fe]=Ne.useState("all"),ce=Ne.useMemo(()=>t.map(Z=>{const me=Wx(Z.pos,e);return me?{...Z,ctPos:me}:null}).filter(Boolean),[t,e]),W=Ne.useMemo(()=>{if(!D||V.active)return[];const Z=24,me=ce.filter(L=>I[L.ctLayer]&&Math.abs(L.ctPos.sliceIdx-p)<=Z).sort((L,b)=>Math.abs(L.ctPos.sliceIdx-p)-Math.abs(b.ctPos.sliceIdx-p)),ke=u?6:9,be=me.slice(0,ke);if(B&&!be.some(L=>L.id===B.id)){const L=ce.find(b=>b.id===B.id);L&&Math.abs(L.ctPos.sliceIdx-p)<=45&&be.unshift(L)}return be},[ce,I,p,D,V.active,u,B]),ue=Ne.useCallback(Z=>{const me=cc.find(ke=>ke.id===Z);me&&(S(me.ww),N(me.wl))},[]),oe=Ne.useCallback(Z=>{Z!=null&&Z.ctPos&&(v(Z.ctPos.sliceIdx),Z.preferredWindow&&ue(Z.preferredWindow),G(!0),C(me=>({...me,[Z.ctLayer]:!0})),he(Z),u&&ge(!1))},[ue,u]),O=Ne.useCallback(Z=>1-(Z-1)/Math.max(m-1,1),[m]),ne=Ne.useCallback(Z=>{const me=O(Z);let ke=null,be=.035;for(const L of e.tracheaTargets){const b=Math.abs(L.w-me);b<be&&(be=b,ke=L)}return ke?{sx:1-ke.u,sy:1-ke.v,r:ke.r,w:ke.w}:null},[e.tracheaTargets,O]);Ne.useEffect(()=>{const Z=d.current;if(!Z||!o)return;const me=new X0(Z,o,e);return f.current=me,()=>{me.dispose(),f.current=null}},[o,e]),Ne.useEffect(()=>{const Z=f.current,me=d.current;if(!Z||!me)return;const ke=Math.min(window.devicePixelRatio||1,2),be=me.getBoundingClientRect(),L=Math.max(1,Math.round(be.width*ke)),b=Math.max(1,Math.round(be.height*ke));(me.width!==L||me.height!==b)&&(me.width=L,me.height=b);const J=O(p);let ve=_,Ee=[0,0],xe=0;if(V.active){const Xe=V.progress,U=Xe<.5?2*Xe*Xe:1-Math.pow(-2*Xe+2,2)/2;ve=_*(1+U*7.5);const[Te,ze]=V.center,[Me,Pe]=Z.getAspectScale(0,me.width,me.height),qe=(Te-.5)/Me+.5,Ve=(ze-.5)/Pe+.5;Ee=[(.5-qe)*(ve-1)*.96,(.5-Ve)*(ve-1)*.96],xe=Math.max(0,(U-.08)*.055)}Z.render({plane:0,slice:J,ww:E,wl:x,zoom:ve,pan:Ee,showCrosshair:!1,portalRadius:xe,portalCenter:V.center})},[p,_,E,x,V,O,u]);const He=Ne.useCallback(Z=>{if(V.active)return;Z.preventDefault();const me=Math.sign(Z.deltaY)*(Math.abs(Z.deltaY)>40?3:1);v(ke=>Math.max(1,Math.min(m,ke+me)))},[m,V.active]),Q=Z=>{const me=d.current,ke=f.current;if(!me||!ke)return[.5,.5];const be=me.getBoundingClientRect(),L=(Z.clientX-be.left)/be.width,b=(Z.clientY-be.top)/be.height,[J,ve]=ke.getAspectScale(0,me.width,me.height),Ee=(L-.5)/_*J+.5,xe=(b-.5)/_*ve+.5;return[Ee,xe]},pe=Z=>{if(V.active)return;const me=ne(p);if(!me){A(!1);return}const[ke,be]=Q(Z),L=Math.hypot(ke-me.sx,be-me.sy);A(L<.085)},we=Ne.useCallback(Z=>{if(V.active)return;he(null),ge(!1),F({active:!0,progress:0,center:Z}),a==null||a(.01);const me=performance.now(),ke=1050,be=L=>{const b=Math.min(1,(L-me)/ke);F({active:!0,progress:b,center:Z}),a==null||a(b),b<1?requestAnimationFrame(be):(a==null||a(0),s())};requestAnimationFrame(be)},[V.active,s,a]),ye=Z=>{if(V.active)return;const me=ne(p),[ke,be]=Q(Z),L=me?[me.sx,me.sy]:[ke,be];we(L)},De=Ne.useCallback((Z,me)=>{const ke=e.origShape[0]*e.zooms[0],be=e.origShape[1]*e.zooms[1],L=ke/be,b=L<1?1/L:1,J=L>1?L:1,ve=(Z-.5)/b*_+.5,Ee=(me-.5)/J*_+.5;return{left:`${ve*100}%`,top:`${Ee*100}%`,rawX:ve,rawY:Ee}},[e,_]),Be=ne(p),Ke=Be&&!V.active?De(Be.sx,Be.sy):null,yt=Ne.useMemo(()=>$==="all"?ce:ce.filter(Z=>Z.category===$),[ce,$]),lt=Array.from({length:25},(Z,me)=>me),wt=(p-1)/Math.max(m-1,1)*100,Y=((jt=cc.find(Z=>Z.ww===E&&Z.wl===x))==null?void 0:jt.id)||"";return w.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:u?"column":"row",alignItems:"center",justifyContent:u?"flex-start":"center",paddingTop:u?"calc(env(safe-area-inset-top, 0px) + 92px)":0,pointerEvents:"auto",opacity:V.active?Math.max(0,1-Math.max(0,(V.progress-.65)/.35)):1,transition:V.active?"none":"opacity 0.35s ease"},onWheel:He,children:[!u&&c&&!V.active&&!te&&w.jsxs("div",{style:{position:"absolute",left:24,top:76,bottom:28,width:240,display:"flex",flexDirection:"column",justifyContent:"space-between",pointerEvents:"none",zIndex:12},children:[w.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,pointerEvents:"auto"},children:[w.jsxs("div",{style:{lineHeight:1.55},children:[w.jsx("div",{className:"mono",style:{fontSize:12,letterSpacing:"0.08em",color:"rgba(255,255,255,0.78)"},children:e.datasetName}),w.jsxs("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginTop:2},children:[e.citation," · ",e.license]})]}),w.jsxs("div",{className:"glass-card",style:{padding:"12px 13px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12,fontWeight:500},children:[w.jsx(zc,{size:13,color:"#7cf0d4"}),w.jsx("span",{children:"影像解剖标注"})]}),w.jsx("button",{className:`toggle-switch ${D?"on":""}`,"aria-label":"开关影像标注",onClick:()=>G(Z=>!Z)})]}),D&&w.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:Gx.map(Z=>{const me=I[Z.id];return w.jsxs("button",{onClick:()=>C(ke=>({...ke,[Z.id]:!ke[Z.id]})),style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 8px",borderRadius:8,border:"1px solid",borderColor:me?`${Z.color}55`:"rgba(255,255,255,0.08)",background:me?`${Z.color}16`:"rgba(255,255,255,0.02)",color:me?"#fff":"var(--text-muted)",fontSize:11.5,cursor:"pointer"},children:[w.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:7},children:[w.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:Z.color,opacity:me?1:.35}}),w.jsx("span",{children:Z.label})]}),w.jsx("span",{className:"mono",style:{fontSize:10,color:me?Z.color:"var(--text-muted)"},children:me?"开":"关"})]},Z.id)})}),w.jsxs("button",{className:"btn-pill",onClick:()=>ge(!0),style:{marginTop:10,width:"100%",justifyContent:"center",fontSize:11.5,padding:"6px 10px",borderColor:"rgba(124,240,212,0.42)",color:"#7cf0d4"},children:[w.jsx(ms,{size:12}),w.jsx("span",{children:"53 项结构速查跳转"})]})]})]}),w.jsxs("div",{style:{pointerEvents:"auto"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,color:"var(--text-secondary)",fontSize:11.5,marginBottom:8},children:[w.jsx(Mh,{size:13}),w.jsx("span",{children:"滚轮翻层 · 点击标注定位 · 双击穿入"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:8},children:[w.jsx("span",{className:"mono",style:{fontSize:32,fontWeight:500,letterSpacing:"-0.02em"},children:p}),w.jsxs("span",{className:"mono",style:{fontSize:14,color:"var(--text-muted)"},children:["/ ",m]})]}),w.jsxs("div",{className:"mono",style:{fontSize:11,color:"var(--text-muted)",marginTop:3},children:["层间距 ",e.zooms[2].toFixed(2)," mm · WW ",E," / WL ",x]}),w.jsx("div",{style:{marginTop:11,display:"flex",gap:6,flexWrap:"wrap"},children:cc.map(Z=>w.jsx("button",{className:"btn-pill",style:{fontSize:11,padding:"4px 10px",borderColor:Y===Z.id?"var(--mint)":void 0,color:Y===Z.id?"var(--mint)":void 0},onClick:()=>ue(Z.id),children:Z.label},Z.id))})]})]}),c&&!V.active&&te&&w.jsxs("aside",{className:"glass-card fade-in",style:u?{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",height:"58vh",display:"flex",flexDirection:"column",zIndex:45,overflow:"hidden",borderColor:"rgba(124,240,212,0.32)",boxShadow:"0 -12px 40px rgba(0,0,0,0.8)"}:{position:"absolute",left:24,top:72,bottom:28,width:300,display:"flex",flexDirection:"column",zIndex:25,overflow:"hidden",borderColor:"rgba(124,240,212,0.28)"},children:[w.jsxs("div",{style:{padding:"12px 14px 9px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[w.jsxs("div",{children:[w.jsxs("div",{style:{fontSize:13.5,fontWeight:600,display:"flex",alignItems:"center",gap:6},children:[w.jsx(ms,{size:14,color:"#7cf0d4"}),w.jsxs("span",{children:["胸部 CT 影像解剖索引 (",ce.length,")"]})]}),w.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginTop:2},children:"点击结构自动翻至对应 CT 层面并切换最佳窗位"})]}),w.jsx("button",{className:"btn-pill",style:{padding:5},onClick:()=>ge(!1),children:w.jsx(Go,{size:13})})]}),w.jsxs("div",{style:{padding:"7px 10px",display:"flex",flexWrap:"wrap",gap:4,borderBottom:"1px solid rgba(255,255,255,0.06)"},children:[w.jsx("button",{onClick:()=>fe("all"),style:{padding:"3px 8px",borderRadius:999,border:"1px solid",borderColor:$==="all"?"var(--mint)":"rgba(255,255,255,0.12)",background:$==="all"?"var(--mint-soft)":"transparent",color:$==="all"?"var(--mint)":"var(--text-secondary)",fontSize:10.5,cursor:"pointer"},children:"全部"}),Y0.map(Z=>w.jsx("button",{onClick:()=>fe(Z.id),style:{padding:"3px 8px",borderRadius:999,border:"1px solid",borderColor:$===Z.id?Z.color:"rgba(255,255,255,0.12)",background:$===Z.id?"rgba(255,255,255,0.10)":"transparent",color:$===Z.id?Z.color:"var(--text-secondary)",fontSize:10.5,cursor:"pointer"},children:Z.label},Z.id))]}),w.jsx("div",{className:"atlas-scroll",style:{flex:1,padding:"8px 10px",display:"flex",flexDirection:"column",gap:5},children:yt.map(Z=>{const me=(B==null?void 0:B.id)===Z.id,ke=hg[Z.ctLayer]||"#7cf0d4";return w.jsxs("button",{onClick:()=>oe(Z),style:{textAlign:"left",padding:"8px 10px",borderRadius:9,border:"1px solid",borderColor:me?`${ke}aa`:"rgba(255,255,255,0.07)",background:me?`${ke}1c`:"rgba(255,255,255,0.025)",cursor:"pointer"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[w.jsx("span",{style:{fontSize:12,fontWeight:500,color:me?ke:"#fff"},children:Z.name}),w.jsxs("span",{className:"mono",style:{fontSize:10,color:ke,flexShrink:0},children:["第 ",Z.ctPos.sliceIdx," 层"]})]}),w.jsxs("div",{className:"mono",style:{fontSize:9.5,color:"var(--text-muted)",marginTop:2},children:[Z.en," ",Z.latin?`· ${Z.latin}`:""]})]},Z.id)})})]}),w.jsxs("div",{style:{position:"relative",width:u?"min(92vw, 46vh)":"min(76vh, 62vw)",height:u?"min(92vw, 46vh)":"min(76vh, 62vw)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:[c&&!V.active&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"mono",style:{position:"absolute",left:u?6:-26,top:"50%",transform:"translateY(-50%)",fontSize:12,color:"var(--text-secondary)",zIndex:4,textShadow:"0 1px 4px #000"},children:"R"}),w.jsx("span",{className:"mono",style:{position:"absolute",right:u?6:-26,top:"50%",transform:"translateY(-50%)",fontSize:12,color:"var(--text-secondary)",zIndex:4,textShadow:"0 1px 4px #000"},children:"L"})]}),w.jsx("canvas",{ref:d,onMouseMove:pe,onMouseLeave:()=>A(!1),onDoubleClick:ye,style:{width:"100%",height:"100%",display:"block",cursor:P?"zoom-in":"crosshair",borderRadius:6}}),c&&Ke&&!V.active&&w.jsxs("div",{onClick:()=>we([Be.sx,Be.sy]),title:"双击或点击气管进入《气道漫游》",style:{position:"absolute",left:Ke.left,top:Ke.top,transform:"translate(-50%, -50%)",pointerEvents:"auto",cursor:"pointer",zIndex:6},children:[w.jsx("div",{className:"pulse-ring",style:{position:"absolute",left:"50%",top:"50%",width:30,height:30,borderRadius:"50%",border:"1.5px solid rgba(124, 240, 212, 0.72)"}}),w.jsx("div",{style:{width:9,height:9,borderRadius:"50%",background:P?"#7cf0d4":"rgba(124, 240, 212, 0.85)",boxShadow:"0 0 12px rgba(124, 240, 212, 0.9)",border:"1.5px solid #05070a"}})]}),c&&!V.active&&W.map(Z=>{const me=De(Z.ctPos.sx,Z.ctPos.sy);if(me.rawX<.03||me.rawX>.97||me.rawY<.03||me.rawY>.97)return null;const ke=Math.abs(Z.ctPos.sliceIdx-p),be=(B==null?void 0:B.id)===Z.id,L=ke<=6,b=hg[Z.ctLayer]||"#7cf0d4",J=be?1:Math.max(.45,1-ke/28),ve=Z.station?`IASLC ${Z.station}`:Z.name.replace(/（.*?）|\(.*?\)/g,"").slice(0,7),Ee=me.rawX>.56;return w.jsxs("button",{onClick:xe=>{xe.stopPropagation(),he(be?null:Z)},style:{position:"absolute",left:me.left,top:me.top,transform:"translate(-50%, -50%)",background:"none",border:"none",padding:0,cursor:"pointer",opacity:J,zIndex:be?14:L?10:8},title:`${Z.name} (${Z.en})`,children:[w.jsx("span",{style:{display:"block",width:be?11:L?8:6,height:be?11:L?8:6,borderRadius:"50%",background:be?"#fde68a":b,border:"1.5px solid #05070a",boxShadow:be?"0 0 14px #fde68a":`0 0 8px ${b}`}}),w.jsx("span",{style:{position:"absolute",top:"50%",left:Ee?"auto":12,right:Ee?12:"auto",transform:"translateY(-50%)",whiteSpace:"nowrap",padding:u?"1.5px 6px":"2px 7px",borderRadius:999,background:be?"rgba(20, 22, 14, 0.92)":"rgba(8, 12, 18, 0.80)",border:`1px solid ${be?"#fde68a":`${b}66`}`,color:be?"#fde68a":"#f3f7fa",fontSize:u?9.5:10.5,fontWeight:be?600:500,backdropFilter:"blur(6px)",pointerEvents:"none"},children:ve})]},Z.id)})]}),c&&!V.active&&B&&w.jsxs("div",{className:"glass-card fade-in atlas-scroll",style:u?{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",maxHeight:"42vh",padding:"12px 14px",zIndex:42,borderColor:"rgba(253,230,138,0.45)",boxShadow:"0 -10px 36px rgba(0,0,0,0.8)"}:{position:"absolute",right:92,top:76,width:300,maxHeight:"58vh",padding:"13px 15px",zIndex:24,borderColor:"rgba(253,230,138,0.4)",boxShadow:"0 14px 40px rgba(0,0,0,0.7)"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8},children:[w.jsxs("div",{children:[w.jsx("div",{style:{fontSize:14.5,fontWeight:600,color:"#fde68a"},children:B.name}),w.jsx("div",{className:"mono",style:{fontSize:10,color:"var(--text-secondary)",marginTop:2},children:B.en}),B.latin&&w.jsxs("div",{className:"mono",style:{fontSize:10,color:"#c4b5fd",fontStyle:"italic",marginTop:1},children:["TA2: ",B.latin]})]}),w.jsx("button",{className:"btn-pill",style:{padding:4},onClick:()=>he(null),children:w.jsx(Go,{size:12})})]}),w.jsxs("div",{className:"mono",style:{marginTop:7,padding:"4px 8px",borderRadius:6,background:"rgba(124,240,212,0.10)",border:"1px solid rgba(124,240,212,0.22)",fontSize:10.5,color:"#7cf0d4"},children:["最佳层面 第 ",(dt=B.ctPos)==null?void 0:dt.sliceIdx," 层 · ",B.metrics]}),w.jsxs("div",{style:{marginTop:8,fontSize:11.5,lineHeight:1.55,color:"rgba(255,255,255,0.88)"},children:[w.jsx("span",{style:{color:"#f5b87c",fontWeight:600},children:"系统解剖："}),B.textbook]}),w.jsxs("div",{style:{marginTop:6,fontSize:11.5,lineHeight:1.55,color:"rgba(255,255,255,0.78)"},children:[w.jsx("span",{style:{color:"#60a5fa",fontWeight:600},children:"影像与临床："}),B.imaging]}),w.jsx("div",{style:{display:"flex",gap:8,marginTop:10},children:w.jsxs("button",{className:"btn-mint",style:{flex:1,justifyContent:"center",padding:"7px 12px",fontSize:12},onClick:()=>i==null?void 0:i(B),children:[w.jsx(j0,{size:13}),w.jsx("span",{children:"在 3D 视图中定位 →"})]})})]}),!u&&c&&!V.active&&w.jsx("div",{style:{position:"absolute",right:28,top:"50%",transform:"translateY(-50%)",height:"52vh",width:56,display:"flex",alignItems:"center",justifyContent:"flex-end",zIndex:10},children:w.jsxs("div",{style:{position:"relative",height:"100%",width:24,display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-end",paddingRight:4,borderRight:"1px solid rgba(255,255,255,0.2)"},children:[lt.map(Z=>w.jsx("div",{style:{width:Z%6===0?10:5,height:1,background:Z%6===0?"rgba(255,255,255,0.45)":"rgba(255,255,255,0.18)"}},Z)),w.jsxs("div",{style:{position:"absolute",right:-3,top:`${wt}%`,transform:"translateY(-50%)",display:"flex",alignItems:"center",pointerEvents:"none"},children:[w.jsx("span",{className:"mono",style:{fontSize:12,color:"var(--text-primary)",marginRight:16},children:p}),w.jsx("div",{style:{position:"absolute",right:0,width:6,height:18,borderRadius:3,background:"var(--mint)",boxShadow:"0 0 10px rgba(124, 240, 212, 0.7)"}})]}),w.jsx("input",{type:"range",min:1,max:m,value:p,onChange:Z=>v(Number(Z.target.value)),style:{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"ns-resize",writingMode:"vertical-lr"}})]})}),!u&&c&&!V.active&&w.jsxs("div",{style:{position:"absolute",right:24,bottom:24,display:"flex",alignItems:"center",gap:10,zIndex:12},children:[w.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:4,gap:2},children:[w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"定位至气管隆嵴层面",onClick:()=>v(e.carinaSlice),children:w.jsx(Sh,{size:15})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"切换放大",onClick:()=>M(Z=>Z>1.2?1:1.55),children:w.jsx(Fx,{size:15})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"重置视图",onClick:()=>{M(1),S(e.defaultWW||1400),N(e.defaultWL||-300),v(e.initialSlice),he(null)},children:w.jsx(Eh,{size:15})})]}),w.jsx("button",{className:"btn-mint",onClick:()=>{const Z=ne(p);we(Z?[Z.sx,Z.sy]:[.5,.5])},children:"进入三维气道 →"})]}),u&&c&&!V.active&&!B&&!te&&w.jsxs("div",{className:"glass-card",style:{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",padding:"10px 12px",display:"flex",flexDirection:"column",gap:9,zIndex:20},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[w.jsxs("span",{className:"mono",style:{fontSize:13,fontWeight:600,color:"var(--mint)",minWidth:68},children:[p,"/",m]}),w.jsx("input",{type:"range",min:1,max:m,value:p,onChange:Z=>v(Number(Z.target.value)),style:{flex:1,accentColor:"#7cf0d4",height:22}}),w.jsxs("span",{className:"mono",style:{fontSize:10,color:"var(--text-muted)"},children:[e.zooms[2].toFixed(1),"mm"]})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,flexWrap:"wrap"},children:[w.jsx("div",{style:{display:"flex",gap:4},children:cc.map(Z=>w.jsx("button",{onClick:()=>ue(Z.id),style:{padding:"4px 9px",borderRadius:999,border:"1px solid",borderColor:Y===Z.id?"var(--mint)":"rgba(255,255,255,0.14)",background:Y===Z.id?"var(--mint-soft)":"rgba(255,255,255,0.04)",color:Y===Z.id?"var(--mint)":"var(--text-secondary)",fontSize:11,cursor:"pointer"},children:Z.label},Z.id))}),w.jsxs("button",{onClick:()=>G(Z=>!Z),style:{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 9px",borderRadius:999,border:"1px solid",borderColor:D?"#fbbf24":"rgba(255,255,255,0.14)",background:D?"rgba(251,191,36,0.16)":"transparent",color:D?"#fbbf24":"var(--text-secondary)",fontSize:11,cursor:"pointer"},children:[w.jsx(Bx,{size:11}),w.jsxs("span",{children:["标注 ",D?"开":"关"]})]})]}),w.jsxs("div",{style:{display:"flex",gap:8},children:[w.jsxs("button",{className:"btn-pill",onClick:()=>ge(!0),style:{flex:1,justifyContent:"center",padding:"8px 10px",fontSize:12,borderColor:"rgba(124,240,212,0.42)",color:"#7cf0d4"},children:[w.jsx(ms,{size:13}),w.jsxs("span",{children:["解剖索引 (",ce.length,")"]})]}),w.jsx("button",{className:"btn-mint",style:{flex:1,justifyContent:"center",padding:"8px 10px",fontSize:12.5},onClick:()=>{const Z=ne(p);we(Z?[Z.sx,Z.sy]:[.5,.5])},children:"进入三维气道 →"})]})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _f="170",Wo={ROTATE:0,DOLLY:1,PAN:2},Bo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yx=0,fg=1,qx=2,q0=1,Kx=2,kr=3,Pi=0,Jn=1,mi=2,xs=0,Xs=1,wh=2,pg=3,mg=4,$x=5,Ws=100,Zx=101,Jx=102,Qx=103,ey=104,ty=200,ny=201,iy=202,ry=203,Th=204,bh=205,sy=206,oy=207,ay=208,ly=209,cy=210,uy=211,dy=212,hy=213,fy=214,Ah=0,Ch=1,Rh=2,qo=3,Ph=4,Lh=5,Ih=6,Nh=7,K0=0,py=1,my=2,ys=0,gy=1,vy=2,_y=3,$0=4,xy=5,yy=6,Sy=7,gg="attached",My="detached",Z0=300,Ko=301,$o=302,Dh=303,Uh=304,Qc=306,Zo=1e3,vs=1001,Yc=1002,Qn=1003,J0=1004,Ya=1005,Ri=1006,Bc=1007,Fr=1008,Vr=1009,Q0=1010,ev=1011,tl=1012,xf=1013,Ys=1014,or=1015,ol=1016,yf=1017,Sf=1018,Jo=1020,tv=35902,nv=1021,iv=1022,Wi=1023,rv=1024,sv=1025,jo=1026,Qo=1027,Mf=1028,Ef=1029,ov=1030,wf=1031,Tf=1033,Vc=33776,Hc=33777,Gc=33778,Wc=33779,kh=35840,Oh=35841,Fh=35842,zh=35843,Bh=36196,Vh=37492,Hh=37496,Gh=37808,Wh=37809,jh=37810,Xh=37811,Yh=37812,qh=37813,Kh=37814,$h=37815,Zh=37816,Jh=37817,Qh=37818,ef=37819,tf=37820,nf=37821,jc=36492,rf=36494,sf=36495,av=36283,of=36284,af=36285,lf=36286,nl=2300,il=2301,Dd=2302,vg=2400,_g=2401,xg=2402,Ey=2500,wy=0,lv=1,cf=2,Ty=3200,by=3201,cv=0,Ay=1,gs="",kn="srgb",ei="srgb-linear",eu="linear",Gt="srgb",To=7680,yg=519,Cy=512,Ry=513,Py=514,uv=515,Ly=516,Iy=517,Ny=518,Dy=519,uf=35044,Sg="300 es",zr=2e3,qc=2001;class Ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,c=s.length;a<c;a++)s[a].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mg=1234567;const $a=Math.PI/180,ea=180/Math.PI;function ar(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function En(o,e,t){return Math.max(e,Math.min(t,o))}function bf(o,e){return(o%e+e)%e}function Uy(o,e,t,i,s){return i+(o-e)*(s-i)/(t-e)}function ky(o,e,t){return o!==e?(t-o)/(e-o):0}function Za(o,e,t){return(1-t)*o+t*e}function Oy(o,e,t,i){return Za(o,e,1-Math.exp(-t*i))}function Fy(o,e=1){return e-Math.abs(bf(o,e*2)-e)}function zy(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function By(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Vy(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Hy(o,e){return o+Math.random()*(e-o)}function Gy(o){return o*(.5-Math.random())}function Wy(o){o!==void 0&&(Mg=o);let e=Mg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jy(o){return o*$a}function Xy(o){return o*ea}function Yy(o){return(o&o-1)===0&&o!==0}function qy(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Ky(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function $y(o,e,t,i,s){const a=Math.cos,c=Math.sin,u=a(t/2),d=c(t/2),f=a((e+i)/2),m=c((e+i)/2),p=a((e-i)/2),v=c((e-i)/2),_=a((i-e)/2),M=c((i-e)/2);switch(s){case"XYX":o.set(u*m,d*p,d*v,u*f);break;case"YZY":o.set(d*v,u*m,d*p,u*f);break;case"ZXZ":o.set(d*p,d*v,u*m,u*f);break;case"XZX":o.set(u*m,d*M,d*_,u*f);break;case"YXY":o.set(d*_,u*m,d*M,u*f);break;case"ZYZ":o.set(d*M,d*_,u*m,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rr(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Vt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const dv={DEG2RAD:$a,RAD2DEG:ea,generateUUID:ar,clamp:En,euclideanModulo:bf,mapLinear:Uy,inverseLerp:ky,lerp:Za,damp:Oy,pingpong:Fy,smoothstep:zy,smootherstep:By,randInt:Vy,randFloat:Hy,randFloatSpread:Gy,seededRandom:Wy,degToRad:jy,radToDeg:Xy,isPowerOfTwo:Yy,ceilPowerOfTwo:qy,floorPowerOfTwo:Ky,setQuaternionFromProperEuler:$y,normalize:Vt,denormalize:rr};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(En(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*i-c*s+e.x,this.y=a*s+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tt{constructor(e,t,i,s,a,c,u,d,f){Tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,d,f)}set(e,t,i,s,a,c,u,d,f){const m=this.elements;return m[0]=e,m[1]=s,m[2]=u,m[3]=t,m[4]=a,m[5]=d,m[6]=i,m[7]=c,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[3],d=i[6],f=i[1],m=i[4],p=i[7],v=i[2],_=i[5],M=i[8],E=s[0],S=s[3],x=s[6],N=s[1],P=s[4],A=s[7],V=s[2],F=s[5],D=s[8];return a[0]=c*E+u*N+d*V,a[3]=c*S+u*P+d*F,a[6]=c*x+u*A+d*D,a[1]=f*E+m*N+p*V,a[4]=f*S+m*P+p*F,a[7]=f*x+m*A+p*D,a[2]=v*E+_*N+M*V,a[5]=v*S+_*P+M*F,a[8]=v*x+_*A+M*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],m=e[8];return t*c*m-t*u*f-i*a*m+i*u*d+s*a*f-s*c*d}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],m=e[8],p=m*c-u*f,v=u*d-m*a,_=f*a-c*d,M=t*p+i*v+s*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=p*E,e[1]=(s*f-m*i)*E,e[2]=(u*i-s*c)*E,e[3]=v*E,e[4]=(m*t-s*d)*E,e[5]=(s*a-u*t)*E,e[6]=_*E,e[7]=(i*d-f*t)*E,e[8]=(c*t-i*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,c,u){const d=Math.cos(a),f=Math.sin(a);return this.set(i*d,i*f,-i*(d*c+f*u)+c+e,-s*f,s*d,-s*(-f*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Ud.makeScale(e,t)),this}rotate(e){return this.premultiply(Ud.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ud=new Tt;function hv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function rl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Zy(){const o=rl("canvas");return o.style.display="block",o}const Eg={};function qa(o){o in Eg||(Eg[o]=!0,console.warn(o))}function Jy(o,e,t){return new Promise(function(i,s){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Qy(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function eS(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Dt={enabled:!0,workingColorSpace:ei,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Gt&&(o.r=Br(o.r),o.g=Br(o.g),o.b=Br(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Gt&&(o.r=Xo(o.r),o.g=Xo(o.g),o.b=Xo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===gs?eu:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Br(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Xo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const wg=[.64,.33,.3,.6,.15,.06],Tg=[.2126,.7152,.0722],bg=[.3127,.329],Ag=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cg=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Dt.define({[ei]:{primaries:wg,whitePoint:bg,transfer:eu,toXYZ:Ag,fromXYZ:Cg,luminanceCoefficients:Tg,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:wg,whitePoint:bg,transfer:Gt,toXYZ:Ag,fromXYZ:Cg,luminanceCoefficients:Tg,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}});let bo;class tS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bo===void 0&&(bo=rl("canvas")),bo.width=e.width,bo.height=e.height;const i=bo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=bo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let c=0;c<a.length;c++)a[c]=Br(a[c]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Br(t[i]/255)*255):t[i]=Br(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nS=0;class fv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?a.push(kd(s[c].image)):a.push(kd(s[c]))}else a=kd(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function kd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let iS=0;class Pn extends Ks{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=vs,s=vs,a=Ri,c=Fr,u=Wi,d=Vr,f=Pn.DEFAULT_ANISOTROPY,m=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iS++}),this.uuid=ar(),this.name="",this.source=new fv(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Z0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Z0;Pn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,s=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*s+c[12]*a,this.y=c[1]*t+c[5]*i+c[9]*s+c[13]*a,this.z=c[2]*t+c[6]*i+c[10]*s+c[14]*a,this.w=c[3]*t+c[7]*i+c[11]*s+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const d=e.elements,f=d[0],m=d[4],p=d[8],v=d[1],_=d[5],M=d[9],E=d[2],S=d[6],x=d[10];if(Math.abs(m-v)<.01&&Math.abs(p-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(p+E)<.1&&Math.abs(M+S)<.1&&Math.abs(f+_+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(f+1)/2,A=(_+1)/2,V=(x+1)/2,F=(m+v)/4,D=(p+E)/4,G=(M+S)/4;return P>A&&P>V?P<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(P),s=F/i,a=D/i):A>V?A<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),i=F/s,a=G/s):V<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(V),i=D/a,s=G/a),this.set(i,s,a,t),this}let N=Math.sqrt((S-M)*(S-M)+(p-E)*(p-E)+(v-m)*(v-m));return Math.abs(N)<.001&&(N=1),this.x=(S-M)/N,this.y=(p-E)/N,this.z=(v-m)/N,this.w=Math.acos((f+_+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rS extends Ks{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new fv(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qs extends rS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class pv extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sS extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,c,u){let d=i[s+0],f=i[s+1],m=i[s+2],p=i[s+3];const v=a[c+0],_=a[c+1],M=a[c+2],E=a[c+3];if(u===0){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=p;return}if(u===1){e[t+0]=v,e[t+1]=_,e[t+2]=M,e[t+3]=E;return}if(p!==E||d!==v||f!==_||m!==M){let S=1-u;const x=d*v+f*_+m*M+p*E,N=x>=0?1:-1,P=1-x*x;if(P>Number.EPSILON){const V=Math.sqrt(P),F=Math.atan2(V,x*N);S=Math.sin(S*F)/V,u=Math.sin(u*F)/V}const A=u*N;if(d=d*S+v*A,f=f*S+_*A,m=m*S+M*A,p=p*S+E*A,S===1-u){const V=1/Math.sqrt(d*d+f*f+m*m+p*p);d*=V,f*=V,m*=V,p*=V}}e[t]=d,e[t+1]=f,e[t+2]=m,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,a,c){const u=i[s],d=i[s+1],f=i[s+2],m=i[s+3],p=a[c],v=a[c+1],_=a[c+2],M=a[c+3];return e[t]=u*M+m*p+d*_-f*v,e[t+1]=d*M+m*v+f*p-u*_,e[t+2]=f*M+m*_+u*v-d*p,e[t+3]=m*M-u*p-d*v-f*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,c=e._order,u=Math.cos,d=Math.sin,f=u(i/2),m=u(s/2),p=u(a/2),v=d(i/2),_=d(s/2),M=d(a/2);switch(c){case"XYZ":this._x=v*m*p+f*_*M,this._y=f*_*p-v*m*M,this._z=f*m*M+v*_*p,this._w=f*m*p-v*_*M;break;case"YXZ":this._x=v*m*p+f*_*M,this._y=f*_*p-v*m*M,this._z=f*m*M-v*_*p,this._w=f*m*p+v*_*M;break;case"ZXY":this._x=v*m*p-f*_*M,this._y=f*_*p+v*m*M,this._z=f*m*M+v*_*p,this._w=f*m*p-v*_*M;break;case"ZYX":this._x=v*m*p-f*_*M,this._y=f*_*p+v*m*M,this._z=f*m*M-v*_*p,this._w=f*m*p+v*_*M;break;case"YZX":this._x=v*m*p+f*_*M,this._y=f*_*p+v*m*M,this._z=f*m*M-v*_*p,this._w=f*m*p-v*_*M;break;case"XZY":this._x=v*m*p-f*_*M,this._y=f*_*p-v*m*M,this._z=f*m*M+v*_*p,this._w=f*m*p+v*_*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],c=t[1],u=t[5],d=t[9],f=t[2],m=t[6],p=t[10],v=i+u+p;if(v>0){const _=.5/Math.sqrt(v+1);this._w=.25/_,this._x=(m-d)*_,this._y=(a-f)*_,this._z=(c-s)*_}else if(i>u&&i>p){const _=2*Math.sqrt(1+i-u-p);this._w=(m-d)/_,this._x=.25*_,this._y=(s+c)/_,this._z=(a+f)/_}else if(u>p){const _=2*Math.sqrt(1+u-i-p);this._w=(a-f)/_,this._x=(s+c)/_,this._y=.25*_,this._z=(d+m)/_}else{const _=2*Math.sqrt(1+p-i-u);this._w=(c-s)/_,this._x=(a+f)/_,this._y=(d+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,c=e._w,u=t._x,d=t._y,f=t._z,m=t._w;return this._x=i*m+c*u+s*f-a*d,this._y=s*m+c*d+a*u-i*f,this._z=a*m+c*f+i*d-s*u,this._w=c*m-i*u-s*d-a*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,c=this._w;let u=c*e._w+i*e._x+s*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=i,this._y=s,this._z=a,this;const d=1-u*u;if(d<=Number.EPSILON){const _=1-t;return this._w=_*c+t*this._w,this._x=_*i+t*this._x,this._y=_*s+t*this._y,this._z=_*a+t*this._z,this.normalize(),this}const f=Math.sqrt(d),m=Math.atan2(f,u),p=Math.sin((1-t)*m)/f,v=Math.sin(t*m)/f;return this._w=c*p+this._w*v,this._x=i*p+this._x*v,this._y=s*p+this._y*v,this._z=a*p+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,c=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*c,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*c,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,c=e.y,u=e.z,d=e.w,f=2*(c*s-u*i),m=2*(u*t-a*s),p=2*(a*i-c*t);return this.x=t+d*f+c*p-u*m,this.y=i+d*m+u*f-a*p,this.z=s+d*p+a*m-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,c=t.x,u=t.y,d=t.z;return this.x=s*d-a*u,this.y=a*c-i*d,this.z=i*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Od.copy(this).projectOnVector(e),this.sub(Od)}reflect(e){return this.sub(Od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(En(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Od=new z,Rg=new ji;class Hr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,tr):tr.fromBufferAttribute(a,c),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uc.copy(i.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}const s=e.children;for(let a=0,c=s.length;a<c;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),dc.subVectors(this.max,Fa),Ao.subVectors(e.a,Fa),Co.subVectors(e.b,Fa),Ro.subVectors(e.c,Fa),as.subVectors(Co,Ao),ls.subVectors(Ro,Co),ks.subVectors(Ao,Ro);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-ks.z,ks.y,as.z,0,-as.x,ls.z,0,-ls.x,ks.z,0,-ks.x,-as.y,as.x,0,-ls.y,ls.x,0,-ks.y,ks.x,0];return!Fd(t,Ao,Co,Ro,dc)||(t=[1,0,0,0,1,0,0,0,1],!Fd(t,Ao,Co,Ro,dc))?!1:(hc.crossVectors(as,ls),t=[hc.x,hc.y,hc.z],Fd(t,Ao,Co,Ro,dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pr=[new z,new z,new z,new z,new z,new z,new z,new z],tr=new z,uc=new Hr,Ao=new z,Co=new z,Ro=new z,as=new z,ls=new z,ks=new z,Fa=new z,dc=new z,hc=new z,Os=new z;function Fd(o,e,t,i,s){for(let a=0,c=o.length-3;a<=c;a+=3){Os.fromArray(o,a);const u=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),d=e.dot(Os),f=t.dot(Os),m=i.dot(Os);if(Math.max(-Math.max(d,f,m),Math.min(d,f,m))>u)return!1}return!0}const oS=new Hr,za=new z,zd=new z;class vr{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):oS.setFromPoints(e).getCenter(i);let s=0;for(let a=0,c=e.length;a<c;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);const t=za.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(zd)),this.expandByPoint(za.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Lr=new z,Bd=new z,fc=new z,cs=new z,Vd=new z,pc=new z,Hd=new z;class al{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Lr.copy(this.origin).addScaledVector(this.direction,t),Lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bd.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(Bd);const a=e.distanceTo(t)*.5,c=-this.direction.dot(fc),u=cs.dot(this.direction),d=-cs.dot(fc),f=cs.lengthSq(),m=Math.abs(1-c*c);let p,v,_,M;if(m>0)if(p=c*d-u,v=c*u-d,M=a*m,p>=0)if(v>=-M)if(v<=M){const E=1/m;p*=E,v*=E,_=p*(p+c*v+2*u)+v*(c*p+v+2*d)+f}else v=a,p=Math.max(0,-(c*v+u)),_=-p*p+v*(v+2*d)+f;else v=-a,p=Math.max(0,-(c*v+u)),_=-p*p+v*(v+2*d)+f;else v<=-M?(p=Math.max(0,-(-c*a+u)),v=p>0?-a:Math.min(Math.max(-a,-d),a),_=-p*p+v*(v+2*d)+f):v<=M?(p=0,v=Math.min(Math.max(-a,-d),a),_=v*(v+2*d)+f):(p=Math.max(0,-(c*a+u)),v=p>0?a:Math.min(Math.max(-a,-d),a),_=-p*p+v*(v+2*d)+f);else v=c>0?-a:a,p=Math.max(0,-(c*v+u)),_=-p*p+v*(v+2*d)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Bd).addScaledVector(fc,v),_}intersectSphere(e,t){Lr.subVectors(e.center,this.origin);const i=Lr.dot(this.direction),s=Lr.dot(Lr)-i*i,a=e.radius*e.radius;if(s>a)return null;const c=Math.sqrt(a-s),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,c,u,d;const f=1/this.direction.x,m=1/this.direction.y,p=1/this.direction.z,v=this.origin;return f>=0?(i=(e.min.x-v.x)*f,s=(e.max.x-v.x)*f):(i=(e.max.x-v.x)*f,s=(e.min.x-v.x)*f),m>=0?(a=(e.min.y-v.y)*m,c=(e.max.y-v.y)*m):(a=(e.max.y-v.y)*m,c=(e.min.y-v.y)*m),i>c||a>s||((a>i||isNaN(i))&&(i=a),(c<s||isNaN(s))&&(s=c),p>=0?(u=(e.min.z-v.z)*p,d=(e.max.z-v.z)*p):(u=(e.max.z-v.z)*p,d=(e.min.z-v.z)*p),i>d||u>s)||((u>i||i!==i)&&(i=u),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Lr)!==null}intersectTriangle(e,t,i,s,a){Vd.subVectors(t,e),pc.subVectors(i,e),Hd.crossVectors(Vd,pc);let c=this.direction.dot(Hd),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;cs.subVectors(this.origin,e);const d=u*this.direction.dot(pc.crossVectors(cs,pc));if(d<0)return null;const f=u*this.direction.dot(Vd.cross(cs));if(f<0||d+f>c)return null;const m=-u*cs.dot(Hd);return m<0?null:this.at(m/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,i,s,a,c,u,d,f,m,p,v,_,M,E,S){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,d,f,m,p,v,_,M,E,S)}set(e,t,i,s,a,c,u,d,f,m,p,v,_,M,E,S){const x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=a,x[5]=c,x[9]=u,x[13]=d,x[2]=f,x[6]=m,x[10]=p,x[14]=v,x[3]=_,x[7]=M,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Po.setFromMatrixColumn(e,0).length(),a=1/Po.setFromMatrixColumn(e,1).length(),c=1/Po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(s),f=Math.sin(s),m=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){const v=c*m,_=c*p,M=u*m,E=u*p;t[0]=d*m,t[4]=-d*p,t[8]=f,t[1]=_+M*f,t[5]=v-E*f,t[9]=-u*d,t[2]=E-v*f,t[6]=M+_*f,t[10]=c*d}else if(e.order==="YXZ"){const v=d*m,_=d*p,M=f*m,E=f*p;t[0]=v+E*u,t[4]=M*u-_,t[8]=c*f,t[1]=c*p,t[5]=c*m,t[9]=-u,t[2]=_*u-M,t[6]=E+v*u,t[10]=c*d}else if(e.order==="ZXY"){const v=d*m,_=d*p,M=f*m,E=f*p;t[0]=v-E*u,t[4]=-c*p,t[8]=M+_*u,t[1]=_+M*u,t[5]=c*m,t[9]=E-v*u,t[2]=-c*f,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const v=c*m,_=c*p,M=u*m,E=u*p;t[0]=d*m,t[4]=M*f-_,t[8]=v*f+E,t[1]=d*p,t[5]=E*f+v,t[9]=_*f-M,t[2]=-f,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const v=c*d,_=c*f,M=u*d,E=u*f;t[0]=d*m,t[4]=E-v*p,t[8]=M*p+_,t[1]=p,t[5]=c*m,t[9]=-u*m,t[2]=-f*m,t[6]=_*p+M,t[10]=v-E*p}else if(e.order==="XZY"){const v=c*d,_=c*f,M=u*d,E=u*f;t[0]=d*m,t[4]=-p,t[8]=f*m,t[1]=v*p+E,t[5]=c*m,t[9]=_*p-M,t[2]=M*p-_,t[6]=u*m,t[10]=E*p+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aS,e,lS)}lookAt(e,t,i){const s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),us.crossVectors(i,bi),us.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),us.crossVectors(i,bi)),us.normalize(),mc.crossVectors(bi,us),s[0]=us.x,s[4]=mc.x,s[8]=bi.x,s[1]=us.y,s[5]=mc.y,s[9]=bi.y,s[2]=us.z,s[6]=mc.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[4],d=i[8],f=i[12],m=i[1],p=i[5],v=i[9],_=i[13],M=i[2],E=i[6],S=i[10],x=i[14],N=i[3],P=i[7],A=i[11],V=i[15],F=s[0],D=s[4],G=s[8],I=s[12],C=s[1],B=s[5],he=s[9],te=s[13],ge=s[2],$=s[6],fe=s[10],ce=s[14],W=s[3],ue=s[7],oe=s[11],O=s[15];return a[0]=c*F+u*C+d*ge+f*W,a[4]=c*D+u*B+d*$+f*ue,a[8]=c*G+u*he+d*fe+f*oe,a[12]=c*I+u*te+d*ce+f*O,a[1]=m*F+p*C+v*ge+_*W,a[5]=m*D+p*B+v*$+_*ue,a[9]=m*G+p*he+v*fe+_*oe,a[13]=m*I+p*te+v*ce+_*O,a[2]=M*F+E*C+S*ge+x*W,a[6]=M*D+E*B+S*$+x*ue,a[10]=M*G+E*he+S*fe+x*oe,a[14]=M*I+E*te+S*ce+x*O,a[3]=N*F+P*C+A*ge+V*W,a[7]=N*D+P*B+A*$+V*ue,a[11]=N*G+P*he+A*fe+V*oe,a[15]=N*I+P*te+A*ce+V*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],c=e[1],u=e[5],d=e[9],f=e[13],m=e[2],p=e[6],v=e[10],_=e[14],M=e[3],E=e[7],S=e[11],x=e[15];return M*(+a*d*p-s*f*p-a*u*v+i*f*v+s*u*_-i*d*_)+E*(+t*d*_-t*f*v+a*c*v-s*c*_+s*f*m-a*d*m)+S*(+t*f*p-t*u*_-a*c*p+i*c*_+a*u*m-i*f*m)+x*(-s*u*m-t*d*p+t*u*v+s*c*p-i*c*v+i*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],m=e[8],p=e[9],v=e[10],_=e[11],M=e[12],E=e[13],S=e[14],x=e[15],N=p*S*f-E*v*f+E*d*_-u*S*_-p*d*x+u*v*x,P=M*v*f-m*S*f-M*d*_+c*S*_+m*d*x-c*v*x,A=m*E*f-M*p*f+M*u*_-c*E*_-m*u*x+c*p*x,V=M*p*d-m*E*d-M*u*v+c*E*v+m*u*S-c*p*S,F=t*N+i*P+s*A+a*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/F;return e[0]=N*D,e[1]=(E*v*a-p*S*a-E*s*_+i*S*_+p*s*x-i*v*x)*D,e[2]=(u*S*a-E*d*a+E*s*f-i*S*f-u*s*x+i*d*x)*D,e[3]=(p*d*a-u*v*a-p*s*f+i*v*f+u*s*_-i*d*_)*D,e[4]=P*D,e[5]=(m*S*a-M*v*a+M*s*_-t*S*_-m*s*x+t*v*x)*D,e[6]=(M*d*a-c*S*a-M*s*f+t*S*f+c*s*x-t*d*x)*D,e[7]=(c*v*a-m*d*a+m*s*f-t*v*f-c*s*_+t*d*_)*D,e[8]=A*D,e[9]=(M*p*a-m*E*a-M*i*_+t*E*_+m*i*x-t*p*x)*D,e[10]=(c*E*a-M*u*a+M*i*f-t*E*f-c*i*x+t*u*x)*D,e[11]=(m*u*a-c*p*a-m*i*f+t*p*f+c*i*_-t*u*_)*D,e[12]=V*D,e[13]=(m*E*s-M*p*s+M*i*v-t*E*v-m*i*S+t*p*S)*D,e[14]=(M*u*s-c*E*s-M*i*d+t*E*d+c*i*S-t*u*S)*D,e[15]=(c*p*s-m*u*s+m*i*d-t*p*d-c*i*v+t*u*v)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,c=e.x,u=e.y,d=e.z,f=a*c,m=a*u;return this.set(f*c+i,f*u-s*d,f*d+s*u,0,f*u+s*d,m*u+i,m*d-s*c,0,f*d-s*u,m*d+s*c,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,c){return this.set(1,i,a,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,c=t._y,u=t._z,d=t._w,f=a+a,m=c+c,p=u+u,v=a*f,_=a*m,M=a*p,E=c*m,S=c*p,x=u*p,N=d*f,P=d*m,A=d*p,V=i.x,F=i.y,D=i.z;return s[0]=(1-(E+x))*V,s[1]=(_+A)*V,s[2]=(M-P)*V,s[3]=0,s[4]=(_-A)*F,s[5]=(1-(v+x))*F,s[6]=(S+N)*F,s[7]=0,s[8]=(M+P)*D,s[9]=(S-N)*D,s[10]=(1-(v+E))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=Po.set(s[0],s[1],s[2]).length();const c=Po.set(s[4],s[5],s[6]).length(),u=Po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],nr.copy(this);const f=1/a,m=1/c,p=1/u;return nr.elements[0]*=f,nr.elements[1]*=f,nr.elements[2]*=f,nr.elements[4]*=m,nr.elements[5]*=m,nr.elements[6]*=m,nr.elements[8]*=p,nr.elements[9]*=p,nr.elements[10]*=p,t.setFromRotationMatrix(nr),i.x=a,i.y=c,i.z=u,this}makePerspective(e,t,i,s,a,c,u=zr){const d=this.elements,f=2*a/(t-e),m=2*a/(i-s),p=(t+e)/(t-e),v=(i+s)/(i-s);let _,M;if(u===zr)_=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===qc)_=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=f,d[4]=0,d[8]=p,d[12]=0,d[1]=0,d[5]=m,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=_,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,a,c,u=zr){const d=this.elements,f=1/(t-e),m=1/(i-s),p=1/(c-a),v=(t+e)*f,_=(i+s)*m;let M,E;if(u===zr)M=(c+a)*p,E=-2*p;else if(u===qc)M=a*p,E=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=2*f,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-_,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Po=new z,nr=new Et,aS=new z(0,0,0),lS=new z(1,1,1),us=new z,mc=new z,bi=new z,Pg=new Et,Lg=new ji;class gr{constructor(e=0,t=0,i=0,s=gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],c=s[4],u=s[8],d=s[1],f=s[5],m=s[9],p=s[2],v=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-En(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(En(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-En(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(v,_),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-m,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lg.setFromEuler(this),this.setFromQuaternion(Lg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gr.DEFAULT_ORDER="XYZ";class mv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cS=0;const Ig=new z,Lo=new ji,Ir=new Et,gc=new z,Ba=new z,uS=new z,dS=new ji,Ng=new z(1,0,0),Dg=new z(0,1,0),Ug=new z(0,0,1),kg={type:"added"},hS={type:"removed"},Io={type:"childadded",child:null},Gd={type:"childremoved",child:null};class tn extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new z,t=new gr,i=new ji,s=new z(1,1,1);function a(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Tt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(Ng,e)}rotateY(e){return this.rotateOnAxis(Dg,e)}rotateZ(e){return this.rotateOnAxis(Ug,e)}translateOnAxis(e,t){return Ig.copy(e).applyQuaternion(this.quaternion),this.position.add(Ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ng,e)}translateY(e){return this.translateOnAxis(Dg,e)}translateZ(e){return this.translateOnAxis(Ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gc.copy(e):gc.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(Ba,gc,this.up):Ir.lookAt(gc,Ba,this.up),this.quaternion.setFromRotationMatrix(Ir),s&&(Ir.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(Ir),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kg),Io.child=e,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hS),Gd.child=e,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kg),Io.child=e,this.dispatchEvent(Io),Io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,uS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,dS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let f=0,m=d.length;f<m;f++){const p=d[f];a(e.shapes,p)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,f=this.material.length;d<f;d++)u.push(a(e.materials,this.material[d]));s.material=u}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];s.animations.push(a(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),f=c(e.textures),m=c(e.images),p=c(e.shapes),v=c(e.skeletons),_=c(e.animations),M=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),f.length>0&&(i.textures=f),m.length>0&&(i.images=m),p.length>0&&(i.shapes=p),v.length>0&&(i.skeletons=v),_.length>0&&(i.animations=_),M.length>0&&(i.nodes=M)}return i.object=s,i;function c(u){const d=[];for(const f in u){const m=u[f];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}tn.DEFAULT_UP=new z(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ir=new z,Nr=new z,Wd=new z,Dr=new z,No=new z,Do=new z,Og=new z,jd=new z,Xd=new z,Yd=new z,qd=new Ft,Kd=new Ft,$d=new Ft;class sr{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ir.subVectors(e,t),s.cross(ir);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ir.subVectors(s,t),Nr.subVectors(i,t),Wd.subVectors(e,t);const c=ir.dot(ir),u=ir.dot(Nr),d=ir.dot(Wd),f=Nr.dot(Nr),m=Nr.dot(Wd),p=c*f-u*u;if(p===0)return a.set(0,0,0),null;const v=1/p,_=(f*d-u*m)*v,M=(c*m-u*d)*v;return a.set(1-_-M,M,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,i,s,a,c,u,d){return this.getBarycoord(e,t,i,s,Dr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Dr.x),d.addScaledVector(c,Dr.y),d.addScaledVector(u,Dr.z),d)}static getInterpolatedAttribute(e,t,i,s,a,c){return qd.setScalar(0),Kd.setScalar(0),$d.setScalar(0),qd.fromBufferAttribute(e,t),Kd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(qd,a.x),c.addScaledVector(Kd,a.y),c.addScaledVector($d,a.z),c}static isFrontFacing(e,t,i,s){return ir.subVectors(i,t),Nr.subVectors(e,t),ir.cross(Nr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ir.subVectors(this.c,this.b),Nr.subVectors(this.a,this.b),ir.cross(Nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return sr.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return sr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let c,u;No.subVectors(s,i),Do.subVectors(a,i),jd.subVectors(e,i);const d=No.dot(jd),f=Do.dot(jd);if(d<=0&&f<=0)return t.copy(i);Xd.subVectors(e,s);const m=No.dot(Xd),p=Do.dot(Xd);if(m>=0&&p<=m)return t.copy(s);const v=d*p-m*f;if(v<=0&&d>=0&&m<=0)return c=d/(d-m),t.copy(i).addScaledVector(No,c);Yd.subVectors(e,a);const _=No.dot(Yd),M=Do.dot(Yd);if(M>=0&&_<=M)return t.copy(a);const E=_*f-d*M;if(E<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(i).addScaledVector(Do,u);const S=m*M-_*p;if(S<=0&&p-m>=0&&_-M>=0)return Og.subVectors(a,s),u=(p-m)/(p-m+(_-M)),t.copy(s).addScaledVector(Og,u);const x=1/(S+E+v);return c=E*x,u=v*x,t.copy(i).addScaledVector(No,c).addScaledVector(Do,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Zd(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class xt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=bf(e,1),t=En(t,0,1),i=En(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,c=2*i-a;this.r=Zd(c,a,e+1/3),this.g=Zd(c,a,e),this.b=Zd(c,a,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=kn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){const i=gv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return Dt.fromWorkingColorSpace(Hn.copy(this),e),Math.round(En(Hn.r*255,0,255))*65536+Math.round(En(Hn.g*255,0,255))*256+Math.round(En(Hn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Hn.copy(this),t);const i=Hn.r,s=Hn.g,a=Hn.b,c=Math.max(i,s,a),u=Math.min(i,s,a);let d,f;const m=(u+c)/2;if(u===c)d=0,f=0;else{const p=c-u;switch(f=m<=.5?p/(c+u):p/(2-c-u),c){case i:d=(s-a)/p+(s<a?6:0);break;case s:d=(a-i)/p+2;break;case a:d=(i-s)/p+4;break}d/=6}return e.h=d,e.s=f,e.l=m,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=kn){Dt.fromWorkingColorSpace(Hn.copy(this),e);const t=Hn.r,i=Hn.g,s=Hn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(vc);const i=Za(ds.h,vc.h,t),s=Za(ds.s,vc.s,t),a=Za(ds.l,vc.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new xt;xt.NAMES=gv;let fS=0;class mr extends Ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fS++}),this.uuid=ar(),this.name="",this.blending=Xs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=bh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Th&&(i.blendSrc=this.blendSrc),this.blendDst!==bh&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(i.stencilFail=this.stencilFail),this.stencilZFail!==To&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const c=[];for(const u in a){const d=a[u];delete d.metadata,c.push(d)}return c}if(t){const a=s(e.textures),c=s(e.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ci extends mr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=K0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new z,_c=new it;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=or,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=rr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),a=Vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uf&&(e.usage=this.usage),e}}class vv extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _v extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ln extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let pS=0;const Hi=new Et,Jd=new tn,Uo=new z,Ai=new Hr,Va=new Hr,Rn=new z;class gi extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hv(e)?_v:vv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Tt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return Jd.lookAt(e),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Uo).negate(),this.translate(Uo.x,Uo.y,Uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Ln(i,3))}else{for(let i=0,s=t.count;i<s;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Ai.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];Va.setFromBufferAttribute(u),this.morphTargetsRelative?(Rn.addVectors(Ai.min,Va.min),Ai.expandByPoint(Rn),Rn.addVectors(Ai.max,Va.max),Ai.expandByPoint(Rn)):(Ai.expandByPoint(Va.min),Ai.expandByPoint(Va.max))}Ai.getCenter(i);let s=0;for(let a=0,c=e.count;a<c;a++)Rn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Rn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],d=this.morphTargetsRelative;for(let f=0,m=u.count;f<m;f++)Rn.fromBufferAttribute(u,f),d&&(Uo.fromBufferAttribute(e,f),Rn.add(Uo)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let G=0;G<i.count;G++)u[G]=new z,d[G]=new z;const f=new z,m=new z,p=new z,v=new it,_=new it,M=new it,E=new z,S=new z;function x(G,I,C){f.fromBufferAttribute(i,G),m.fromBufferAttribute(i,I),p.fromBufferAttribute(i,C),v.fromBufferAttribute(a,G),_.fromBufferAttribute(a,I),M.fromBufferAttribute(a,C),m.sub(f),p.sub(f),_.sub(v),M.sub(v);const B=1/(_.x*M.y-M.x*_.y);isFinite(B)&&(E.copy(m).multiplyScalar(M.y).addScaledVector(p,-_.y).multiplyScalar(B),S.copy(p).multiplyScalar(_.x).addScaledVector(m,-M.x).multiplyScalar(B),u[G].add(E),u[I].add(E),u[C].add(E),d[G].add(S),d[I].add(S),d[C].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let G=0,I=N.length;G<I;++G){const C=N[G],B=C.start,he=C.count;for(let te=B,ge=B+he;te<ge;te+=3)x(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const P=new z,A=new z,V=new z,F=new z;function D(G){V.fromBufferAttribute(s,G),F.copy(V);const I=u[G];P.copy(I),P.sub(V.multiplyScalar(V.dot(I))).normalize(),A.crossVectors(F,I);const B=A.dot(d[G])<0?-1:1;c.setXYZW(G,P.x,P.y,P.z,B)}for(let G=0,I=N.length;G<I;++G){const C=N[G],B=C.start,he=C.count;for(let te=B,ge=B+he;te<ge;te+=3)D(e.getX(te+0)),D(e.getX(te+1)),D(e.getX(te+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let v=0,_=i.count;v<_;v++)i.setXYZ(v,0,0,0);const s=new z,a=new z,c=new z,u=new z,d=new z,f=new z,m=new z,p=new z;if(e)for(let v=0,_=e.count;v<_;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),m.subVectors(c,a),p.subVectors(s,a),m.cross(p),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),u.add(m),d.add(m),f.add(m),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(S,f.x,f.y,f.z)}else for(let v=0,_=t.count;v<_;v+=3)s.fromBufferAttribute(t,v+0),a.fromBufferAttribute(t,v+1),c.fromBufferAttribute(t,v+2),m.subVectors(c,a),p.subVectors(s,a),m.cross(p),i.setXYZ(v+0,m.x,m.y,m.z),i.setXYZ(v+1,m.x,m.y,m.z),i.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(u,d){const f=u.array,m=u.itemSize,p=u.normalized,v=new f.constructor(d.length*m);let _=0,M=0;for(let E=0,S=d.length;E<S;E++){u.isInterleavedBufferAttribute?_=d[E]*u.data.stride+u.offset:_=d[E]*m;for(let x=0;x<m;x++)v[M++]=f[_++]}return new Gn(v,m,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gi,i=this.index.array,s=this.attributes;for(const u in s){const d=s[u],f=e(d,i);t.setAttribute(u,f)}const a=this.morphAttributes;for(const u in a){const d=[],f=a[u];for(let m=0,p=f.length;m<p;m++){const v=f[m],_=e(v,i);d.push(_)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const f=i[d];e.data.attributes[d]=f.toJSON(e.data)}const s={};let a=!1;for(const d in this.morphAttributes){const f=this.morphAttributes[d],m=[];for(let p=0,v=f.length;p<v;p++){const _=f[p];m.push(_.toJSON(e.data))}m.length>0&&(s[d]=m,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const f in s){const m=s[f];this.setAttribute(f,m.clone(t))}const a=e.morphAttributes;for(const f in a){const m=[],p=a[f];for(let v=0,_=p.length;v<_;v++)m.push(p[v].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,m=c.length;f<m;f++){const p=c[f];this.addGroup(p.start,p.count,p.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fg=new Et,Fs=new al,xc=new vr,zg=new z,yc=new z,Sc=new z,Mc=new z,Qd=new z,Ec=new z,Bg=new z,wc=new z;class zt extends tn{constructor(e=new gi,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(a&&u){Ec.set(0,0,0);for(let d=0,f=a.length;d<f;d++){const m=u[d],p=a[d];m!==0&&(Qd.fromBufferAttribute(p,e),c?Ec.addScaledVector(Qd,m):Ec.addScaledVector(Qd.sub(t),m))}t.add(Ec)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(a),Fs.copy(e.ray).recast(e.near),!(xc.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(xc,zg)===null||Fs.origin.distanceToSquared(zg)>(e.far-e.near)**2))&&(Fg.copy(a).invert(),Fs.copy(e.ray).applyMatrix4(Fg),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s;const a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,f=a.attributes.uv,m=a.attributes.uv1,p=a.attributes.normal,v=a.groups,_=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,E=v.length;M<E;M++){const S=v[M],x=c[S.materialIndex],N=Math.max(S.start,_.start),P=Math.min(u.count,Math.min(S.start+S.count,_.start+_.count));for(let A=N,V=P;A<V;A+=3){const F=u.getX(A),D=u.getX(A+1),G=u.getX(A+2);s=Tc(this,x,e,i,f,m,p,F,D,G),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let S=M,x=E;S<x;S+=3){const N=u.getX(S),P=u.getX(S+1),A=u.getX(S+2);s=Tc(this,c,e,i,f,m,p,N,P,A),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,E=v.length;M<E;M++){const S=v[M],x=c[S.materialIndex],N=Math.max(S.start,_.start),P=Math.min(d.count,Math.min(S.start+S.count,_.start+_.count));for(let A=N,V=P;A<V;A+=3){const F=A,D=A+1,G=A+2;s=Tc(this,x,e,i,f,m,p,F,D,G),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,_.start),E=Math.min(d.count,_.start+_.count);for(let S=M,x=E;S<x;S+=3){const N=S,P=S+1,A=S+2;s=Tc(this,c,e,i,f,m,p,N,P,A),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}}function mS(o,e,t,i,s,a,c,u){let d;if(e.side===Jn?d=i.intersectTriangle(c,a,s,!0,u):d=i.intersectTriangle(s,a,c,e.side===Pi,u),d===null)return null;wc.copy(u),wc.applyMatrix4(o.matrixWorld);const f=t.ray.origin.distanceTo(wc);return f<t.near||f>t.far?null:{distance:f,point:wc.clone(),object:o}}function Tc(o,e,t,i,s,a,c,u,d,f){o.getVertexPosition(u,yc),o.getVertexPosition(d,Sc),o.getVertexPosition(f,Mc);const m=mS(o,e,t,i,yc,Sc,Mc,Bg);if(m){const p=new z;sr.getBarycoord(Bg,yc,Sc,Mc,p),s&&(m.uv=sr.getInterpolatedAttribute(s,u,d,f,p,new it)),a&&(m.uv1=sr.getInterpolatedAttribute(a,u,d,f,p,new it)),c&&(m.normal=sr.getInterpolatedAttribute(c,u,d,f,p,new z),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const v={a:u,b:d,c:f,normal:new z,materialIndex:0};sr.getNormal(yc,Sc,Mc,v.normal),m.face=v,m.barycoord=p}return m}class ll extends gi{constructor(e=1,t=1,i=1,s=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:c};const u=this;s=Math.floor(s),a=Math.floor(a),c=Math.floor(c);const d=[],f=[],m=[],p=[];let v=0,_=0;M("z","y","x",-1,-1,i,t,e,c,a,0),M("z","y","x",1,-1,i,t,-e,c,a,1),M("x","z","y",1,1,e,i,t,s,c,2),M("x","z","y",1,-1,e,i,-t,s,c,3),M("x","y","z",1,-1,e,t,i,s,a,4),M("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(d),this.setAttribute("position",new Ln(f,3)),this.setAttribute("normal",new Ln(m,3)),this.setAttribute("uv",new Ln(p,2));function M(E,S,x,N,P,A,V,F,D,G,I){const C=A/D,B=V/G,he=A/2,te=V/2,ge=F/2,$=D+1,fe=G+1;let ce=0,W=0;const ue=new z;for(let oe=0;oe<fe;oe++){const O=oe*B-te;for(let ne=0;ne<$;ne++){const He=ne*C-he;ue[E]=He*N,ue[S]=O*P,ue[x]=ge,f.push(ue.x,ue.y,ue.z),ue[E]=0,ue[S]=0,ue[x]=F>0?1:-1,m.push(ue.x,ue.y,ue.z),p.push(ne/D),p.push(1-oe/G),ce+=1}}for(let oe=0;oe<G;oe++)for(let O=0;O<D;O++){const ne=v+O+$*oe,He=v+O+$*(oe+1),Q=v+(O+1)+$*(oe+1),pe=v+(O+1)+$*oe;d.push(ne,He,pe),d.push(He,Q,pe),W+=6}u.addGroup(_,W,I),_+=W,v+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ta(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const s=o[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $n(o){const e={};for(let t=0;t<o.length;t++){const i=ta(o[t]);for(const s in i)e[s]=i[s]}return e}function gS(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function xv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const vS={clone:ta,merge:$n};var _S=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends mr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_S,this.fragmentShader=xS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=gS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class yv extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=zr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new z,Vg=new it,Hg=new it;class Zn extends yv{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Vg,Hg),t.subVectors(Hg,Vg)}setViewOffset(e,t,i,s,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,f=c.fullHeight;a+=c.offsetX*s/d,t-=c.offsetY*i/f,s*=c.width/d,i*=c.height/f}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ko=-90,Oo=1;class yS extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(ko,Oo,e,t);s.layers=this.layers,this.add(s);const a=new Zn(ko,Oo,e,t);a.layers=this.layers,this.add(a);const c=new Zn(ko,Oo,e,t);c.layers=this.layers,this.add(c);const u=new Zn(ko,Oo,e,t);u.layers=this.layers,this.add(u);const d=new Zn(ko,Oo,e,t);d.layers=this.layers,this.add(d);const f=new Zn(ko,Oo,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,c,u,d]=t;for(const f of t)this.remove(f);if(e===zr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===qc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,d,f,m]=this.children,p=e.getRenderTarget(),v=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,c),e.setRenderTarget(i,2,s),e.render(t,u),e.setRenderTarget(i,3,s),e.render(t,d),e.setRenderTarget(i,4,s),e.render(t,f),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,m),e.setRenderTarget(p,v,_),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class Sv extends Pn{constructor(e,t,i,s,a,c,u,d,f,m){e=e!==void 0?e:[],t=t!==void 0?t:Ko,super(e,t,i,s,a,c,u,d,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class SS extends qs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Sv(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ll(5,5,5),a=new Wn({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:xs});a.uniforms.tEquirect.value=t;const c=new zt(s,a),u=t.minFilter;return t.minFilter===Fr&&(t.minFilter=Ri),new yS(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,s);e.setRenderTarget(a)}}const eh=new z,MS=new z,ES=new Tt;class ps{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=eh.subVectors(i,t).cross(MS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(eh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ES.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zs=new vr,bc=new z;class Af{constructor(e=new ps,t=new ps,i=new ps,s=new ps,a=new ps,c=new ps){this.planes=[e,t,i,s,a,c]}set(e,t,i,s,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(s),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zr){const i=this.planes,s=e.elements,a=s[0],c=s[1],u=s[2],d=s[3],f=s[4],m=s[5],p=s[6],v=s[7],_=s[8],M=s[9],E=s[10],S=s[11],x=s[12],N=s[13],P=s[14],A=s[15];if(i[0].setComponents(d-a,v-f,S-_,A-x).normalize(),i[1].setComponents(d+a,v+f,S+_,A+x).normalize(),i[2].setComponents(d+c,v+m,S+M,A+N).normalize(),i[3].setComponents(d-c,v-m,S-M,A-N).normalize(),i[4].setComponents(d-u,v-p,S-E,A-P).normalize(),t===zr)i[5].setComponents(d+u,v+p,S+E,A+P).normalize();else if(t===qc)i[5].setComponents(u,p,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mv(){let o=null,e=!1,t=null,i=null;function s(a,c){t(a,c),i=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function wS(o){const e=new WeakMap;function t(u,d){const f=u.array,m=u.usage,p=f.byteLength,v=o.createBuffer();o.bindBuffer(d,v),o.bufferData(d,f,m),u.onUploadCallback();let _;if(f instanceof Float32Array)_=o.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?_=o.HALF_FLOAT:_=o.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=o.SHORT;else if(f instanceof Uint32Array)_=o.UNSIGNED_INT;else if(f instanceof Int32Array)_=o.INT;else if(f instanceof Int8Array)_=o.BYTE;else if(f instanceof Uint8Array)_=o.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:p}}function i(u,d,f){const m=d.array,p=d.updateRanges;if(o.bindBuffer(f,u),p.length===0)o.bufferSubData(f,0,m);else{p.sort((_,M)=>_.start-M.start);let v=0;for(let _=1;_<p.length;_++){const M=p[v],E=p[_];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,p[v]=E)}p.length=v+1;for(let _=0,M=p.length;_<M;_++){const E=p[_];o.bufferSubData(f,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(o.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,d),f.version=u.version}}return{get:s,remove:a,update:c}}class tu extends gi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,c=t/2,u=Math.floor(i),d=Math.floor(s),f=u+1,m=d+1,p=e/u,v=t/d,_=[],M=[],E=[],S=[];for(let x=0;x<m;x++){const N=x*v-c;for(let P=0;P<f;P++){const A=P*p-a;M.push(A,-N,0),E.push(0,0,1),S.push(P/u),S.push(1-x/d)}}for(let x=0;x<d;x++)for(let N=0;N<u;N++){const P=N+f*x,A=N+f*(x+1),V=N+1+f*(x+1),F=N+1+f*x;_.push(P,A,F),_.push(A,V,F)}this.setIndex(_),this.setAttribute("position",new Ln(M,3)),this.setAttribute("normal",new Ln(E,3)),this.setAttribute("uv",new Ln(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.width,e.height,e.widthSegments,e.heightSegments)}}var TS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bS=`#ifdef USE_ALPHAHASH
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
#endif`,AS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LS=`#ifdef USE_AOMAP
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
#endif`,IS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NS=`#ifdef USE_BATCHING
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
#endif`,DS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,US=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FS=`#ifdef USE_IRIDESCENCE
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
#endif`,zS=`#ifdef USE_BUMPMAP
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
#endif`,BS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,WS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,XS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,YS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qS=`#define PI 3.141592653589793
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
} // validated`,KS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$S=`vec3 transformedNormal = objectNormal;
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
#endif`,ZS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h1=`#ifdef USE_GRADIENTMAP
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
}`,f1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,E1=`struct PhysicalMaterial {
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
}`,w1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cM=`float getShadowMask() {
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
}`,uM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,hM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,pM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_M=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`#include <common>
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
}`,LM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,NM=`#define DISTANCE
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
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
}`,OM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,zM=`uniform vec3 diffuse;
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
}`,BM=`#define LAMBERT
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
}`,VM=`#define LAMBERT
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
}`,HM=`#define MATCAP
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
}`,GM=`#define MATCAP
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
}`,WM=`#define NORMAL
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
}`,jM=`#define NORMAL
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
}`,XM=`#define PHONG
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
}`,YM=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,KM=`#define STANDARD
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
}`,$M=`#define TOON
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
}`,ZM=`#define TOON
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
}`,JM=`uniform float size;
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
}`,QM=`uniform vec3 diffuse;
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
}`,eE=`#include <common>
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
}`,tE=`uniform vec3 color;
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
}`,nE=`uniform float rotation;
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
}`,iE=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:TS,alphahash_pars_fragment:bS,alphamap_fragment:AS,alphamap_pars_fragment:CS,alphatest_fragment:RS,alphatest_pars_fragment:PS,aomap_fragment:LS,aomap_pars_fragment:IS,batching_pars_vertex:NS,batching_vertex:DS,begin_vertex:US,beginnormal_vertex:kS,bsdfs:OS,iridescence_fragment:FS,bumpmap_pars_fragment:zS,clipping_planes_fragment:BS,clipping_planes_pars_fragment:VS,clipping_planes_pars_vertex:HS,clipping_planes_vertex:GS,color_fragment:WS,color_pars_fragment:jS,color_pars_vertex:XS,color_vertex:YS,common:qS,cube_uv_reflection_fragment:KS,defaultnormal_vertex:$S,displacementmap_pars_vertex:ZS,displacementmap_vertex:JS,emissivemap_fragment:QS,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:r1,envmap_pars_fragment:s1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:v1,envmap_vertex:a1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:u1,fog_pars_fragment:d1,gradientmap_pars_fragment:h1,lightmap_pars_fragment:f1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:_1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:S1,lights_physical_fragment:M1,lights_physical_pars_fragment:E1,lights_fragment_begin:w1,lights_fragment_maps:T1,lights_fragment_end:b1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:P1,map_fragment:L1,map_pars_fragment:I1,map_particle_fragment:N1,map_particle_pars_fragment:D1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:k1,morphinstance_vertex:O1,morphcolor_vertex:F1,morphnormal_vertex:z1,morphtarget_pars_vertex:B1,morphtarget_vertex:V1,normal_fragment_begin:H1,normal_fragment_maps:G1,normal_pars_fragment:W1,normal_pars_vertex:j1,normal_vertex:X1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:q1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:Z1,opaque_fragment:J1,packing:Q1,premultiplied_alpha_fragment:eM,project_vertex:tM,dithering_fragment:nM,dithering_pars_fragment:iM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:sM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:aM,shadowmap_vertex:lM,shadowmask_pars_fragment:cM,skinbase_vertex:uM,skinning_pars_vertex:dM,skinning_vertex:hM,skinnormal_vertex:fM,specularmap_fragment:pM,specularmap_pars_fragment:mM,tonemapping_fragment:gM,tonemapping_pars_fragment:vM,transmission_fragment:_M,transmission_pars_fragment:xM,uv_pars_fragment:yM,uv_pars_vertex:SM,uv_vertex:MM,worldpos_vertex:EM,background_vert:wM,background_frag:TM,backgroundCube_vert:bM,backgroundCube_frag:AM,cube_vert:CM,cube_frag:RM,depth_vert:PM,depth_frag:LM,distanceRGBA_vert:IM,distanceRGBA_frag:NM,equirect_vert:DM,equirect_frag:UM,linedashed_vert:kM,linedashed_frag:OM,meshbasic_vert:FM,meshbasic_frag:zM,meshlambert_vert:BM,meshlambert_frag:VM,meshmatcap_vert:HM,meshmatcap_frag:GM,meshnormal_vert:WM,meshnormal_frag:jM,meshphong_vert:XM,meshphong_frag:YM,meshphysical_vert:qM,meshphysical_frag:KM,meshtoon_vert:$M,meshtoon_frag:ZM,points_vert:JM,points_frag:QM,shadow_vert:eE,shadow_frag:tE,sprite_vert:nE,sprite_frag:iE},je={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},pr={basic:{uniforms:$n([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:$n([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new xt(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:$n([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:$n([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:$n([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new xt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:$n([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:$n([je.points,je.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:$n([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:$n([je.common,je.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:$n([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:$n([je.sprite,je.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:$n([je.common,je.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:$n([je.lights,je.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};pr.physical={uniforms:$n([pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const Ac={r:0,b:0,g:0},Bs=new gr,rE=new Et;function sE(o,e,t,i,s,a,c){const u=new xt(0);let d=a===!0?0:1,f,m,p=null,v=0,_=null;function M(N){let P=N.isScene===!0?N.background:null;return P&&P.isTexture&&(P=(N.backgroundBlurriness>0?t:e).get(P)),P}function E(N){let P=!1;const A=M(N);A===null?x(u,d):A&&A.isColor&&(x(A,1),P=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?i.buffers.color.setClear(0,0,0,1,c):V==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(N,P){const A=M(P);A&&(A.isCubeTexture||A.mapping===Qc)?(m===void 0&&(m=new zt(new ll(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ta(pr.backgroundCube.uniforms),vertexShader:pr.backgroundCube.vertexShader,fragmentShader:pr.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(V,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),Bs.copy(P.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.material.uniforms.envMap.value=A,m.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(rE.makeRotationFromEuler(Bs)),m.material.toneMapped=Dt.getTransfer(A.colorSpace)!==Gt,(p!==A||v!==A.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,p=A,v=A.version,_=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new zt(new tu(2,2),new Wn({name:"BackgroundMaterial",uniforms:ta(pr.background.uniforms),vertexShader:pr.background.vertexShader,fragmentShader:pr.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.toneMapped=Dt.getTransfer(A.colorSpace)!==Gt,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||v!==A.version||_!==o.toneMapping)&&(f.material.needsUpdate=!0,p=A,v=A.version,_=o.toneMapping),f.layers.enableAll(),N.unshift(f,f.geometry,f.material,0,0,null))}function x(N,P){N.getRGB(Ac,xv(o)),i.buffers.color.setClear(Ac.r,Ac.g,Ac.b,P,c)}return{getClearColor:function(){return u},setClearColor:function(N,P=1){u.set(N),d=P,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(N){d=N,x(u,d)},render:E,addToRenderList:S}}function oE(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},s=v(null);let a=s,c=!1;function u(C,B,he,te,ge){let $=!1;const fe=p(te,he,B);a!==fe&&(a=fe,f(a.object)),$=_(C,te,he,ge),$&&M(C,te,he,ge),ge!==null&&e.update(ge,o.ELEMENT_ARRAY_BUFFER),($||c)&&(c=!1,A(C,B,he,te),ge!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ge).buffer))}function d(){return o.createVertexArray()}function f(C){return o.bindVertexArray(C)}function m(C){return o.deleteVertexArray(C)}function p(C,B,he){const te=he.wireframe===!0;let ge=i[C.id];ge===void 0&&(ge={},i[C.id]=ge);let $=ge[B.id];$===void 0&&($={},ge[B.id]=$);let fe=$[te];return fe===void 0&&(fe=v(d()),$[te]=fe),fe}function v(C){const B=[],he=[],te=[];for(let ge=0;ge<t;ge++)B[ge]=0,he[ge]=0,te[ge]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:he,attributeDivisors:te,object:C,attributes:{},index:null}}function _(C,B,he,te){const ge=a.attributes,$=B.attributes;let fe=0;const ce=he.getAttributes();for(const W in ce)if(ce[W].location>=0){const oe=ge[W];let O=$[W];if(O===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),oe===void 0||oe.attribute!==O||O&&oe.data!==O.data)return!0;fe++}return a.attributesNum!==fe||a.index!==te}function M(C,B,he,te){const ge={},$=B.attributes;let fe=0;const ce=he.getAttributes();for(const W in ce)if(ce[W].location>=0){let oe=$[W];oe===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor));const O={};O.attribute=oe,oe&&oe.data&&(O.data=oe.data),ge[W]=O,fe++}a.attributes=ge,a.attributesNum=fe,a.index=te}function E(){const C=a.newAttributes;for(let B=0,he=C.length;B<he;B++)C[B]=0}function S(C){x(C,0)}function x(C,B){const he=a.newAttributes,te=a.enabledAttributes,ge=a.attributeDivisors;he[C]=1,te[C]===0&&(o.enableVertexAttribArray(C),te[C]=1),ge[C]!==B&&(o.vertexAttribDivisor(C,B),ge[C]=B)}function N(){const C=a.newAttributes,B=a.enabledAttributes;for(let he=0,te=B.length;he<te;he++)B[he]!==C[he]&&(o.disableVertexAttribArray(he),B[he]=0)}function P(C,B,he,te,ge,$,fe){fe===!0?o.vertexAttribIPointer(C,B,he,ge,$):o.vertexAttribPointer(C,B,he,te,ge,$)}function A(C,B,he,te){E();const ge=te.attributes,$=he.getAttributes(),fe=B.defaultAttributeValues;for(const ce in $){const W=$[ce];if(W.location>=0){let ue=ge[ce];if(ue===void 0&&(ce==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),ce==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ue!==void 0){const oe=ue.normalized,O=ue.itemSize,ne=e.get(ue);if(ne===void 0)continue;const He=ne.buffer,Q=ne.type,pe=ne.bytesPerElement,we=Q===o.INT||Q===o.UNSIGNED_INT||ue.gpuType===xf;if(ue.isInterleavedBufferAttribute){const ye=ue.data,De=ye.stride,Be=ue.offset;if(ye.isInstancedInterleavedBuffer){for(let Ke=0;Ke<W.locationSize;Ke++)x(W.location+Ke,ye.meshPerAttribute);C.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ke=0;Ke<W.locationSize;Ke++)S(W.location+Ke);o.bindBuffer(o.ARRAY_BUFFER,He);for(let Ke=0;Ke<W.locationSize;Ke++)P(W.location+Ke,O/W.locationSize,Q,oe,De*pe,(Be+O/W.locationSize*Ke)*pe,we)}else{if(ue.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)x(W.location+ye,ue.meshPerAttribute);C.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ye=0;ye<W.locationSize;ye++)S(W.location+ye);o.bindBuffer(o.ARRAY_BUFFER,He);for(let ye=0;ye<W.locationSize;ye++)P(W.location+ye,O/W.locationSize,Q,oe,O*pe,O/W.locationSize*ye*pe,we)}}else if(fe!==void 0){const oe=fe[ce];if(oe!==void 0)switch(oe.length){case 2:o.vertexAttrib2fv(W.location,oe);break;case 3:o.vertexAttrib3fv(W.location,oe);break;case 4:o.vertexAttrib4fv(W.location,oe);break;default:o.vertexAttrib1fv(W.location,oe)}}}}N()}function V(){G();for(const C in i){const B=i[C];for(const he in B){const te=B[he];for(const ge in te)m(te[ge].object),delete te[ge];delete B[he]}delete i[C]}}function F(C){if(i[C.id]===void 0)return;const B=i[C.id];for(const he in B){const te=B[he];for(const ge in te)m(te[ge].object),delete te[ge];delete B[he]}delete i[C.id]}function D(C){for(const B in i){const he=i[B];if(he[C.id]===void 0)continue;const te=he[C.id];for(const ge in te)m(te[ge].object),delete te[ge];delete he[C.id]}}function G(){I(),c=!0,a!==s&&(a=s,f(a.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:G,resetDefaultState:I,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:S,disableUnusedAttributes:N}}function aE(o,e,t){let i;function s(f){i=f}function a(f,m){o.drawArrays(i,f,m),t.update(m,i,1)}function c(f,m,p){p!==0&&(o.drawArraysInstanced(i,f,m,p),t.update(m,i,p))}function u(f,m,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,m,0,p);let _=0;for(let M=0;M<p;M++)_+=m[M];t.update(_,i,1)}function d(f,m,p,v){if(p===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<f.length;M++)c(f[M],m[M],v[M]);else{_.multiDrawArraysInstancedWEBGL(i,f,0,m,0,v,0,p);let M=0;for(let E=0;E<p;E++)M+=m[E]*v[E];t.update(M,i,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function lE(o,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(D){return!(D!==Wi&&i.convert(D)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(D){const G=D===ol&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Vr&&i.convert(D)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==or&&!G)}function d(D){if(D==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const m=d(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const p=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=M>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:p,reverseDepthBuffer:v,maxTextures:_,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:N,maxVaryings:P,maxFragmentUniforms:A,vertexTextures:V,maxSamples:F}}function cE(o){const e=this;let t=null,i=0,s=!1,a=!1;const c=new ps,u=new Tt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(p,v){const _=p.length!==0||v||i!==0||s;return s=v,i=p.length,_},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,v){t=m(p,v,0)},this.setState=function(p,v,_){const M=p.clippingPlanes,E=p.clipIntersection,S=p.clipShadows,x=o.get(p);if(!s||M===null||M.length===0||a&&!S)a?m(null):f();else{const N=a?0:i,P=N*4;let A=x.clippingState||null;d.value=A,A=m(M,v,P,_);for(let V=0;V!==P;++V)A[V]=t[V];x.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=N}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(p,v,_,M){const E=p!==null?p.length:0;let S=null;if(E!==0){if(S=d.value,M!==!0||S===null){const x=_+E*4,N=v.matrixWorldInverse;u.getNormalMatrix(N),(S===null||S.length<x)&&(S=new Float32Array(x));for(let P=0,A=_;P!==E;++P,A+=4)c.copy(p[P]).applyMatrix4(N,u),c.normal.toArray(S,A),S[A+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function uE(o){let e=new WeakMap;function t(c,u){return u===Dh?c.mapping=Ko:u===Uh&&(c.mapping=$o),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===Dh||u===Uh)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const f=new SS(d.height);return f.fromEquirectangularTexture(o,c),e.set(c,f),c.addEventListener("dispose",s),t(f.texture,c.mapping)}else return null}}return c}function s(c){const u=c.target;u.removeEventListener("dispose",s);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}class Cf extends yv{constructor(e=-1,t=1,i=1,s=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,c=i+e,u=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,u-=m*this.view.offsetY,d=u-m*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vo=4,Gg=[.125,.215,.35,.446,.526,.582],js=20,th=new Cf,Wg=new xt;let nh=null,ih=0,rh=0,sh=!1;const Gs=(1+Math.sqrt(5))/2,Fo=1/Gs,jg=[new z(-Gs,Fo,0),new z(Gs,Fo,0),new z(-Fo,0,Gs),new z(Fo,0,Gs),new z(0,Gs,-Fo),new z(0,Gs,Fo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Xg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nh,ih,rh),this._renderer.xr.enabled=sh,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ko||e.mapping===$o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:ol,format:Wi,colorSpace:ei,depthBuffer:!1},s=Yg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yg(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dE(a)),this._blurMaterial=hE(a,e,t)}return s}_compileMaterial(e){const t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,th)}_sceneToCubeUV(e,t,i,s){const u=new Zn(90,1,t,i),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,v=m.toneMapping;m.getClearColor(Wg),m.toneMapping=ys,m.autoClear=!1;const _=new Ci({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),M=new zt(new ll,_);let E=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,E=!0):(_.color.copy(Wg),E=!0);for(let x=0;x<6;x++){const N=x%3;N===0?(u.up.set(0,d[x],0),u.lookAt(f[x],0,0)):N===1?(u.up.set(0,0,d[x]),u.lookAt(0,f[x],0)):(u.up.set(0,d[x],0),u.lookAt(0,0,f[x]));const P=this._cubeSize;Cc(s,N*P,x>2?P:0,P,P),m.setRenderTarget(s),E&&m.render(M,u),m.render(e,u)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=v,m.autoClear=p,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ko||e.mapping===$o;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qg());const a=s?this._cubemapMaterial:this._equirectMaterial,c=new zt(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const d=this._cubeSize;Cc(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(c,th)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=jg[(s-a-1)%jg.length];this._blur(e,a-1,a,c,u)}t.autoClear=i}_blur(e,t,i,s,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,s,"latitudinal",a),this._halfBlur(c,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,c,u){const d=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,p=new zt(this._lodPlanes[s],f),v=f.uniforms,_=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*js-1),E=a/M,S=isFinite(a)?1+Math.floor(m*E):js;S>js&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${js}`);const x=[];let N=0;for(let D=0;D<js;++D){const G=D/E,I=Math.exp(-G*G/2);x.push(I),D===0?N+=I:D<S&&(N+=2*I)}for(let D=0;D<x.length;D++)x[D]=x[D]/N;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=x,v.latitudinal.value=c==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:P}=this;v.dTheta.value=M,v.mipInt.value=P-i;const A=this._sizeLods[s],V=3*A*(s>P-Vo?s-P+Vo:0),F=4*(this._cubeSize-A);Cc(t,V,F,3*A,2*A),d.setRenderTarget(t),d.render(p,th)}}function dE(o){const e=[],t=[],i=[];let s=o;const a=o-Vo+1+Gg.length;for(let c=0;c<a;c++){const u=Math.pow(2,s);t.push(u);let d=1/u;c>o-Vo?d=Gg[c-o+Vo-1]:c===0&&(d=0),i.push(d);const f=1/(u-2),m=-f,p=1+f,v=[m,m,p,m,p,p,m,m,p,p,m,p],_=6,M=6,E=3,S=2,x=1,N=new Float32Array(E*M*_),P=new Float32Array(S*M*_),A=new Float32Array(x*M*_);for(let F=0;F<_;F++){const D=F%3*2/3-1,G=F>2?0:-1,I=[D,G,0,D+2/3,G,0,D+2/3,G+1,0,D,G,0,D+2/3,G+1,0,D,G+1,0];N.set(I,E*M*F),P.set(v,S*M*F);const C=[F,F,F,F,F,F];A.set(C,x*M*F)}const V=new gi;V.setAttribute("position",new Gn(N,E)),V.setAttribute("uv",new Gn(P,S)),V.setAttribute("faceIndex",new Gn(A,x)),e.push(V),s>Vo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yg(o,e,t){const i=new qs(o,e,t);return i.texture.mapping=Qc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cc(o,e,t,i,s){o.viewport.set(e,t,i,s),o.scissor.set(e,t,i,s)}function hE(o,e,t){const i=new Float32Array(js),s=new z(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function qg(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Kg(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Rf(){return`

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
	`}function fE(o){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const d=u.mapping,f=d===Dh||d===Uh,m=d===Ko||d===$o;if(f||m){let p=e.get(u);const v=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return t===null&&(t=new Xg(o)),p=f?t.fromEquirectangular(u,p):t.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return f&&_&&_.height>0||m&&_&&s(_)?(t===null&&(t=new Xg(o)),p=f?t.fromEquirectangular(u):t.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",a),p.texture):null}}}return u}function s(u){let d=0;const f=6;for(let m=0;m<f;m++)u[m]!==void 0&&d++;return d===f}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function pE(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&qa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mE(o,e,t,i){const s={},a=new WeakMap;function c(p){const v=p.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);for(const M in v.morphAttributes){const E=v.morphAttributes[M];for(let S=0,x=E.length;S<x;S++)e.remove(E[S])}v.removeEventListener("dispose",c),delete s[v.id];const _=a.get(v);_&&(e.remove(_),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(p,v){return s[v.id]===!0||(v.addEventListener("dispose",c),s[v.id]=!0,t.memory.geometries++),v}function d(p){const v=p.attributes;for(const M in v)e.update(v[M],o.ARRAY_BUFFER);const _=p.morphAttributes;for(const M in _){const E=_[M];for(let S=0,x=E.length;S<x;S++)e.update(E[S],o.ARRAY_BUFFER)}}function f(p){const v=[],_=p.index,M=p.attributes.position;let E=0;if(_!==null){const N=_.array;E=_.version;for(let P=0,A=N.length;P<A;P+=3){const V=N[P+0],F=N[P+1],D=N[P+2];v.push(V,F,F,D,D,V)}}else if(M!==void 0){const N=M.array;E=M.version;for(let P=0,A=N.length/3-1;P<A;P+=3){const V=P+0,F=P+1,D=P+2;v.push(V,F,F,D,D,V)}}else return;const S=new(hv(v)?_v:vv)(v,1);S.version=E;const x=a.get(p);x&&e.remove(x),a.set(p,S)}function m(p){const v=a.get(p);if(v){const _=p.index;_!==null&&v.version<_.version&&f(p)}else f(p);return a.get(p)}return{get:u,update:d,getWireframeAttribute:m}}function gE(o,e,t){let i;function s(v){i=v}let a,c;function u(v){a=v.type,c=v.bytesPerElement}function d(v,_){o.drawElements(i,_,a,v*c),t.update(_,i,1)}function f(v,_,M){M!==0&&(o.drawElementsInstanced(i,_,a,v*c,M),t.update(_,i,M))}function m(v,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,v,0,M);let S=0;for(let x=0;x<M;x++)S+=_[x];t.update(S,i,1)}function p(v,_,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<v.length;x++)f(v[x]/c,_[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(i,_,0,a,v,0,E,0,M);let x=0;for(let N=0;N<M;N++)x+=_[N]*E[N];t.update(x,i,1)}}this.setMode=s,this.setIndex=u,this.render=d,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=p}function vE(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,u){switch(t.calls++,c){case o.TRIANGLES:t.triangles+=u*(a/3);break;case o.LINES:t.lines+=u*(a/2);break;case o.LINE_STRIP:t.lines+=u*(a-1);break;case o.LINE_LOOP:t.lines+=u*a;break;case o.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _E(o,e,t){const i=new WeakMap,s=new Ft;function a(c,u,d){const f=c.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=m!==void 0?m.length:0;let v=i.get(u);if(v===void 0||v.count!==p){let C=function(){G.dispose(),i.delete(u),u.removeEventListener("dispose",C)};var _=C;v!==void 0&&v.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],N=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let A=0;M===!0&&(A=1),E===!0&&(A=2),S===!0&&(A=3);let V=u.attributes.position.count*A,F=1;V>e.maxTextureSize&&(F=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const D=new Float32Array(V*F*4*p),G=new pv(D,V,F,p);G.type=or,G.needsUpdate=!0;const I=A*4;for(let B=0;B<p;B++){const he=x[B],te=N[B],ge=P[B],$=V*F*4*B;for(let fe=0;fe<he.count;fe++){const ce=fe*I;M===!0&&(s.fromBufferAttribute(he,fe),D[$+ce+0]=s.x,D[$+ce+1]=s.y,D[$+ce+2]=s.z,D[$+ce+3]=0),E===!0&&(s.fromBufferAttribute(te,fe),D[$+ce+4]=s.x,D[$+ce+5]=s.y,D[$+ce+6]=s.z,D[$+ce+7]=0),S===!0&&(s.fromBufferAttribute(ge,fe),D[$+ce+8]=s.x,D[$+ce+9]=s.y,D[$+ce+10]=s.z,D[$+ce+11]=ge.itemSize===4?s.w:1)}}v={count:p,texture:G,size:new it(V,F)},i.set(u,v),u.addEventListener("dispose",C)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(o,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const E=u.morphTargetsRelative?1:1-M;d.getUniforms().setValue(o,"morphTargetBaseInfluence",E),d.getUniforms().setValue(o,"morphTargetInfluences",f)}d.getUniforms().setValue(o,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:a}}function xE(o,e,t,i){let s=new WeakMap;function a(d){const f=i.render.frame,m=d.geometry,p=e.get(d,m);if(s.get(p)!==f&&(e.update(p),s.set(p,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==f&&(t.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,o.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){const v=d.skeleton;s.get(v)!==f&&(v.update(),s.set(v,f))}return p}function c(){s=new WeakMap}function u(d){const f=d.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}class Ev extends Pn{constructor(e,t,i,s,a,c,u,d,f,m=jo){if(m!==jo&&m!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===jo&&(i=Ys),i===void 0&&m===Qo&&(i=Jo),super(null,s,a,c,u,d,m,i,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Qn,this.minFilter=d!==void 0?d:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wv=new Pn,$g=new Ev(1,1),Tv=new pv,bv=new sS,Av=new Sv,Zg=[],Jg=[],Qg=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function sa(o,e,t){const i=o[0];if(i<=0||i>0)return o;const s=e*t;let a=Zg[s];if(a===void 0&&(a=new Float32Array(s),Zg[s]=a),e!==0){i.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,o[c].toArray(a,u)}return a}function wn(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function Tn(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function nu(o,e){let t=Jg[e];t===void 0&&(t=new Int32Array(e),Jg[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function yE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function SE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;o.uniform2fv(this.addr,e),Tn(t,e)}}function ME(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;o.uniform3fv(this.addr,e),Tn(t,e)}}function EE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;o.uniform4fv(this.addr,e),Tn(t,e)}}function wE(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,i))return;t0.set(i),o.uniformMatrix2fv(this.addr,!1,t0),Tn(t,i)}}function TE(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,i))return;e0.set(i),o.uniformMatrix3fv(this.addr,!1,e0),Tn(t,i)}}function bE(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,i))return;Qg.set(i),o.uniformMatrix4fv(this.addr,!1,Qg),Tn(t,i)}}function AE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function CE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;o.uniform2iv(this.addr,e),Tn(t,e)}}function RE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;o.uniform3iv(this.addr,e),Tn(t,e)}}function PE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;o.uniform4iv(this.addr,e),Tn(t,e)}}function LE(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function IE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;o.uniform2uiv(this.addr,e),Tn(t,e)}}function NE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;o.uniform3uiv(this.addr,e),Tn(t,e)}}function DE(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;o.uniform4uiv(this.addr,e),Tn(t,e)}}function UE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s);let a;this.type===o.SAMPLER_2D_SHADOW?($g.compareFunction=uv,a=$g):a=wv,t.setTexture2D(e||a,s)}function kE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bv,s)}function OE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Av,s)}function FE(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tv,s)}function zE(o){switch(o){case 5126:return yE;case 35664:return SE;case 35665:return ME;case 35666:return EE;case 35674:return wE;case 35675:return TE;case 35676:return bE;case 5124:case 35670:return AE;case 35667:case 35671:return CE;case 35668:case 35672:return RE;case 35669:case 35673:return PE;case 5125:return LE;case 36294:return IE;case 36295:return NE;case 36296:return DE;case 35678:case 36198:case 36298:case 36306:case 35682:return UE;case 35679:case 36299:case 36307:return kE;case 35680:case 36300:case 36308:case 36293:return OE;case 36289:case 36303:case 36311:case 36292:return FE}}function BE(o,e){o.uniform1fv(this.addr,e)}function VE(o,e){const t=sa(e,this.size,2);o.uniform2fv(this.addr,t)}function HE(o,e){const t=sa(e,this.size,3);o.uniform3fv(this.addr,t)}function GE(o,e){const t=sa(e,this.size,4);o.uniform4fv(this.addr,t)}function WE(o,e){const t=sa(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function jE(o,e){const t=sa(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function XE(o,e){const t=sa(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function YE(o,e){o.uniform1iv(this.addr,e)}function qE(o,e){o.uniform2iv(this.addr,e)}function KE(o,e){o.uniform3iv(this.addr,e)}function $E(o,e){o.uniform4iv(this.addr,e)}function ZE(o,e){o.uniform1uiv(this.addr,e)}function JE(o,e){o.uniform2uiv(this.addr,e)}function QE(o,e){o.uniform3uiv(this.addr,e)}function ew(o,e){o.uniform4uiv(this.addr,e)}function tw(o,e,t){const i=this.cache,s=e.length,a=nu(t,s);wn(i,a)||(o.uniform1iv(this.addr,a),Tn(i,a));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||wv,a[c])}function nw(o,e,t){const i=this.cache,s=e.length,a=nu(t,s);wn(i,a)||(o.uniform1iv(this.addr,a),Tn(i,a));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||bv,a[c])}function iw(o,e,t){const i=this.cache,s=e.length,a=nu(t,s);wn(i,a)||(o.uniform1iv(this.addr,a),Tn(i,a));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||Av,a[c])}function rw(o,e,t){const i=this.cache,s=e.length,a=nu(t,s);wn(i,a)||(o.uniform1iv(this.addr,a),Tn(i,a));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||Tv,a[c])}function sw(o){switch(o){case 5126:return BE;case 35664:return VE;case 35665:return HE;case 35666:return GE;case 35674:return WE;case 35675:return jE;case 35676:return XE;case 5124:case 35670:return YE;case 35667:case 35671:return qE;case 35668:case 35672:return KE;case 35669:case 35673:return $E;case 5125:return ZE;case 36294:return JE;case 36295:return QE;case 36296:return ew;case 35678:case 36198:case 36298:case 36306:case 35682:return tw;case 35679:case 36299:case 36307:return nw;case 35680:case 36300:case 36308:case 36293:return iw;case 36289:case 36303:case 36311:case 36292:return rw}}class ow{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zE(t.type)}}class aw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sw(t.type)}}class lw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,c=s.length;a!==c;++a){const u=s[a];u.setValue(e,t[u.id],i)}}}const oh=/(\w+)(\])?(\[|\.)?/g;function n0(o,e){o.seq.push(e),o.map[e.id]=e}function cw(o,e,t){const i=o.name,s=i.length;for(oh.lastIndex=0;;){const a=oh.exec(i),c=oh.lastIndex;let u=a[1];const d=a[2]==="]",f=a[3];if(d&&(u=u|0),f===void 0||f==="["&&c+2===s){n0(t,f===void 0?new ow(u,o,e):new aw(u,o,e));break}else{let p=t.map[u];p===void 0&&(p=new lw(u),n0(t,p)),t=p}}}class Xc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),c=e.getUniformLocation(t,a.name);cw(a,c,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,c=t.length;a!==c;++a){const u=t[a],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const c=e[s];c.id in t&&i.push(c)}return i}}function i0(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const uw=37297;let dw=0;function hw(o,e){const t=o.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=s;c<a;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const r0=new Tt;function fw(o){Dt._getMatrix(r0,Dt.workingColorSpace,o);const e=`mat3( ${r0.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(o)){case eu:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function s0(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+hw(o.getShaderSource(e),c)}else return s}function pw(o,e){const t=fw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mw(o,e){let t;switch(e){case gy:t="Linear";break;case vy:t="Reinhard";break;case _y:t="Cineon";break;case $0:t="ACESFilmic";break;case yy:t="AgX";break;case Sy:t="Neutral";break;case xy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rc=new z;function gw(){Dt.getLuminanceCoefficients(Rc);const o=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function _w(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xw(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=o.getActiveAttrib(e,s),c=a.name;let u=1;a.type===o.FLOAT_MAT2&&(u=2),a.type===o.FLOAT_MAT3&&(u=3),a.type===o.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:o.getAttribLocation(e,c),locationSize:u}}return t}function Ka(o){return o!==""}function o0(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function a0(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(o){return o.replace(yw,Mw)}const Sw=new Map;function Mw(o,e){let t=At[e];if(t===void 0){const i=Sw.get(e);if(i!==void 0)t=At[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return df(t)}const Ew=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(o){return o.replace(Ew,ww)}function ww(o,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function c0(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function Tw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===q0?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Kx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===kr&&(e="SHADOWMAP_TYPE_VSM"),e}function bw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ko:case $o:e="ENVMAP_TYPE_CUBE";break;case Qc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Aw(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case $o:e="ENVMAP_MODE_REFRACTION";break}return e}function Cw(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case K0:e="ENVMAP_BLENDING_MULTIPLY";break;case py:e="ENVMAP_BLENDING_MIX";break;case my:e="ENVMAP_BLENDING_ADD";break}return e}function Rw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Pw(o,e,t,i){const s=o.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=Tw(t),f=bw(t),m=Aw(t),p=Cw(t),v=Rw(t),_=vw(t),M=_w(a),E=s.createProgram();let S,x,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ka).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ka).join(`
`),x.length>0&&(x+=`
`)):(S=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),x=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+p:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?At.tonemapping_pars_fragment:"",t.toneMapping!==ys?mw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,pw("linearToOutputTexel",t.outputColorSpace),gw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),c=df(c),c=o0(c,t),c=a0(c,t),u=df(u),u=o0(u,t),u=a0(u,t),c=l0(c),u=l0(u),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,S=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===Sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=N+S+c,A=N+x+u,V=i0(s,s.VERTEX_SHADER,P),F=i0(s,s.FRAGMENT_SHADER,A);s.attachShader(E,V),s.attachShader(E,F),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function D(B){if(o.debug.checkShaderErrors){const he=s.getProgramInfoLog(E).trim(),te=s.getShaderInfoLog(V).trim(),ge=s.getShaderInfoLog(F).trim();let $=!0,fe=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if($=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,E,V,F);else{const ce=s0(s,V,"vertex"),W=s0(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+he+`
`+ce+`
`+W)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(te===""||ge==="")&&(fe=!1);fe&&(B.diagnostics={runnable:$,programLog:he,vertexShader:{log:te,prefix:S},fragmentShader:{log:ge,prefix:x}})}s.deleteShader(V),s.deleteShader(F),G=new Xc(s,E),I=xw(s,E)}let G;this.getUniforms=function(){return G===void 0&&D(this),G};let I;this.getAttributes=function(){return I===void 0&&D(this),I};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(E,uw)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dw++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=V,this.fragmentShader=F,this}let Lw=0;class Iw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Nw(e),t.set(e,i)),i}}class Nw{constructor(e){this.id=Lw++,this.code=e,this.usedTimes=0}}function Dw(o,e,t,i,s,a,c){const u=new mv,d=new Iw,f=new Set,m=[],p=s.logarithmicDepthBuffer,v=s.vertexTextures;let _=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(I){return f.add(I),I===0?"uv":`uv${I}`}function S(I,C,B,he,te){const ge=he.fog,$=te.geometry,fe=I.isMeshStandardMaterial?he.environment:null,ce=(I.isMeshStandardMaterial?t:e).get(I.envMap||fe),W=ce&&ce.mapping===Qc?ce.image.height:null,ue=M[I.type];I.precision!==null&&(_=s.getMaxPrecision(I.precision),_!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",_,"instead."));const oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,O=oe!==void 0?oe.length:0;let ne=0;$.morphAttributes.position!==void 0&&(ne=1),$.morphAttributes.normal!==void 0&&(ne=2),$.morphAttributes.color!==void 0&&(ne=3);let He,Q,pe,we;if(ue){const bt=pr[ue];He=bt.vertexShader,Q=bt.fragmentShader}else He=I.vertexShader,Q=I.fragmentShader,d.update(I),pe=d.getVertexShaderID(I),we=d.getFragmentShaderID(I);const ye=o.getRenderTarget(),De=o.state.buffers.depth.getReversed(),Be=te.isInstancedMesh===!0,Ke=te.isBatchedMesh===!0,yt=!!I.map,lt=!!I.matcap,wt=!!ce,Y=!!I.aoMap,jt=!!I.lightMap,dt=!!I.bumpMap,Z=!!I.normalMap,me=!!I.displacementMap,ke=!!I.emissiveMap,be=!!I.metalnessMap,L=!!I.roughnessMap,b=I.anisotropy>0,J=I.clearcoat>0,ve=I.dispersion>0,Ee=I.iridescence>0,xe=I.sheen>0,Xe=I.transmission>0,U=b&&!!I.anisotropyMap,Te=J&&!!I.clearcoatMap,ze=J&&!!I.clearcoatNormalMap,Me=J&&!!I.clearcoatRoughnessMap,Pe=Ee&&!!I.iridescenceMap,qe=Ee&&!!I.iridescenceThicknessMap,Ve=xe&&!!I.sheenColorMap,Ge=xe&&!!I.sheenRoughnessMap,ft=!!I.specularMap,Se=!!I.specularColorMap,ot=!!I.specularIntensityMap,H=Xe&&!!I.transmissionMap,Le=Xe&&!!I.thicknessMap,ie=!!I.gradientMap,de=!!I.alphaMap,Ae=I.alphaTest>0,_e=!!I.alphaHash,$e=!!I.extensions;let _t=ys;I.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(_t=o.toneMapping);const Xt={shaderID:ue,shaderType:I.type,shaderName:I.name,vertexShader:He,fragmentShader:Q,defines:I.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:_,batching:Ke,batchingColor:Ke&&te._colorsTexture!==null,instancing:Be,instancingColor:Be&&te.instanceColor!==null,instancingMorph:Be&&te.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ye===null?o.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:ei,alphaToCoverage:!!I.alphaToCoverage,map:yt,matcap:lt,envMap:wt,envMapMode:wt&&ce.mapping,envMapCubeUVHeight:W,aoMap:Y,lightMap:jt,bumpMap:dt,normalMap:Z,displacementMap:v&&me,emissiveMap:ke,normalMapObjectSpace:Z&&I.normalMapType===Ay,normalMapTangentSpace:Z&&I.normalMapType===cv,metalnessMap:be,roughnessMap:L,anisotropy:b,anisotropyMap:U,clearcoat:J,clearcoatMap:Te,clearcoatNormalMap:ze,clearcoatRoughnessMap:Me,dispersion:ve,iridescence:Ee,iridescenceMap:Pe,iridescenceThicknessMap:qe,sheen:xe,sheenColorMap:Ve,sheenRoughnessMap:Ge,specularMap:ft,specularColorMap:Se,specularIntensityMap:ot,transmission:Xe,transmissionMap:H,thicknessMap:Le,gradientMap:ie,opaque:I.transparent===!1&&I.blending===Xs&&I.alphaToCoverage===!1,alphaMap:de,alphaTest:Ae,alphaHash:_e,combine:I.combine,mapUv:yt&&E(I.map.channel),aoMapUv:Y&&E(I.aoMap.channel),lightMapUv:jt&&E(I.lightMap.channel),bumpMapUv:dt&&E(I.bumpMap.channel),normalMapUv:Z&&E(I.normalMap.channel),displacementMapUv:me&&E(I.displacementMap.channel),emissiveMapUv:ke&&E(I.emissiveMap.channel),metalnessMapUv:be&&E(I.metalnessMap.channel),roughnessMapUv:L&&E(I.roughnessMap.channel),anisotropyMapUv:U&&E(I.anisotropyMap.channel),clearcoatMapUv:Te&&E(I.clearcoatMap.channel),clearcoatNormalMapUv:ze&&E(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&E(I.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&E(I.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&E(I.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&E(I.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&E(I.sheenRoughnessMap.channel),specularMapUv:ft&&E(I.specularMap.channel),specularColorMapUv:Se&&E(I.specularColorMap.channel),specularIntensityMapUv:ot&&E(I.specularIntensityMap.channel),transmissionMapUv:H&&E(I.transmissionMap.channel),thicknessMapUv:Le&&E(I.thicknessMap.channel),alphaMapUv:de&&E(I.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Z||b),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!$.attributes.uv&&(yt||de),fog:!!ge,useFog:I.fog===!0,fogExp2:!!ge&&ge.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:De,skinning:te.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ne,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:I.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:_t,decodeVideoTexture:yt&&I.map.isVideoTexture===!0&&Dt.getTransfer(I.map.colorSpace)===Gt,decodeVideoTextureEmissive:ke&&I.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(I.emissiveMap.colorSpace)===Gt,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===mi,flipSided:I.side===Jn,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:$e&&I.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&I.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Xt.vertexUv1s=f.has(1),Xt.vertexUv2s=f.has(2),Xt.vertexUv3s=f.has(3),f.clear(),Xt}function x(I){const C=[];if(I.shaderID?C.push(I.shaderID):(C.push(I.customVertexShaderID),C.push(I.customFragmentShaderID)),I.defines!==void 0)for(const B in I.defines)C.push(B),C.push(I.defines[B]);return I.isRawShaderMaterial===!1&&(N(C,I),P(C,I),C.push(o.outputColorSpace)),C.push(I.customProgramCacheKey),C.join()}function N(I,C){I.push(C.precision),I.push(C.outputColorSpace),I.push(C.envMapMode),I.push(C.envMapCubeUVHeight),I.push(C.mapUv),I.push(C.alphaMapUv),I.push(C.lightMapUv),I.push(C.aoMapUv),I.push(C.bumpMapUv),I.push(C.normalMapUv),I.push(C.displacementMapUv),I.push(C.emissiveMapUv),I.push(C.metalnessMapUv),I.push(C.roughnessMapUv),I.push(C.anisotropyMapUv),I.push(C.clearcoatMapUv),I.push(C.clearcoatNormalMapUv),I.push(C.clearcoatRoughnessMapUv),I.push(C.iridescenceMapUv),I.push(C.iridescenceThicknessMapUv),I.push(C.sheenColorMapUv),I.push(C.sheenRoughnessMapUv),I.push(C.specularMapUv),I.push(C.specularColorMapUv),I.push(C.specularIntensityMapUv),I.push(C.transmissionMapUv),I.push(C.thicknessMapUv),I.push(C.combine),I.push(C.fogExp2),I.push(C.sizeAttenuation),I.push(C.morphTargetsCount),I.push(C.morphAttributeCount),I.push(C.numDirLights),I.push(C.numPointLights),I.push(C.numSpotLights),I.push(C.numSpotLightMaps),I.push(C.numHemiLights),I.push(C.numRectAreaLights),I.push(C.numDirLightShadows),I.push(C.numPointLightShadows),I.push(C.numSpotLightShadows),I.push(C.numSpotLightShadowsWithMaps),I.push(C.numLightProbes),I.push(C.shadowMapType),I.push(C.toneMapping),I.push(C.numClippingPlanes),I.push(C.numClipIntersection),I.push(C.depthPacking)}function P(I,C){u.disableAll(),C.supportsVertexTextures&&u.enable(0),C.instancing&&u.enable(1),C.instancingColor&&u.enable(2),C.instancingMorph&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),C.dispersion&&u.enable(20),C.batchingColor&&u.enable(21),I.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reverseDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),I.push(u.mask)}function A(I){const C=M[I.type];let B;if(C){const he=pr[C];B=vS.clone(he.uniforms)}else B=I.uniforms;return B}function V(I,C){let B;for(let he=0,te=m.length;he<te;he++){const ge=m[he];if(ge.cacheKey===C){B=ge,++B.usedTimes;break}}return B===void 0&&(B=new Pw(o,C,I,a),m.push(B)),B}function F(I){if(--I.usedTimes===0){const C=m.indexOf(I);m[C]=m[m.length-1],m.pop(),I.destroy()}}function D(I){d.remove(I)}function G(){d.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:A,acquireProgram:V,releaseProgram:F,releaseShaderCache:D,programs:m,dispose:G}}function Uw(){let o=new WeakMap;function e(c){return o.has(c)}function t(c){let u=o.get(c);return u===void 0&&(u={},o.set(c,u)),u}function i(c){o.delete(c)}function s(c,u,d){o.get(c)[u]=d}function a(){o=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function kw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function u0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function d0(){const o=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function c(p,v,_,M,E,S){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:v,material:_,groupOrder:M,renderOrder:p.renderOrder,z:E,group:S},o[e]=x):(x.id=p.id,x.object=p,x.geometry=v,x.material=_,x.groupOrder=M,x.renderOrder=p.renderOrder,x.z=E,x.group=S),e++,x}function u(p,v,_,M,E,S){const x=c(p,v,_,M,E,S);_.transmission>0?i.push(x):_.transparent===!0?s.push(x):t.push(x)}function d(p,v,_,M,E,S){const x=c(p,v,_,M,E,S);_.transmission>0?i.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function f(p,v){t.length>1&&t.sort(p||kw),i.length>1&&i.sort(v||u0),s.length>1&&s.sort(v||u0)}function m(){for(let p=e,v=o.length;p<v;p++){const _=o[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:u,unshift:d,finish:m,sort:f}}function Ow(){let o=new WeakMap;function e(i,s){const a=o.get(i);let c;return a===void 0?(c=new d0,o.set(i,[c])):s>=a.length?(c=new d0,a.push(c)):c=a[s],c}function t(){o=new WeakMap}return{get:e,dispose:t}}function Fw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new xt};break;case"SpotLight":t={position:new z,direction:new z,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new z,halfWidth:new z,halfHeight:new z};break}return o[e.id]=t,t}}}function zw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Bw=0;function Vw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Hw(o){const e=new Fw,t=zw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new z);const s=new z,a=new Et,c=new Et;function u(f){let m=0,p=0,v=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let _=0,M=0,E=0,S=0,x=0,N=0,P=0,A=0,V=0,F=0,D=0;f.sort(Vw);for(let I=0,C=f.length;I<C;I++){const B=f[I],he=B.color,te=B.intensity,ge=B.distance,$=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=he.r*te,p+=he.g*te,v+=he.b*te;else if(B.isLightProbe){for(let fe=0;fe<9;fe++)i.probe[fe].addScaledVector(B.sh.coefficients[fe],te);D++}else if(B.isDirectionalLight){const fe=e.get(B);if(fe.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ce=B.shadow,W=t.get(B);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,i.directionalShadow[_]=W,i.directionalShadowMap[_]=$,i.directionalShadowMatrix[_]=B.shadow.matrix,N++}i.directional[_]=fe,_++}else if(B.isSpotLight){const fe=e.get(B);fe.position.setFromMatrixPosition(B.matrixWorld),fe.color.copy(he).multiplyScalar(te),fe.distance=ge,fe.coneCos=Math.cos(B.angle),fe.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),fe.decay=B.decay,i.spot[E]=fe;const ce=B.shadow;if(B.map&&(i.spotLightMap[V]=B.map,V++,ce.updateMatrices(B),B.castShadow&&F++),i.spotLightMatrix[E]=ce.matrix,B.castShadow){const W=t.get(B);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,i.spotShadow[E]=W,i.spotShadowMap[E]=$,A++}E++}else if(B.isRectAreaLight){const fe=e.get(B);fe.color.copy(he).multiplyScalar(te),fe.halfWidth.set(B.width*.5,0,0),fe.halfHeight.set(0,B.height*.5,0),i.rectArea[S]=fe,S++}else if(B.isPointLight){const fe=e.get(B);if(fe.color.copy(B.color).multiplyScalar(B.intensity),fe.distance=B.distance,fe.decay=B.decay,B.castShadow){const ce=B.shadow,W=t.get(B);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,W.shadowCameraNear=ce.camera.near,W.shadowCameraFar=ce.camera.far,i.pointShadow[M]=W,i.pointShadowMap[M]=$,i.pointShadowMatrix[M]=B.shadow.matrix,P++}i.point[M]=fe,M++}else if(B.isHemisphereLight){const fe=e.get(B);fe.skyColor.copy(B.color).multiplyScalar(te),fe.groundColor.copy(B.groundColor).multiplyScalar(te),i.hemi[x]=fe,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=je.LTC_FLOAT_1,i.rectAreaLTC2=je.LTC_FLOAT_2):(i.rectAreaLTC1=je.LTC_HALF_1,i.rectAreaLTC2=je.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=p,i.ambient[2]=v;const G=i.hash;(G.directionalLength!==_||G.pointLength!==M||G.spotLength!==E||G.rectAreaLength!==S||G.hemiLength!==x||G.numDirectionalShadows!==N||G.numPointShadows!==P||G.numSpotShadows!==A||G.numSpotMaps!==V||G.numLightProbes!==D)&&(i.directional.length=_,i.spot.length=E,i.rectArea.length=S,i.point.length=M,i.hemi.length=x,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=N,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=A+V-F,i.spotLightMap.length=V,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=D,G.directionalLength=_,G.pointLength=M,G.spotLength=E,G.rectAreaLength=S,G.hemiLength=x,G.numDirectionalShadows=N,G.numPointShadows=P,G.numSpotShadows=A,G.numSpotMaps=V,G.numLightProbes=D,i.version=Bw++)}function d(f,m){let p=0,v=0,_=0,M=0,E=0;const S=m.matrixWorldInverse;for(let x=0,N=f.length;x<N;x++){const P=f[x];if(P.isDirectionalLight){const A=i.directional[p];A.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(S),p++}else if(P.isSpotLight){const A=i.spot[_];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(S),A.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(S),_++}else if(P.isRectAreaLight){const A=i.rectArea[M];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(S),c.identity(),a.copy(P.matrixWorld),a.premultiply(S),c.extractRotation(a),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),A.halfWidth.applyMatrix4(c),A.halfHeight.applyMatrix4(c),M++}else if(P.isPointLight){const A=i.point[v];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(S),v++}else if(P.isHemisphereLight){const A=i.hemi[E];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(S),E++}}}return{setup:u,setupView:d,state:i}}function h0(o){const e=new Hw(o),t=[],i=[];function s(m){f.camera=m,t.length=0,i.length=0}function a(m){t.push(m)}function c(m){i.push(m)}function u(){e.setup(t)}function d(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function Gw(o){let e=new WeakMap;function t(s,a=0){const c=e.get(s);let u;return c===void 0?(u=new h0(o),e.set(s,[u])):a>=c.length?(u=new h0(o),c.push(u)):u=c[a],u}function i(){e=new WeakMap}return{get:t,dispose:i}}class Ww extends mr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ty,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jw extends mr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yw=`uniform sampler2D shadow_pass;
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
}`;function qw(o,e,t){let i=new Af;const s=new it,a=new it,c=new Ft,u=new Ww({depthPacking:by}),d=new jw,f={},m=t.maxTextureSize,p={[Pi]:Jn,[Jn]:Pi,[mi]:mi},v=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Xw,fragmentShader:Yw}),_=v.clone();_.defines.HORIZONTAL_PASS=1;const M=new gi;M.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new zt(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q0;let x=this.type;this.render=function(F,D,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const I=o.getRenderTarget(),C=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),he=o.state;he.setBlending(xs),he.buffers.color.setClear(1,1,1,1),he.buffers.depth.setTest(!0),he.setScissorTest(!1);const te=x!==kr&&this.type===kr,ge=x===kr&&this.type!==kr;for(let $=0,fe=F.length;$<fe;$++){const ce=F[$],W=ce.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ue=W.getFrameExtents();if(s.multiply(ue),a.copy(W.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(a.x=Math.floor(m/ue.x),s.x=a.x*ue.x,W.mapSize.x=a.x),s.y>m&&(a.y=Math.floor(m/ue.y),s.y=a.y*ue.y,W.mapSize.y=a.y)),W.map===null||te===!0||ge===!0){const O=this.type!==kr?{minFilter:Qn,magFilter:Qn}:{};W.map!==null&&W.map.dispose(),W.map=new qs(s.x,s.y,O),W.map.texture.name=ce.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const oe=W.getViewportCount();for(let O=0;O<oe;O++){const ne=W.getViewport(O);c.set(a.x*ne.x,a.y*ne.y,a.x*ne.z,a.y*ne.w),he.viewport(c),W.updateMatrices(ce,O),i=W.getFrustum(),A(D,G,W.camera,ce,this.type)}W.isPointLightShadow!==!0&&this.type===kr&&N(W,G),W.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(I,C,B)};function N(F,D){const G=e.update(E);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new qs(s.x,s.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(D,null,G,v,E,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(D,null,G,_,E,null)}function P(F,D,G,I){let C=null;const B=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)C=B;else if(C=G.isPointLight===!0?d:u,o.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const he=C.uuid,te=D.uuid;let ge=f[he];ge===void 0&&(ge={},f[he]=ge);let $=ge[te];$===void 0&&($=C.clone(),ge[te]=$,D.addEventListener("dispose",V)),C=$}if(C.visible=D.visible,C.wireframe=D.wireframe,I===kr?C.side=D.shadowSide!==null?D.shadowSide:D.side:C.side=D.shadowSide!==null?D.shadowSide:p[D.side],C.alphaMap=D.alphaMap,C.alphaTest=D.alphaTest,C.map=D.map,C.clipShadows=D.clipShadows,C.clippingPlanes=D.clippingPlanes,C.clipIntersection=D.clipIntersection,C.displacementMap=D.displacementMap,C.displacementScale=D.displacementScale,C.displacementBias=D.displacementBias,C.wireframeLinewidth=D.wireframeLinewidth,C.linewidth=D.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const he=o.properties.get(C);he.light=G}return C}function A(F,D,G,I,C){if(F.visible===!1)return;if(F.layers.test(D.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===kr)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);const te=e.update(F),ge=F.material;if(Array.isArray(ge)){const $=te.groups;for(let fe=0,ce=$.length;fe<ce;fe++){const W=$[fe],ue=ge[W.materialIndex];if(ue&&ue.visible){const oe=P(F,ue,I,C);F.onBeforeShadow(o,F,D,G,te,oe,W),o.renderBufferDirect(G,null,te,oe,F,W),F.onAfterShadow(o,F,D,G,te,oe,W)}}}else if(ge.visible){const $=P(F,ge,I,C);F.onBeforeShadow(o,F,D,G,te,$,null),o.renderBufferDirect(G,null,te,$,F,null),F.onAfterShadow(o,F,D,G,te,$,null)}}const he=F.children;for(let te=0,ge=he.length;te<ge;te++)A(he[te],D,G,I,C)}function V(F){F.target.removeEventListener("dispose",V);for(const G in f){const I=f[G],C=F.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}const Kw={[Ah]:Ch,[Rh]:Ih,[Ph]:Nh,[qo]:Lh,[Ch]:Ah,[Ih]:Rh,[Nh]:Ph,[Lh]:qo};function $w(o,e){function t(){let H=!1;const Le=new Ft;let ie=null;const de=new Ft(0,0,0,0);return{setMask:function(Ae){ie!==Ae&&!H&&(o.colorMask(Ae,Ae,Ae,Ae),ie=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,_e,$e,_t,Xt){Xt===!0&&(Ae*=_t,_e*=_t,$e*=_t),Le.set(Ae,_e,$e,_t),de.equals(Le)===!1&&(o.clearColor(Ae,_e,$e,_t),de.copy(Le))},reset:function(){H=!1,ie=null,de.set(-1,0,0,0)}}}function i(){let H=!1,Le=!1,ie=null,de=null,Ae=null;return{setReversed:function(_e){if(Le!==_e){const $e=e.get("EXT_clip_control");Le?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const _t=Ae;Ae=null,this.setClear(_t)}Le=_e},getReversed:function(){return Le},setTest:function(_e){_e?ye(o.DEPTH_TEST):De(o.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!H&&(o.depthMask(_e),ie=_e)},setFunc:function(_e){if(Le&&(_e=Kw[_e]),de!==_e){switch(_e){case Ah:o.depthFunc(o.NEVER);break;case Ch:o.depthFunc(o.ALWAYS);break;case Rh:o.depthFunc(o.LESS);break;case qo:o.depthFunc(o.LEQUAL);break;case Ph:o.depthFunc(o.EQUAL);break;case Lh:o.depthFunc(o.GEQUAL);break;case Ih:o.depthFunc(o.GREATER);break;case Nh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}de=_e}},setLocked:function(_e){H=_e},setClear:function(_e){Ae!==_e&&(Le&&(_e=1-_e),o.clearDepth(_e),Ae=_e)},reset:function(){H=!1,ie=null,de=null,Ae=null,Le=!1}}}function s(){let H=!1,Le=null,ie=null,de=null,Ae=null,_e=null,$e=null,_t=null,Xt=null;return{setTest:function(bt){H||(bt?ye(o.STENCIL_TEST):De(o.STENCIL_TEST))},setMask:function(bt){Le!==bt&&!H&&(o.stencilMask(bt),Le=bt)},setFunc:function(bt,$t,on){(ie!==bt||de!==$t||Ae!==on)&&(o.stencilFunc(bt,$t,on),ie=bt,de=$t,Ae=on)},setOp:function(bt,$t,on){(_e!==bt||$e!==$t||_t!==on)&&(o.stencilOp(bt,$t,on),_e=bt,$e=$t,_t=on)},setLocked:function(bt){H=bt},setClear:function(bt){Xt!==bt&&(o.clearStencil(bt),Xt=bt)},reset:function(){H=!1,Le=null,ie=null,de=null,Ae=null,_e=null,$e=null,_t=null,Xt=null}}}const a=new t,c=new i,u=new s,d=new WeakMap,f=new WeakMap;let m={},p={},v=new WeakMap,_=[],M=null,E=!1,S=null,x=null,N=null,P=null,A=null,V=null,F=null,D=new xt(0,0,0),G=0,I=!1,C=null,B=null,he=null,te=null,ge=null;const $=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let fe=!1,ce=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(W)[1]),fe=ce>=1):W.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),fe=ce>=2);let ue=null,oe={};const O=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),He=new Ft().fromArray(O),Q=new Ft().fromArray(ne);function pe(H,Le,ie,de){const Ae=new Uint8Array(4),_e=o.createTexture();o.bindTexture(H,_e),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $e=0;$e<ie;$e++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Le,0,o.RGBA,1,1,de,0,o.RGBA,o.UNSIGNED_BYTE,Ae):o.texImage2D(Le+$e,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ae);return _e}const we={};we[o.TEXTURE_2D]=pe(o.TEXTURE_2D,o.TEXTURE_2D,1),we[o.TEXTURE_CUBE_MAP]=pe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[o.TEXTURE_2D_ARRAY]=pe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),we[o.TEXTURE_3D]=pe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ye(o.DEPTH_TEST),c.setFunc(qo),dt(!1),Z(fg),ye(o.CULL_FACE),Y(xs);function ye(H){m[H]!==!0&&(o.enable(H),m[H]=!0)}function De(H){m[H]!==!1&&(o.disable(H),m[H]=!1)}function Be(H,Le){return p[H]!==Le?(o.bindFramebuffer(H,Le),p[H]=Le,H===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Le),H===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Le),!0):!1}function Ke(H,Le){let ie=_,de=!1;if(H){ie=v.get(Le),ie===void 0&&(ie=[],v.set(Le,ie));const Ae=H.textures;if(ie.length!==Ae.length||ie[0]!==o.COLOR_ATTACHMENT0){for(let _e=0,$e=Ae.length;_e<$e;_e++)ie[_e]=o.COLOR_ATTACHMENT0+_e;ie.length=Ae.length,de=!0}}else ie[0]!==o.BACK&&(ie[0]=o.BACK,de=!0);de&&o.drawBuffers(ie)}function yt(H){return M!==H?(o.useProgram(H),M=H,!0):!1}const lt={[Ws]:o.FUNC_ADD,[Zx]:o.FUNC_SUBTRACT,[Jx]:o.FUNC_REVERSE_SUBTRACT};lt[Qx]=o.MIN,lt[ey]=o.MAX;const wt={[ty]:o.ZERO,[ny]:o.ONE,[iy]:o.SRC_COLOR,[Th]:o.SRC_ALPHA,[cy]:o.SRC_ALPHA_SATURATE,[ay]:o.DST_COLOR,[sy]:o.DST_ALPHA,[ry]:o.ONE_MINUS_SRC_COLOR,[bh]:o.ONE_MINUS_SRC_ALPHA,[ly]:o.ONE_MINUS_DST_COLOR,[oy]:o.ONE_MINUS_DST_ALPHA,[uy]:o.CONSTANT_COLOR,[dy]:o.ONE_MINUS_CONSTANT_COLOR,[hy]:o.CONSTANT_ALPHA,[fy]:o.ONE_MINUS_CONSTANT_ALPHA};function Y(H,Le,ie,de,Ae,_e,$e,_t,Xt,bt){if(H===xs){E===!0&&(De(o.BLEND),E=!1);return}if(E===!1&&(ye(o.BLEND),E=!0),H!==$x){if(H!==S||bt!==I){if((x!==Ws||A!==Ws)&&(o.blendEquation(o.FUNC_ADD),x=Ws,A=Ws),bt)switch(H){case Xs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case wh:o.blendFunc(o.ONE,o.ONE);break;case pg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case mg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Xs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case wh:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case pg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case mg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}N=null,P=null,V=null,F=null,D.set(0,0,0),G=0,S=H,I=bt}return}Ae=Ae||Le,_e=_e||ie,$e=$e||de,(Le!==x||Ae!==A)&&(o.blendEquationSeparate(lt[Le],lt[Ae]),x=Le,A=Ae),(ie!==N||de!==P||_e!==V||$e!==F)&&(o.blendFuncSeparate(wt[ie],wt[de],wt[_e],wt[$e]),N=ie,P=de,V=_e,F=$e),(_t.equals(D)===!1||Xt!==G)&&(o.blendColor(_t.r,_t.g,_t.b,Xt),D.copy(_t),G=Xt),S=H,I=!1}function jt(H,Le){H.side===mi?De(o.CULL_FACE):ye(o.CULL_FACE);let ie=H.side===Jn;Le&&(ie=!ie),dt(ie),H.blending===Xs&&H.transparent===!1?Y(xs):Y(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);const de=H.stencilWrite;u.setTest(de),de&&(u.setMask(H.stencilWriteMask),u.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),u.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ke(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ye(o.SAMPLE_ALPHA_TO_COVERAGE):De(o.SAMPLE_ALPHA_TO_COVERAGE)}function dt(H){C!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),C=H)}function Z(H){H!==Yx?(ye(o.CULL_FACE),H!==B&&(H===fg?o.cullFace(o.BACK):H===qx?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):De(o.CULL_FACE),B=H}function me(H){H!==he&&(fe&&o.lineWidth(H),he=H)}function ke(H,Le,ie){H?(ye(o.POLYGON_OFFSET_FILL),(te!==Le||ge!==ie)&&(o.polygonOffset(Le,ie),te=Le,ge=ie)):De(o.POLYGON_OFFSET_FILL)}function be(H){H?ye(o.SCISSOR_TEST):De(o.SCISSOR_TEST)}function L(H){H===void 0&&(H=o.TEXTURE0+$-1),ue!==H&&(o.activeTexture(H),ue=H)}function b(H,Le,ie){ie===void 0&&(ue===null?ie=o.TEXTURE0+$-1:ie=ue);let de=oe[ie];de===void 0&&(de={type:void 0,texture:void 0},oe[ie]=de),(de.type!==H||de.texture!==Le)&&(ue!==ie&&(o.activeTexture(ie),ue=ie),o.bindTexture(H,Le||we[H]),de.type=H,de.texture=Le)}function J(){const H=oe[ue];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ve(){try{o.compressedTexImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{o.compressedTexImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{o.texSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{o.texSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function U(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{o.texStorage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{o.texStorage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{o.texImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{o.texImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(H){He.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),He.copy(H))}function Ge(H){Q.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function ft(H,Le){let ie=f.get(Le);ie===void 0&&(ie=new WeakMap,f.set(Le,ie));let de=ie.get(H);de===void 0&&(de=o.getUniformBlockIndex(Le,H.name),ie.set(H,de))}function Se(H,Le){const de=f.get(Le).get(H);d.get(Le)!==de&&(o.uniformBlockBinding(Le,de,H.__bindingPointIndex),d.set(Le,de))}function ot(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),m={},ue=null,oe={},p={},v=new WeakMap,_=[],M=null,E=!1,S=null,x=null,N=null,P=null,A=null,V=null,F=null,D=new xt(0,0,0),G=0,I=!1,C=null,B=null,he=null,te=null,ge=null,He.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:ye,disable:De,bindFramebuffer:Be,drawBuffers:Ke,useProgram:yt,setBlending:Y,setMaterial:jt,setFlipSided:dt,setCullFace:Z,setLineWidth:me,setPolygonOffset:ke,setScissorTest:be,activeTexture:L,bindTexture:b,unbindTexture:J,compressedTexImage2D:ve,compressedTexImage3D:Ee,texImage2D:Pe,texImage3D:qe,updateUBOMapping:ft,uniformBlockBinding:Se,texStorage2D:ze,texStorage3D:Me,texSubImage2D:xe,texSubImage3D:Xe,compressedTexSubImage2D:U,compressedTexSubImage3D:Te,scissor:Ve,viewport:Ge,reset:ot}}function f0(o,e,t,i){const s=Zw(i);switch(t){case nv:return o*e;case rv:return o*e;case sv:return o*e*2;case Mf:return o*e/s.components*s.byteLength;case Ef:return o*e/s.components*s.byteLength;case ov:return o*e*2/s.components*s.byteLength;case wf:return o*e*2/s.components*s.byteLength;case iv:return o*e*3/s.components*s.byteLength;case Wi:return o*e*4/s.components*s.byteLength;case Tf:return o*e*4/s.components*s.byteLength;case Vc:case Hc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Oh:case zh:return Math.max(o,16)*Math.max(e,8)/4;case kh:case Fh:return Math.max(o,8)*Math.max(e,8)/2;case Bh:case Vh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case jh:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case ef:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case tf:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case nf:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case jc:case rf:case sf:return Math.ceil(o/4)*Math.ceil(e/4)*16;case av:case of:return Math.ceil(o/4)*Math.ceil(e/4)*8;case af:case lf:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zw(o){switch(o){case Vr:case Q0:return{byteLength:1,components:1};case tl:case ev:case ol:return{byteLength:2,components:1};case yf:case Sf:return{byteLength:2,components:4};case Ys:case xf:case or:return{byteLength:4,components:1};case tv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function Jw(o,e,t,i,s,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new it,m=new WeakMap;let p;const v=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,b){return _?new OffscreenCanvas(L,b):rl("canvas")}function E(L,b,J){let ve=1;const Ee=be(L);if((Ee.width>J||Ee.height>J)&&(ve=J/Math.max(Ee.width,Ee.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const xe=Math.floor(ve*Ee.width),Xe=Math.floor(ve*Ee.height);p===void 0&&(p=M(xe,Xe));const U=b?M(xe,Xe):p;return U.width=xe,U.height=Xe,U.getContext("2d").drawImage(L,0,0,xe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+xe+"x"+Xe+")."),U}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){o.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(L,b,J,ve,Ee=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe=b;if(b===o.RED&&(J===o.FLOAT&&(xe=o.R32F),J===o.HALF_FLOAT&&(xe=o.R16F),J===o.UNSIGNED_BYTE&&(xe=o.R8)),b===o.RED_INTEGER&&(J===o.UNSIGNED_BYTE&&(xe=o.R8UI),J===o.UNSIGNED_SHORT&&(xe=o.R16UI),J===o.UNSIGNED_INT&&(xe=o.R32UI),J===o.BYTE&&(xe=o.R8I),J===o.SHORT&&(xe=o.R16I),J===o.INT&&(xe=o.R32I)),b===o.RG&&(J===o.FLOAT&&(xe=o.RG32F),J===o.HALF_FLOAT&&(xe=o.RG16F),J===o.UNSIGNED_BYTE&&(xe=o.RG8)),b===o.RG_INTEGER&&(J===o.UNSIGNED_BYTE&&(xe=o.RG8UI),J===o.UNSIGNED_SHORT&&(xe=o.RG16UI),J===o.UNSIGNED_INT&&(xe=o.RG32UI),J===o.BYTE&&(xe=o.RG8I),J===o.SHORT&&(xe=o.RG16I),J===o.INT&&(xe=o.RG32I)),b===o.RGB_INTEGER&&(J===o.UNSIGNED_BYTE&&(xe=o.RGB8UI),J===o.UNSIGNED_SHORT&&(xe=o.RGB16UI),J===o.UNSIGNED_INT&&(xe=o.RGB32UI),J===o.BYTE&&(xe=o.RGB8I),J===o.SHORT&&(xe=o.RGB16I),J===o.INT&&(xe=o.RGB32I)),b===o.RGBA_INTEGER&&(J===o.UNSIGNED_BYTE&&(xe=o.RGBA8UI),J===o.UNSIGNED_SHORT&&(xe=o.RGBA16UI),J===o.UNSIGNED_INT&&(xe=o.RGBA32UI),J===o.BYTE&&(xe=o.RGBA8I),J===o.SHORT&&(xe=o.RGBA16I),J===o.INT&&(xe=o.RGBA32I)),b===o.RGB&&J===o.UNSIGNED_INT_5_9_9_9_REV&&(xe=o.RGB9_E5),b===o.RGBA){const Xe=Ee?eu:Dt.getTransfer(ve);J===o.FLOAT&&(xe=o.RGBA32F),J===o.HALF_FLOAT&&(xe=o.RGBA16F),J===o.UNSIGNED_BYTE&&(xe=Xe===Gt?o.SRGB8_ALPHA8:o.RGBA8),J===o.UNSIGNED_SHORT_4_4_4_4&&(xe=o.RGBA4),J===o.UNSIGNED_SHORT_5_5_5_1&&(xe=o.RGB5_A1)}return(xe===o.R16F||xe===o.R32F||xe===o.RG16F||xe===o.RG32F||xe===o.RGBA16F||xe===o.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function A(L,b){let J;return L?b===null||b===Ys||b===Jo?J=o.DEPTH24_STENCIL8:b===or?J=o.DEPTH32F_STENCIL8:b===tl&&(J=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ys||b===Jo?J=o.DEPTH_COMPONENT24:b===or?J=o.DEPTH_COMPONENT32F:b===tl&&(J=o.DEPTH_COMPONENT16),J}function V(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qn&&L.minFilter!==Ri?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function F(L){const b=L.target;b.removeEventListener("dispose",F),G(b),b.isVideoTexture&&m.delete(b)}function D(L){const b=L.target;b.removeEventListener("dispose",D),C(b)}function G(L){const b=i.get(L);if(b.__webglInit===void 0)return;const J=L.source,ve=v.get(J);if(ve){const Ee=ve[b.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&I(L),Object.keys(ve).length===0&&v.delete(J)}i.remove(L)}function I(L){const b=i.get(L);o.deleteTexture(b.__webglTexture);const J=L.source,ve=v.get(J);delete ve[b.__cacheKey],c.memory.textures--}function C(L){const b=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(b.__webglFramebuffer[ve]))for(let Ee=0;Ee<b.__webglFramebuffer[ve].length;Ee++)o.deleteFramebuffer(b.__webglFramebuffer[ve][Ee]);else o.deleteFramebuffer(b.__webglFramebuffer[ve]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[ve])}else{if(Array.isArray(b.__webglFramebuffer))for(let ve=0;ve<b.__webglFramebuffer.length;ve++)o.deleteFramebuffer(b.__webglFramebuffer[ve]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ve=0;ve<b.__webglColorRenderbuffer.length;ve++)b.__webglColorRenderbuffer[ve]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[ve]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=L.textures;for(let ve=0,Ee=J.length;ve<Ee;ve++){const xe=i.get(J[ve]);xe.__webglTexture&&(o.deleteTexture(xe.__webglTexture),c.memory.textures--),i.remove(J[ve])}i.remove(L)}let B=0;function he(){B=0}function te(){const L=B;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function ge(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function $(L,b){const J=i.get(L);if(L.isVideoTexture&&me(L),L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){const ve=L.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(J,L,b);return}}t.bindTexture(o.TEXTURE_2D,J.__webglTexture,o.TEXTURE0+b)}function fe(L,b){const J=i.get(L);if(L.version>0&&J.__version!==L.version){Q(J,L,b);return}t.bindTexture(o.TEXTURE_2D_ARRAY,J.__webglTexture,o.TEXTURE0+b)}function ce(L,b){const J=i.get(L);if(L.version>0&&J.__version!==L.version){Q(J,L,b);return}t.bindTexture(o.TEXTURE_3D,J.__webglTexture,o.TEXTURE0+b)}function W(L,b){const J=i.get(L);if(L.version>0&&J.__version!==L.version){pe(J,L,b);return}t.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture,o.TEXTURE0+b)}const ue={[Zo]:o.REPEAT,[vs]:o.CLAMP_TO_EDGE,[Yc]:o.MIRRORED_REPEAT},oe={[Qn]:o.NEAREST,[J0]:o.NEAREST_MIPMAP_NEAREST,[Ya]:o.NEAREST_MIPMAP_LINEAR,[Ri]:o.LINEAR,[Bc]:o.LINEAR_MIPMAP_NEAREST,[Fr]:o.LINEAR_MIPMAP_LINEAR},O={[Cy]:o.NEVER,[Dy]:o.ALWAYS,[Ry]:o.LESS,[uv]:o.LEQUAL,[Py]:o.EQUAL,[Ny]:o.GEQUAL,[Ly]:o.GREATER,[Iy]:o.NOTEQUAL};function ne(L,b){if(b.type===or&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ri||b.magFilter===Bc||b.magFilter===Ya||b.magFilter===Fr||b.minFilter===Ri||b.minFilter===Bc||b.minFilter===Ya||b.minFilter===Fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,ue[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ue[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ue[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,oe[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,O[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qn||b.minFilter!==Ya&&b.minFilter!==Fr||b.type===or&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(L,b){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",F));const ve=b.source;let Ee=v.get(ve);Ee===void 0&&(Ee={},v.set(ve,Ee));const xe=ge(b);if(xe!==L.__cacheKey){Ee[xe]===void 0&&(Ee[xe]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,J=!0),Ee[xe].usedTimes++;const Xe=Ee[L.__cacheKey];Xe!==void 0&&(Ee[L.__cacheKey].usedTimes--,Xe.usedTimes===0&&I(b)),L.__cacheKey=xe,L.__webglTexture=Ee[xe].texture}return J}function Q(L,b,J){let ve=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=o.TEXTURE_3D);const Ee=He(L,b),xe=b.source;t.bindTexture(ve,L.__webglTexture,o.TEXTURE0+J);const Xe=i.get(xe);if(xe.version!==Xe.__version||Ee===!0){t.activeTexture(o.TEXTURE0+J);const U=Dt.getPrimaries(Dt.workingColorSpace),Te=b.colorSpace===gs?null:Dt.getPrimaries(b.colorSpace),ze=b.colorSpace===gs||U===Te?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Me=E(b.image,!1,s.maxTextureSize);Me=ke(b,Me);const Pe=a.convert(b.format,b.colorSpace),qe=a.convert(b.type);let Ve=P(b.internalFormat,Pe,qe,b.colorSpace,b.isVideoTexture);ne(ve,b);let Ge;const ft=b.mipmaps,Se=b.isVideoTexture!==!0,ot=Xe.__version===void 0||Ee===!0,H=xe.dataReady,Le=V(b,Me);if(b.isDepthTexture)Ve=A(b.format===Qo,b.type),ot&&(Se?t.texStorage2D(o.TEXTURE_2D,1,Ve,Me.width,Me.height):t.texImage2D(o.TEXTURE_2D,0,Ve,Me.width,Me.height,0,Pe,qe,null));else if(b.isDataTexture)if(ft.length>0){Se&&ot&&t.texStorage2D(o.TEXTURE_2D,Le,Ve,ft[0].width,ft[0].height);for(let ie=0,de=ft.length;ie<de;ie++)Ge=ft[ie],Se?H&&t.texSubImage2D(o.TEXTURE_2D,ie,0,0,Ge.width,Ge.height,Pe,qe,Ge.data):t.texImage2D(o.TEXTURE_2D,ie,Ve,Ge.width,Ge.height,0,Pe,qe,Ge.data);b.generateMipmaps=!1}else Se?(ot&&t.texStorage2D(o.TEXTURE_2D,Le,Ve,Me.width,Me.height),H&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Me.width,Me.height,Pe,qe,Me.data)):t.texImage2D(o.TEXTURE_2D,0,Ve,Me.width,Me.height,0,Pe,qe,Me.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&ot&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Le,Ve,ft[0].width,ft[0].height,Me.depth);for(let ie=0,de=ft.length;ie<de;ie++)if(Ge=ft[ie],b.format!==Wi)if(Pe!==null)if(Se){if(H)if(b.layerUpdates.size>0){const Ae=f0(Ge.width,Ge.height,b.format,b.type);for(const _e of b.layerUpdates){const $e=Ge.data.subarray(_e*Ae/Ge.data.BYTES_PER_ELEMENT,(_e+1)*Ae/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ie,0,0,_e,Ge.width,Ge.height,1,Pe,$e)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ie,0,0,0,Ge.width,Ge.height,Me.depth,Pe,Ge.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ie,Ve,Ge.width,Ge.height,Me.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?H&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,ie,0,0,0,Ge.width,Ge.height,Me.depth,Pe,qe,Ge.data):t.texImage3D(o.TEXTURE_2D_ARRAY,ie,Ve,Ge.width,Ge.height,Me.depth,0,Pe,qe,Ge.data)}else{Se&&ot&&t.texStorage2D(o.TEXTURE_2D,Le,Ve,ft[0].width,ft[0].height);for(let ie=0,de=ft.length;ie<de;ie++)Ge=ft[ie],b.format!==Wi?Pe!==null?Se?H&&t.compressedTexSubImage2D(o.TEXTURE_2D,ie,0,0,Ge.width,Ge.height,Pe,Ge.data):t.compressedTexImage2D(o.TEXTURE_2D,ie,Ve,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?H&&t.texSubImage2D(o.TEXTURE_2D,ie,0,0,Ge.width,Ge.height,Pe,qe,Ge.data):t.texImage2D(o.TEXTURE_2D,ie,Ve,Ge.width,Ge.height,0,Pe,qe,Ge.data)}else if(b.isDataArrayTexture)if(Se){if(ot&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Le,Ve,Me.width,Me.height,Me.depth),H)if(b.layerUpdates.size>0){const ie=f0(Me.width,Me.height,b.format,b.type);for(const de of b.layerUpdates){const Ae=Me.data.subarray(de*ie/Me.data.BYTES_PER_ELEMENT,(de+1)*ie/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,de,Me.width,Me.height,1,Pe,qe,Ae)}b.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Pe,qe,Me.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,Ve,Me.width,Me.height,Me.depth,0,Pe,qe,Me.data);else if(b.isData3DTexture)Se?(ot&&t.texStorage3D(o.TEXTURE_3D,Le,Ve,Me.width,Me.height,Me.depth),H&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Pe,qe,Me.data)):t.texImage3D(o.TEXTURE_3D,0,Ve,Me.width,Me.height,Me.depth,0,Pe,qe,Me.data);else if(b.isFramebufferTexture){if(ot)if(Se)t.texStorage2D(o.TEXTURE_2D,Le,Ve,Me.width,Me.height);else{let ie=Me.width,de=Me.height;for(let Ae=0;Ae<Le;Ae++)t.texImage2D(o.TEXTURE_2D,Ae,Ve,ie,de,0,Pe,qe,null),ie>>=1,de>>=1}}else if(ft.length>0){if(Se&&ot){const ie=be(ft[0]);t.texStorage2D(o.TEXTURE_2D,Le,Ve,ie.width,ie.height)}for(let ie=0,de=ft.length;ie<de;ie++)Ge=ft[ie],Se?H&&t.texSubImage2D(o.TEXTURE_2D,ie,0,0,Pe,qe,Ge):t.texImage2D(o.TEXTURE_2D,ie,Ve,Pe,qe,Ge);b.generateMipmaps=!1}else if(Se){if(ot){const ie=be(Me);t.texStorage2D(o.TEXTURE_2D,Le,Ve,ie.width,ie.height)}H&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,qe,Me)}else t.texImage2D(o.TEXTURE_2D,0,Ve,Pe,qe,Me);S(b)&&x(ve),Xe.__version=xe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function pe(L,b,J){if(b.image.length!==6)return;const ve=He(L,b),Ee=b.source;t.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+J);const xe=i.get(Ee);if(Ee.version!==xe.__version||ve===!0){t.activeTexture(o.TEXTURE0+J);const Xe=Dt.getPrimaries(Dt.workingColorSpace),U=b.colorSpace===gs?null:Dt.getPrimaries(b.colorSpace),Te=b.colorSpace===gs||Xe===U?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const ze=b.isCompressedTexture||b.image[0].isCompressedTexture,Me=b.image[0]&&b.image[0].isDataTexture,Pe=[];for(let de=0;de<6;de++)!ze&&!Me?Pe[de]=E(b.image[de],!0,s.maxCubemapSize):Pe[de]=Me?b.image[de].image:b.image[de],Pe[de]=ke(b,Pe[de]);const qe=Pe[0],Ve=a.convert(b.format,b.colorSpace),Ge=a.convert(b.type),ft=P(b.internalFormat,Ve,Ge,b.colorSpace),Se=b.isVideoTexture!==!0,ot=xe.__version===void 0||ve===!0,H=Ee.dataReady;let Le=V(b,qe);ne(o.TEXTURE_CUBE_MAP,b);let ie;if(ze){Se&&ot&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Le,ft,qe.width,qe.height);for(let de=0;de<6;de++){ie=Pe[de].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){const _e=ie[Ae];b.format!==Wi?Ve!==null?Se?H&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,0,0,_e.width,_e.height,Ve,_e.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,ft,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,0,0,_e.width,_e.height,Ve,Ge,_e.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,ft,_e.width,_e.height,0,Ve,Ge,_e.data)}}}else{if(ie=b.mipmaps,Se&&ot){ie.length>0&&Le++;const de=be(Pe[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Le,ft,de.width,de.height)}for(let de=0;de<6;de++)if(Me){Se?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Pe[de].width,Pe[de].height,Ve,Ge,Pe[de].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ft,Pe[de].width,Pe[de].height,0,Ve,Ge,Pe[de].data);for(let Ae=0;Ae<ie.length;Ae++){const $e=ie[Ae].image[de].image;Se?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,0,0,$e.width,$e.height,Ve,Ge,$e.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,ft,$e.width,$e.height,0,Ve,Ge,$e.data)}}else{Se?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ve,Ge,Pe[de]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ft,Ve,Ge,Pe[de]);for(let Ae=0;Ae<ie.length;Ae++){const _e=ie[Ae];Se?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,0,0,Ve,Ge,_e.image[de]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,ft,Ve,Ge,_e.image[de])}}}S(b)&&x(o.TEXTURE_CUBE_MAP),xe.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function we(L,b,J,ve,Ee,xe){const Xe=a.convert(J.format,J.colorSpace),U=a.convert(J.type),Te=P(J.internalFormat,Xe,U,J.colorSpace),ze=i.get(b),Me=i.get(J);if(Me.__renderTarget=b,!ze.__hasExternalTextures){const Pe=Math.max(1,b.width>>xe),qe=Math.max(1,b.height>>xe);Ee===o.TEXTURE_3D||Ee===o.TEXTURE_2D_ARRAY?t.texImage3D(Ee,xe,Te,Pe,qe,b.depth,0,Xe,U,null):t.texImage2D(Ee,xe,Te,Pe,qe,0,Xe,U,null)}t.bindFramebuffer(o.FRAMEBUFFER,L),Z(b)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ve,Ee,Me.__webglTexture,0,dt(b)):(Ee===o.TEXTURE_2D||Ee>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ve,Ee,Me.__webglTexture,xe),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ye(L,b,J){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer){const ve=b.depthTexture,Ee=ve&&ve.isDepthTexture?ve.type:null,xe=A(b.stencilBuffer,Ee),Xe=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,U=dt(b);Z(b)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,U,xe,b.width,b.height):J?o.renderbufferStorageMultisample(o.RENDERBUFFER,U,xe,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,xe,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xe,o.RENDERBUFFER,L)}else{const ve=b.textures;for(let Ee=0;Ee<ve.length;Ee++){const xe=ve[Ee],Xe=a.convert(xe.format,xe.colorSpace),U=a.convert(xe.type),Te=P(xe.internalFormat,Xe,U,xe.colorSpace),ze=dt(b);J&&Z(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ze,Te,b.width,b.height):Z(b)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ze,Te,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Te,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function De(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=i.get(b.depthTexture);ve.__renderTarget=b,(!ve.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);const Ee=ve.__webglTexture,xe=dt(b);if(b.depthTexture.format===jo)Z(b)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Ee,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Ee,0);else if(b.depthTexture.format===Qo)Z(b)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Ee,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Be(L){const b=i.get(L),J=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const ve=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){const Ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",Ee)};ve.addEventListener("dispose",Ee),b.__depthDisposeCallback=Ee}b.__boundDepthTexture=ve}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,L)}else if(J){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=o.createRenderbuffer(),ye(b.__webglDepthbuffer[ve],L,!1);else{const Ee=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[ve];o.bindRenderbuffer(o.RENDERBUFFER,xe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ee,o.RENDERBUFFER,xe)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ye(b.__webglDepthbuffer,L,!1);else{const ve=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ee),o.framebufferRenderbuffer(o.FRAMEBUFFER,ve,o.RENDERBUFFER,Ee)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Ke(L,b,J){const ve=i.get(L);b!==void 0&&we(ve.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),J!==void 0&&Be(L)}function yt(L){const b=L.texture,J=i.get(L),ve=i.get(b);L.addEventListener("dispose",D);const Ee=L.textures,xe=L.isWebGLCubeRenderTarget===!0,Xe=Ee.length>1;if(Xe||(ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture()),ve.__version=b.version,c.memory.textures++),xe){J.__webglFramebuffer=[];for(let U=0;U<6;U++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[U]=[];for(let Te=0;Te<b.mipmaps.length;Te++)J.__webglFramebuffer[U][Te]=o.createFramebuffer()}else J.__webglFramebuffer[U]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let U=0;U<b.mipmaps.length;U++)J.__webglFramebuffer[U]=o.createFramebuffer()}else J.__webglFramebuffer=o.createFramebuffer();if(Xe)for(let U=0,Te=Ee.length;U<Te;U++){const ze=i.get(Ee[U]);ze.__webglTexture===void 0&&(ze.__webglTexture=o.createTexture(),c.memory.textures++)}if(L.samples>0&&Z(L)===!1){J.__webglMultisampledFramebuffer=o.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let U=0;U<Ee.length;U++){const Te=Ee[U];J.__webglColorRenderbuffer[U]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,J.__webglColorRenderbuffer[U]);const ze=a.convert(Te.format,Te.colorSpace),Me=a.convert(Te.type),Pe=P(Te.internalFormat,ze,Me,Te.colorSpace,L.isXRRenderTarget===!0),qe=dt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,qe,Pe,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+U,o.RENDERBUFFER,J.__webglColorRenderbuffer[U])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=o.createRenderbuffer(),ye(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(xe){t.bindTexture(o.TEXTURE_CUBE_MAP,ve.__webglTexture),ne(o.TEXTURE_CUBE_MAP,b);for(let U=0;U<6;U++)if(b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)we(J.__webglFramebuffer[U][Te],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te);else we(J.__webglFramebuffer[U],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);S(b)&&x(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let U=0,Te=Ee.length;U<Te;U++){const ze=Ee[U],Me=i.get(ze);t.bindTexture(o.TEXTURE_2D,Me.__webglTexture),ne(o.TEXTURE_2D,ze),we(J.__webglFramebuffer,L,ze,o.COLOR_ATTACHMENT0+U,o.TEXTURE_2D,0),S(ze)&&x(o.TEXTURE_2D)}t.unbindTexture()}else{let U=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(U,ve.__webglTexture),ne(U,b),b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)we(J.__webglFramebuffer[Te],L,b,o.COLOR_ATTACHMENT0,U,Te);else we(J.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,U,0);S(b)&&x(U),t.unbindTexture()}L.depthBuffer&&Be(L)}function lt(L){const b=L.textures;for(let J=0,ve=b.length;J<ve;J++){const Ee=b[J];if(S(Ee)){const xe=N(L),Xe=i.get(Ee).__webglTexture;t.bindTexture(xe,Xe),x(xe),t.unbindTexture()}}}const wt=[],Y=[];function jt(L){if(L.samples>0){if(Z(L)===!1){const b=L.textures,J=L.width,ve=L.height;let Ee=o.COLOR_BUFFER_BIT;const xe=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xe=i.get(L),U=b.length>1;if(U)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Te,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Te,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Ee|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Ee|=o.STENCIL_BUFFER_BIT)),U){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xe.__webglColorRenderbuffer[Te]);const ze=i.get(b[Te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ze,0)}o.blitFramebuffer(0,0,J,ve,0,0,J,ve,Ee,o.NEAREST),d===!0&&(wt.length=0,Y.length=0,wt.push(o.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(wt.push(xe),Y.push(xe),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Y)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),U)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Te,o.RENDERBUFFER,Xe.__webglColorRenderbuffer[Te]);const ze=i.get(b[Te]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Te,o.TEXTURE_2D,ze,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&d){const b=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function dt(L){return Math.min(s.maxSamples,L.samples)}function Z(L){const b=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function me(L){const b=c.render.frame;m.get(L)!==b&&(m.set(L,b),L.update())}function ke(L,b){const J=L.colorSpace,ve=L.format,Ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==ei&&J!==gs&&(Dt.getTransfer(J)===Gt?(ve!==Wi||Ee!==Vr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(f.width=L.naturalWidth||L.width,f.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(f.width=L.displayWidth,f.height=L.displayHeight):(f.width=L.width,f.height=L.height),f}this.allocateTextureUnit=te,this.resetTextureUnits=he,this.setTexture2D=$,this.setTexture2DArray=fe,this.setTexture3D=ce,this.setTextureCube=W,this.rebindTextures=Ke,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Z}function Qw(o,e){function t(i,s=gs){let a;const c=Dt.getTransfer(s);if(i===Vr)return o.UNSIGNED_BYTE;if(i===yf)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Sf)return o.UNSIGNED_SHORT_5_5_5_1;if(i===tv)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Q0)return o.BYTE;if(i===ev)return o.SHORT;if(i===tl)return o.UNSIGNED_SHORT;if(i===xf)return o.INT;if(i===Ys)return o.UNSIGNED_INT;if(i===or)return o.FLOAT;if(i===ol)return o.HALF_FLOAT;if(i===nv)return o.ALPHA;if(i===iv)return o.RGB;if(i===Wi)return o.RGBA;if(i===rv)return o.LUMINANCE;if(i===sv)return o.LUMINANCE_ALPHA;if(i===jo)return o.DEPTH_COMPONENT;if(i===Qo)return o.DEPTH_STENCIL;if(i===Mf)return o.RED;if(i===Ef)return o.RED_INTEGER;if(i===ov)return o.RG;if(i===wf)return o.RG_INTEGER;if(i===Tf)return o.RGBA_INTEGER;if(i===Vc||i===Hc||i===Gc||i===Wc)if(c===Gt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Vc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Vc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Oh||i===Fh||i===zh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===kh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bh||i===Vh||i===Hh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Bh||i===Vh)return c===Gt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Hh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===jh||i===Xh||i===Yh||i===qh||i===Kh||i===$h||i===Zh||i===Jh||i===Qh||i===ef||i===tf||i===nf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Gh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$h)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ef)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tf)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nf)return c===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===rf||i===sf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===jc)return c===Gt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===av||i===of||i===af||i===lf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===jc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===of)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===af)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jo?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}class eT extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Mn extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tT={type:"move"};class ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,c=null;const u=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,i),x=this._getHandJoint(f,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const m=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],v=m.position.distanceTo(p.position),_=.02,M=.005;f.inputState.pinching&&v>_+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=_-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return u!==null&&(u.visible=s!==null),d!==null&&(d.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const nT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iT=`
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

}`;class rT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Pn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wn({vertexShader:nT,fragmentShader:iT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new tu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sT extends Ks{constructor(e,t){super();const i=this;let s=null,a=1,c=null,u="local-floor",d=1,f=null,m=null,p=null,v=null,_=null,M=null;const E=new rT,S=t.getContextAttributes();let x=null,N=null;const P=[],A=[],V=new it;let F=null;const D=new Zn;D.viewport=new Ft;const G=new Zn;G.viewport=new Ft;const I=[D,G],C=new eT;let B=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let pe=P[Q];return pe===void 0&&(pe=new ah,P[Q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Q){let pe=P[Q];return pe===void 0&&(pe=new ah,P[Q]=pe),pe.getGripSpace()},this.getHand=function(Q){let pe=P[Q];return pe===void 0&&(pe=new ah,P[Q]=pe),pe.getHandSpace()};function te(Q){const pe=A.indexOf(Q.inputSource);if(pe===-1)return;const we=P[pe];we!==void 0&&(we.update(Q.inputSource,Q.frame,f||c),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ge(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ge),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<P.length;Q++){const pe=A[Q];pe!==null&&(A[Q]=null,P[Q].disconnect(pe))}B=null,he=null,E.reset(),e.setRenderTarget(x),_=null,v=null,p=null,s=null,N=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(V.width,V.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){u=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(Q){f=Q},this.getBaseLayer=function(){return v!==null?v:_},this.getBinding=function(){return p},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ge),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(V),s.renderState.layers===void 0){const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),N=new qs(_.framebufferWidth,_.framebufferHeight,{format:Wi,type:Vr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let pe=null,we=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?Qo:jo,we=S.stencil?Jo:Ys);const De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};p=new XRWebGLBinding(s,t),v=p.createProjectionLayer(De),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),N=new qs(v.textureWidth,v.textureHeight,{format:Wi,type:Vr,depthTexture:new Ev(v.textureWidth,v.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await s.requestReferenceSpace(u),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function $(Q){for(let pe=0;pe<Q.removed.length;pe++){const we=Q.removed[pe],ye=A.indexOf(we);ye>=0&&(A[ye]=null,P[ye].disconnect(we))}for(let pe=0;pe<Q.added.length;pe++){const we=Q.added[pe];let ye=A.indexOf(we);if(ye===-1){for(let Be=0;Be<P.length;Be++)if(Be>=A.length){A.push(we),ye=Be;break}else if(A[Be]===null){A[Be]=we,ye=Be;break}if(ye===-1)break}const De=P[ye];De&&De.connect(we)}}const fe=new z,ce=new z;function W(Q,pe,we){fe.setFromMatrixPosition(pe.matrixWorld),ce.setFromMatrixPosition(we.matrixWorld);const ye=fe.distanceTo(ce),De=pe.projectionMatrix.elements,Be=we.projectionMatrix.elements,Ke=De[14]/(De[10]-1),yt=De[14]/(De[10]+1),lt=(De[9]+1)/De[5],wt=(De[9]-1)/De[5],Y=(De[8]-1)/De[0],jt=(Be[8]+1)/Be[0],dt=Ke*Y,Z=Ke*jt,me=ye/(-Y+jt),ke=me*-Y;if(pe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ke),Q.translateZ(me),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),De[10]===-1)Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const be=Ke+me,L=yt+me,b=dt-ke,J=Z+(ye-ke),ve=lt*yt/L*be,Ee=wt*yt/L*be;Q.projectionMatrix.makePerspective(b,J,ve,Ee,be,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,pe){pe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(pe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let pe=Q.near,we=Q.far;E.texture!==null&&(E.depthNear>0&&(pe=E.depthNear),E.depthFar>0&&(we=E.depthFar)),C.near=G.near=D.near=pe,C.far=G.far=D.far=we,(B!==C.near||he!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,he=C.far),D.layers.mask=Q.layers.mask|2,G.layers.mask=Q.layers.mask|4,C.layers.mask=D.layers.mask|G.layers.mask;const ye=Q.parent,De=C.cameras;ue(C,ye);for(let Be=0;Be<De.length;Be++)ue(De[Be],ye);De.length===2?W(C,D,G):C.projectionMatrix.copy(D.projectionMatrix),oe(Q,C,ye)};function oe(Q,pe,we){we===null?Q.matrix.copy(pe.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(pe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ea*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&_===null))return d},this.setFoveation=function(Q){d=Q,v!==null&&(v.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let O=null;function ne(Q,pe){if(m=pe.getViewerPose(f||c),M=pe,m!==null){const we=m.views;_!==null&&(e.setRenderTargetFramebuffer(N,_.framebuffer),e.setRenderTarget(N));let ye=!1;we.length!==C.cameras.length&&(C.cameras.length=0,ye=!0);for(let Be=0;Be<we.length;Be++){const Ke=we[Be];let yt=null;if(_!==null)yt=_.getViewport(Ke);else{const wt=p.getViewSubImage(v,Ke);yt=wt.viewport,Be===0&&(e.setRenderTargetTextures(N,wt.colorTexture,v.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(N))}let lt=I[Be];lt===void 0&&(lt=new Zn,lt.layers.enable(Be),lt.viewport=new Ft,I[Be]=lt),lt.matrix.fromArray(Ke.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ke.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(yt.x,yt.y,yt.width,yt.height),Be===0&&(C.matrix.copy(lt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ye===!0&&C.cameras.push(lt)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){const Be=p.getDepthInformation(we[0]);Be&&Be.isValid&&Be.texture&&E.init(e,Be,s.renderState)}}for(let we=0;we<P.length;we++){const ye=A[we],De=P[we];ye!==null&&De!==void 0&&De.update(ye,pe,f||c)}O&&O(Q,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),M=null}const He=new Mv;He.setAnimationLoop(ne),this.setAnimationLoop=function(Q){O=Q},this.dispose=function(){}}}const Vs=new gr,oT=new Et;function aT(o,e){function t(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function i(S,x){x.color.getRGB(S.fogColor.value,xv(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function s(S,x,N,P,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(S,x):x.isMeshToonMaterial?(a(S,x),p(S,x)):x.isMeshPhongMaterial?(a(S,x),m(S,x)):x.isMeshStandardMaterial?(a(S,x),v(S,x),x.isMeshPhysicalMaterial&&_(S,x,A)):x.isMeshMatcapMaterial?(a(S,x),M(S,x)):x.isMeshDepthMaterial?a(S,x):x.isMeshDistanceMaterial?(a(S,x),E(S,x)):x.isMeshNormalMaterial?a(S,x):x.isLineBasicMaterial?(c(S,x),x.isLineDashedMaterial&&u(S,x)):x.isPointsMaterial?d(S,x,N,P):x.isSpriteMaterial?f(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,t(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Jn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,t(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Jn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,t(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,t(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const N=e.get(x),P=N.envMap,A=N.envMapRotation;P&&(S.envMap.value=P,Vs.copy(A),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),S.envMapRotation.value.setFromMatrix4(oT.makeRotationFromEuler(Vs)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,S.aoMapTransform))}function c(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform))}function u(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function d(S,x,N,P){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*N,S.scale.value=P*.5,x.map&&(S.map.value=x.map,t(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function m(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function p(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function v(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function _(S,x,N){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=N.texture,S.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const N=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(N.matrixWorld),S.nearDistance.value=N.shadow.camera.near,S.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lT(o,e,t,i){let s={},a={},c=[];const u=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function d(N,P){const A=P.program;i.uniformBlockBinding(N,A)}function f(N,P){let A=s[N.id];A===void 0&&(M(N),A=m(N),s[N.id]=A,N.addEventListener("dispose",S));const V=P.program;i.updateUBOMapping(N,V);const F=e.render.frame;a[N.id]!==F&&(v(N),a[N.id]=F)}function m(N){const P=p();N.__bindingPointIndex=P;const A=o.createBuffer(),V=N.__size,F=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,V,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,A),A}function p(){for(let N=0;N<u;N++)if(c.indexOf(N)===-1)return c.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(N){const P=s[N.id],A=N.uniforms,V=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let F=0,D=A.length;F<D;F++){const G=Array.isArray(A[F])?A[F]:[A[F]];for(let I=0,C=G.length;I<C;I++){const B=G[I];if(_(B,F,I,V)===!0){const he=B.__offset,te=Array.isArray(B.value)?B.value:[B.value];let ge=0;for(let $=0;$<te.length;$++){const fe=te[$],ce=E(fe);typeof fe=="number"||typeof fe=="boolean"?(B.__data[0]=fe,o.bufferSubData(o.UNIFORM_BUFFER,he+ge,B.__data)):fe.isMatrix3?(B.__data[0]=fe.elements[0],B.__data[1]=fe.elements[1],B.__data[2]=fe.elements[2],B.__data[3]=0,B.__data[4]=fe.elements[3],B.__data[5]=fe.elements[4],B.__data[6]=fe.elements[5],B.__data[7]=0,B.__data[8]=fe.elements[6],B.__data[9]=fe.elements[7],B.__data[10]=fe.elements[8],B.__data[11]=0):(fe.toArray(B.__data,ge),ge+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,he,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(N,P,A,V){const F=N.value,D=P+"_"+A;if(V[D]===void 0)return typeof F=="number"||typeof F=="boolean"?V[D]=F:V[D]=F.clone(),!0;{const G=V[D];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return V[D]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function M(N){const P=N.uniforms;let A=0;const V=16;for(let D=0,G=P.length;D<G;D++){const I=Array.isArray(P[D])?P[D]:[P[D]];for(let C=0,B=I.length;C<B;C++){const he=I[C],te=Array.isArray(he.value)?he.value:[he.value];for(let ge=0,$=te.length;ge<$;ge++){const fe=te[ge],ce=E(fe),W=A%V,ue=W%ce.boundary,oe=W+ue;A+=ue,oe!==0&&V-oe<ce.storage&&(A+=V-oe),he.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),he.__offset=A,A+=ce.storage}}}const F=A%V;return F>0&&(A+=V-F),N.__size=A,N.__cache={},this}function E(N){const P={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(P.boundary=4,P.storage=4):N.isVector2?(P.boundary=8,P.storage=8):N.isVector3||N.isColor?(P.boundary=16,P.storage=12):N.isVector4?(P.boundary=16,P.storage=16):N.isMatrix3?(P.boundary=48,P.storage=48):N.isMatrix4?(P.boundary=64,P.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),P}function S(N){const P=N.target;P.removeEventListener("dispose",S);const A=c.indexOf(P.__bindingPointIndex);c.splice(A,1),o.deleteBuffer(s[P.id]),delete s[P.id],delete a[P.id]}function x(){for(const N in s)o.deleteBuffer(s[N]);c=[],s={},a={}}return{bind:d,update:f,dispose:x}}class cT{constructor(e={}){const{canvas:t=Zy(),context:i=null,depth:s=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const N=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kn,this.toneMapping=ys,this.toneMappingExposure=1;const A=this;let V=!1,F=0,D=0,G=null,I=-1,C=null;const B=new Ft,he=new Ft;let te=null;const ge=new xt(0);let $=0,fe=t.width,ce=t.height,W=1,ue=null,oe=null;const O=new Ft(0,0,fe,ce),ne=new Ft(0,0,fe,ce);let He=!1;const Q=new Af;let pe=!1,we=!1;const ye=new Et,De=new Et,Be=new z,Ke=new Ft,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function wt(){return G===null?W:1}let Y=i;function jt(R,q){return t.getContext(R,q)}try{const R={alpha:!0,depth:s,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_f}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Y===null){const q="webgl2";if(Y=jt(q,R),Y===null)throw jt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let dt,Z,me,ke,be,L,b,J,ve,Ee,xe,Xe,U,Te,ze,Me,Pe,qe,Ve,Ge,ft,Se,ot,H;function Le(){dt=new pE(Y),dt.init(),Se=new Qw(Y,dt),Z=new lE(Y,dt,e,Se),me=new $w(Y,dt),Z.reverseDepthBuffer&&v&&me.buffers.depth.setReversed(!0),ke=new vE(Y),be=new Uw,L=new Jw(Y,dt,me,be,Z,Se,ke),b=new uE(A),J=new fE(A),ve=new wS(Y),ot=new oE(Y,ve),Ee=new mE(Y,ve,ke,ot),xe=new xE(Y,Ee,ve,ke),Ve=new _E(Y,Z,L),Me=new cE(be),Xe=new Dw(A,b,J,dt,Z,ot,Me),U=new aT(A,be),Te=new Ow,ze=new Gw(dt),qe=new sE(A,b,J,me,xe,_,d),Pe=new qw(A,xe,Z),H=new lT(Y,ke,Z,me),Ge=new aE(Y,dt,ke),ft=new gE(Y,dt,ke),ke.programs=Xe.programs,A.capabilities=Z,A.extensions=dt,A.properties=be,A.renderLists=Te,A.shadowMap=Pe,A.state=me,A.info=ke}Le();const ie=new sT(A,Y);this.xr=ie,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const R=dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(fe,ce,!1))},this.getSize=function(R){return R.set(fe,ce)},this.setSize=function(R,q,se=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}fe=R,ce=q,t.width=Math.floor(R*W),t.height=Math.floor(q*W),se===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(fe*W,ce*W).floor()},this.setDrawingBufferSize=function(R,q,se){fe=R,ce=q,W=se,t.width=Math.floor(R*se),t.height=Math.floor(q*se),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(O)},this.setViewport=function(R,q,se,ae){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,q,se,ae),me.viewport(B.copy(O).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,q,se,ae){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,q,se,ae),me.scissor(he.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(R){me.setScissorTest(He=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(R=!0,q=!0,se=!0){let ae=0;if(R){let K=!1;if(G!==null){const Oe=G.texture.format;K=Oe===Tf||Oe===wf||Oe===Ef}if(K){const Oe=G.texture.type,Ue=Oe===Vr||Oe===Ys||Oe===tl||Oe===Jo||Oe===yf||Oe===Sf,Je=qe.getClearColor(),tt=qe.getClearAlpha(),pt=Je.r,ht=Je.g,Qe=Je.b;Ue?(M[0]=pt,M[1]=ht,M[2]=Qe,M[3]=tt,Y.clearBufferuiv(Y.COLOR,0,M)):(E[0]=pt,E[1]=ht,E[2]=Qe,E[3]=tt,Y.clearBufferiv(Y.COLOR,0,E))}else ae|=Y.COLOR_BUFFER_BIT}q&&(ae|=Y.DEPTH_BUFFER_BIT),se&&(ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Te.dispose(),ze.dispose(),be.dispose(),b.dispose(),J.dispose(),xe.dispose(),ot.dispose(),H.dispose(),Xe.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",vi),ie.removeEventListener("sessionend",Li),_i.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const R=ke.autoReset,q=Pe.enabled,se=Pe.autoUpdate,ae=Pe.needsUpdate,K=Pe.type;Le(),ke.autoReset=R,Pe.enabled=q,Pe.autoUpdate=se,Pe.needsUpdate=ae,Pe.type=K}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){const q=R.target;q.removeEventListener("dispose",$e),_t(q)}function _t(R){Xt(R),be.remove(R)}function Xt(R){const q=be.get(R).programs;q!==void 0&&(q.forEach(function(se){Xe.releaseProgram(se)}),R.isShaderMaterial&&Xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,se,ae,K,Oe){q===null&&(q=yt);const Ue=K.isMesh&&K.matrixWorld.determinant()<0,Je=$s(R,q,se,ae,K);me.setMaterial(ae,Ue);let tt=se.index,pt=1;if(ae.wireframe===!0){if(tt=Ee.getWireframeAttribute(se),tt===void 0)return;pt=2}const ht=se.drawRange,Qe=se.attributes.position;let Ct=ht.start*pt,Pt=(ht.start+ht.count)*pt;Oe!==null&&(Ct=Math.max(Ct,Oe.start*pt),Pt=Math.min(Pt,(Oe.start+Oe.count)*pt)),tt!==null?(Ct=Math.max(Ct,0),Pt=Math.min(Pt,tt.count)):Qe!=null&&(Ct=Math.max(Ct,0),Pt=Math.min(Pt,Qe.count));const Mt=Pt-Ct;if(Mt<0||Mt===1/0)return;ot.setup(K,ae,Je,se,tt);let pn,mt=Ge;if(tt!==null&&(pn=ve.get(tt),mt=ft,mt.setIndex(pn)),K.isMesh)ae.wireframe===!0?(me.setLineWidth(ae.wireframeLinewidth*wt()),mt.setMode(Y.LINES)):mt.setMode(Y.TRIANGLES);else if(K.isLine){let et=ae.linewidth;et===void 0&&(et=1),me.setLineWidth(et*wt()),K.isLineSegments?mt.setMode(Y.LINES):K.isLineLoop?mt.setMode(Y.LINE_LOOP):mt.setMode(Y.LINE_STRIP)}else K.isPoints?mt.setMode(Y.POINTS):K.isSprite&&mt.setMode(Y.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)mt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const et=K._multiDrawStarts,ii=K._multiDrawCounts,Nt=K._multiDrawCount,mn=tt?ve.get(tt).bytesPerElement:1,ri=be.get(ae).currentProgram.getUniforms();for(let an=0;an<Nt;an++)ri.setValue(Y,"_gl_DrawID",an),mt.render(et[an]/mn,ii[an])}else if(K.isInstancedMesh)mt.renderInstances(Ct,Mt,K.count);else if(se.isInstancedBufferGeometry){const et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ii=Math.min(se.instanceCount,et);mt.renderInstances(Ct,Mt,ii)}else mt.render(Ct,Mt)};function bt(R,q,se){R.transparent===!0&&R.side===mi&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,Xi(R,q,se),R.side=Pi,R.needsUpdate=!0,Xi(R,q,se),R.side=mi):Xi(R,q,se)}this.compile=function(R,q,se=null){se===null&&(se=R),x=ze.get(se),x.init(q),P.push(x),se.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),R!==se&&R.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ae=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Oe=K.material;if(Oe)if(Array.isArray(Oe))for(let Ue=0;Ue<Oe.length;Ue++){const Je=Oe[Ue];bt(Je,se,K),ae.add(Je)}else bt(Oe,se,K),ae.add(Oe)}),P.pop(),x=null,ae},this.compileAsync=function(R,q,se=null){const ae=this.compile(R,q,se);return new Promise(K=>{function Oe(){if(ae.forEach(function(Ue){be.get(Ue).currentProgram.isReady()&&ae.delete(Ue)}),ae.size===0){K(R);return}setTimeout(Oe,10)}dt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let $t=null;function on(R){$t&&$t(R)}function vi(){_i.stop()}function Li(){_i.start()}const _i=new Mv;_i.setAnimationLoop(on),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(R){$t=R,ie.setAnimationLoop(R),R===null?_i.stop():_i.start()},ie.addEventListener("sessionstart",vi),ie.addEventListener("sessionend",Li),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(q),q=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,q,G),x=ze.get(R,P.length),x.init(q),P.push(x),De.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q.setFromProjectionMatrix(De),we=this.localClippingEnabled,pe=Me.init(this.clippingPlanes,we),S=Te.get(R,N.length),S.init(),N.push(S),ie.enabled===!0&&ie.isPresenting===!0){const Oe=A.xr.getDepthSensingMesh();Oe!==null&&ti(Oe,q,-1/0,A.sortObjects)}ti(R,q,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(ue,oe),lt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,lt&&qe.addToRenderList(S,R),this.info.render.frame++,pe===!0&&Me.beginShadows();const se=x.state.shadowsArray;Pe.render(se,R,q),pe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=S.opaque,K=S.transmissive;if(x.setupLights(),q.isArrayCamera){const Oe=q.cameras;if(K.length>0)for(let Ue=0,Je=Oe.length;Ue<Je;Ue++){const tt=Oe[Ue];Ii(ae,K,R,tt)}lt&&qe.render(R);for(let Ue=0,Je=Oe.length;Ue<Je;Ue++){const tt=Oe[Ue];xi(S,R,tt,tt.viewport)}}else K.length>0&&Ii(ae,K,R,q),lt&&qe.render(R),xi(S,R,q);G!==null&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(A,R,q),ot.resetDefaultState(),I=-1,C=null,P.pop(),P.length>0?(x=P[P.length-1],pe===!0&&Me.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?S=N[N.length-1]:S=null};function ti(R,q,se,ae){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){ae&&Ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(De);const Ue=xe.update(R),Je=R.material;Je.visible&&S.push(R,Ue,Je,se,Ke.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const Ue=xe.update(R),Je=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ke.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ke.copy(Ue.boundingSphere.center)),Ke.applyMatrix4(R.matrixWorld).applyMatrix4(De)),Array.isArray(Je)){const tt=Ue.groups;for(let pt=0,ht=tt.length;pt<ht;pt++){const Qe=tt[pt],Ct=Je[Qe.materialIndex];Ct&&Ct.visible&&S.push(R,Ue,Ct,se,Ke.z,Qe)}}else Je.visible&&S.push(R,Ue,Je,se,Ke.z,null)}}const Oe=R.children;for(let Ue=0,Je=Oe.length;Ue<Je;Ue++)ti(Oe[Ue],q,se,ae)}function xi(R,q,se,ae){const K=R.opaque,Oe=R.transmissive,Ue=R.transparent;x.setupLightsView(se),pe===!0&&Me.setGlobalState(A.clippingPlanes,se),ae&&me.viewport(B.copy(ae)),K.length>0&&ni(K,q,se),Oe.length>0&&ni(Oe,q,se),Ue.length>0&&ni(Ue,q,se),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ii(R,q,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ae.id]===void 0&&(x.state.transmissionRenderTarget[ae.id]=new qs(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ol:Vr,minFilter:Fr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const Oe=x.state.transmissionRenderTarget[ae.id],Ue=ae.viewport||B;Oe.setSize(Ue.z,Ue.w);const Je=A.getRenderTarget();A.setRenderTarget(Oe),A.getClearColor(ge),$=A.getClearAlpha(),$<1&&A.setClearColor(16777215,.5),A.clear(),lt&&qe.render(se);const tt=A.toneMapping;A.toneMapping=ys;const pt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),x.setupLightsView(ae),pe===!0&&Me.setGlobalState(A.clippingPlanes,ae),ni(R,se,ae),L.updateMultisampleRenderTarget(Oe),L.updateRenderTargetMipmap(Oe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Qe=0,Ct=q.length;Qe<Ct;Qe++){const Pt=q[Qe],Mt=Pt.object,pn=Pt.geometry,mt=Pt.material,et=Pt.group;if(mt.side===mi&&Mt.layers.test(ae.layers)){const ii=mt.side;mt.side=Jn,mt.needsUpdate=!0,yr(Mt,se,ae,pn,mt,et),mt.side=ii,mt.needsUpdate=!0,ht=!0}}ht===!0&&(L.updateMultisampleRenderTarget(Oe),L.updateRenderTargetMipmap(Oe))}A.setRenderTarget(Je),A.setClearColor(ge,$),pt!==void 0&&(ae.viewport=pt),A.toneMapping=tt}function ni(R,q,se){const ae=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Oe=R.length;K<Oe;K++){const Ue=R[K],Je=Ue.object,tt=Ue.geometry,pt=ae===null?Ue.material:ae,ht=Ue.group;Je.layers.test(se.layers)&&yr(Je,q,se,tt,pt,ht)}}function yr(R,q,se,ae,K,Oe){R.onBeforeRender(A,q,se,ae,K,Oe),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(A,q,se,ae,R,Oe),K.transparent===!0&&K.side===mi&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,A.renderBufferDirect(se,q,ae,K,R,Oe),K.side=Pi,K.needsUpdate=!0,A.renderBufferDirect(se,q,ae,K,R,Oe),K.side=mi):A.renderBufferDirect(se,q,ae,K,R,Oe),R.onAfterRender(A,q,se,ae,K,Oe)}function Xi(R,q,se){q.isScene!==!0&&(q=yt);const ae=be.get(R),K=x.state.lights,Oe=x.state.shadowsArray,Ue=K.state.version,Je=Xe.getParameters(R,K.state,Oe,q,se),tt=Xe.getProgramCacheKey(Je);let pt=ae.programs;ae.environment=R.isMeshStandardMaterial?q.environment:null,ae.fog=q.fog,ae.envMap=(R.isMeshStandardMaterial?J:b).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,pt===void 0&&(R.addEventListener("dispose",$e),pt=new Map,ae.programs=pt);let ht=pt.get(tt);if(ht!==void 0){if(ae.currentProgram===ht&&ae.lightsStateVersion===Ue)return In(R,Je),ht}else Je.uniforms=Xe.getUniforms(R),R.onBeforeCompile(Je,A),ht=Xe.acquireProgram(Je,tt),pt.set(tt,ht),ae.uniforms=Je.uniforms;const Qe=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=Me.uniform),In(R,Je),ae.needsLights=Ss(R),ae.lightsStateVersion=Ue,ae.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.lightProbe.value=K.state.probe,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.directionalShadowMap.value=K.state.directionalShadowMap,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotShadowMap.value=K.state.spotShadowMap,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMap.value=K.state.pointShadowMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ae.currentProgram=ht,ae.uniformsList=null,ht}function Ni(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=Xc.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function In(R,q){const se=be.get(R);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function $s(R,q,se,ae,K){q.isScene!==!0&&(q=yt),L.resetTextureUnits();const Oe=q.fog,Ue=ae.isMeshStandardMaterial?q.environment:null,Je=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ei,tt=(ae.isMeshStandardMaterial?J:b).get(ae.envMap||Ue),pt=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Qe=!!se.morphAttributes.position,Ct=!!se.morphAttributes.normal,Pt=!!se.morphAttributes.color;let Mt=ys;ae.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Mt=A.toneMapping);const pn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mt=pn!==void 0?pn.length:0,et=be.get(ae),ii=x.state.lights;if(pe===!0&&(we===!0||R!==C)){const Nn=R===C&&ae.id===I;Me.setState(ae,R,Nn)}let Nt=!1;ae.version===et.__version?(et.needsLights&&et.lightsStateVersion!==ii.state.version||et.outputColorSpace!==Je||K.isBatchedMesh&&et.batching===!1||!K.isBatchedMesh&&et.batching===!0||K.isBatchedMesh&&et.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&et.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&et.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&et.instancingMorph===!1&&K.morphTexture!==null||et.envMap!==tt||ae.fog===!0&&et.fog!==Oe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Me.numPlanes||et.numIntersection!==Me.numIntersection)||et.vertexAlphas!==pt||et.vertexTangents!==ht||et.morphTargets!==Qe||et.morphNormals!==Ct||et.morphColors!==Pt||et.toneMapping!==Mt||et.morphTargetsCount!==mt)&&(Nt=!0):(Nt=!0,et.__version=ae.version);let mn=et.currentProgram;Nt===!0&&(mn=Xi(ae,q,K));let ri=!1,an=!1,Di=!1;const Bt=mn.getUniforms(),si=et.uniforms;if(me.useProgram(mn.program)&&(ri=!0,an=!0,Di=!0),ae.id!==I&&(I=ae.id,an=!0),ri||C!==R){me.buffers.depth.getReversed()?(ye.copy(R.projectionMatrix),Qy(ye),eS(ye),Bt.setValue(Y,"projectionMatrix",ye)):Bt.setValue(Y,"projectionMatrix",R.projectionMatrix),Bt.setValue(Y,"viewMatrix",R.matrixWorldInverse);const jn=Bt.map.cameraPosition;jn!==void 0&&jn.setValue(Y,Be.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&Bt.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Bt.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,an=!0,Di=!0)}if(K.isSkinnedMesh){Bt.setOptional(Y,K,"bindMatrix"),Bt.setOptional(Y,K,"bindMatrixInverse");const Nn=K.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Bt.setValue(Y,"boneTexture",Nn.boneTexture,L))}K.isBatchedMesh&&(Bt.setOptional(Y,K,"batchingTexture"),Bt.setValue(Y,"batchingTexture",K._matricesTexture,L),Bt.setOptional(Y,K,"batchingIdTexture"),Bt.setValue(Y,"batchingIdTexture",K._indirectTexture,L),Bt.setOptional(Y,K,"batchingColorTexture"),K._colorsTexture!==null&&Bt.setValue(Y,"batchingColorTexture",K._colorsTexture,L));const Yi=se.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&Ve.update(K,se,mn),(an||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,Bt.setValue(Y,"receiveShadow",K.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(si.envMap.value=tt,si.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&q.environment!==null&&(si.envMapIntensity.value=q.environmentIntensity),an&&(Bt.setValue(Y,"toneMappingExposure",A.toneMappingExposure),et.needsLights&&Zs(si,Di),Oe&&ae.fog===!0&&U.refreshFogUniforms(si,Oe),U.refreshMaterialUniforms(si,ae,W,ce,x.state.transmissionRenderTarget[R.id]),Xc.upload(Y,Ni(et),si,L)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Xc.upload(Y,Ni(et),si,L),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Bt.setValue(Y,"center",K.center),Bt.setValue(Y,"modelViewMatrix",K.modelViewMatrix),Bt.setValue(Y,"normalMatrix",K.normalMatrix),Bt.setValue(Y,"modelMatrix",K.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Nn=ae.uniformsGroups;for(let jn=0,gn=Nn.length;jn<gn;jn++){const Ms=Nn[jn];H.update(Ms,mn),H.bind(Ms,mn)}}return mn}function Zs(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Ss(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,q,se){be.get(R.texture).__webglTexture=q,be.get(R.depthTexture).__webglTexture=se;const ae=be.get(R);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){const se=be.get(R);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,se=0){G=R,F=q,D=se;let ae=!0,K=null,Oe=!1,Ue=!1;if(R){const tt=be.get(R);if(tt.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(Y.FRAMEBUFFER,null),ae=!1;else if(tt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(tt.__hasExternalTextures)L.rebindTextures(R,be.get(R.texture).__webglTexture,be.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Qe=R.depthTexture;if(tt.__boundDepthTexture!==Qe){if(Qe!==null&&be.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const pt=R.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Ue=!0);const ht=be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ht[q])?K=ht[q][se]:K=ht[q],Oe=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?K=be.get(R).__webglMultisampledFramebuffer:Array.isArray(ht)?K=ht[se]:K=ht,B.copy(R.viewport),he.copy(R.scissor),te=R.scissorTest}else B.copy(O).multiplyScalar(W).floor(),he.copy(ne).multiplyScalar(W).floor(),te=He;if(me.bindFramebuffer(Y.FRAMEBUFFER,K)&&ae&&me.drawBuffers(R,K),me.viewport(B),me.scissor(he),me.setScissorTest(te),Oe){const tt=be.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt.__webglTexture,se)}else if(Ue){const tt=be.get(R.texture),pt=q||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tt.__webglTexture,se||0,pt)}I=-1},this.readRenderTargetPixels=function(R,q,se,ae,K,Oe,Ue){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Je=Je[Ue]),Je){me.bindFramebuffer(Y.FRAMEBUFFER,Je);try{const tt=R.texture,pt=tt.format,ht=tt.type;if(!Z.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ae&&se>=0&&se<=R.height-K&&Y.readPixels(q,se,ae,K,Se.convert(pt),Se.convert(ht),Oe)}finally{const tt=G!==null?be.get(G).__webglFramebuffer:null;me.bindFramebuffer(Y.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(R,q,se,ae,K,Oe,Ue){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Je=Je[Ue]),Je){const tt=R.texture,pt=tt.format,ht=tt.type;if(!Z.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-ae&&se>=0&&se<=R.height-K){me.bindFramebuffer(Y.FRAMEBUFFER,Je);const Qe=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Qe),Y.bufferData(Y.PIXEL_PACK_BUFFER,Oe.byteLength,Y.STREAM_READ),Y.readPixels(q,se,ae,K,Se.convert(pt),Se.convert(ht),0);const Ct=G!==null?be.get(G).__webglFramebuffer:null;me.bindFramebuffer(Y.FRAMEBUFFER,Ct);const Pt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Jy(Y,Pt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Qe),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Oe),Y.deleteBuffer(Qe),Y.deleteSync(Pt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,se=0){R.isTexture!==!0&&(qa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);const ae=Math.pow(2,-se),K=Math.floor(R.image.width*ae),Oe=Math.floor(R.image.height*ae),Ue=q!==null?q.x:0,Je=q!==null?q.y:0;L.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,se,0,0,Ue,Je,K,Oe),me.unbindTexture()},this.copyTextureToTexture=function(R,q,se=null,ae=null,K=0){R.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,R=arguments[1],q=arguments[2],K=arguments[3]||0,se=null);let Oe,Ue,Je,tt,pt,ht,Qe,Ct,Pt;const Mt=R.isCompressedTexture?R.mipmaps[K]:R.image;se!==null?(Oe=se.max.x-se.min.x,Ue=se.max.y-se.min.y,Je=se.isBox3?se.max.z-se.min.z:1,tt=se.min.x,pt=se.min.y,ht=se.isBox3?se.min.z:0):(Oe=Mt.width,Ue=Mt.height,Je=Mt.depth||1,tt=0,pt=0,ht=0),ae!==null?(Qe=ae.x,Ct=ae.y,Pt=ae.z):(Qe=0,Ct=0,Pt=0);const pn=Se.convert(q.format),mt=Se.convert(q.type);let et;q.isData3DTexture?(L.setTexture3D(q,0),et=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(L.setTexture2DArray(q,0),et=Y.TEXTURE_2D_ARRAY):(L.setTexture2D(q,0),et=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);const ii=Y.getParameter(Y.UNPACK_ROW_LENGTH),Nt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),mn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),ri=Y.getParameter(Y.UNPACK_SKIP_ROWS),an=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Mt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Mt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,tt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,pt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ht);const Di=R.isDataArrayTexture||R.isData3DTexture,Bt=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const si=be.get(R),Yi=be.get(q),Nn=be.get(si.__renderTarget),jn=be.get(Yi.__renderTarget);me.bindFramebuffer(Y.READ_FRAMEBUFFER,Nn.__webglFramebuffer),me.bindFramebuffer(Y.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let gn=0;gn<Je;gn++)Di&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,be.get(R).__webglTexture,K,ht+gn),R.isDepthTexture?(Bt&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,be.get(q).__webglTexture,K,Pt+gn),Y.blitFramebuffer(tt,pt,Oe,Ue,Qe,Ct,Oe,Ue,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):Bt?Y.copyTexSubImage3D(et,K,Qe,Ct,Pt+gn,tt,pt,Oe,Ue):Y.copyTexSubImage2D(et,K,Qe,Ct,Pt+gn,tt,pt,Oe,Ue);me.bindFramebuffer(Y.READ_FRAMEBUFFER,null),me.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Bt?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(et,K,Qe,Ct,Pt,Oe,Ue,Je,pn,mt,Mt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(et,K,Qe,Ct,Pt,Oe,Ue,Je,pn,Mt.data):Y.texSubImage3D(et,K,Qe,Ct,Pt,Oe,Ue,Je,pn,mt,Mt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,K,Qe,Ct,Oe,Ue,pn,mt,Mt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,K,Qe,Ct,Mt.width,Mt.height,pn,Mt.data):Y.texSubImage2D(Y.TEXTURE_2D,K,Qe,Ct,Oe,Ue,pn,mt,Mt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ii),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Nt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,mn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,ri),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,an),K===0&&q.generateMipmaps&&Y.generateMipmap(et),me.unbindTexture()},this.copyTextureToTexture3D=function(R,q,se=null,ae=null,K=0){return R.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,R=arguments[2],q=arguments[3],K=arguments[4]||0),qa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,se,ae,K)},this.initRenderTarget=function(R){be.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){F=0,D=0,G=null,me.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class uT extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ar()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ar()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kn=new z;class Pf{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=rr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rr(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),a=Vt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const p0=new z,m0=new Ft,g0=new Ft,hT=new z,v0=new Et,Pc=new z,lh=new vr,_0=new Et,ch=new al;class fT extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gg,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hr),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pc),this.boundingBox.expandByPoint(Pc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vr),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pc),this.boundingSphere.expandByPoint(Pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(s),e.ray.intersectsSphere(lh)!==!1&&(_0.copy(s).invert(),ch.copy(e.ray).applyMatrix4(_0),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ft,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===My?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;m0.fromBufferAttribute(s.attributes.skinIndex,e),g0.fromBufferAttribute(s.attributes.skinWeight,e),p0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const c=g0.getComponent(a);if(c!==0){const u=m0.getComponent(a);v0.multiplyMatrices(i.bones[u].matrixWorld,i.boneInverses[u]),t.addScaledVector(hT.copy(p0).applyMatrix4(v0),c)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Cv extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rv extends Pn{constructor(e=null,t=1,i=1,s,a,c,u,d,f=Qn,m=Qn,p,v){super(null,c,u,d,f,m,s,a,p,v),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const x0=new Et,pT=new Et;class Lf{constructor(e=[],t=[]){this.uuid=ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,c=e.length;a<c;a++){const u=e[a]?e[a].matrixWorld:pT;x0.multiplyMatrices(u,t[a]),x0.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Lf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Rv(t,e,e,Wi,or);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let c=t[a];c===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),c=new Cv),this.bones.push(c),this.boneInverses.push(new Et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const c=t[s];e.bones.push(c.uuid);const u=i[s];e.boneInverses.push(u.toArray())}return e}}class hf extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zo=new Et,y0=new Et,Lc=[],S0=new Hr,mT=new Et,Ha=new zt,Ga=new vr;class gT extends zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),S0.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),Ga.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,c=e*a+1;for(let u=0;u<i.length;u++)i[u]=s[c+u]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,zo),y0.multiplyMatrices(i,zo),Ha.matrixWorld=y0,Ha.raycast(e,Lc);for(let c=0,u=Lc.length;c<u;c++){const d=Lc[c];d.instanceId=a,d.object=this,t.push(d)}Lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rv(new Float32Array(s*this.count),s,this.count,Mf,or));const a=this.morphTexture.source.data.data;let c=0;for(let f=0;f<i.length;f++)c+=i[f];const u=this.geometry.morphTargetsRelative?1:1-c,d=s*e;a[d]=u,a.set(i,d+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Pv extends mr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kc=new z,$c=new z,M0=new Et,Wa=new al,Ic=new vr,uh=new z,E0=new z;class If extends tn{constructor(e=new gi,t=new Pv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Kc.fromBufferAttribute(t,s-1),$c.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kc.distanceTo($c);e.setAttribute("lineDistance",new Ln(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=a,e.ray.intersectsSphere(Ic)===!1)return;M0.copy(s).invert(),Wa.copy(e.ray).applyMatrix4(M0);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=this.isLineSegments?2:1,m=i.index,v=i.attributes.position;if(m!==null){const _=Math.max(0,c.start),M=Math.min(m.count,c.start+c.count);for(let E=_,S=M-1;E<S;E+=f){const x=m.getX(E),N=m.getX(E+1),P=Nc(this,e,Wa,d,x,N);P&&t.push(P)}if(this.isLineLoop){const E=m.getX(M-1),S=m.getX(_),x=Nc(this,e,Wa,d,E,S);x&&t.push(x)}}else{const _=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let E=_,S=M-1;E<S;E+=f){const x=Nc(this,e,Wa,d,E,E+1);x&&t.push(x)}if(this.isLineLoop){const E=Nc(this,e,Wa,d,M-1,_);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function Nc(o,e,t,i,s,a){const c=o.geometry.attributes.position;if(Kc.fromBufferAttribute(c,s),$c.fromBufferAttribute(c,a),t.distanceSqToSegment(Kc,$c,uh,E0)>i)return;uh.applyMatrix4(o.matrixWorld);const d=e.ray.origin.distanceTo(uh);if(!(d<e.near||d>e.far))return{distance:d,point:E0.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}const w0=new z,T0=new z;class vT extends If{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)w0.fromBufferAttribute(t,s),T0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+w0.distanceTo(T0);e.setAttribute("lineDistance",new Ln(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _T extends If{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Nf extends mr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const b0=new Et,ff=new al,Dc=new vr,Uc=new z;class Lv extends tn{constructor(e=new gi,t=new Nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=a,e.ray.intersectsSphere(Dc)===!1)return;b0.copy(s).invert(),ff.copy(e.ray).applyMatrix4(b0);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=i.index,p=i.attributes.position;if(f!==null){const v=Math.max(0,c.start),_=Math.min(f.count,c.start+c.count);for(let M=v,E=_;M<E;M++){const S=f.getX(M);Uc.fromBufferAttribute(p,S),A0(Uc,S,d,s,e,t,this)}}else{const v=Math.max(0,c.start),_=Math.min(p.count,c.start+c.count);for(let M=v,E=_;M<E;M++)Uc.fromBufferAttribute(p,M),A0(Uc,M,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function A0(o,e,t,i,s,a,c){const u=ff.distanceSqToPoint(o);if(u<t){const d=new z;ff.closestPointToPoint(o,d),d.applyMatrix4(i);const f=s.ray.origin.distanceTo(d);if(f<s.near||f>s.far)return;a.push({distance:f,distanceToRay:Math.sqrt(u),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class Gr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let c=1;c<=e;c++)i=this.getPoint(c/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const a=i.length;let c;t?c=t:c=e*i[a-1];let u=0,d=a-1,f;for(;u<=d;)if(s=Math.floor(u+(d-u)/2),f=i[s]-c,f<0)u=s+1;else if(f>0)d=s-1;else{d=s;break}if(s=d,i[s]===c)return s/(a-1);const m=i[s],v=i[s+1]-m,_=(c-m)/v;return(s+_)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const c=this.getPoint(s),u=this.getPoint(a),d=t||(c.isVector2?new it:new z);return d.copy(u).sub(c).normalize(),d}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new z,s=[],a=[],c=[],u=new z,d=new Et;for(let _=0;_<=e;_++){const M=_/e;s[_]=this.getTangentAt(M,new z)}a[0]=new z,c[0]=new z;let f=Number.MAX_VALUE;const m=Math.abs(s[0].x),p=Math.abs(s[0].y),v=Math.abs(s[0].z);m<=f&&(f=m,i.set(1,0,0)),p<=f&&(f=p,i.set(0,1,0)),v<=f&&i.set(0,0,1),u.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],u),c[0].crossVectors(s[0],a[0]);for(let _=1;_<=e;_++){if(a[_]=a[_-1].clone(),c[_]=c[_-1].clone(),u.crossVectors(s[_-1],s[_]),u.length()>Number.EPSILON){u.normalize();const M=Math.acos(En(s[_-1].dot(s[_]),-1,1));a[_].applyMatrix4(d.makeRotationAxis(u,M))}c[_].crossVectors(s[_],a[_])}if(t===!0){let _=Math.acos(En(a[0].dot(a[e]),-1,1));_/=e,s[0].dot(u.crossVectors(a[0],a[e]))>0&&(_=-_);for(let M=1;M<=e;M++)a[M].applyMatrix4(d.makeRotationAxis(s[M],_*M)),c[M].crossVectors(s[M],a[M])}return{tangents:s,normals:a,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Iv extends Gr{constructor(e=0,t=0,i=1,s=1,a=0,c=Math.PI*2,u=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=c,this.aClockwise=u,this.aRotation=d}getPoint(e,t=new it){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const c=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(c?a=0:a=s),this.aClockwise===!0&&!c&&(a===s?a=-s:a=a-s);const u=this.aStartAngle+e*a;let d=this.aX+this.xRadius*Math.cos(u),f=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const m=Math.cos(this.aRotation),p=Math.sin(this.aRotation),v=d-this.aX,_=f-this.aY;d=v*m-_*p+this.aX,f=v*p+_*m+this.aY}return i.set(d,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xT extends Iv{constructor(e,t,i,s,a,c){super(e,t,i,i,s,a,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Df(){let o=0,e=0,t=0,i=0;function s(a,c,u,d){o=a,e=u,t=-3*a+3*c-2*u-d,i=2*a-2*c+u+d}return{initCatmullRom:function(a,c,u,d,f){s(c,u,f*(u-a),f*(d-c))},initNonuniformCatmullRom:function(a,c,u,d,f,m,p){let v=(c-a)/f-(u-a)/(f+m)+(u-c)/m,_=(u-c)/m-(d-c)/(m+p)+(d-u)/p;v*=m,_*=m,s(c,u,v,_)},calc:function(a){const c=a*a,u=c*a;return o+e*a+t*c+i*u}}}const kc=new z,dh=new Df,hh=new Df,fh=new Df;class Nv extends Gr{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){const i=t,s=this.points,a=s.length,c=(a-(this.closed?0:1))*e;let u=Math.floor(c),d=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/a)+1)*a:d===0&&u===a-1&&(u=a-2,d=1);let f,m;this.closed||u>0?f=s[(u-1)%a]:(kc.subVectors(s[0],s[1]).add(s[0]),f=kc);const p=s[u%a],v=s[(u+1)%a];if(this.closed||u+2<a?m=s[(u+2)%a]:(kc.subVectors(s[a-1],s[a-2]).add(s[a-1]),m=kc),this.curveType==="centripetal"||this.curveType==="chordal"){const _=this.curveType==="chordal"?.5:.25;let M=Math.pow(f.distanceToSquared(p),_),E=Math.pow(p.distanceToSquared(v),_),S=Math.pow(v.distanceToSquared(m),_);E<1e-4&&(E=1),M<1e-4&&(M=E),S<1e-4&&(S=E),dh.initNonuniformCatmullRom(f.x,p.x,v.x,m.x,M,E,S),hh.initNonuniformCatmullRom(f.y,p.y,v.y,m.y,M,E,S),fh.initNonuniformCatmullRom(f.z,p.z,v.z,m.z,M,E,S)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(f.x,p.x,v.x,m.x,this.tension),hh.initCatmullRom(f.y,p.y,v.y,m.y,this.tension),fh.initCatmullRom(f.z,p.z,v.z,m.z,this.tension));return i.set(dh.calc(d),hh.calc(d),fh.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function C0(o,e,t,i,s){const a=(i-e)*.5,c=(s-t)*.5,u=o*o,d=o*u;return(2*t-2*i+a+c)*d+(-3*t+3*i-2*a-c)*u+a*o+t}function yT(o,e){const t=1-o;return t*t*e}function ST(o,e){return 2*(1-o)*o*e}function MT(o,e){return o*o*e}function Ja(o,e,t,i){return yT(o,e)+ST(o,t)+MT(o,i)}function ET(o,e){const t=1-o;return t*t*t*e}function wT(o,e){const t=1-o;return 3*t*t*o*e}function TT(o,e){return 3*(1-o)*o*o*e}function bT(o,e){return o*o*o*e}function Qa(o,e,t,i,s){return ET(o,e)+wT(o,t)+TT(o,i)+bT(o,s)}class AT extends Gr{constructor(e=new it,t=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new it){const i=t,s=this.v0,a=this.v1,c=this.v2,u=this.v3;return i.set(Qa(e,s.x,a.x,c.x,u.x),Qa(e,s.y,a.y,c.y,u.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class CT extends Gr{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){const i=t,s=this.v0,a=this.v1,c=this.v2,u=this.v3;return i.set(Qa(e,s.x,a.x,c.x,u.x),Qa(e,s.y,a.y,c.y,u.y),Qa(e,s.z,a.z,c.z,u.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class RT extends Gr{constructor(e=new it,t=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new it){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new it){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class PT extends Gr{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class LT extends Gr{constructor(e=new it,t=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new it){const i=t,s=this.v0,a=this.v1,c=this.v2;return i.set(Ja(e,s.x,a.x,c.x),Ja(e,s.y,a.y,c.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dv extends Gr{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,s=this.v0,a=this.v1,c=this.v2;return i.set(Ja(e,s.x,a.x,c.x),Ja(e,s.y,a.y,c.y),Ja(e,s.z,a.z,c.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class IT extends Gr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new it){const i=t,s=this.points,a=(s.length-1)*e,c=Math.floor(a),u=a-c,d=s[c===0?c:c-1],f=s[c],m=s[c>s.length-2?s.length-1:c+1],p=s[c>s.length-3?s.length-1:c+2];return i.set(C0(u,d.x,f.x,m.x,p.x),C0(u,d.y,f.y,m.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new it().fromArray(s))}return this}}var NT=Object.freeze({__proto__:null,ArcCurve:xT,CatmullRomCurve3:Nv,CubicBezierCurve:AT,CubicBezierCurve3:CT,EllipseCurve:Iv,LineCurve:RT,LineCurve3:PT,QuadraticBezierCurve:LT,QuadraticBezierCurve3:Dv,SplineCurve:IT});class Zc extends gi{constructor(e=.5,t=1,i=32,s=1,a=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);const u=[],d=[],f=[],m=[];let p=e;const v=(t-e)/s,_=new z,M=new it;for(let E=0;E<=s;E++){for(let S=0;S<=i;S++){const x=a+S/i*c;_.x=p*Math.cos(x),_.y=p*Math.sin(x),d.push(_.x,_.y,_.z),f.push(0,0,1),M.x=(_.x/t+1)/2,M.y=(_.y/t+1)/2,m.push(M.x,M.y)}p+=v}for(let E=0;E<s;E++){const S=E*(i+1);for(let x=0;x<i;x++){const N=x+S,P=N,A=N+i+1,V=N+i+2,F=N+1;u.push(P,A,F),u.push(A,V,F)}}this.setIndex(u),this.setAttribute("position",new Ln(d,3)),this.setAttribute("normal",new Ln(f,3)),this.setAttribute("uv",new Ln(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ho extends gi{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const d=Math.min(c+u,Math.PI);let f=0;const m=[],p=new z,v=new z,_=[],M=[],E=[],S=[];for(let x=0;x<=i;x++){const N=[],P=x/i;let A=0;x===0&&c===0?A=.5/t:x===i&&d===Math.PI&&(A=-.5/t);for(let V=0;V<=t;V++){const F=V/t;p.x=-e*Math.cos(s+F*a)*Math.sin(c+P*u),p.y=e*Math.cos(c+P*u),p.z=e*Math.sin(s+F*a)*Math.sin(c+P*u),M.push(p.x,p.y,p.z),v.copy(p).normalize(),E.push(v.x,v.y,v.z),S.push(F+A,1-P),N.push(f++)}m.push(N)}for(let x=0;x<i;x++)for(let N=0;N<t;N++){const P=m[x][N+1],A=m[x][N],V=m[x+1][N],F=m[x+1][N+1];(x!==0||c>0)&&_.push(P,A,F),(x!==i-1||d<Math.PI)&&_.push(A,V,F)}this.setIndex(_),this.setAttribute("position",new Ln(M,3)),this.setAttribute("normal",new Ln(E,3)),this.setAttribute("uv",new Ln(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jc extends gi{constructor(e=new Dv(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const c=e.computeFrenetFrames(t,a);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const u=new z,d=new z,f=new it;let m=new z;const p=[],v=[],_=[],M=[];E(),this.setIndex(M),this.setAttribute("position",new Ln(p,3)),this.setAttribute("normal",new Ln(v,3)),this.setAttribute("uv",new Ln(_,2));function E(){for(let P=0;P<t;P++)S(P);S(a===!1?t:0),N(),x()}function S(P){m=e.getPointAt(P/t,m);const A=c.normals[P],V=c.binormals[P];for(let F=0;F<=s;F++){const D=F/s*Math.PI*2,G=Math.sin(D),I=-Math.cos(D);d.x=I*A.x+G*V.x,d.y=I*A.y+G*V.y,d.z=I*A.z+G*V.z,d.normalize(),v.push(d.x,d.y,d.z),u.x=m.x+i*d.x,u.y=m.y+i*d.y,u.z=m.z+i*d.z,p.push(u.x,u.y,u.z)}}function x(){for(let P=1;P<=t;P++)for(let A=1;A<=s;A++){const V=(s+1)*(P-1)+(A-1),F=(s+1)*P+(A-1),D=(s+1)*P+A,G=(s+1)*(P-1)+A;M.push(V,F,G),M.push(F,D,G)}}function N(){for(let P=0;P<=t;P++)for(let A=0;A<=s;A++)f.x=P/t,f.y=A/s,_.push(f.x,f.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Jc(new NT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class sl extends mr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cv,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _r extends sl{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Oc(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function DT(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function UT(o){function e(s,a){return o[s]-o[a]}const t=o.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function R0(o,e,t){const i=o.length,s=new o.constructor(i);for(let a=0,c=0;c!==i;++a){const u=t[a]*e;for(let d=0;d!==e;++d)s[c++]=o[u+d]}return s}function Uv(o,e,t,i){let s=1,a=o[0];for(;a!==void 0&&a[i]===void 0;)a=o[s++];if(a===void 0)return;let c=a[i];if(c!==void 0)if(Array.isArray(c))do c=a[i],c!==void 0&&(e.push(a.time),t.push.apply(t,c)),a=o[s++];while(a!==void 0);else if(c.toArray!==void 0)do c=a[i],c!==void 0&&(e.push(a.time),c.toArray(t,t.length)),a=o[s++];while(a!==void 0);else do c=a[i],c!==void 0&&(e.push(a.time),t.push(c)),a=o[s++];while(a!==void 0)}class cl{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];e:{t:{let c;n:{i:if(!(e<s)){for(let u=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(a=s,s=t[++i],e<s)break t}c=t.length;break n}if(!(e>=a)){const u=t[1];e<u&&(i=2,a=u);for(let d=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(s=a,a=t[--i-1],e>=a)break t}c=i,i=0;break n}break e}for(;i<c;){const u=i+c>>>1;e<t[u]?c=u:i=u+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let c=0;c!==s;++c)t[c]=i[a+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class kT extends cl{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vg,endingEnd:vg}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,c=e+1,u=s[a],d=s[c];if(u===void 0)switch(this.getSettings_().endingStart){case _g:a=e,u=2*t-i;break;case xg:a=s.length-2,u=t+s[a]-s[a+1];break;default:a=e,u=i}if(d===void 0)switch(this.getSettings_().endingEnd){case _g:c=e,d=2*i-t;break;case xg:c=1,d=i+s[1]-s[0];break;default:c=e-1,d=t}const f=(i-t)*.5,m=this.valueSize;this._weightPrev=f/(t-u),this._weightNext=f/(d-i),this._offsetPrev=a*m,this._offsetNext=c*m}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,f=d-u,m=this._offsetPrev,p=this._offsetNext,v=this._weightPrev,_=this._weightNext,M=(i-t)/(s-t),E=M*M,S=E*M,x=-v*S+2*v*E-v*M,N=(1+v)*S+(-1.5-2*v)*E+(-.5+v)*M+1,P=(-1-_)*S+(1.5+_)*E+.5*M,A=_*S-_*E;for(let V=0;V!==u;++V)a[V]=x*c[m+V]+N*c[f+V]+P*c[d+V]+A*c[p+V];return a}}class OT extends cl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,f=d-u,m=(i-t)/(s-t),p=1-m;for(let v=0;v!==u;++v)a[v]=c[f+v]*p+c[d+v]*m;return a}}class FT extends cl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class xr{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oc(t,this.TimeBufferType),this.values=Oc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oc(e.times,Array),values:Oc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new FT(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new OT(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kT(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nl:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Dd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let a=0,c=s-1;for(;a!==s&&i[a]<e;)++a;for(;c!==-1&&i[c]>t;)--c;if(++c,a!==0||c!==s){a>=c&&(c=Math.max(c,1),a=c-1);const u=this.getValueSize();this.times=i.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==a;u++){const d=i[u];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,d),e=!1;break}if(c!==null&&c>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,d,c),e=!1;break}c=d}if(s!==void 0&&DT(s))for(let u=0,d=s.length;u!==d;++u){const f=s[u];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dd,a=e.length-1;let c=1;for(let u=1;u<a;++u){let d=!1;const f=e[u],m=e[u+1];if(f!==m&&(u!==1||f!==e[0]))if(s)d=!0;else{const p=u*i,v=p-i,_=p+i;for(let M=0;M!==i;++M){const E=t[p+M];if(E!==t[v+M]||E!==t[_+M]){d=!0;break}}}if(d){if(u!==c){e[c]=e[u];const p=u*i,v=c*i;for(let _=0;_!==i;++_)t[v+_]=t[p+_]}++c}}if(a>0){e[c]=e[a];for(let u=a*i,d=c*i,f=0;f!==i;++f)t[d+f]=t[u+f];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}xr.prototype.TimeBufferType=Float32Array;xr.prototype.ValueBufferType=Float32Array;xr.prototype.DefaultInterpolation=il;class oa extends xr{constructor(e,t,i){super(e,t,i)}}oa.prototype.ValueTypeName="bool";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=nl;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;class kv extends xr{}kv.prototype.ValueTypeName="color";class na extends xr{}na.prototype.ValueTypeName="number";class zT extends cl{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=(i-t)/(s-t);let f=e*u;for(let m=f+u;f!==m;f+=4)ji.slerpFlat(a,0,c,f-u,c,f,d);return a}}class ia extends xr{InterpolantFactoryMethodLinear(e){return new zT(this.times,this.values,this.getValueSize(),e)}}ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;class aa extends xr{constructor(e,t,i){super(e,t,i)}}aa.prototype.ValueTypeName="string";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=nl;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;class ra extends xr{}ra.prototype.ValueTypeName="vector";class BT{constructor(e="",t=-1,i=[],s=Ey){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ar(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let c=0,u=i.length;c!==u;++c)t.push(HT(i[c]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,c=i.length;a!==c;++a)t.push(xr.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,c=[];for(let u=0;u<a;u++){let d=[],f=[];d.push((u+a-1)%a,u,(u+1)%a),f.push(0,1,0);const m=UT(d);d=R0(d,1,m),f=R0(f,1,m),!s&&d[0]===0&&(d.push(a),f.push(f[0])),c.push(new na(".morphTargetInfluences["+t[u].name+"]",d,f).scale(1/i))}return new this(e,-1,c)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let u=0,d=e.length;u<d;u++){const f=e[u],m=f.name.match(a);if(m&&m.length>1){const p=m[1];let v=s[p];v||(s[p]=v=[]),v.push(f)}}const c=[];for(const u in s)c.push(this.CreateFromMorphTargetSequence(u,s[u],t,i));return c}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(p,v,_,M,E){if(_.length!==0){const S=[],x=[];Uv(_,S,x,M),S.length!==0&&E.push(new p(v,S,x))}},s=[],a=e.name||"default",c=e.fps||30,u=e.blendMode;let d=e.length||-1;const f=e.hierarchy||[];for(let p=0;p<f.length;p++){const v=f[p].keys;if(!(!v||v.length===0))if(v[0].morphTargets){const _={};let M;for(M=0;M<v.length;M++)if(v[M].morphTargets)for(let E=0;E<v[M].morphTargets.length;E++)_[v[M].morphTargets[E]]=-1;for(const E in _){const S=[],x=[];for(let N=0;N!==v[M].morphTargets.length;++N){const P=v[M];S.push(P.time),x.push(P.morphTarget===E?1:0)}s.push(new na(".morphTargetInfluence["+E+"]",S,x))}d=_.length*c}else{const _=".bones["+t[p].name+"]";i(ra,_+".position",v,"pos",s),i(ia,_+".quaternion",v,"rot",s),i(ra,_+".scale",v,"scl",s)}}return s.length===0?null:new this(a,d,s,u)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function VT(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return na;case"vector":case"vector2":case"vector3":case"vector4":return ra;case"color":return kv;case"quaternion":return ia;case"bool":case"boolean":return oa;case"string":return aa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function HT(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=VT(o.type);if(o.times===void 0){const t=[],i=[];Uv(o.keys,t,i,"value"),o.times=t,o.values=i}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const _s={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class GT{constructor(e,t,i){const s=this;let a=!1,c=0,u=0,d;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(m){u++,a===!1&&s.onStart!==void 0&&s.onStart(m,c,u),a=!0},this.itemEnd=function(m){c++,s.onProgress!==void 0&&s.onProgress(m,c,u),c===u&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,p){return f.push(m,p),this},this.removeHandler=function(m){const p=f.indexOf(m);return p!==-1&&f.splice(p,2),this},this.getHandler=function(m){for(let p=0,v=f.length;p<v;p+=2){const _=f[p],M=f[p+1];if(_.global&&(_.lastIndex=0),_.test(m))return M}return null}}}const WT=new GT;class la{constructor(e){this.manager=e!==void 0?e:WT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}la.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ur={};class jT extends Error{constructor(e,t){super(e),this.response=t}}class Ov extends la{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=_s.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Ur[e]!==void 0){Ur[e].push({onLoad:t,onProgress:i,onError:s});return}Ur[e]=[],Ur[e].push({onLoad:t,onProgress:i,onError:s});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),u=this.mimeType,d=this.responseType;fetch(c).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const m=Ur[e],p=f.body.getReader(),v=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),_=v?parseInt(v):0,M=_!==0;let E=0;const S=new ReadableStream({start(x){N();function N(){p.read().then(({done:P,value:A})=>{if(P)x.close();else{E+=A.byteLength;const V=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:_});for(let F=0,D=m.length;F<D;F++){const G=m[F];G.onProgress&&G.onProgress(V)}x.enqueue(A),N()}},P=>{x.error(P)})}}});return new Response(S)}else throw new jT(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(d){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(m=>new DOMParser().parseFromString(m,u));case"json":return f.json();default:if(u===void 0)return f.text();{const p=/charset="?([^;"\s]*)"?/i.exec(u),v=p&&p[1]?p[1].toLowerCase():void 0,_=new TextDecoder(v);return f.arrayBuffer().then(M=>_.decode(M))}}}).then(f=>{_s.add(e,f);const m=Ur[e];delete Ur[e];for(let p=0,v=m.length;p<v;p++){const _=m[p];_.onLoad&&_.onLoad(f)}}).catch(f=>{const m=Ur[e];if(m===void 0)throw this.manager.itemError(e),f;delete Ur[e];for(let p=0,v=m.length;p<v;p++){const _=m[p];_.onError&&_.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class XT extends la{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=_s.get(e);if(c!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c;const u=rl("img");function d(){m(),_s.add(e,this),t&&t(this),a.manager.itemEnd(e)}function f(p){m(),s&&s(p),a.manager.itemError(e),a.manager.itemEnd(e)}function m(){u.removeEventListener("load",d,!1),u.removeEventListener("error",f,!1)}return u.addEventListener("load",d,!1),u.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),a.manager.itemStart(e),u.src=e,u}}class YT extends la{constructor(e){super(e)}load(e,t,i,s){const a=new Pn,c=new XT(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){a.image=u,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class iu extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qT extends iu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ph=new Et,P0=new z,L0=new z;class Uf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Af,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;P0.setFromMatrixPosition(e.matrixWorld),t.position.copy(P0),L0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(L0),t.updateMatrixWorld(),ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class KT extends Uf{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=ea*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class $T extends iu{constructor(e,t,i=0,s=Math.PI/3,a=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=i,this.angle=s,this.penumbra=a,this.decay=c,this.map=null,this.shadow=new KT}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const I0=new Et,ja=new z,mh=new z;class ZT extends Uf{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ja.setFromMatrixPosition(e.matrixWorld),i.position.copy(ja),mh.copy(i.position),mh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(mh),i.updateMatrixWorld(),s.makeTranslation(-ja.x,-ja.y,-ja.z),I0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I0)}}class JT extends iu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ZT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class QT extends Uf{constructor(){super(new Cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pf extends iu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new QT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class el{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class eb extends la{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=_s.get(e);if(c!==void 0){if(a.manager.itemStart(e),c.then){c.then(f=>{t&&t(f),a.manager.itemEnd(e)}).catch(f=>{s&&s(f)});return}return setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c}const u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader;const d=fetch(e,u).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(f){return _s.add(e,f),t&&t(f),a.manager.itemEnd(e),f}).catch(function(f){s&&s(f),_s.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});_s.add(e,d),a.manager.itemStart(e)}}const kf="\\[\\]\\.:\\/",tb=new RegExp("["+kf+"]","g"),Of="[^"+kf+"]",nb="[^"+kf.replace("\\.","")+"]",ib=/((?:WC+[\/:])*)/.source.replace("WC",Of),rb=/(WCOD+)?/.source.replace("WCOD",nb),sb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Of),ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Of),ab=new RegExp("^"+ib+rb+sb+ob+"$"),lb=["material","materials","bones","map"];class cb{constructor(e,t,i){const s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Ht{constructor(e,t,i){this.path=t,this.parsedPath=i||Ht.parseTrackName(t),this.node=Ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Ht.Composite(e,t,i):new Ht(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tb,"")}static parseTrackName(e){const t=ab.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);lb.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let c=0;c<a.length;c++){const u=a[c];if(u.name===t||u.uuid===t)return u;const d=i(u.children);if(d)return d}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const c=e[s];if(c===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ht.Composite=cb;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class N0{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(En(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ub extends Ks{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_f}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_f);function D0(o,e){if(e===wy)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===cf||e===lv){let t=o.getIndex();if(t===null){const c=[],u=o.getAttribute("position");if(u!==void 0){for(let d=0;d<u.count;d++)c.push(d);o.setIndex(c),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const i=t.count-2,s=[];if(e===cf)for(let c=1;c<=i;c++)s.push(t.getX(0)),s.push(t.getX(c)),s.push(t.getX(c+1));else for(let c=0;c<i;c++)c%2===0?(s.push(t.getX(c)),s.push(t.getX(c+1)),s.push(t.getX(c+2))):(s.push(t.getX(c+2)),s.push(t.getX(c+1)),s.push(t.getX(c)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=o.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class db extends la{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gb(t)}),this.register(function(t){return new vb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new Ab(t)}),this.register(function(t){return new Cb(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new Sb(t)}),this.register(function(t){return new Mb(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new Eb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new Tb(t)}),this.register(function(t){return new wb(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new Rb(t)}),this.register(function(t){return new Pb(t)})}load(e,t,i,s){const a=this;let c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){const f=el.extractUrlBase(e);c=el.resolveURL(f,this.path)}else c=el.extractUrlBase(e);this.manager.itemStart(e);const u=function(f){s?s(f):console.error(f),a.manager.itemError(e),a.manager.itemEnd(e)},d=new Ov(this.manager);d.setPath(this.path),d.setResponseType("arraybuffer"),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(f){try{a.parse(f,c,function(m){t(m),a.manager.itemEnd(e)},u)}catch(m){u(m)}},i,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const c={},u={},d=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(d.decode(new Uint8Array(e,0,4))===Fv){try{c[Lt.KHR_BINARY_GLTF]=new Lb(e)}catch(p){s&&s(p);return}a=JSON.parse(c[Lt.KHR_BINARY_GLTF].content)}else a=JSON.parse(d.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Wb(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const p=this.pluginCallbacks[m](f);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[p.name]=p,c[p.name]=!0}if(a.extensionsUsed)for(let m=0;m<a.extensionsUsed.length;++m){const p=a.extensionsUsed[m],v=a.extensionsRequired||[];switch(p){case Lt.KHR_MATERIALS_UNLIT:c[p]=new pb;break;case Lt.KHR_DRACO_MESH_COMPRESSION:c[p]=new Ib(a,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:c[p]=new Nb;break;case Lt.KHR_MESH_QUANTIZATION:c[p]=new Db;break;default:v.indexOf(p)>=0&&u[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}f.setExtensions(c),f.setPlugins(u),f.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function hb(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fb{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,d=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let f;const m=new xt(16777215);d.color!==void 0&&m.setRGB(d.color[0],d.color[1],d.color[2],ei);const p=d.range!==void 0?d.range:0;switch(d.type){case"directional":f=new pf(m),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new JT(m),f.distance=p;break;case"spot":f=new $T(m),f.distance=p,d.spot=d.spot||{},d.spot.innerConeAngle=d.spot.innerConeAngle!==void 0?d.spot.innerConeAngle:0,d.spot.outerConeAngle=d.spot.outerConeAngle!==void 0?d.spot.outerConeAngle:Math.PI/4,f.angle=d.spot.outerConeAngle,f.penumbra=1-d.spot.innerConeAngle/d.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+d.type)}return f.position.set(0,0,0),f.decay=2,Or(f,d),d.intensity!==void 0&&(f.intensity=d.intensity),f.name=t.createUniqueName(d.name||"light_"+e),s=Promise.resolve(f),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],u=(a.extensions&&a.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(d){return i._getNodeRef(t.cache,u,d)})}}class pb{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ci}extendParams(e,t,i){const s=[];e.color=new xt(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const c=a.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],ei),e.opacity=c[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,kn))}return Promise.all(s)}}class mb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class gb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];if(c.clearcoatFactor!==void 0&&(t.clearcoat=c.clearcoatFactor),c.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",c.clearcoatTexture)),c.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=c.clearcoatRoughnessFactor),c.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",c.clearcoatRoughnessTexture)),c.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",c.clearcoatNormalTexture)),c.clearcoatNormalTexture.scale!==void 0)){const u=c.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(u,u)}return Promise.all(a)}}class vb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class _b{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.iridescenceFactor!==void 0&&(t.iridescence=c.iridescenceFactor),c.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",c.iridescenceTexture)),c.iridescenceIor!==void 0&&(t.iridescenceIOR=c.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),c.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=c.iridescenceThicknessMinimum),c.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=c.iridescenceThicknessMaximum),c.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",c.iridescenceThicknessTexture)),Promise.all(a)}}class xb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new xt(0,0,0),t.sheenRoughness=0,t.sheen=1;const c=s.extensions[this.name];if(c.sheenColorFactor!==void 0){const u=c.sheenColorFactor;t.sheenColor.setRGB(u[0],u[1],u[2],ei)}return c.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=c.sheenRoughnessFactor),c.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",c.sheenColorTexture,kn)),c.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",c.sheenRoughnessTexture)),Promise.all(a)}}class yb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.transmissionFactor!==void 0&&(t.transmission=c.transmissionFactor),c.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",c.transmissionTexture)),Promise.all(a)}}class Sb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.thickness=c.thicknessFactor!==void 0?c.thicknessFactor:0,c.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",c.thicknessTexture)),t.attenuationDistance=c.attenuationDistance||1/0;const u=c.attenuationColor||[1,1,1];return t.attenuationColor=new xt().setRGB(u[0],u[1],u[2],ei),Promise.all(a)}}class Mb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Eb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.specularIntensity=c.specularFactor!==void 0?c.specularFactor:1,c.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",c.specularTexture));const u=c.specularColorFactor||[1,1,1];return t.specularColor=new xt().setRGB(u[0],u[1],u[2],ei),c.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",c.specularColorTexture,kn)),Promise.all(a)}}class wb{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return t.bumpScale=c.bumpFactor!==void 0?c.bumpFactor:1,c.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",c.bumpTexture)),Promise.all(a)}}class Tb{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_r}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.anisotropyStrength!==void 0&&(t.anisotropy=c.anisotropyStrength),c.anisotropyRotation!==void 0&&(t.anisotropyRotation=c.anisotropyRotation),c.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",c.anisotropyTexture)),Promise.all(a)}}class bb{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,c)}}class Ab{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let d=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(d=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Cb{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let d=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(d=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Rb{constructor(e){this.name=Lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(u){const d=s.byteOffset||0,f=s.byteLength||0,m=s.count,p=s.byteStride,v=new Uint8Array(u,d,f);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(m,p,v,s.mode,s.filter).then(function(_){return _.buffer}):c.ready.then(function(){const _=new ArrayBuffer(m*p);return c.decodeGltfBuffer(new Uint8Array(_),m,p,v,s.mode,s.filter),_})})}else return null}}class Pb{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const f of s.primitives)if(f.mode!==Gi.TRIANGLES&&f.mode!==Gi.TRIANGLE_STRIP&&f.mode!==Gi.TRIANGLE_FAN&&f.mode!==void 0)return null;const c=i.extensions[this.name].attributes,u=[],d={};for(const f in c)u.push(this.parser.getDependency("accessor",c[f]).then(m=>(d[f]=m,d[f])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(f=>{const m=f.pop(),p=m.isGroup?m.children:[m],v=f[0].count,_=[];for(const M of p){const E=new Et,S=new z,x=new ji,N=new z(1,1,1),P=new gT(M.geometry,M.material,v);for(let A=0;A<v;A++)d.TRANSLATION&&S.fromBufferAttribute(d.TRANSLATION,A),d.ROTATION&&x.fromBufferAttribute(d.ROTATION,A),d.SCALE&&N.fromBufferAttribute(d.SCALE,A),P.setMatrixAt(A,E.compose(S,x,N));for(const A in d)if(A==="_COLOR_0"){const V=d[A];P.instanceColor=new hf(V.array,V.itemSize,V.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&M.geometry.setAttribute(A,d[A]);tn.prototype.copy.call(P,M),this.parser.assignFinalMaterial(P),_.push(P)}return m.isGroup?(m.clear(),m.add(..._),m):_[0]}))}}const Fv="glTF",Xa=12,U0={JSON:1313821514,BIN:5130562};class Lb{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Xa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Xa,a=new DataView(e,Xa);let c=0;for(;c<s;){const u=a.getUint32(c,!0);c+=4;const d=a.getUint32(c,!0);if(c+=4,d===U0.JSON){const f=new Uint8Array(e,Xa+c,u);this.content=i.decode(f)}else if(d===U0.BIN){const f=Xa+c;this.body=e.slice(f,f+u)}c+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ib{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,u={},d={},f={};for(const m in c){const p=mf[m]||m.toLowerCase();u[p]=c[m]}for(const m in e.attributes){const p=mf[m]||m.toLowerCase();if(c[m]!==void 0){const v=i.accessors[e.attributes[m]],_=Yo[v.componentType];f[p]=_.name,d[p]=v.normalized===!0}}return t.getDependency("bufferView",a).then(function(m){return new Promise(function(p,v){s.decodeDracoFile(m,function(_){for(const M in _.attributes){const E=_.attributes[M],S=d[M];S!==void 0&&(E.normalized=S)}p(_)},u,f,ei,v)})})}}class Nb{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Db{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}}class zv extends cl{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let c=0;c!==s;c++)t[c]=i[a+c];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=u*2,f=u*3,m=s-t,p=(i-t)/m,v=p*p,_=v*p,M=e*f,E=M-f,S=-2*_+3*v,x=_-v,N=1-S,P=x-v+p;for(let A=0;A!==u;A++){const V=c[E+A+u],F=c[E+A+d]*m,D=c[M+A+u],G=c[M+A]*m;a[A]=N*V+P*F+S*D+x*G}return a}}const Ub=new ji;class kb extends zv{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return Ub.fromArray(a).normalize().toArray(a),a}}const Gi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},k0={9728:Qn,9729:Ri,9984:J0,9985:Bc,9986:Ya,9987:Fr},O0={33071:vs,33648:Yc,10497:Zo},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ob={CUBICSPLINE:void 0,LINEAR:il,STEP:nl},vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fb(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new sl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),o.DefaultMaterial}function Hs(o,e,t){for(const i in t.extensions)o[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Or(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zb(o,e,t){let i=!1,s=!1,a=!1;for(let f=0,m=e.length;f<m;f++){const p=e[f];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(s=!0),p.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(o);const c=[],u=[],d=[];for(let f=0,m=e.length;f<m;f++){const p=e[f];if(i){const v=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):o.attributes.position;c.push(v)}if(s){const v=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):o.attributes.normal;u.push(v)}if(a){const v=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):o.attributes.color;d.push(v)}}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(d)]).then(function(f){const m=f[0],p=f[1],v=f[2];return i&&(o.morphAttributes.position=m),s&&(o.morphAttributes.normal=p),a&&(o.morphAttributes.color=v),o.morphTargetsRelative=!0,o})}function Bb(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)o.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vb(o){let e;const t=o.extensions&&o.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_h(t.attributes):e=o.indices+":"+_h(o.attributes)+":"+o.mode,o.targets!==void 0)for(let i=0,s=o.targets.length;i<s;i++)e+=":"+_h(o.targets[i]);return e}function _h(o){let e="";const t=Object.keys(o).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+o[t[i]]+";";return e}function gf(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hb(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Gb=new Et;class Wb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,c=-1;if(typeof navigator<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const d=u.match(/Version\/(\d+)/);s=i&&d?parseInt(d[1],10):-1,a=u.indexOf("Firefox")>-1,c=a?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&c<98?this.textureLoader=new YT(this.options.manager):this.textureLoader=new eb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ov(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(c){const u={scene:c[0][s.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:s.asset,parser:i,userData:{}};return Hs(a,u,s),Or(u,s),Promise.all(i._invokeAll(function(d){return d.afterRoot&&d.afterRoot(u)})).then(function(){for(const d of u.scenes)d.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const c=t[s].joints;for(let u=0,d=c.length;u<d;u++)e[c[u]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const c=e[s];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(i[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(c,u)=>{const d=this.associations.get(c);d!=null&&this.associations.set(u,d);for(const[f,m]of c.children.entries())a(m,u.children[f])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,c){return i.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,c){i.load(el.resolveURL(t.uri,s.path),a,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const c=gh[s.type],u=Yo[s.componentType],d=s.normalized===!0,f=new u(s.count*c);return Promise.resolve(new Gn(f,c,d))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(c){const u=c[0],d=gh[s.type],f=Yo[s.componentType],m=f.BYTES_PER_ELEMENT,p=m*d,v=s.byteOffset||0,_=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,M=s.normalized===!0;let E,S;if(_&&_!==p){const x=Math.floor(v/_),N="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count;let P=t.cache.get(N);P||(E=new f(u,x*_,s.count*_/m),P=new dT(E,_/m),t.cache.add(N,P)),S=new Pf(P,d,v%_/m,M)}else u===null?E=new f(s.count*d):E=new f(u,v,s.count*d),S=new Gn(E,d,M);if(s.sparse!==void 0){const x=gh.SCALAR,N=Yo[s.sparse.indices.componentType],P=s.sparse.indices.byteOffset||0,A=s.sparse.values.byteOffset||0,V=new N(c[1],P,s.sparse.count*x),F=new f(c[2],A,s.sparse.count*d);u!==null&&(S=new Gn(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let D=0,G=V.length;D<G;D++){const I=V[D];if(S.setX(I,F[D*d]),d>=2&&S.setY(I,F[D*d+1]),d>=3&&S.setZ(I,F[D*d+2]),d>=4&&S.setW(I,F[D*d+3]),d>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=M}return S})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,c=t.images[a];let u=this.textureLoader;if(c.uri){const d=i.manager.getHandler(c.uri);d!==null&&(u=d)}return this.loadTextureImage(e,a,u)}loadTextureImage(e,t,i){const s=this,a=this.json,c=a.textures[e],u=a.images[t],d=(u.uri||u.bufferView)+":"+c.sampler;if(this.textureCache[d])return this.textureCache[d];const f=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=c.name||u.name||"",m.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(m.name=u.uri);const v=(a.samplers||{})[c.sampler]||{};return m.magFilter=k0[v.magFilter]||Ri,m.minFilter=k0[v.minFilter]||Fr,m.wrapS=O0[v.wrapS]||Zo,m.wrapT=O0[v.wrapT]||Zo,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==Qn&&m.minFilter!==Ri,s.associations.set(m,{textures:e}),m}).catch(function(){return null});return this.textureCache[d]=f,f}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());const c=s.images[e],u=self.URL||self.webkitURL;let d=c.uri||"",f=!1;if(c.bufferView!==void 0)d=i.getDependency("bufferView",c.bufferView).then(function(p){f=!0;const v=new Blob([p],{type:c.mimeType});return d=u.createObjectURL(v),d});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const m=Promise.resolve(d).then(function(p){return new Promise(function(v,_){let M=v;t.isImageBitmapLoader===!0&&(M=function(E){const S=new Pn(E);S.needsUpdate=!0,v(S)}),t.load(el.resolveURL(p,a.path),M,void 0,_)})}).then(function(p){return f===!0&&u.revokeObjectURL(d),Or(p,c),p.userData.mimeType=c.mimeType||Hb(c.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",d),p});return this.sourceCache[e]=m,m}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(c){if(!c)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(c=c.clone(),c.channel=i.texCoord),a.extensions[Lt.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const d=a.associations.get(c);c=a.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(c,u),a.associations.set(c,d)}}return s!==void 0&&(c.colorSpace=s),e[t]=c,c})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+i.uuid;let d=this.cache.get(u);d||(d=new Nf,mr.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,d.sizeAttenuation=!1,this.cache.add(u,d)),i=d}else if(e.isLine){const u="LineBasicMaterial:"+i.uuid;let d=this.cache.get(u);d||(d=new Pv,mr.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,this.cache.add(u,d)),i=d}if(s||a||c){let u="ClonedMaterial:"+i.uuid+":";s&&(u+="derivative-tangents:"),a&&(u+="vertex-colors:"),c&&(u+="flat-shading:");let d=this.cache.get(u);d||(d=i.clone(),a&&(d.vertexColors=!0),c&&(d.flatShading=!0),s&&(d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(u,d),this.associations.set(d,this.associations.get(i))),i=d}e.material=i}getMaterialType(){return sl}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let c;const u={},d=a.extensions||{},f=[];if(d[Lt.KHR_MATERIALS_UNLIT]){const p=s[Lt.KHR_MATERIALS_UNLIT];c=p.getMaterialType(),f.push(p.extendParams(u,a,t))}else{const p=a.pbrMetallicRoughness||{};if(u.color=new xt(1,1,1),u.opacity=1,Array.isArray(p.baseColorFactor)){const v=p.baseColorFactor;u.color.setRGB(v[0],v[1],v[2],ei),u.opacity=v[3]}p.baseColorTexture!==void 0&&f.push(t.assignTexture(u,"map",p.baseColorTexture,kn)),u.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,u.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(u,"metalnessMap",p.metallicRoughnessTexture)),f.push(t.assignTexture(u,"roughnessMap",p.metallicRoughnessTexture))),c=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(e,u)})))}a.doubleSided===!0&&(u.side=mi);const m=a.alphaMode||vh.OPAQUE;if(m===vh.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,m===vh.MASK&&(u.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&c!==Ci&&(f.push(t.assignTexture(u,"normalMap",a.normalTexture)),u.normalScale=new it(1,1),a.normalTexture.scale!==void 0)){const p=a.normalTexture.scale;u.normalScale.set(p,p)}if(a.occlusionTexture!==void 0&&c!==Ci&&(f.push(t.assignTexture(u,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&c!==Ci){const p=a.emissiveFactor;u.emissive=new xt().setRGB(p[0],p[1],p[2],ei)}return a.emissiveTexture!==void 0&&c!==Ci&&f.push(t.assignTexture(u,"emissiveMap",a.emissiveTexture,kn)),Promise.all(f).then(function(){const p=new c(u);return a.name&&(p.name=a.name),Or(p,a),t.associations.set(p,{materials:e}),a.extensions&&Hs(s,p,a),p})}createUniqueName(e){const t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(u){return i[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(d){return F0(d,u,t)})}const c=[];for(let u=0,d=e.length;u<d;u++){const f=e[u],m=Vb(f),p=s[m];if(p)c.push(p.promise);else{let v;f.extensions&&f.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?v=a(f):v=F0(new gi,f,t),s[m]={primitive:f,promise:v},c.push(v)}}return Promise.all(c)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],c=a.primitives,u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d].material===void 0?Fb(this.cache):this.getDependency("material",c[d].material);u.push(m)}return u.push(t.loadGeometries(c)),Promise.all(u).then(function(d){const f=d.slice(0,d.length-1),m=d[d.length-1],p=[];for(let _=0,M=m.length;_<M;_++){const E=m[_],S=c[_];let x;const N=f[_];if(S.mode===Gi.TRIANGLES||S.mode===Gi.TRIANGLE_STRIP||S.mode===Gi.TRIANGLE_FAN||S.mode===void 0)x=a.isSkinnedMesh===!0?new fT(E,N):new zt(E,N),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),S.mode===Gi.TRIANGLE_STRIP?x.geometry=D0(x.geometry,lv):S.mode===Gi.TRIANGLE_FAN&&(x.geometry=D0(x.geometry,cf));else if(S.mode===Gi.LINES)x=new vT(E,N);else if(S.mode===Gi.LINE_STRIP)x=new If(E,N);else if(S.mode===Gi.LINE_LOOP)x=new _T(E,N);else if(S.mode===Gi.POINTS)x=new Lv(E,N);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(x.geometry.morphAttributes).length>0&&Bb(x,a),x.name=t.createUniqueName(a.name||"mesh_"+e),Or(x,a),S.extensions&&Hs(s,x,S),t.assignFinalMaterial(x),p.push(x)}for(let _=0,M=p.length;_<M;_++)t.associations.set(p[_],{meshes:e,primitives:_});if(p.length===1)return a.extensions&&Hs(s,p[0],a),p[0];const v=new Mn;a.extensions&&Hs(s,v,a),t.associations.set(v,{meshes:e});for(let _=0,M=p.length;_<M;_++)v.add(p[_]);return v})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Zn(dv.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Cf(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Or(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),c=s,u=[],d=[];for(let f=0,m=c.length;f<m;f++){const p=c[f];if(p){u.push(p);const v=new Et;a!==null&&v.fromArray(a.array,f*16),d.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Lf(u,d)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,c=[],u=[],d=[],f=[],m=[];for(let p=0,v=s.channels.length;p<v;p++){const _=s.channels[p],M=s.samplers[_.sampler],E=_.target,S=E.node,x=s.parameters!==void 0?s.parameters[M.input]:M.input,N=s.parameters!==void 0?s.parameters[M.output]:M.output;E.node!==void 0&&(c.push(this.getDependency("node",S)),u.push(this.getDependency("accessor",x)),d.push(this.getDependency("accessor",N)),f.push(M),m.push(E))}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(d),Promise.all(f),Promise.all(m)]).then(function(p){const v=p[0],_=p[1],M=p[2],E=p[3],S=p[4],x=[];for(let N=0,P=v.length;N<P;N++){const A=v[N],V=_[N],F=M[N],D=E[N],G=S[N];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const I=i._createAnimationTracks(A,V,F,D,G);if(I)for(let C=0;C<I.length;C++)x.push(I[C])}return new BT(a,void 0,x)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const c=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&c.traverse(function(u){if(u.isMesh)for(let d=0,f=s.weights.length;d<f;d++)u.morphTargetInfluences[d]=s.weights[d]}),c})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),c=[],u=s.children||[];for(let f=0,m=u.length;f<m;f++)c.push(i.getDependency("node",u[f]));const d=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(c),d]).then(function(f){const m=f[0],p=f[1],v=f[2];v!==null&&m.traverse(function(_){_.isSkinnedMesh&&_.bind(v,Gb)});for(let _=0,M=p.length;_<M;_++)m.add(p[_]);return m})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],c=a.name?s.createUniqueName(a.name):"",u=[],d=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return d&&u.push(d),a.camera!==void 0&&u.push(s.getDependency("camera",a.camera).then(function(f){return s._getNodeRef(s.cameraCache,a.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){u.push(f)}),this.nodeCache[e]=Promise.all(u).then(function(f){let m;if(a.isBone===!0?m=new Cv:f.length>1?m=new Mn:f.length===1?m=f[0]:m=new tn,m!==f[0])for(let p=0,v=f.length;p<v;p++)m.add(f[p]);if(a.name&&(m.userData.name=a.name,m.name=c),Or(m,a),a.extensions&&Hs(i,m,a),a.matrix!==void 0){const p=new Et;p.fromArray(a.matrix),m.applyMatrix4(p)}else a.translation!==void 0&&m.position.fromArray(a.translation),a.rotation!==void 0&&m.quaternion.fromArray(a.rotation),a.scale!==void 0&&m.scale.fromArray(a.scale);return s.associations.has(m)||s.associations.set(m,{}),s.associations.get(m).nodes=e,m}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new Mn;i.name&&(a.name=s.createUniqueName(i.name)),Or(a,i),i.extensions&&Hs(t,a,i);const c=i.nodes||[],u=[];for(let d=0,f=c.length;d<f;d++)u.push(s.getDependency("node",c[d]));return Promise.all(u).then(function(d){for(let m=0,p=d.length;m<p;m++)a.add(d[m]);const f=m=>{const p=new Map;for(const[v,_]of s.associations)(v instanceof mr||v instanceof Pn)&&p.set(v,_);return m.traverse(v=>{const _=s.associations.get(v);_!=null&&p.set(v,_)}),p};return s.associations=f(a),a})}_createAnimationTracks(e,t,i,s,a){const c=[],u=e.name?e.name:e.uuid,d=[];fs[a.path]===fs.weights?e.traverse(function(v){v.morphTargetInfluences&&d.push(v.name?v.name:v.uuid)}):d.push(u);let f;switch(fs[a.path]){case fs.weights:f=na;break;case fs.rotation:f=ia;break;case fs.position:case fs.scale:f=ra;break;default:switch(i.itemSize){case 1:f=na;break;case 2:case 3:default:f=ra;break}break}const m=s.interpolation!==void 0?Ob[s.interpolation]:il,p=this._getArrayFromAccessor(i);for(let v=0,_=d.length;v<_;v++){const M=new f(d[v]+"."+fs[a.path],t.array,p,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),c.push(M)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=gf(t.constructor),s=new Float32Array(t.length);for(let a=0,c=t.length;a<c;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof ia?kb:zv;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jb(o,e,t){const i=e.attributes,s=new Hr;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],d=u.min,f=u.max;if(d!==void 0&&f!==void 0){if(s.set(new z(d[0],d[1],d[2]),new z(f[0],f[1],f[2])),u.normalized){const m=gf(Yo[u.componentType]);s.min.multiplyScalar(m),s.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const u=new z,d=new z;for(let f=0,m=a.length;f<m;f++){const p=a[f];if(p.POSITION!==void 0){const v=t.json.accessors[p.POSITION],_=v.min,M=v.max;if(_!==void 0&&M!==void 0){if(d.setX(Math.max(Math.abs(_[0]),Math.abs(M[0]))),d.setY(Math.max(Math.abs(_[1]),Math.abs(M[1]))),d.setZ(Math.max(Math.abs(_[2]),Math.abs(M[2]))),v.normalized){const E=gf(Yo[v.componentType]);d.multiplyScalar(E)}u.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(u)}o.boundingBox=s;const c=new vr;s.getCenter(c.center),c.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=c}function F0(o,e,t){const i=e.attributes,s=[];function a(c,u){return t.getDependency("accessor",c).then(function(d){o.setAttribute(u,d)})}for(const c in i){const u=mf[c]||c.toLowerCase();u in o.attributes||s.push(a(i[c],u))}if(e.indices!==void 0&&!o.index){const c=t.getDependency("accessor",e.indices).then(function(u){o.setIndex(u)});s.push(c)}return Dt.workingColorSpace!==ei&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Dt.workingColorSpace}" not supported.`),Or(o,e),jb(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?zb(o,e.targets,t):o})}const z0={type:"change"},Ff={type:"start"},Bv={type:"end"},Fc=new al,B0=new ps,Xb=Math.cos(70*dv.DEG2RAD),Sn=new z,pi=2*Math.PI,Wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xh=1e-6;class Yb extends ub{constructor(e,t=null){super(e,t),this.state=Wt.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wo.ROTATE,MIDDLE:Wo.DOLLY,RIGHT:Wo.PAN},this.touches={ONE:Bo.ROTATE,TWO:Bo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new ji,this._lastTargetPosition=new z,this._quat=new ji().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new N0,this._sphericalDelta=new N0,this._scale=1,this._panOffset=new z,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new z,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Kb.bind(this),this._onPointerDown=qb.bind(this),this._onPointerUp=$b.bind(this),this._onContextMenu=iA.bind(this),this._onMouseWheel=Qb.bind(this),this._onKeyDown=eA.bind(this),this._onTouchStart=tA.bind(this),this._onTouchMove=nA.bind(this),this._onMouseDown=Zb.bind(this),this._onMouseMove=Jb.bind(this),this._interceptControlDown=rA.bind(this),this._interceptControlUp=sA.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(z0),this.update(),this.state=Wt.NONE}update(e=null){const t=this.object.position;Sn.copy(t).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pi:i>Math.PI&&(i-=pi),s<-Math.PI?s+=pi:s>Math.PI&&(s-=pi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const u=Sn.length();c=this._clampDistance(u*this._scale);const d=u-c;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),a=!!d}else if(this.object.isOrthographicCamera){const u=new z(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=d!==this.object.zoom;const f=new z(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),c=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<Xb?this.object.lookAt(this.target):(B0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(B0,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xh||this._lastTargetPosition.distanceToSquared(this.target)>xh?(this.dispatchEvent(z0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?pi/60*this.autoRotateSpeed*e:pi/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Sn.setFromMatrixColumn(t,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,t){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(t,1):(Sn.setFromMatrixColumn(t,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Sn.copy(s).sub(this.target);let a=Sn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,c=i.width,u=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/t.clientHeight),this._rotateUp(pi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(pi*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-pi*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(pi*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-pi*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/t.clientHeight),this._rotateUp(pi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new it,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function qb(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Kb(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function $b(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bv),this.state=Wt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Zb(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Wt.DOLLY;break;case Wo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Wt.ROTATE}break;case Wo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Wt.PAN}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Ff)}function Jb(o){switch(this.state){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Qb(o){this.enabled===!1||this.enableZoom===!1||this.state!==Wt.NONE||(o.preventDefault(),this.dispatchEvent(Ff),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Bv))}function eA(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function tA(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Bo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Wt.TOUCH_ROTATE;break;case Bo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Wt.TOUCH_PAN;break;default:this.state=Wt.NONE}break;case 2:switch(this.touches.TWO){case Bo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Wt.TOUCH_DOLLY_PAN;break;case Bo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Wt.TOUCH_DOLLY_ROTATE;break;default:this.state=Wt.NONE}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Ff)}function nA(o){switch(this._trackPointer(o),this.state){case Wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Wt.NONE}}function iA(o){this.enabled!==!1&&o.preventDefault()}function rA(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sA(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oA(){return new Wn({side:Jn,uniforms:{uLightPos:{value:new z},uLightDir:{value:new z(0,-1,0)},uCarinaY:{value:-12},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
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
    `})}function aA(){return new Wn({side:Pi,transparent:!0,depthWrite:!0,uniforms:{uOpacity:{value:1},uTime:{value:0},uCarinaY:{value:-12},uMotionScale:{value:1}},vertexShader:`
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
    `})}function lA(){return new Wn({transparent:!0,depthWrite:!1,side:mi,blending:Xs,uniforms:{uOpacity:{value:.78},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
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
    `})}function cA(){return new Wn({transparent:!0,depthWrite:!0,side:Pi,uniforms:{uOpacity:{value:.86},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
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
    `})}function uA(){return new Wn({transparent:!0,depthTest:!1,uniforms:{uTime:{value:0}},vertexShader:`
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
    `})}function dA(o){const e=new xt(o);return new Wn({transparent:!0,depthWrite:!1,side:mi,uniforms:{uColor:{value:e},uHighlight:{value:0},uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        float breath = sin(uTime * 1.45) * 0.020 * uMotionScale;
        float baseWeight = smoothstep(70.0, -110.0, position.y);
        vec3 p = position * vec3(1.0 + breath * (0.45 + 0.75 * baseWeight), 1.0 + breath * 0.32, 1.0 + breath * (0.45 + 0.85 * baseWeight));
        p.y -= breath * 14.5 * baseWeight;

        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform vec3 uColor;
      uniform float uHighlight;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        float ndv = abs(dot(N, V));
        float fresnel = pow(1.0 - ndv, 1.85);
        float shimmer = 0.94 + 0.06 * sin(uTime * 1.45 + vWorldPos.y * 0.025);

        vec3 innerCol = uColor * 0.32;
        vec3 edgeCol  = mix(uColor * 1.25, vec3(1.0, 0.98, 0.9), uHighlight * 0.35);
        vec3 col = mix(innerCol, edgeCol, fresnel) * shimmer;
        float baseAlpha = mix(0.08, 0.46, fresnel);
        float alpha = mix(baseAlpha, min(0.72, baseAlpha * 1.65), uHighlight);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function V0(o=!0){return new Wn({transparent:!0,depthWrite:!o,side:Pi,uniforms:{uTime:{value:0},uMotionScale:{value:1},uIsHeart:{value:o?1:0}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      uniform float uIsHeart;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      varying float vPulse;

      void main() {
        // ~72 BPM cardiac phase (1.2 Hz -> angular freq ~7.54 rad/s; double-peak lub-dub envelope)
        float phase = fract(uTime * 1.18);
        float systole = exp(-pow((phase - 0.16) / 0.075, 2.0));
        float dicrotic = 0.38 * exp(-pow((phase - 0.34) / 0.09, 2.0));
        float cardiacWave = (systole + dicrotic) * uMotionScale;

        // Traveling arterial pulse wave along descending aorta
        float artPhase = fract(uTime * 1.18 - (40.0 - position.y) * 0.0016);
        float artWave = exp(-pow((artPhase - 0.22) / 0.085, 2.0)) * uMotionScale;

        vec3 p = position;
        // Subtle respiratory diaphragm coupling
        float breathY = -sin(uTime * 1.45) * 2.2 * uMotionScale;
        if (uIsHeart > 0.5) {
          // Heart contracts slightly inward during systole around cardiac centroid
          vec3 center = vec3(11.4, -85.1, 11.1);
          p = center + (position - center) * (1.0 - cardiacWave * 0.032) + vec3(0.0, breathY, 0.0);
          vPulse = cardiacWave;
        } else {
          // Great vessels expand slightly outward during arterial pulse wave
          p = position + normal * (artWave * 0.55) + vec3(0.0, breathY * 0.35, 0.0);
          vPulse = artWave;
        }

        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uIsHeart;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      varying float vPulse;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        vec3 L1 = normalize(vec3(0.45, 0.72, 0.85));
        vec3 L2 = normalize(vec3(-0.6, -0.3, 0.5));
        float d1 = max(dot(N, L1), 0.0);
        float d2 = max(dot(N, L2), 0.0);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 2.1);

        vec3 base = uIsHeart > 0.5 ? vec3(0.76, 0.17, 0.28) : vec3(0.90, 0.20, 0.24);
        vec3 rim  = uIsHeart > 0.5 ? vec3(1.0, 0.48, 0.56) : vec3(1.0, 0.62, 0.52);
        vec3 col = base * (0.36 + d1 * 0.68 + d2 * 0.22) + rim * fres * (0.52 + vPulse * 0.32);

        vec3 H = normalize(L1 + V);
        col += vec3(1.0, 0.92, 0.90) * pow(max(dot(N, H), 0.0), 42.0) * (0.28 + vPulse * 0.18);

        float alpha = uIsHeart > 0.5 ? mix(0.24, 0.62, fres) : 0.80;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function hA(){return new Wn({transparent:!0,depthWrite:!1,side:Pi,uniforms:{uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uMotionScale;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        // Spine stays fixed (posterior z < -25); anterior/lateral ribs expand gently on inspiration
        float breath = sin(uTime * 1.45) * uMotionScale;
        float antWeight = smoothstep(-35.0, 45.0, position.z);
        float latWeight = smoothstep(20.0, 120.0, abs(position.x));
        vec3 p = position;
        p.z += breath * 2.4 * antWeight;
        p.x *= 1.0 + breath * 0.011 * latWeight;
        p.y += breath * 1.5 * antWeight;

        vec4 wp = modelMatrix * vec4(p, 1.0);
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        vec3 L = normalize(vec3(0.4, 0.75, 0.85));
        float diff = max(dot(N, L), 0.0);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 1.9);
        vec3 bone = vec3(0.88, 0.85, 0.78);
        vec3 col = bone * (0.38 + diff * 0.62) + vec3(0.96, 0.94, 0.88) * fres * 0.36;
        float alpha = mix(0.16, 0.44, fres);
        gl_FragColor = vec4(col, alpha);
      }
    `})}class fA{constructor(e){this.tree=e,this.byId=new Map;for(const t of e.branches)this.byId.set(t.id,t);this.activeRoute=[...e.defaultPath],this.selectedChild=new Map;for(let t=0;t<this.activeRoute.length-1;t++)this.selectedChild.set(this.activeRoute[t],this.activeRoute[t+1]);for(const t of e.branches)if(t.childrenIds.length>0&&!this.selectedChild.has(t.id)){let i=t.childrenIds[0];for(const s of t.childrenIds)this.byId.get(s).subtreeLengthMm>this.byId.get(i).subtreeLengthMm&&(i=s);this.selectedChild.set(t.id,i)}this.routeVersion=0,this.routeCurve=null,this.routeSamples=[],this.totalCurveLen=1,this.branchSpans=[],this.distMm=14,this.targetDistMm=14,this.velocity=0,this.smoothPos=new z,this.smoothTangent=new z(0,-1,0),this.smoothUp=new z(0,0,1),this.initialized=!1,this.rebuildRouteCurve(),this.resetToStart()}rebuildRouteCurve(){const e=[],t=[],i=[];let s=0;for(let a=0;a<this.activeRoute.length;a++){const c=this.byId.get(this.activeRoute[a]),u=s,d=c.points,f=a===0?0:1;for(let m=f;m<d.length;m++){const p=d[m],v=new z(p.p[0],p.p[1],p.p[2]);if(e.length>0){const _=v.distanceTo(e[e.length-1]);if(_<.25)continue;s+=_}e.push(v),t.push({s,pos:v,r:p.r,uvw:p.uvw,branchId:c.id,localT:m/Math.max(d.length-1,1)})}i.push({branchId:c.id,startS:u,endS:s})}if(e.length>=5)for(let a=0;a<2;a++)for(let c=1;c<e.length-1;c++)e[c].lerpVectors(e[c],e[c-1].clone().add(e[c+1]).multiplyScalar(.5),.22);this.routeCurve=new Nv(e,!1,"centripetal",.5),this.routeSamples=t,this.totalCurveLen=Math.max(s,1),this.branchSpans=i,this.routeVersion++}resetToStart(){this.activeRoute=[...this.tree.defaultPath],this.rebuildRouteCurve(),this.distMm=Math.min(14,this.totalCurveLen*.1),this.targetDistMm=this.distMm,this.velocity=0,this.initialized=!1,this.getState(.016,0)}getBranchSpanAtDist(e){for(let t=0;t<this.branchSpans.length;t++){const i=this.branchSpans[t];if(e<=i.endS||t===this.branchSpans.length-1)return{index:t,...i}}return{index:0,branchId:this.activeRoute[0],startS:0,endS:this.totalCurveLen}}rebuildRouteTail(e){const t=this.activeRoute.slice(0,e+1);let i=t[t.length-1];for(;;){const s=this.byId.get(i);if(!s||s.childrenIds.length===0)break;const a=this.selectedChild.get(i)??s.childrenIds[0];t.push(a),i=a}this.activeRoute=t,this.rebuildRouteCurve(),this.distMm=Math.min(this.distMm,this.totalCurveLen-2),this.targetDistMm=Math.min(this.targetDistMm,this.totalCurveLen-2)}selectBranchStep(e){const t=this.getBranchSpanAtDist(this.distMm),i=this.byId.get(t.branchId);if(!i||i.childrenIds.length<2)return!1;const s=this.selectedChild.get(i.id)??i.childrenIds[0],c=(i.childrenIds.indexOf(s)+e+i.childrenIds.length)%i.childrenIds.length;return this.selectedChild.set(i.id,i.childrenIds[c]),this.rebuildRouteTail(t.index),!0}selectBranchById(e){const t=this.getBranchSpanAtDist(this.distMm),i=this.byId.get(t.branchId);return!i||!i.childrenIds.includes(e)?!1:(this.selectedChild.set(i.id,e),this.rebuildRouteTail(t.index),!0)}jumpToBranch(e,t=.5){if(!this.byId.has(e))return!1;const i=[];let s=e;for(;s!==-1&&s!==void 0;){i.push(s);const d=this.byId.get(s);s=d?d.parentId:-1}const a=i.reverse();for(let d=0;d<a.length-1;d++)this.selectedChild.set(a[d],a[d+1]);let c=e;for(;;){const d=this.byId.get(c);if(!d||!d.childrenIds||d.childrenIds.length===0)break;const f=this.selectedChild.get(c)??d.childrenIds[0];a.push(f),c=f}this.activeRoute=a,this.rebuildRouteCurve();const u=this.branchSpans.find(d=>d.branchId===e);return u&&(this.distMm=u.startS+(u.endS-u.startS)*Math.max(.05,Math.min(.92,t)),this.targetDistMm=this.distMm,this.velocity=0,this.initialized=!1),!0}nudge(e){this.targetDistMm=Math.max(4,Math.min(this.totalCurveLen-3,this.targetDistMm+e))}sampleMeta(e){const t=this.routeSamples;if(t.length===0)return{r:5,uvw:[.5,.5,.5]};if(e<=t[0].s)return{r:t[0].r,uvw:t[0].uvw};if(e>=t[t.length-1].s)return{r:t[t.length-1].r,uvw:t[t.length-1].uvw};let i=0,s=t.length-1;for(;i+1<s;){const d=i+s>>1;t[d].s<=e?i=d:s=d}const a=t[i],c=t[s],u=(e-a.s)/Math.max(c.s-a.s,1e-5);return{r:a.r+(c.r-a.r)*u,uvw:[a.uvw[0]+(c.uvw[0]-a.uvw[0])*u,a.uvw[1]+(c.uvw[1]-a.uvw[1])*u,a.uvw[2]+(c.uvw[2]-a.uvw[2])*u]}}getState(e=.016,t=0){if(Math.abs(t)>.01){const E=1-Math.exp(-e*6.5);this.velocity+=(t-this.velocity)*E,this.distMm=Math.max(4,Math.min(this.totalCurveLen-3,this.distMm+this.velocity*e)),this.targetDistMm=this.distMm}else{this.velocity*=Math.exp(-e*8.5),this.distMm=Math.max(4,Math.min(this.totalCurveLen-3,this.distMm+this.velocity*e));const E=this.targetDistMm-this.distMm;Math.abs(E)>.01?this.distMm+=E*(1-Math.exp(-e*11)):this.targetDistMm=this.distMm}const i=Math.max(.001,Math.min(.999,this.distMm/this.totalCurveLen)),s=Math.max(.002,Math.min(.9995,(this.distMm+11)/this.totalCurveLen)),a=this.routeCurve.getPoint(i),u=this.routeCurve.getPoint(s).sub(a);if(u.lengthSq()<1e-6&&u.copy(this.routeCurve.getTangent(i)),u.normalize(),!this.initialized)this.smoothPos.copy(a),this.smoothTangent.copy(u),this.smoothUp.set(0,0,1),this.initialized=!0;else{const E=1-Math.exp(-e*14),S=1-Math.exp(-e*6.5);this.smoothPos.lerp(a,E),this.smoothTangent.lerp(u,S).normalize();const x=new z(0,0,1),N=this.smoothTangent.clone().multiplyScalar(x.dot(this.smoothTangent));x.sub(N),x.lengthSq()>.01&&(x.normalize(),this.smoothUp.lerp(x,1-Math.exp(-e*4)).normalize());const P=new z().crossVectors(this.smoothTangent,this.smoothUp).normalize();this.smoothUp.crossVectors(P,this.smoothTangent).normalize()}const d=this.sampleMeta(this.distMm),f=this.getBranchSpanAtDist(this.distMm),m=this.byId.get(f.branchId),p=Math.max(0,f.endS-this.distMm),_=m.id===this.tree.carinaBranchId&&p<26?"隆嵴前":m.name||"支气管",M=[];if(m.childrenIds.length>=2&&p<40){const E=this.selectedChild.get(m.id)??m.childrenIds[0];m.id===this.tree.carinaBranchId&&M.push({id:"carina",label:"隆嵴",pos:new z(...this.tree.carinaPos),isCarina:!0,selected:!1,branchId:null});for(const S of m.childrenIds){const x=this.byId.get(S),N=Math.min(3,x.points.length-1),P=x.points[N].p;M.push({id:`br-${S}`,label:x.shortName||x.name,pos:new z(P[0],P[1],P[2]),isCarina:!1,selected:S===E,branchId:S})}}return{pos:this.smoothPos.clone(),tangent:this.smoothTangent.clone(),up:this.smoothUp.clone(),radiusMm:d.r,arcLengthMm:this.distMm,totalRouteMm:this.totalCurveLen,routeFraction:i,uvw:d.uvw,branchId:m.id,displayName:_,upcomingLabels:M}}}function pA({volumeBytes:o,meta:e,initialUvw:t,syncRef:i,triplanar:s,onToggleTriplanar:a,onWheelScrub:c,isMobile:u=!1}){const d=Ne.useRef(null),f=Ne.useRef(null),m=Ne.useRef(null),p=Ne.useRef(null),v=Ne.useRef({axial:null,coronal:null,sagittal:null}),_=Ne.useRef(t||[.5,.5,.5]),[M,E]=Ne.useState(!1),S=e.origShape[2],x=u?s?96:120:s?160:188,N=!u||M;Ne.useEffect(()=>{if(!o||!N)return;const A=Math.min(window.devicePixelRatio||1,2),V=Math.round(x*A),F=B=>B?(B.width=V,B.height=V,new X0(B,o,e)):null,D=F(d.current),G=s?F(f.current):null,I=s?F(m.current):null;v.current={axial:D,coronal:G,sagittal:I};const C=B=>{_.current=B;const[he,te,ge]=B,$=e.defaultWW||1400,fe=e.defaultWL||-300;if(D&&D.render({plane:0,slice:ge,ww:$,wl:fe,zoom:1,pan:[0,0],showCrosshair:!0,crossUV:[1-he,1-te]}),G&&G.render({plane:1,slice:te,ww:$,wl:fe,zoom:1,pan:[0,0],showCrosshair:!0,crossUV:[1-he,1-ge]}),I&&I.render({plane:2,slice:he,ww:$,wl:fe,zoom:1,pan:[0,0],showCrosshair:!0,crossUV:[1-te,1-ge]}),p.current){const ce=Math.max(1,Math.min(S,Math.round((1-ge)*(S-1))+1));p.current.textContent=`${ce}/${S}`}};return i&&(i.current=C),C(_.current),()=>{i&&i.current===C&&(i.current=null),D==null||D.dispose(),G==null||G.dispose(),I==null||I.dispose(),v.current={axial:null,coronal:null,sagittal:null}}},[o,e,s,x,S,i,N]);const P=A=>{A.preventDefault(),A.stopPropagation();const V=Math.sign(A.deltaY)*(Math.abs(A.deltaY)>35?6.5:2.8);c==null||c(V)};return u&&!M?w.jsxs("button",{className:"glass-pill",onClick:()=>E(!0),style:{position:"fixed",right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 58px)",padding:"6px 11px",display:"inline-flex",alignItems:"center",gap:5,fontSize:11.5,color:"#7cf0d4",borderColor:"rgba(124,240,212,0.38)",cursor:"pointer",zIndex:22},children:[w.jsx("span",{children:"◇ 同步 CT"}),w.jsx(Dx,{size:13})]}):w.jsxs("div",{className:"glass-card",title:"在同步 CT 上滑动滚轮，可双向联动气道漫游与全局透视位置",onWheel:P,style:{position:u?"fixed":"absolute",right:u?10:20,bottom:u?"calc(env(safe-area-inset-bottom, 0px) + 58px)":20,padding:u?8:10,width:x+(u?18:22),display:"flex",flexDirection:"column",alignItems:"center",gap:u?6:8,zIndex:22,borderColor:"rgba(255,255,255,0.16)",boxShadow:"0 12px 40px rgba(0,0,0,0.7)",transition:"width 0.22s ease",cursor:"ns-resize"},children:[w.jsxs("div",{style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",gap:4},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,fontSize:10.5,whiteSpace:"nowrap"},children:[w.jsx("span",{style:{color:"var(--mint)"},children:"◇"}),w.jsx("span",{style:{fontWeight:500,color:"rgba(255,255,255,0.9)"},children:"CT"}),w.jsxs("span",{ref:p,className:"mono",style:{fontSize:9.5,color:"var(--text-secondary)"},children:["1/",S]})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[w.jsxs("button",{onClick:a,style:{display:"inline-flex",alignItems:"center",gap:3,padding:"2px 6px",borderRadius:999,border:"1px solid",borderColor:s?"var(--mint)":"rgba(255,255,255,0.18)",background:s?"var(--mint)":"rgba(255,255,255,0.08)",color:s?"#051f1a":"rgba(255,255,255,0.85)",fontSize:10,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:[s?w.jsx(Ux,{size:9}):w.jsx(zx,{size:9}),w.jsx("span",{children:"三平面"})]}),u&&w.jsx("button",{onClick:()=>E(!1),style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:20,height:20,borderRadius:999,border:"1px solid rgba(255,255,255,0.16)",background:"rgba(255,255,255,0.06)",color:"#fff",cursor:"pointer"},children:w.jsx(Lx,{size:11})})]})]}),w.jsxs("div",{style:{position:"relative",width:x,height:x},children:[w.jsx("canvas",{ref:d,style:{width:x,height:x,display:"block",borderRadius:8,background:"#000"}}),w.jsx("span",{className:"mono",style:{position:"absolute",left:5,top:3,fontSize:9,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"R"}),w.jsx("span",{className:"mono",style:{position:"absolute",right:5,top:3,fontSize:9,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"L"}),s&&w.jsx("span",{style:{position:"absolute",left:5,bottom:4,fontSize:9.5,color:"rgba(255,255,255,0.85)",textShadow:"0 1px 3px #000"},children:"轴位"})]}),s&&w.jsxs(w.Fragment,{children:[w.jsxs("div",{style:{position:"relative",width:x,height:x},children:[w.jsx("canvas",{ref:f,style:{width:x,height:x,display:"block",borderRadius:8,background:"#000"}}),w.jsx("span",{className:"mono",style:{position:"absolute",left:5,top:3,fontSize:9,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"R"}),w.jsx("span",{className:"mono",style:{position:"absolute",right:5,top:3,fontSize:9,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"L"}),w.jsx("span",{style:{position:"absolute",left:5,bottom:4,fontSize:9.5,color:"rgba(255,255,255,0.85)",textShadow:"0 1px 3px #000"},children:"冠状位"})]}),w.jsxs("div",{style:{position:"relative",width:x,height:x},children:[w.jsx("canvas",{ref:m,style:{width:x,height:x,display:"block",borderRadius:8,background:"#000"}}),w.jsx("span",{className:"mono",style:{position:"absolute",left:5,top:3,fontSize:9,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"A"}),w.jsx("span",{className:"mono",style:{position:"absolute",right:5,top:3,fontSize:9,color:"rgba(255,255,255,0.75)",textShadow:"0 1px 3px #000"},children:"P"}),w.jsx("span",{style:{position:"absolute",left:5,bottom:4,fontSize:9.5,color:"rgba(255,255,255,0.85)",textShadow:"0 1px 3px #000"},children:"矢状位"})]})]})]})}function mA({mode:o,setMode:e,treeData:t,atlasItems:i=[],meta:s,volumeBytes:a,showHud:c,portalActive:u=!1,isMobile:d=!1,pendingFocusAtom:f=null}){const m=Ne.useRef(null),p=Ne.useRef(null),v=Ne.useRef(null),_=Ne.useRef(null),M=Ne.useRef(null),E=Ne.useRef(o);E.current=o;const S=Ne.useRef(u);S.current=u;const x=Ne.useRef(d);x.current=d;const N=Ne.useRef(i);N.current=i;const[P,A]=Ne.useState("core"),V=Ne.useRef("core");V.current=P;const[F,D]=Ne.useState(!1),[G,I]=Ne.useState("all"),[C,B]=Ne.useState(null),he=Ne.useRef(null);he.current=C;const[te,ge]=Ne.useState(!1),[$,fe]=Ne.useState({displayName:"气管",initialUvw:[.5,.5,.5],upcomingLabels:[],atlasPins:[],currentPosScreen:null}),[ce,W]=Ne.useState({airway:!0,lobeColor:!0,lungs:!0,vessels:!0,heartAorta:!0,esophagus:!1,skeleton:!1,lymph:!1,airflow:!0}),ue=Ne.useRef(ce);ue.current=ce;const[oe,O]=Ne.useState({lobe_rul:!0,lobe_rml:!0,lobe_rll:!0,lobe_lul:!0,lobe_lll:!0}),ne=Ne.useRef(oe);ne.current=oe;const[He,Q]=Ne.useState(!1),pe=Ne.useRef({w:!1,s:!1}),[we,ye]=Ne.useState({w:!1,s:!1,left:!1,right:!1,drag:!1,space:!1}),[De,Be]=Ne.useState(0),[Ke,yt]=Ne.useState(!1),[lt,wt]=Ne.useState(!1),Y=Ne.useRef(!1);Y.current=lt;const[jt,dt]=Ne.useState(!1),Z=Ne.useRef(!1);Z.current=jt;const me=Ne.useRef({active:!1,targetPos:new z(0,12,335),targetLook:new z(0,-10,0)}),ke=Ne.useRef({yaw:0,pitch:0,targetYaw:0,targetPitch:0,dragging:!1,lastX:0,lastY:0}),be=Ne.useRef(null);!p.current&&t&&(p.current=new fA(t));const L=Ne.useCallback(U=>{if(!U)return;B(U),dt(!1),x.current&&(D(!1),ge(!1)),U.requiresGlobal&&E.current!=="global"?e("global"):(E.current==="broncho"||E.current==="ct")&&e("3d"),W(Pe=>({...Pe,vessels:U.enablesVessels?!0:Pe.vessels,lungs:U.enablesLobeColor||U.lobeKey?!0:Pe.lungs,lobeColor:U.enablesLobeColor?!0:Pe.lobeColor,heartAorta:U.enablesMediastinum&&U.id!=="esophagus"?!0:Pe.heartAorta,esophagus:U.id==="esophagus"?!0:Pe.esophagus,skeleton:U.enablesSkeleton?!0:Pe.skeleton,lymph:U.enablesLymph||U.isLymphNode?!0:Pe.lymph})),U.lobeKey&&O(Pe=>({...Pe,[U.lobeKey]:!0}));const Te=new z(...U.pos),ze=x.current?U.requiresGlobal?310:230:U.requiresGlobal?260:185,Me=new z(U.side==="left"?-36:36,16,ze);if(me.current={active:!0,targetPos:Te.clone().add(Me),targetLook:Te.clone()},s&&v.current){const[Pe,qe,Ve]=s.zooms,[Ge,ft,Se]=s.centerRasMm,[ot,H,Le]=s.origShape,ie=Math.max(.01,Math.min(.99,(Ge-Te.x)/Pe/(ot-1))),de=Math.max(.01,Math.min(.99,(ft+Te.z)/qe/(H-1))),Ae=Math.max(.01,Math.min(.99,(Se+Te.y)/Ve/(Le-1)));v.current([ie,de,Ae])}},[s,e]);Ne.useEffect(()=>{f!=null&&f.item&&L(f.item)},[f,L]);const b=Ne.useCallback(U=>{p.current&&U.branchId!==void 0&&p.current.jumpToBranch(U.branchId,U.branchFrac??.5),D(!1),B(null),e("broncho")},[e]);Ne.useEffect(()=>{const U=ze=>{var Pe,qe;if(E.current==="ct")return;const Me=ze.key.toLowerCase();Me==="w"||ze.key==="ArrowUp"?(pe.current.w=!0,wt(!1),ye(Ve=>Ve.w?Ve:{...Ve,w:!0})):Me==="s"||ze.key==="ArrowDown"?(pe.current.s=!0,wt(!1),ye(Ve=>Ve.s?Ve:{...Ve,s:!0})):ze.key==="ArrowLeft"?(ze.preventDefault(),(Pe=p.current)==null||Pe.selectBranchStep(-1),ye(Ve=>({...Ve,left:!0})),setTimeout(()=>ye(Ve=>({...Ve,left:!1})),180)):ze.key==="ArrowRight"?(ze.preventDefault(),(qe=p.current)==null||qe.selectBranchStep(1),ye(Ve=>({...Ve,right:!0})),setTimeout(()=>ye(Ve=>({...Ve,right:!1})),180)):ze.code==="Space"&&(ze.preventDefault(),E.current==="broncho"?e("global"):E.current==="global"&&e("broncho"),ye(Ve=>({...Ve,space:!0})),setTimeout(()=>ye(Ve=>({...Ve,space:!1})),200))},Te=ze=>{const Me=ze.key.toLowerCase();Me==="w"||ze.key==="ArrowUp"?(pe.current.w=!1,ye(Pe=>({...Pe,w:!1}))):(Me==="s"||ze.key==="ArrowDown")&&(pe.current.s=!1,ye(Pe=>({...Pe,s:!1})))};return window.addEventListener("keydown",U),window.addEventListener("keyup",Te),()=>{window.removeEventListener("keydown",U),window.removeEventListener("keyup",Te)}},[e]),Ne.useEffect(()=>{var jr;const U=m.current;if(!U||!t)return;const ze=((jr=window.matchMedia)==null?void 0:jr.call(window,"(prefers-reduced-motion: reduce)").matches)?0:1,Me=new uT;Me.background=new xt(329482);const Pe=new qT(14412542,1976635,1.05),qe=new pf(16775149,1.35);qe.position.set(160,220,260);const Ve=new pf(8246268,.85);Ve.position.set(-180,-80,-180),Me.add(Pe,qe,Ve);const Ge=U.clientWidth||window.innerWidth,ft=U.clientHeight||window.innerHeight,Se=new Zn(46,Ge/ft,.35,2400);Se.position.set(0,14,Ge<768?410:335);const ot=new cT({antialias:!0,alpha:!1,powerPreference:"high-performance"});ot.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),ot.setSize(Ge,ft),ot.toneMapping=$0,ot.toneMappingExposure=1.08,U.appendChild(ot.domElement);const H=new Yb(Se,ot.domElement);H.enableDamping=!0,H.dampingFactor=.065,H.minDistance=75,H.maxDistance=760,H.target.set(0,-12,0);const Le=()=>{me.current.active=!1};H.addEventListener("start",Le),be.current=()=>{Se.up.set(0,1,0);const at=x.current?460:395,We=x.current?405:325;me.current={active:!0,targetPos:new z(0,14,E.current==="global"?at:We),targetLook:new z(0,-14,0)},B(null)};const ie=oA();ie.uniforms.uCarinaY.value=t.carinaPos[1],ie.uniforms.uMotionScale.value=ze;const de=aA();de.uniforms.uCarinaY.value=t.carinaPos[1],de.uniforms.uMotionScale.value=ze;const Ae=lA();Ae.uniforms.uMotionScale.value=ze;const _e=cA();_e.uniforms.uMotionScale.value=ze;const $e=uA(),_t={},Xt={};for(const at of dg){const We=dA(at.hex);We.uniforms.uMotionScale.value=ze,_t[at.key]=We}const bt=V0(!0);bt.uniforms.uMotionScale.value=ze;const $t=V0(!1);$t.uniforms.uMotionScale.value=ze;const on=new sl({color:12616956,emissive:4988309,emissiveIntensity:.25,roughness:.5,transparent:!0,opacity:.68}),vi=hA();vi.uniforms.uMotionScale.value=ze;const Li=new Mn,_i=new Mn,ti=new Mn,xi=new Mn,Ii=new Mn,ni=new Mn,yr=new Mn,Xi=new Mn,Ni=new Mn,In=new Mn;Me.add(Li,_i,ti,xi,Ii,ni,yr,Xi,Ni,In);const $s=new Ho(5.2,18,18),Zs=new Ho(7.8,16,16),Ss=[];(()=>{for(;Ni.children.length;)Ni.remove(Ni.children[0]);Ss.length=0;const at=(N.current||[]).filter(We=>We.isLymphNode);for(const We of at){const gt=new Mn;gt.position.set(...We.pos);const It=new zt($s,new sl({color:16498468,emissive:14251782,emissiveIntensity:.55,roughness:.25})),Yt=new zt(Zs,new Ci({color:16639626,transparent:!0,opacity:.22,depthWrite:!1}));It.renderOrder=14,Yt.renderOrder=13,gt.add(It,Yt),gt.userData={id:We.id},Ni.add(gt),Ss.push(gt)}})();let q=null,se=null,ae=-1,K=0;const Oe=new Ci({color:3003583,transparent:!0,opacity:.28,depthTest:!1}),Ue=at=>{if(ae===at.routeVersion||!at.routeCurve)return;ae=at.routeVersion,q&&(In.remove(q),q.geometry.dispose()),se&&(In.remove(se),se.geometry.dispose());const We=new Jc(at.routeCurve,220,1.35,8,!1),gt=new Jc(at.routeCurve,220,2.9,8,!1);K=We.index?We.index.count:We.attributes.position.count,q=new zt(We,$e),se=new zt(gt,Oe),q.renderOrder=16,se.renderOrder=15,In.add(se,q)},Je=110,tt=new Float32Array(Je*3),pt=Array.from({length:Je},(at,We)=>({offset:We/Je,speed:.14+We%7*.015,jitterAngle:We*2.39996,jitterRad:.4+We%5*.35})),ht=new gi;ht.setAttribute("position",new Gn(tt,3));const Qe=new Lv(ht,new Nf({color:11006928,size:2.5,transparent:!0,opacity:.72,blending:wh,depthWrite:!1}));Qe.renderOrder=18,Me.add(Qe);const Ct=new zt(new Ho(3,20,20),new Ci({color:16777215,depthTest:!1}));Ct.renderOrder=20;const Pt=new zt(new Zc(4.5,6.2,32),new Ci({color:8188116,side:mi,transparent:!0,opacity:.9,depthTest:!1}));Pt.renderOrder=21,In.add(Ct,Pt);const Mt=new Mn,pn=new zt(new Ho(3.4,20,20),new Ci({color:16639626,depthTest:!1})),mt=new zt(new Zc(5.5,7.6,36),new Ci({color:8188116,side:mi,transparent:!0,opacity:.95,depthTest:!1}));pn.renderOrder=24,mt.renderOrder=25,Mt.add(pn,mt),Mt.visible=!1,Me.add(Mt);const et=new db;et.load("./data/airway.glb",at=>{at.scene.traverse(We=>{We.isMesh&&(We.geometry.computeVertexNormals(),Li.add(new zt(We.geometry,ie)),_i.add(new zt(We.geometry,de)))})});let ii=!1,Nt=!1,mn=!1,ri=!1,an=!1;const Di=()=>{ii||(ii=!0,et.load("./data/lungs.glb",at=>{at.scene.traverse(We=>{if(We.isMesh){We.geometry.computeVertexNormals();const gt=new zt(We.geometry,Ae);gt.renderOrder=2,ti.add(gt)}})},void 0,()=>{}))},Bt=()=>{Nt||(Nt=!0,et.load("./data/lobes.glb",at=>{at.scene.traverse(We=>{var gt;if(We.isMesh){We.geometry.computeVertexNormals();const It=(We.name||((gt=We.parent)==null?void 0:gt.name)||"").toLowerCase(),vn=Object.keys(_t).find(cn=>It.includes(cn))||"lobe_rul",Si=new zt(We.geometry,_t[vn]);Si.renderOrder=3,Si.userData.lobeKey=vn,xi.add(Si),Xt[vn]=Si}})},void 0,()=>{}))},si=()=>{mn||(mn=!0,et.load("./data/vessels.glb",at=>{at.scene.traverse(We=>{if(We.isMesh){We.geometry.computeVertexNormals();const gt=new zt(We.geometry,_e);gt.renderOrder=1,Ii.add(gt)}})},void 0,()=>{}))},Yi=()=>{ri||(ri=!0,et.load("./data/mediastinum.glb",at=>{at.scene.traverse(We=>{var gt;if(We.isMesh){We.geometry.computeVertexNormals();const It=(We.name||((gt=We.parent)==null?void 0:gt.name)||"").toLowerCase();if(It.includes("esophagus")){const Yt=new zt(We.geometry,on);Yt.renderOrder=4,yr.add(Yt)}else if(It.includes("heart")){const Yt=new zt(We.geometry,bt);Yt.renderOrder=2,ni.add(Yt)}else{const Yt=new zt(We.geometry,$t);Yt.renderOrder=5,ni.add(Yt)}}})},void 0,()=>{}))},Nn=()=>{an||(an=!0,et.load("./data/skeleton.glb",at=>{at.scene.traverse(We=>{if(We.isMesh){We.geometry.computeVertexNormals();const gt=new zt(We.geometry,vi);gt.renderOrder=1,Xi.add(gt)}})},void 0,()=>{}))},jn=()=>{const at=U.clientWidth||window.innerWidth,We=U.clientHeight||window.innerHeight;Se.aspect=at/We,Se.updateProjectionMatrix(),ot.setSize(at,We)};window.addEventListener("resize",jn);const gn=ot.domElement,Ms=at=>{E.current==="broncho"&&(ke.current.dragging=!0,ke.current.lastX=at.clientX,ke.current.lastY=at.clientY,yt(!0),ye(We=>({...We,drag:!0})))},Js=at=>{if(!ke.current.dragging||E.current!=="broncho")return;const We=at.clientX-ke.current.lastX,gt=at.clientY-ke.current.lastY;ke.current.lastX=at.clientX,ke.current.lastY=at.clientY;const It=55*Math.PI/180;ke.current.targetYaw=Math.max(-It,Math.min(It,ke.current.targetYaw-We*.005)),ke.current.targetPitch=Math.max(-It*.7,Math.min(It*.7,ke.current.targetPitch-gt*.0045)),Be(Math.round(-ke.current.targetYaw*180/Math.PI))},kt=()=>{ke.current.dragging&&(ke.current.dragging=!1,yt(!1),ye(at=>({...at,drag:!1})))};gn.addEventListener("pointerdown",Ms),window.addEventListener("pointermove",Js),window.addEventListener("pointerup",kt);let Wr=E.current,ca=0,Es=0,ua=performance.now(),Qs=0,eo=performance.now(),to=60;const Sr=new z,yi=new z,Ui=at=>{if(Sr.copy(at).project(Se),Sr.z>1)return null;const We=U.clientWidth||window.innerWidth,gt=U.clientHeight||window.innerHeight;return{x:(Sr.x*.5+.5)*We,y:(-Sr.y*.5+.5)*gt}},qi=at=>{var Xr;Es=requestAnimationFrame(qi);const We=Math.min(.05,(at-ua)/1e3);ua=at;const gt=at*.001,It=E.current,Yt=p.current,vn=ue.current;ie.uniforms.uTime.value=gt,de.uniforms.uTime.value=gt,Ae.uniforms.uTime.value=gt,_e.uniforms.uTime.value=gt,$e.uniforms.uTime.value=gt,bt.uniforms.uTime.value=gt,$t.uniforms.uTime.value=gt,vi.uniforms.uTime.value=gt;for(const St of Object.keys(_t))_t[St].uniforms.uTime.value=gt;if(It!==Wr){const St=x.current;It==="3d"?(Se.up.set(0,1,0),Se.fov=St?48:44,Se.updateProjectionMatrix(),(Wr==="broncho"||Wr==="ct")&&(Se.position.set(0,6,145),H.target.set(0,-10,0)),me.current={active:!0,targetPos:new z(0,12,St?405:325),targetLook:new z(0,-10,0)}):It==="global"?(Se.up.set(0,1,0),Se.fov=St?50:46,Se.updateProjectionMatrix(),Wr==="broncho"&&(Se.position.set(Yt.smoothPos.x*.5,Yt.smoothPos.y+15,185),H.target.copy(Yt.smoothPos)),me.current={active:!0,targetPos:new z(0,14,St?470:395),targetLook:new z(0,-14,0)}):It==="broncho"&&(me.current.active=!1,Se.fov=68,Se.updateProjectionMatrix(),ke.current.targetYaw=0,ke.current.targetPitch=0,Be(0)),Wr=It}let Si=0;(It==="broncho"||It==="global")&&(pe.current.w?Si=28:pe.current.s?Si=-28:Y.current&&It==="broncho"&&(Si=16.5));const cn=Yt.getState(We,Si),ul=It==="broncho"||It==="ct"&&S.current,un=It==="global";Li.visible=ul,_i.visible=It==="3d"||un&&vn.airway,ti.visible=un&&vn.lungs&&!vn.lobeColor,xi.visible=un&&vn.lungs&&vn.lobeColor,Ii.visible=un&&vn.vessels,ni.visible=un&&vn.heartAorta,yr.visible=un&&vn.esophagus,Xi.visible=un&&vn.skeleton,Ni.visible=un&&vn.lymph,In.visible=un,Qe.visible=un&&vn.airflow&&ze>0,H.enabled=It==="3d"||un,ti.visible&&Di(),xi.visible&&Bt(),Ii.visible&&si(),(ni.visible||yr.visible)&&Yi(),Xi.visible&&Nn();const oi=he.current;if(xi.visible){const St=ne.current;for(const qt of Object.keys(_t)){const Zt=Xt[qt];Zt&&(Zt.visible=!!St[qt]);const ai=(oi==null?void 0:oi.lobeKey)===qt?1:0;_t[qt].uniforms.uHighlight.value+=(ai-_t[qt].uniforms.uHighlight.value)*Math.min(1,We*8)}}if(Ni.visible)for(const St of Ss){const Zt=(oi==null?void 0:oi.id)===St.userData.id?1.45+Math.sin(gt*5)*.16:1+Math.sin(gt*2.5)*.06;St.scale.setScalar(Zt)}if(oi&&(It==="3d"||un)?(Mt.visible=!0,Mt.position.set(...oi.pos),mt.lookAt(Se.position),mt.scale.setScalar(1+Math.sin(gt*4.5)*.16)):Mt.visible=!1,It==="ct"){Se.fov=64,Se.updateProjectionMatrix();const St=new z(...t.carinaPos),qt=St.clone().add(new z(0,26,0));Se.position.copy(qt),Se.up.set(0,0,1),Se.lookAt(St.clone().add(new z(0,-10,0))),ie.uniforms.uLightPos.value.copy(qt),ie.uniforms.uLightDir.value.set(0,-1,0)}else if(It==="broncho"){const St=ke.current;!St.dragging&&Math.abs(Si)>.1&&(St.targetYaw*=Math.exp(-We*2.5),St.targetPitch*=Math.exp(-We*2.5)),St.yaw+=(St.targetYaw-St.yaw)*Math.min(1,We*11),St.pitch+=(St.targetPitch-St.pitch)*Math.min(1,We*11);const qt=cn.tangent.clone().normalize(),Zt=cn.up.clone().normalize(),ai=new z().crossVectors(qt,Zt).normalize(),lr=Math.sin(gt*1.45)*.18*ze,_n=Math.cos(gt*1.45)*.14*ze,Xn=cn.pos.clone().addScaledVector(ai,lr).addScaledVector(Zt,_n),dl=new ji().setFromAxisAngle(Zt,St.yaw),cr=new ji().setFromAxisAngle(ai,St.pitch),no=qt.clone().applyQuaternion(dl).applyQuaternion(cr).normalize();Se.position.copy(Xn),Se.up.copy(Zt),Se.lookAt(Xn.clone().addScaledVector(no,25)),ie.uniforms.uLightPos.value.copy(Xn),ie.uniforms.uLightDir.value.copy(no)}else{if(me.current.active){const St=1-Math.exp(-We*5.8);Se.position.lerp(me.current.targetPos,St),H.target.lerp(me.current.targetLook,St),Se.position.distanceTo(me.current.targetPos)<.6&&H.target.distanceTo(me.current.targetLook)<.6&&(me.current.active=!1)}if(H.autoRotate=It==="3d"&&Z.current&&!me.current.active,H.autoRotateSpeed=.65,H.update(),un){if(Ue(Yt),q&&se){const qt=Math.max(2,Math.floor(K/48*cn.routeFraction)),Zt=Math.min(K,qt*48);q.geometry.setDrawRange(0,Zt),se.geometry.setDrawRange(0,Zt)}if(Ct.position.copy(cn.pos),Pt.position.copy(cn.pos),Pt.lookAt(Se.position),Pt.scale.setScalar(1+Math.sin(gt*4.5)*.18),Qe.visible&&Yt.routeCurve){const St=ht.attributes.position,qt=St.array;for(let Zt=0;Zt<Je;Zt++){const ai=pt[Zt],lr=(ai.offset+gt*ai.speed)%1;Yt.routeCurve.getPoint(lr,yi);const _n=(1-lr*.65)*ai.jitterRad;qt[Zt*3]=yi.x+Math.cos(ai.jitterAngle+gt*2)*_n,qt[Zt*3+1]=yi.y,qt[Zt*3+2]=yi.z+Math.sin(ai.jitterAngle+gt*2)*_n}St.needsUpdate=!0}}}if(ot.render(Me,Se),Qs++,at-eo>=750&&(to=Math.round(Qs*1e3/(at-eo)),Qs=0,eo=at),(It==="broncho"||un)&&(he.current||(Xr=v.current)==null||Xr.call(v,cn.uvw),_.current&&(_.current.textContent=`沿程 ${cn.arcLengthMm.toFixed(1)} mm · ${to} FPS`),M.current)){const St=Math.max(.04,Math.min(1,cn.arcLengthMm/Math.max(cn.totalRouteMm,1)));M.current.style.transform=`scaleX(${St})`}if(at-ca>85){ca=at;const St=It==="broncho"?cn.upcomingLabels.map(_n=>{const Xn=Ui(_n.pos);return Xn?{..._n,sx:Xn.x,sy:Xn.y}:null}).filter(Boolean):[],qt=V.current,Zt=qt==="off"?0:qt==="core"?1:2,ai=(It==="3d"||un)&&(Zt>0||un&&vn.lymph)?(N.current||[]).filter(_n=>un&&vn.lymph&&_n.isLymphNode?!0:Zt===0?!1:_n.tier<=Zt&&(!_n.requiresGlobal||un)).map(_n=>{const Xn=Ui(new z(..._n.pos));return Xn?{..._n,sx:Xn.x,sy:Xn.y}:null}).filter(Boolean):[],lr=un?Ui(cn.pos):null;fe({displayName:cn.displayName,initialUvw:cn.uvw,upcomingLabels:St,atlasPins:ai,currentPosScreen:lr})}};return Es=requestAnimationFrame(qi),()=>{cancelAnimationFrame(Es),H.removeEventListener("start",Le),window.removeEventListener("resize",jn),gn.removeEventListener("pointerdown",Ms),window.removeEventListener("pointermove",Js),window.removeEventListener("pointerup",kt),H.dispose(),ot.dispose(),gn.parentNode===U&&U.removeChild(gn)}},[t]);const J=Ne.useCallback(U=>{wt(!1),pe.current[U]=!0,ye(Te=>({...Te,[U]:!0}))},[]),ve=Ne.useCallback(U=>{pe.current[U]=!1,ye(Te=>({...Te,[U]:!1}))},[]),Ee=Ne.useMemo(()=>G==="all"?i:i.filter(U=>U.category===G),[i,G]),xe=[{key:"airway",label:"支气管树",color:"#f09c5a"},{key:"lungs",label:"双肺形态",color:"#45c7f5"},{key:"lobeColor",label:"五叶分色 (3+2叶)",color:"#38bdf8"},{key:"vessels",label:"肺动静脉 (CTA)",color:"#e25c75"},{key:"heartAorta",label:"心脏与主动脉",color:"#ef4444"},{key:"esophagus",label:"胸段食管",color:"#c084fc"},{key:"skeleton",label:"胸廓骨骼 (肋/椎)",color:"#e7dfd1"},{key:"lymph",label:"IASLC 淋巴结站",color:"#fbbf24"},{key:"airflow",label:"呼吸气流粒子",color:"#7cf0d4"}],Xe=()=>w.jsxs(w.Fragment,{children:[w.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:xe.map(U=>{const Te=U.key==="lobeColor"&&!ce.lungs;return w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",opacity:Te?.45:1},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,fontSize:12},children:[w.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:U.color}}),w.jsx("span",{style:{color:ce[U.key]?"var(--text-primary)":"var(--text-muted)"},children:U.label})]}),w.jsx("button",{disabled:Te,"aria-label":`切换${U.label}`,className:`toggle-switch ${ce[U.key]?"on":""}`,onClick:()=>W(ze=>({...ze,[U.key]:!ze[U.key]}))})]},U.key)})}),ce.lungs&&ce.lobeColor&&w.jsxs("div",{style:{marginTop:10,paddingTop:9,borderTop:"1px solid rgba(255,255,255,0.08)"},children:[w.jsx("div",{style:{fontSize:10.5,color:"var(--text-secondary)",marginBottom:6},children:"逐叶剥离显隐："}),w.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:4},children:dg.map(U=>{const Te=oe[U.key];return w.jsx("button",{title:U.label,onClick:()=>O(ze=>({...ze,[U.key]:!ze[U.key]})),style:{padding:"4px 2px",borderRadius:6,border:`1px solid ${Te?U.color:"rgba(255,255,255,0.12)"}`,background:Te?`${U.color}28`:"transparent",color:Te?U.color:"var(--text-muted)",fontSize:10,fontWeight:600,cursor:"pointer"},children:U.short},U.key)})})]}),w.jsxs("div",{style:{marginTop:10,paddingTop:9,borderTop:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[w.jsx("span",{style:{fontSize:11,color:"var(--text-secondary)"},children:"标注密度"}),w.jsx("button",{onClick:()=>A(U=>U==="lobar"?"core":U==="core"?"off":"lobar"),style:{padding:"3px 9px",borderRadius:999,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(255,255,255,0.07)",color:"var(--text-primary)",fontSize:10.5,cursor:"pointer"},children:P==="lobar"?"叶段全览":P==="core"?"精简主干":"已隐藏"})]})]});return w.jsxs("div",{style:{position:"absolute",inset:0,overflow:"hidden"},children:[w.jsx("div",{ref:m,style:{position:"absolute",inset:0,cursor:o==="broncho"?Ke?"grabbing":"grab":"default"}}),o==="broncho"&&w.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",background:"radial-gradient(circle at center, transparent 54%, rgba(0,0,0,0.44) 100%)"}}),(o==="3d"||o==="global")&&c&&!F&&!(d&&C)&&$.atlasPins.length>0&&(()=>{const U=window.innerWidth,Te=window.innerHeight,ze=d?10:o==="global"?248:24,Me=d?U-10:o==="global"?U-224:U-24,Pe=d?112:82,qe=d?Te-135:Te-96,Ve=$.atlasPins.filter(Se=>Se.sx>18&&Se.sx<U-18&&Se.sy>Pe-16&&Se.sy<qe+20),Ge=(Se,ot)=>{const H=[...Se].sort((Ae,_e)=>Ae.sy-_e.sy),Le=d?25:28,ie=!d&&o==="global"&&ot==="right"&&!He?Math.min(qe,Te-270):qe,de=H.map(Ae=>({...Ae,ly:Math.max(Pe,Math.min(ie,Ae.sy))}));for(let Ae=1;Ae<de.length;Ae++)de[Ae].ly-de[Ae-1].ly<Le&&(de[Ae].ly=de[Ae-1].ly+Le);if(de.length>0&&de[de.length-1].ly>ie){de[de.length-1].ly=ie;for(let Ae=de.length-2;Ae>=0;Ae--)de[Ae+1].ly-de[Ae].ly<Le&&(de[Ae].ly=de[Ae+1].ly-Le)}return de.map(Ae=>{const _e=Ae.tier===1,$e=d?ot==="left"?Math.max(96,Math.min(Ae.sx-22,U*.42)):Math.min(U-96,Math.max(Ae.sx+22,U*.58)):ot==="left"?Math.max(ze+125,Math.min(Ae.sx-(_e?76:44),U*.44)):Math.min(Me-125,Math.max(Ae.sx+(_e?76:44),U*.56));return{...Ae,lx:$e}})},ft=[...Ge(Ve.filter(Se=>Se.side==="left"),"left"),...Ge(Ve.filter(Se=>Se.side!=="left"),"right")];return w.jsxs("div",{style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:11},children:[w.jsx("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"},children:ft.map(Se=>{const ot=(C==null?void 0:C.id)===Se.id,H=!!Se.isLymphNode,Le=Se.tier===1,ie=Se.side==="left"?Math.min(Se.sx-10,(Se.sx+Se.lx)*.5):Math.max(Se.sx+10,(Se.sx+Se.lx)*.5),de=ot?"rgba(253,230,138,0.9)":H?"rgba(251,191,36,0.7)":Le?"rgba(255,255,255,0.48)":"rgba(124,240,212,0.38)";return w.jsxs("g",{children:[w.jsx("polyline",{points:`${Se.sx},${Se.sy} ${ie},${Se.ly} ${Se.lx},${Se.ly}`,fill:"none",stroke:de,strokeWidth:"1"}),w.jsx("circle",{cx:Se.sx,cy:Se.sy,r:ot?4.5:3.2,fill:ot?"#fde68a":H?"#fbbf24":Le?"#ffffff":"#7cf0d4",stroke:"#05070a",strokeWidth:"1.4"})]},`ln-${Se.id}`)})}),ft.map(Se=>{const ot=(C==null?void 0:C.id)===Se.id,H=!!Se.isLymphNode,Le=Se.tier===1,ie=Se.side==="left",de=H?`IASLC ${Se.station}`:d?Se.name.replace(/（.*?）|\(.*?\)/g,"").slice(0,7):Se.name;return w.jsx("button",{onClick:()=>L(Se),style:{position:"absolute",left:ie?Se.lx-5:Se.lx+5,top:Se.ly,transform:ie?"translate(-100%, -50%)":"translate(0, -50%)",whiteSpace:"nowrap",padding:d?"2px 7px":Le?"3px 9px":"2px 8px",borderRadius:999,border:"1px solid",borderColor:ot?"rgba(253,230,138,0.88)":H?"rgba(251,191,36,0.55)":Le?"rgba(255,255,255,0.22)":"rgba(124,240,212,0.28)",background:ot?"rgba(253,230,138,0.18)":H?"rgba(30,22,8,0.84)":"rgba(8, 12, 18, 0.82)",color:ot?"#fde68a":H?"#fbbf24":Le?"rgba(255,255,255,0.95)":"rgba(220,248,242,0.88)",fontSize:d?10:Le?11.5:10.5,fontWeight:ot||Le||H?500:400,backdropFilter:"blur(8px)",pointerEvents:"auto",cursor:"pointer"},children:de},Se.id)})]})})(),(o==="3d"||o==="global")&&c&&F&&w.jsxs("aside",{className:"glass-card fade-in",style:d?{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",height:"60vh",display:"flex",flexDirection:"column",zIndex:45,overflow:"hidden",borderColor:"rgba(124,240,212,0.32)",boxShadow:"0 -14px 44px rgba(0,0,0,0.85)"}:{position:"absolute",left:24,top:72,bottom:84,width:318,display:"flex",flexDirection:"column",zIndex:28,overflow:"hidden",borderColor:"rgba(124,240,212,0.25)"},children:[w.jsxs("div",{style:{padding:"12px 14px 9px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[w.jsxs("div",{children:[w.jsxs("div",{style:{fontSize:13.5,fontWeight:600,display:"flex",alignItems:"center",gap:6},children:[w.jsx(ms,{size:14,color:"#7cf0d4"}),w.jsxs("span",{children:["胸部临床解剖图谱 (",i.length," 项)"]})]}),w.jsx("div",{style:{fontSize:10,color:"var(--text-muted)",marginTop:2},children:"系统/影像解剖学 · 18肺段 · 五叶 · IASLC淋巴结 · TA2"})]}),w.jsx("button",{className:"btn-pill",style:{padding:5},onClick:()=>D(!1),children:w.jsx(Go,{size:13})})]}),w.jsxs("div",{style:{padding:"7px 10px",display:"flex",flexWrap:"wrap",gap:4,borderBottom:"1px solid rgba(255,255,255,0.06)"},children:[w.jsxs("button",{onClick:()=>I("all"),style:{padding:"3px 8px",borderRadius:999,border:"1px solid",borderColor:G==="all"?"var(--mint)":"rgba(255,255,255,0.12)",background:G==="all"?"var(--mint-soft)":"transparent",color:G==="all"?"var(--mint)":"var(--text-secondary)",fontSize:10.5,cursor:"pointer"},children:["全部 (",i.length,")"]}),Y0.map(U=>w.jsx("button",{onClick:()=>I(U.id),style:{padding:"3px 8px",borderRadius:999,border:"1px solid",borderColor:G===U.id?U.color:"rgba(255,255,255,0.12)",background:G===U.id?"rgba(255,255,255,0.10)":"transparent",color:G===U.id?U.color:"var(--text-secondary)",fontSize:10.5,cursor:"pointer"},children:U.label},U.id))]}),w.jsx("div",{className:"atlas-scroll",style:{flex:1,padding:"8px 10px",display:"flex",flexDirection:"column",gap:5},children:Ee.map(U=>{const Te=(C==null?void 0:C.id)===U.id;return w.jsxs("button",{onClick:()=>L(U),style:{textAlign:"left",padding:"8px 10px",borderRadius:9,border:"1px solid",borderColor:Te?"rgba(124,240,212,0.65)":"rgba(255,255,255,0.07)",background:Te?"rgba(124,240,212,0.12)":"rgba(255,255,255,0.03)",cursor:"pointer"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[w.jsx("span",{style:{fontSize:12,fontWeight:500,color:Te?"#7cf0d4":"#ffffff"},children:U.name}),w.jsx(j0,{size:12,color:Te?"#7cf0d4":"rgba(255,255,255,0.3)"})]}),w.jsxs("div",{className:"mono",style:{fontSize:9.5,color:"var(--text-muted)",marginTop:2},children:[U.en," ",U.latin?`· ${U.latin}`:""]}),w.jsx("div",{style:{fontSize:10.5,color:"var(--text-secondary)",marginTop:3},children:U.metrics})]},U.id)})})]}),(o==="3d"||o==="global")&&c&&C&&!F&&w.jsxs("div",{className:"glass-card fade-in atlas-scroll",style:d?{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",maxHeight:"46vh",padding:"13px 14px",zIndex:42,borderColor:"rgba(253,230,138,0.45)",boxShadow:"0 -12px 40px rgba(0,0,0,0.85)"}:{position:"absolute",left:F?354:o==="global"?254:24,bottom:84,width:332,maxHeight:"56vh",padding:"14px 16px",zIndex:26,borderColor:"rgba(253,230,138,0.4)",boxShadow:"0 14px 40px rgba(0,0,0,0.7)"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8},children:[w.jsxs("div",{children:[w.jsx("div",{style:{fontSize:14.5,fontWeight:600,color:"#fde68a"},children:C.name}),w.jsx("div",{className:"mono",style:{fontSize:10,color:"var(--text-secondary)",marginTop:2},children:C.en}),C.latin&&w.jsxs("div",{className:"mono",style:{fontSize:10,color:"#c4b5fd",fontStyle:"italic",marginTop:1},children:["TA2: ",C.latin]})]}),w.jsx("button",{className:"btn-pill",style:{padding:4},onClick:()=>B(null),children:w.jsx(Go,{size:12})})]}),w.jsx("div",{className:"mono",style:{marginTop:7,padding:"5px 8px",borderRadius:6,background:"rgba(124,240,212,0.10)",border:"1px solid rgba(124,240,212,0.22)",fontSize:10.5,color:"#7cf0d4"},children:C.metrics}),w.jsxs("div",{style:{marginTop:8,fontSize:11.5,lineHeight:1.55,color:"rgba(255,255,255,0.88)"},children:[w.jsx("span",{style:{color:"#f5b87c",fontWeight:600},children:"系统解剖："}),C.textbook]}),w.jsxs("div",{style:{marginTop:6,fontSize:11.5,lineHeight:1.55,color:"rgba(255,255,255,0.76)"},children:[w.jsx("span",{style:{color:"#60a5fa",fontWeight:600},children:"影像与内镜："}),C.imaging]}),!C.requiresGlobal&&C.branchId!==void 0&&w.jsx("button",{className:"btn-mint",style:{marginTop:11,width:"100%",justifyContent:"center",padding:"7px 14px",fontSize:12},onClick:()=>b(C),children:"进入此处虚拟支气管镜 →"})]}),o==="3d"&&c&&!F&&!(d&&C)&&(d?w.jsxs("div",{className:"glass-card",style:{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",padding:"10px 12px",display:"flex",flexDirection:"column",gap:8,zIndex:20},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[w.jsxs("button",{className:"btn-pill",onClick:()=>D(!0),style:{borderColor:"rgba(124,240,212,0.45)",color:"#7cf0d4",fontSize:11.5,padding:"5px 10px"},children:[w.jsx(ms,{size:12}),w.jsxs("span",{children:["解剖图谱 (",i.length,")"]})]}),w.jsx("div",{className:"glass-pill",style:{display:"flex",padding:2,gap:2},children:[{id:"core",label:"精简"},{id:"lobar",label:"叶段"},{id:"off",label:"纯净"}].map(U=>w.jsx("button",{onClick:()=>A(U.id),style:{padding:"3px 8px",borderRadius:999,border:"none",fontSize:10.5,cursor:"pointer",background:P===U.id?"rgba(124,240,212,0.22)":"transparent",color:P===U.id?"var(--mint)":"var(--text-secondary)"},children:U.label},U.id))})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[w.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:3,gap:2},children:[w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 9px"},title:"重置视角",onClick:()=>{var U;return(U=be.current)==null?void 0:U.call(be)},children:w.jsx(Sh,{size:14})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 9px",color:jt?"var(--mint)":void 0},title:"自动旋转",onClick:()=>dt(U=>!U),children:w.jsx(Eh,{size:14})})]}),w.jsx("button",{className:"btn-mint",style:{flex:1,justifyContent:"center",padding:"8px 12px",fontSize:12.5},onClick:()=>{var U;(U=p.current)==null||U.resetToStart(),D(!1),B(null),e("broncho")},children:"进入虚拟支气管镜 →"})]})]}):w.jsxs(w.Fragment,{children:[w.jsxs("div",{style:{position:"absolute",left:28,bottom:28,zIndex:12},children:[w.jsxs("div",{className:"mono",style:{fontSize:11.5,color:"var(--text-secondary)",letterSpacing:"0.06em"},children:[s.origShape[2]," 层 CT · 临床多器官三维重建"]}),w.jsxs("div",{style:{fontSize:21,fontWeight:500,marginTop:4,letterSpacing:"0.02em"},children:["气管与支气管树（",i.length," 项临床解剖）"]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:10},children:[w.jsxs("button",{className:"btn-pill",onClick:()=>D(!0),style:{borderColor:"rgba(124,240,212,0.45)",color:"#7cf0d4",fontSize:12},children:[w.jsx(ms,{size:13}),w.jsx("span",{children:"打开解剖图谱"})]}),w.jsx("div",{className:"glass-pill",style:{display:"flex",padding:2,gap:2},children:[{id:"core",label:"精简"},{id:"lobar",label:"叶段标注"},{id:"off",label:"纯净"}].map(U=>w.jsx("button",{onClick:()=>A(U.id),style:{padding:"3px 9px",borderRadius:999,border:"none",fontSize:11,cursor:"pointer",background:P===U.id?"rgba(124,240,212,0.22)":"transparent",color:P===U.id?"var(--mint)":"var(--text-secondary)"},children:U.label},U.id))})]})]}),w.jsxs("div",{style:{position:"absolute",right:28,bottom:28,display:"flex",alignItems:"center",gap:12,zIndex:12},children:[w.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:4,gap:2},children:[w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px"},title:"重置视角",onClick:()=>{var U;return(U=be.current)==null?void 0:U.call(be)},children:w.jsx(Sh,{size:15})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"6px 9px",color:jt?"var(--mint)":void 0},title:jt?"暂停自动旋转":"开启自动旋转",onClick:()=>dt(U=>!U),children:w.jsx(Eh,{size:15})})]}),w.jsx("button",{className:"btn-mint",onClick:()=>{var U;(U=p.current)==null||U.resetToStart(),D(!1),B(null),e("broncho")},children:"进入气道 →"})]})]})),(o==="broncho"||o==="global")&&c&&w.jsxs(w.Fragment,{children:[!F&&w.jsxs("div",{style:{position:"absolute",left:d?12:28,top:d?96:72,zIndex:18,pointerEvents:"none"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[w.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:"#ffffff",boxShadow:"0 0 10px rgba(255,255,255,0.85)"}}),w.jsx("span",{style:{fontSize:d?13.5:16,fontWeight:500,letterSpacing:"0.02em",textShadow:"0 2px 10px rgba(0,0,0,0.85)"},children:$.displayName})]}),w.jsx("div",{ref:_,className:"mono",style:{fontSize:d?10.5:12,color:"rgba(255,255,255,0.72)",marginTop:3,marginLeft:13},children:"沿程 14.0 mm"}),w.jsx("div",{style:{width:d?94:118,height:2,background:"rgba(255,255,255,0.18)",borderRadius:2,marginTop:6,marginLeft:13,overflow:"hidden"},children:w.jsx("div",{ref:M,style:{width:"100%",height:"100%",transformOrigin:"left center",transform:"scaleX(0.08)",background:"var(--mint)",boxShadow:"0 0 8px var(--mint)"}})}),o==="broncho"&&w.jsx("div",{style:{marginTop:10,marginLeft:13,pointerEvents:"auto",display:"flex",gap:8},children:w.jsxs("button",{className:"btn-pill",style:{fontSize:11,padding:"4px 10px",background:"rgba(8, 12, 18, 0.8)",borderColor:lt?"var(--mint)":"rgba(255,255,255,0.24)",color:lt?"var(--mint)":"#ffffff"},onClick:()=>wt(U=>!U),children:[lt?w.jsx(kx,{size:11}):w.jsx(Ox,{size:11}),w.jsx("span",{children:lt?"暂停漫游":"自动漫游"})]})})]}),o==="global"&&!F&&(d?w.jsxs(w.Fragment,{children:[w.jsxs("div",{style:{position:"fixed",right:10,top:96,display:"flex",gap:6,zIndex:24},children:[w.jsxs("button",{className:"glass-pill",onClick:()=>{B(null),ge(U=>!U)},style:{padding:"5px 10px",display:"inline-flex",alignItems:"center",gap:5,fontSize:11,color:te?"#7cf0d4":"#fff",borderColor:te?"rgba(124,240,212,0.6)":"rgba(255,255,255,0.2)",cursor:"pointer"},children:[w.jsx(zc,{size:12,color:"#7cf0d4"}),w.jsx("span",{children:"器官图层"})]}),w.jsxs("button",{className:"glass-pill",onClick:()=>{ge(!1),D(!0)},style:{padding:"5px 10px",display:"inline-flex",alignItems:"center",gap:4,fontSize:11,color:"#7cf0d4",borderColor:"rgba(124,240,212,0.4)",cursor:"pointer"},children:[w.jsx(ms,{size:11}),w.jsx("span",{children:"图谱"})]})]}),te&&w.jsxs("div",{className:"glass-card fade-in atlas-scroll",style:{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",maxHeight:"56vh",padding:"13px 15px",zIndex:44,borderColor:"rgba(124,240,212,0.35)",boxShadow:"0 -12px 42px rgba(0,0,0,0.85)"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:11},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontSize:13,fontWeight:600},children:[w.jsx(zc,{size:13,color:"#7cf0d4"}),w.jsx("span",{children:"多器官逐层剥离控制"})]}),w.jsx("button",{className:"btn-pill",style:{padding:4},onClick:()=>ge(!1),children:w.jsx(Go,{size:12})})]}),Xe()]})]}):w.jsxs("div",{className:"glass-card fade-in atlas-scroll",style:{position:"absolute",left:24,top:152,width:218,maxHeight:"calc(100vh - 255px)",padding:"13px 14px",zIndex:20},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:11},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontSize:12,color:"var(--text-secondary)"},children:[w.jsx(zc,{size:12,color:"#7cf0d4"}),w.jsx("span",{children:"器官图层"})]}),w.jsxs("button",{onClick:()=>D(!0),style:{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 7px",borderRadius:999,border:"1px solid rgba(124,240,212,0.4)",background:"rgba(124,240,212,0.12)",color:"#7cf0d4",fontSize:10.5,cursor:"pointer"},children:[w.jsx(ms,{size:10}),w.jsxs("span",{children:["图谱(",i.length,")"]})]})]}),Xe()]})),o==="global"&&$.currentPosScreen&&!C&&!d&&(()=>{const U=$.currentPosScreen,Te=U.x>window.innerWidth*.48,ze=Te?-82:76,Me=Te?U.x+ze-64:U.x+ze;return w.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:15},children:[w.jsx("line",{x1:U.x,y1:U.y,x2:U.x+ze,y2:U.y+30,stroke:"rgba(124,240,212,0.75)",strokeWidth:"1"}),w.jsx("rect",{x:Me,y:U.y+18,width:"64",height:"22",rx:"6",fill:"rgba(10,16,22,0.88)",stroke:"rgba(124,240,212,0.55)"}),w.jsx("text",{x:Me+32,y:U.y+33,textAnchor:"middle",fill:"#ffffff",fontSize:"11",children:"当前位置"})]})})(),o==="broncho"&&$.upcomingLabels.length>0&&w.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:16},children:$.upcomingLabels.map((U,Te)=>{const ze=U.isCarina?-48:Te%2===0?-38:30,Me=U.isCarina?0:U.sx<window.innerWidth*.5?-44:44;return w.jsxs("div",{style:{position:"absolute",left:U.sx,top:U.sy},children:[w.jsx("div",{style:{position:"absolute",left:-4,top:-4,width:8,height:8,borderRadius:"50%",background:U.selected?"var(--mint)":"#ffffff",border:"1.5px solid rgba(0,0,0,0.6)"}}),w.jsx("svg",{style:{position:"absolute",left:-120,top:-120,width:240,height:240,overflow:"visible",pointerEvents:"none"},children:w.jsx("line",{x1:"120",y1:"120",x2:120+Me,y2:120+ze,stroke:U.selected?"rgba(124,240,212,0.85)":"rgba(255,255,255,0.5)",strokeWidth:"1"})}),w.jsxs("button",{onClick:()=>{var Pe;U.branchId!==null&&((Pe=p.current)==null||Pe.selectBranchById(U.branchId))},style:{position:"absolute",left:Me,top:ze,transform:"translate(-50%, -50%)",whiteSpace:"nowrap",padding:U.isCarina?"3px 8px":"4px 10px",borderRadius:999,border:"1px solid",borderColor:U.selected?"var(--mint)":"rgba(255,255,255,0.28)",background:U.selected?"var(--mint)":"rgba(12, 16, 22, 0.78)",color:U.selected?"#051f1a":"#ffffff",fontSize:d?11:12,fontWeight:U.selected?600:400,backdropFilter:"blur(10px)",pointerEvents:U.branchId!==null?"auto":"none",cursor:U.branchId!==null?"pointer":"default"},children:[U.label," ",U.selected?"→":""]})]},U.id)})}),o==="broncho"&&!d&&(Ke||Math.abs(De)>=2)&&w.jsxs("div",{className:"glass-pill fade-in",style:{position:"absolute",left:"50%",bottom:28,transform:"translateX(-50%)",padding:"7px 16px",display:"flex",alignItems:"center",gap:12,fontSize:12,zIndex:20},children:[w.jsx(Mh,{size:13,color:"#7cf0d4"}),w.jsx("span",{className:"mono",style:{minWidth:66},children:De===0?"正前方 0°":De>0?`向右 ${De}°`:`向左 ${Math.abs(De)}°`})]}),o==="global"&&!d&&w.jsxs("button",{className:"glass-pill fade-in",onClick:()=>e("broncho"),style:{position:"absolute",left:"50%",top:66,transform:"translateX(-50%)",padding:"6px 15px",display:"flex",alignItems:"center",gap:7,fontSize:11.5,color:"rgba(255,255,255,0.90)",whiteSpace:"nowrap",cursor:"pointer",zIndex:20},children:[w.jsx(yh,{size:13,color:"#7cf0d4"}),w.jsx("span",{children:"全局视角 · 空格返回镜内"})]}),!(d&&(te||F||C))&&(d?w.jsxs("div",{className:"glass-pill",style:{position:"fixed",left:10,right:10,bottom:"calc(env(safe-area-inset-bottom, 0px) + 10px)",padding:"5px 8px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,zIndex:20},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[w.jsxs("button",{className:`btn-pill ${we.w?"active":""}`,style:{padding:"6px 10px",fontSize:11.5,background:we.w?"var(--mint-soft)":void 0,borderColor:we.w?"var(--mint)":void 0},onPointerDown:()=>J("w"),onPointerUp:()=>ve("w"),onPointerLeave:()=>ve("w"),onPointerCancel:()=>ve("w"),children:[w.jsx(Px,{size:13}),w.jsx("span",{children:"前进"})]}),w.jsxs("button",{className:`btn-pill ${we.s?"active":""}`,style:{padding:"6px 10px",fontSize:11.5,background:we.s?"var(--mint-soft)":void 0,borderColor:we.s?"var(--mint)":void 0},onPointerDown:()=>J("s"),onPointerUp:()=>ve("s"),onPointerLeave:()=>ve("s"),onPointerCancel:()=>ve("s"),children:[w.jsx(Cx,{size:13}),w.jsx("span",{children:"后退"})]})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[w.jsx("button",{className:"btn-pill",style:{padding:"6px 8px"},onClick:()=>{var U;return(U=p.current)==null?void 0:U.selectBranchStep(-1)},title:"左分支",children:w.jsx(Ix,{size:14})}),w.jsx("button",{className:"btn-pill",style:{padding:"6px 8px"},onClick:()=>{var U;return(U=p.current)==null?void 0:U.selectBranchStep(1)},title:"右分支",children:w.jsx(Nx,{size:14})})]}),w.jsx("button",{className:"btn-mint",style:{padding:"6px 11px",fontSize:11.5},onClick:()=>e(o==="global"?"broncho":"global"),children:o==="global"?"回镜内":"全局"})]}):w.jsxs("div",{style:{position:"absolute",left:28,bottom:24,display:"grid",gridTemplateColumns:"auto auto",gap:"8px 20px",alignItems:"center",fontSize:11.5,color:"rgba(255,255,255,0.72)",zIndex:20},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[w.jsx("button",{className:`key-cap ${we.w?"active":""}`,onPointerDown:()=>J("w"),onPointerUp:()=>ve("w"),onPointerLeave:()=>ve("w"),children:"W"}),w.jsx("button",{className:`key-cap ${we.s?"active":""}`,onPointerDown:()=>J("s"),onPointerUp:()=>ve("s"),onPointerLeave:()=>ve("s"),children:"S"}),w.jsx("span",{style:{marginLeft:4},children:"前进 / 后退"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[w.jsx("span",{className:`key-cap ${we.drag?"active":""}`,children:w.jsx(Mh,{size:12})}),w.jsx("span",{style:{marginLeft:4},children:"转动视角"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[w.jsx("button",{className:`key-cap ${we.left?"active":""}`,onClick:()=>{var U;return(U=p.current)==null?void 0:U.selectBranchStep(-1)},children:"←"}),w.jsx("button",{className:`key-cap ${we.right?"active":""}`,onClick:()=>{var U;return(U=p.current)==null?void 0:U.selectBranchStep(1)},children:"→"}),w.jsx("span",{style:{marginLeft:4},children:"选择分支"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[w.jsx("button",{className:`key-cap ${o==="global"||we.space?"active":""}`,style:{padding:"0 10px"},onClick:()=>e(o==="global"?"broncho":"global"),children:"空格"}),w.jsx("span",{style:{marginLeft:4},children:o==="global"?"返回镜内":"全局视角"})]})]})),!(d&&(te||F||C))&&w.jsx(pA,{volumeBytes:a,meta:s,initialUvw:$.initialUvw,syncRef:v,triplanar:He,isMobile:d,onToggleTriplanar:()=>Q(U=>!U),onWheelScrub:U=>{var Te;wt(!1),B(null),(Te=p.current)==null||Te.nudge(U)}})]})]})}function H0(){return w.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round",children:[w.jsx("path",{d:"M12 2v8"}),w.jsx("path",{d:"M12 10l-5 5"}),w.jsx("path",{d:"M12 10l5 5"}),w.jsx("path",{d:"M7 15l-3 4"}),w.jsx("path",{d:"M7 15l1 5"}),w.jsx("path",{d:"M17 15l3 4"}),w.jsx("path",{d:"M17 15l-1 5"}),w.jsx("path",{d:"M10 4h4",opacity:"0.5"}),w.jsx("path",{d:"M10 7h4",opacity:"0.5"})]})}function gA(){const[o,e]=Ne.useState({done:!1,pct:0,msg:"正在加载胸部 CT 元数据..."}),[t,i]=Ne.useState(null),[s,a]=Ne.useState(null),[c,u]=Ne.useState(null),[d,f]=Ne.useState(null),[m,p]=Ne.useState(null),[v,_]=Ne.useState(()=>typeof window<"u"?window.innerWidth<768:!1);Ne.useEffect(()=>{const $=()=>_(window.innerWidth<768);return window.addEventListener("resize",$),()=>window.removeEventListener("resize",$)},[]);const[M,E]=Ne.useState("ct"),[S,x]=Ne.useState(!0),[N,P]=Ne.useState(!1),[A,V]=Ne.useState(!1),[F,D]=Ne.useState(null),G=Ne.useMemo(()=>c?jx(c,d):[],[c,d]);Ne.useEffect(()=>{let $=!1;async function fe(ue,oe){const O=await fetch(ue);if(!O.ok)throw new Error(`HTTP ${O.status}: ${ue}`);const ne=Number(O.headers.get("content-length"))||0;if(!O.body||!ne)return new Uint8Array(await O.arrayBuffer());const He=O.body.getReader(),Q=[];let pe=0;for(;;){const{done:De,value:Be}=await He.read();if(De)break;Q.push(Be),pe+=Be.length,oe==null||oe(pe,ne)}const we=new Uint8Array(pe);let ye=0;for(const De of Q)we.set(De,ye),ye+=De.length;return we}async function ce(ue){const oe=new DecompressionStream("gzip"),O=new Blob([ue]).stream().pipeThrough(oe),ne=await new Response(O).arrayBuffer();return new Uint8Array(ne)}async function W(){try{e({done:!1,pct:12,msg:"加载 AeroPath 胸部 CT 元数据与解剖坐标..."});const[ue,oe,O]=await Promise.all([fetch("./data/ct_meta.json"),fetch("./data/centerline.json"),fetch("./data/extra_landmarks.json").catch(()=>null)]);if(!ue.ok||!oe.ok)throw new Error("预处理数据尚未就绪，请先运行 preprocess.py");const ne=await ue.json(),He=await oe.json(),Q=O&&O.ok?await O.json().catch(()=>null):null;if($)return;u(He),Q&&f(Q);const pe=window.location.hostname,we=pe==="localhost"||pe==="127.0.0.1"||pe.startsWith("192.168.")||pe.startsWith("100."),ye=window.innerWidth<900;if(typeof DecompressionStream<"u"&&(ye||!we)){e({done:!1,pct:22,msg:"加载轻量化三维 CT 体积（约 3.1 MB）..."});const Ke=await fetch("./data/ct_mob_manifest.json");if(!Ke.ok)throw new Error("无法读取轻量化 CT 清单");const yt=await Ke.json(),lt=yt.totalBytes,wt=new Uint8Array(lt);let Y=0;for(let dt=0;dt<yt.chunks.length;dt++){const Z=yt.chunks[dt];let me=null;for(let ke=0;ke<3;ke++)try{me=await fe(`./data/${Z.name}`,be=>{if($)return;const L=Y+be,b=22+Math.round(L/lt*70);e({done:!1,pct:b,msg:`下载三维 CT ${(L/1e6).toFixed(1)} / ${(lt/1e6).toFixed(1)} MB (${dt+1}/${yt.chunks.length})...`})});break}catch(be){if(ke===2)throw be;await new Promise(L=>setTimeout(L,600))}if($)return;wt.set(me,Y),Y+=me.length}e({done:!1,pct:94,msg:"正在解压三维 CT 体积..."});const jt=await ce(wt);if($)return;a({...ne,texShape:yt.texShape}),p(jt)}else{a(ne),e({done:!1,pct:30,msg:"加载 575 层高清三维 CT 体积..."});const Ke=await fe("./data/ct_volume.bin",(yt,lt)=>{if($)return;const wt=30+Math.round(yt/lt*65);e({done:!1,pct:wt,msg:`加载高清三维 CT ${(yt/1e6).toFixed(1)} / ${(lt/1e6).toFixed(1)} MB...`})});if($)return;p(Ke)}e({done:!0,pct:100,msg:"就绪"})}catch(ue){$||i(ue.message||String(ue))}}return W(),()=>{$=!0}},[]);const I=()=>{var $,fe,ce;document.fullscreenElement?(ce=document.exitFullscreen)==null||ce.call(document):(fe=($=document.documentElement).requestFullscreen)==null||fe.call($)},C=()=>{M==="global"?E("broncho"):M==="broncho"?E("3d"):M==="3d"&&E("ct")},B=$=>{D({item:$,ts:Date.now()}),E($.requiresGlobal?"global":"3d")},he=M==="broncho"?"虚拟支气管镜":"气道漫游",te=M==="ct"?"CHEST CT":M==="3d"||M==="global"?"3D VIEW":"",ge=[{id:"ct",label:"CT 阅片",short:"CT 阅片"},{id:"3d",label:"3D 气道树",short:"3D 气道"},{id:"broncho",label:"虚拟支气管镜",short:"支气管镜"},{id:"global",label:"全局透视",short:"全局透视"}];return t?w.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,padding:24,textAlign:"center"},children:[w.jsx("div",{style:{fontSize:18,color:"#f87171"},children:"加载失败"}),w.jsx("div",{className:"mono",style:{fontSize:13,color:"var(--text-secondary)"},children:t})]}):!o.done||!s||!c||!m?w.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:18,background:"#05070a",padding:24},children:[w.jsx("div",{style:{color:"var(--mint)"},children:w.jsx(H0,{})}),w.jsx("div",{style:{fontSize:16,fontWeight:500,letterSpacing:"0.04em",textAlign:"center"},children:"气道漫游 · 临床级胸部三维解剖"}),w.jsx("div",{style:{width:240,maxWidth:"80vw",height:3,background:"rgba(255,255,255,0.12)",borderRadius:4,overflow:"hidden"},children:w.jsx("div",{style:{width:`${o.pct}%`,height:"100%",background:"var(--mint)",transition:"width 0.3s ease"}})}),w.jsx("div",{className:"mono",style:{fontSize:12,color:"var(--text-secondary)",textAlign:"center"},children:o.msg})]}):w.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",background:"#05070a",overflow:"hidden"},children:[w.jsx(mA,{mode:M,setMode:E,treeData:c,atlasItems:G,meta:s,volumeBytes:m,showHud:S,portalActive:A,isMobile:v,pendingFocusAtom:F}),M==="ct"&&w.jsx(Xx,{volumeBytes:m,meta:s,atlasItems:G,showHud:S,isMobile:v,onLocateIn3D:B,onPortalProgress:$=>V($>0),onTriggerEnter3D:()=>{V(!1),E("3d")}}),w.jsxs("header",{style:{position:"absolute",top:0,left:0,right:0,padding:v?"calc(env(safe-area-inset-top, 0px) + 8px) 12px 6px":"0 20px",height:v?"auto":60,display:"flex",flexDirection:v?"column":"row",alignItems:v?"stretch":"center",justifyContent:"space-between",gap:v?7:12,zIndex:35,pointerEvents:"none",background:v?"linear-gradient(180deg, rgba(5,7,10,0.90) 0%, rgba(5,7,10,0.45) 82%, transparent 100%)":"none"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:v?"space-between":"flex-start",gap:v?8:10,pointerEvents:"auto",minWidth:0},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:v?7:10,minWidth:0},children:[w.jsxs("button",{className:"btn-pill",onClick:C,style:{opacity:M==="ct"?.5:1,padding:v?"4px 9px":"5px 11px",fontSize:v?12:13,whiteSpace:"nowrap",flexShrink:0},children:[w.jsx(Rx,{size:13}),w.jsx("span",{children:M==="ct"?"首页":"返回"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap",overflow:"hidden"},children:[w.jsx("span",{style:{color:"rgba(255,255,255,0.9)",display:"inline-flex",flexShrink:0},children:w.jsx(H0,{})}),w.jsx("span",{style:{fontSize:v?14:15,fontWeight:500,letterSpacing:"0.02em"},children:he}),!v&&te&&w.jsxs(w.Fragment,{children:[w.jsx("span",{style:{color:"rgba(255,255,255,0.22)"},children:"|"}),w.jsx("span",{className:"mono",style:{fontSize:11,letterSpacing:"0.12em",color:"var(--text-secondary)"},children:te})]})]})]}),!v&&w.jsx("div",{className:"glass-pill",style:{display:"flex",padding:3,gap:2,marginLeft:6},children:ge.map($=>w.jsx("button",{onClick:()=>E($.id),style:{padding:"4px 10px",borderRadius:999,border:"none",fontSize:11.5,whiteSpace:"nowrap",cursor:"pointer",background:M===$.id?"rgba(124,240,212,0.2)":"transparent",color:M===$.id?"var(--mint)":"var(--text-secondary)",fontWeight:M===$.id?600:400,transition:"all 0.15s ease"},children:$.label},$.id))}),v&&w.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:2,gap:1,flexShrink:0},children:[w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 7px"},title:"操作指南",onClick:()=>P($=>!$),children:w.jsx(ag,{size:14})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 7px"},title:S?"隐藏界面":"显示界面",onClick:()=>x($=>!$),children:S?w.jsx(yh,{size:14}):w.jsx(lg,{size:14})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 7px"},title:"全屏",onClick:I,children:w.jsx(cg,{size:14})})]})]}),v&&w.jsx("div",{className:"glass-pill",style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",padding:3,gap:2,pointerEvents:"auto",width:"100%"},children:ge.map($=>w.jsx("button",{onClick:()=>E($.id),style:{padding:"6px 4px",borderRadius:999,border:"none",fontSize:11.5,whiteSpace:"nowrap",cursor:"pointer",background:M===$.id?"rgba(124,240,212,0.22)":"transparent",color:M===$.id?"var(--mint)":"var(--text-secondary)",fontWeight:M===$.id?600:400,transition:"all 0.15s ease",textAlign:"center"},children:$.short},$.id))}),!v&&w.jsx("div",{style:{display:"flex",alignItems:"center",gap:8,pointerEvents:"auto",flexShrink:0},children:w.jsxs("div",{className:"glass-pill",style:{display:"flex",alignItems:"center",padding:3,gap:2},children:[w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 8px"},title:"操作指南",onClick:()=>P($=>!$),children:w.jsx(ag,{size:15})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 8px"},title:S?"隐藏界面元素":"显示界面元素",onClick:()=>x($=>!$),children:S?w.jsx(yh,{size:15}):w.jsx(lg,{size:15})}),w.jsx("button",{className:"btn-pill",style:{border:"none",background:"transparent",padding:"5px 8px"},title:"全屏",onClick:I,children:w.jsx(cg,{size:15})})]})})]}),N&&w.jsx("div",{style:{position:"absolute",inset:0,background:"rgba(0,0,0,0.68)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:60},onClick:()=>P(!1),children:w.jsxs("div",{className:"glass-card",style:{width:"100%",maxWidth:440,padding:20},onClick:$=>$.stopPropagation(),children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[w.jsx("span",{style:{fontSize:15.5,fontWeight:600},children:"操作指南 · 气道漫游（53 项胸部解剖）"}),w.jsx("button",{className:"btn-pill",style:{padding:6},onClick:()=>P(!1),children:w.jsx(Go,{size:14})})]}),w.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9,fontSize:12.5,color:"var(--text-secondary)",lineHeight:1.6},children:[w.jsxs("div",{children:["• ",w.jsx("strong",{style:{color:"#fff"},children:"CT 阅片（类 e-Anatomy 标注）"}),"：滚动或拖动滑块翻阅 575 层 CT，一键切换",w.jsx("strong",{children:"肺窗 / 纵隔窗 / 骨窗"}),"，开启",w.jsx("strong",{children:"解剖标注"}),"点击气道、大血管或 IASLC 淋巴结可直接查看中英拉丁三语解读并跳转到 3D。"]}),w.jsxs("div",{children:["• ",w.jsx("strong",{style:{color:"#fff"},children:"3D 气道树"}),"：单指/鼠标拖拽 360° 旋转、双指/滚轮缩放，点击「解剖图谱」按系统浏览 53 项解剖结构（含右 10 段 + 左 8 段全集）。"]}),w.jsxs("div",{children:["• ",w.jsx("strong",{style:{color:"#fff"},children:"虚拟支气管镜"}),"：按住前进/后退沿管腔漫游，点击悬浮分叉标签切换叶段路径，支持拖拽转动镜内视角。"]}),w.jsxs("div",{children:["• ",w.jsx("strong",{style:{color:"#fff"},children:"全局透视（多器官逐层剥离）"}),"：支持",w.jsx("strong",{children:"五叶分色与逐叶显隐"}),"、",w.jsx("strong",{children:"真实 CTA 心脏与主动脉/食管"}),"、",w.jsx("strong",{children:"真实 CT 胸廓骨骼（肋骨与胸椎）"}),"及 ",w.jsx("strong",{children:"IASLC 3D 淋巴结站"}),"自由叠加。"]})]})]})})]})}wx.createRoot(document.getElementById("root")).render(w.jsx(vx.StrictMode,{children:w.jsx(gA,{})}));
