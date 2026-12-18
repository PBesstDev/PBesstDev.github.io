(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const R of document.querySelectorAll('link[rel="modulepreload"]'))L(R);new MutationObserver(R=>{for(const F of R)if(F.type==="childList")for(const G of F.addedNodes)G.tagName==="LINK"&&G.rel==="modulepreload"&&L(G)}).observe(document,{childList:!0,subtree:!0});function f(R){const F={};return R.integrity&&(F.integrity=R.integrity),R.referrerPolicy&&(F.referrerPolicy=R.referrerPolicy),R.crossOrigin==="use-credentials"?F.credentials="include":R.crossOrigin==="anonymous"?F.credentials="omit":F.credentials="same-origin",F}function L(R){if(R.ep)return;R.ep=!0;const F=f(R);fetch(R.href,F)}})();var ka={exports:{}},yn={},Ca={exports:{}},z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cu;function Od(){if(Cu)return z;Cu=1;var g=Symbol.for("react.element"),x=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),L=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),F=Symbol.for("react.provider"),G=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),U=Symbol.for("react.suspense"),ce=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),$=Symbol.iterator;function H(d){return d===null||typeof d!="object"?null:(d=$&&d[$]||d["@@iterator"],typeof d=="function"?d:null)}var he={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z=Object.assign,Q={};function K(d,y,M){this.props=d,this.context=y,this.refs=Q,this.updater=M||he}K.prototype.isReactComponent={},K.prototype.setState=function(d,y){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,y,"setState")},K.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function _e(){}_e.prototype=K.prototype;function Xe(d,y,M){this.props=d,this.context=y,this.refs=Q,this.updater=M||he}var D=Xe.prototype=new _e;D.constructor=Xe,Z(D,K.prototype),D.isPureReactComponent=!0;var V=Array.isArray,de=Object.prototype.hasOwnProperty,be={current:null},De={key:!0,ref:!0,__self:!0,__source:!0};function Ye(d,y,M){var B,X={},Y=null,ne=null;if(y!=null)for(B in y.ref!==void 0&&(ne=y.ref),y.key!==void 0&&(Y=""+y.key),y)de.call(y,B)&&!De.hasOwnProperty(B)&&(X[B]=y[B]);var ee=arguments.length-2;if(ee===1)X.children=M;else if(1<ee){for(var ie=Array(ee),qe=0;qe<ee;qe++)ie[qe]=arguments[qe+2];X.children=ie}if(d&&d.defaultProps)for(B in ee=d.defaultProps,ee)X[B]===void 0&&(X[B]=ee[B]);return{$$typeof:g,type:d,key:Y,ref:ne,props:X,_owner:be.current}}function Tr(d,y){return{$$typeof:g,type:d.type,key:y,ref:d.ref,props:d.props,_owner:d._owner}}function yr(d){return typeof d=="object"&&d!==null&&d.$$typeof===g}function Kr(d){var y={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(M){return y[M]})}var dr=/\/+/g;function Ve(d,y){return typeof d=="object"&&d!==null&&d.key!=null?Kr(""+d.key):y.toString(36)}function nr(d,y,M,B,X){var Y=typeof d;(Y==="undefined"||Y==="boolean")&&(d=null);var ne=!1;if(d===null)ne=!0;else switch(Y){case"string":case"number":ne=!0;break;case"object":switch(d.$$typeof){case g:case x:ne=!0}}if(ne)return ne=d,X=X(ne),d=B===""?"."+Ve(ne,0):B,V(X)?(M="",d!=null&&(M=d.replace(dr,"$&/")+"/"),nr(X,y,M,"",function(qe){return qe})):X!=null&&(yr(X)&&(X=Tr(X,M+(!X.key||ne&&ne.key===X.key?"":(""+X.key).replace(dr,"$&/")+"/")+d)),y.push(X)),1;if(ne=0,B=B===""?".":B+":",V(d))for(var ee=0;ee<d.length;ee++){Y=d[ee];var ie=B+Ve(Y,ee);ne+=nr(Y,y,M,ie,X)}else if(ie=H(d),typeof ie=="function")for(d=ie.call(d),ee=0;!(Y=d.next()).done;)Y=Y.value,ie=B+Ve(Y,ee++),ne+=nr(Y,y,M,ie,X);else if(Y==="object")throw y=String(d),Error("Objects are not valid as a React child (found: "+(y==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":y)+"). If you meant to render a collection of children, use an array instead.");return ne}function pr(d,y,M){if(d==null)return d;var B=[],X=0;return nr(d,B,"","",function(Y){return y.call(M,Y,X++)}),B}function Oe(d){if(d._status===-1){var y=d._result;y=y(),y.then(function(M){(d._status===0||d._status===-1)&&(d._status=1,d._result=M)},function(M){(d._status===0||d._status===-1)&&(d._status=2,d._result=M)}),d._status===-1&&(d._status=0,d._result=y)}if(d._status===1)return d._result.default;throw d._result}var me={current:null},j={transition:null},A={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:j,ReactCurrentOwner:be};function E(){throw Error("act(...) is not supported in production builds of React.")}return z.Children={map:pr,forEach:function(d,y,M){pr(d,function(){y.apply(this,arguments)},M)},count:function(d){var y=0;return pr(d,function(){y++}),y},toArray:function(d){return pr(d,function(y){return y})||[]},only:function(d){if(!yr(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},z.Component=K,z.Fragment=f,z.Profiler=R,z.PureComponent=Xe,z.StrictMode=L,z.Suspense=U,z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=A,z.act=E,z.cloneElement=function(d,y,M){if(d==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+d+".");var B=Z({},d.props),X=d.key,Y=d.ref,ne=d._owner;if(y!=null){if(y.ref!==void 0&&(Y=y.ref,ne=be.current),y.key!==void 0&&(X=""+y.key),d.type&&d.type.defaultProps)var ee=d.type.defaultProps;for(ie in y)de.call(y,ie)&&!De.hasOwnProperty(ie)&&(B[ie]=y[ie]===void 0&&ee!==void 0?ee[ie]:y[ie])}var ie=arguments.length-2;if(ie===1)B.children=M;else if(1<ie){ee=Array(ie);for(var qe=0;qe<ie;qe++)ee[qe]=arguments[qe+2];B.children=ee}return{$$typeof:g,type:d.type,key:X,ref:Y,props:B,_owner:ne}},z.createContext=function(d){return d={$$typeof:G,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},d.Provider={$$typeof:F,_context:d},d.Consumer=d},z.createElement=Ye,z.createFactory=function(d){var y=Ye.bind(null,d);return y.type=d,y},z.createRef=function(){return{current:null}},z.forwardRef=function(d){return{$$typeof:te,render:d}},z.isValidElement=yr,z.lazy=function(d){return{$$typeof:q,_payload:{_status:-1,_result:d},_init:Oe}},z.memo=function(d,y){return{$$typeof:ce,type:d,compare:y===void 0?null:y}},z.startTransition=function(d){var y=j.transition;j.transition={};try{d()}finally{j.transition=y}},z.unstable_act=E,z.useCallback=function(d,y){return me.current.useCallback(d,y)},z.useContext=function(d){return me.current.useContext(d)},z.useDebugValue=function(){},z.useDeferredValue=function(d){return me.current.useDeferredValue(d)},z.useEffect=function(d,y){return me.current.useEffect(d,y)},z.useId=function(){return me.current.useId()},z.useImperativeHandle=function(d,y,M){return me.current.useImperativeHandle(d,y,M)},z.useInsertionEffect=function(d,y){return me.current.useInsertionEffect(d,y)},z.useLayoutEffect=function(d,y){return me.current.useLayoutEffect(d,y)},z.useMemo=function(d,y){return me.current.useMemo(d,y)},z.useReducer=function(d,y,M){return me.current.useReducer(d,y,M)},z.useRef=function(d){return me.current.useRef(d)},z.useState=function(d){return me.current.useState(d)},z.useSyncExternalStore=function(d,y,M){return me.current.useSyncExternalStore(d,y,M)},z.useTransition=function(){return me.current.useTransition()},z.version="18.3.1",z}var Eu;function Pa(){return Eu||(Eu=1,Ca.exports=Od()),Ca.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tu;function Fd(){if(Tu)return yn;Tu=1;var g=Pa(),x=Symbol.for("react.element"),f=Symbol.for("react.fragment"),L=Object.prototype.hasOwnProperty,R=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,F={key:!0,ref:!0,__self:!0,__source:!0};function G(te,U,ce){var q,$={},H=null,he=null;ce!==void 0&&(H=""+ce),U.key!==void 0&&(H=""+U.key),U.ref!==void 0&&(he=U.ref);for(q in U)L.call(U,q)&&!F.hasOwnProperty(q)&&($[q]=U[q]);if(te&&te.defaultProps)for(q in U=te.defaultProps,U)$[q]===void 0&&($[q]=U[q]);return{$$typeof:x,type:te,key:H,ref:he,props:$,_owner:R.current}}return yn.Fragment=f,yn.jsx=G,yn.jsxs=G,yn}var Nu;function Md(){return Nu||(Nu=1,ka.exports=Fd()),ka.exports}var i=Md(),ue=Pa(),Ls={},Ea={exports:{}},$e={},Ta={exports:{}},Na={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lu;function zd(){return Lu||(Lu=1,(function(g){function x(j,A){var E=j.length;j.push(A);e:for(;0<E;){var d=E-1>>>1,y=j[d];if(0<R(y,A))j[d]=A,j[E]=y,E=d;else break e}}function f(j){return j.length===0?null:j[0]}function L(j){if(j.length===0)return null;var A=j[0],E=j.pop();if(E!==A){j[0]=E;e:for(var d=0,y=j.length,M=y>>>1;d<M;){var B=2*(d+1)-1,X=j[B],Y=B+1,ne=j[Y];if(0>R(X,E))Y<y&&0>R(ne,X)?(j[d]=ne,j[Y]=E,d=Y):(j[d]=X,j[B]=E,d=B);else if(Y<y&&0>R(ne,E))j[d]=ne,j[Y]=E,d=Y;else break e}}return A}function R(j,A){var E=j.sortIndex-A.sortIndex;return E!==0?E:j.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var F=performance;g.unstable_now=function(){return F.now()}}else{var G=Date,te=G.now();g.unstable_now=function(){return G.now()-te}}var U=[],ce=[],q=1,$=null,H=3,he=!1,Z=!1,Q=!1,K=typeof setTimeout=="function"?setTimeout:null,_e=typeof clearTimeout=="function"?clearTimeout:null,Xe=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(j){for(var A=f(ce);A!==null;){if(A.callback===null)L(ce);else if(A.startTime<=j)L(ce),A.sortIndex=A.expirationTime,x(U,A);else break;A=f(ce)}}function V(j){if(Q=!1,D(j),!Z)if(f(U)!==null)Z=!0,Oe(de);else{var A=f(ce);A!==null&&me(V,A.startTime-j)}}function de(j,A){Z=!1,Q&&(Q=!1,_e(Ye),Ye=-1),he=!0;var E=H;try{for(D(A),$=f(U);$!==null&&(!($.expirationTime>A)||j&&!Kr());){var d=$.callback;if(typeof d=="function"){$.callback=null,H=$.priorityLevel;var y=d($.expirationTime<=A);A=g.unstable_now(),typeof y=="function"?$.callback=y:$===f(U)&&L(U),D(A)}else L(U);$=f(U)}if($!==null)var M=!0;else{var B=f(ce);B!==null&&me(V,B.startTime-A),M=!1}return M}finally{$=null,H=E,he=!1}}var be=!1,De=null,Ye=-1,Tr=5,yr=-1;function Kr(){return!(g.unstable_now()-yr<Tr)}function dr(){if(De!==null){var j=g.unstable_now();yr=j;var A=!0;try{A=De(!0,j)}finally{A?Ve():(be=!1,De=null)}}else be=!1}var Ve;if(typeof Xe=="function")Ve=function(){Xe(dr)};else if(typeof MessageChannel<"u"){var nr=new MessageChannel,pr=nr.port2;nr.port1.onmessage=dr,Ve=function(){pr.postMessage(null)}}else Ve=function(){K(dr,0)};function Oe(j){De=j,be||(be=!0,Ve())}function me(j,A){Ye=K(function(){j(g.unstable_now())},A)}g.unstable_IdlePriority=5,g.unstable_ImmediatePriority=1,g.unstable_LowPriority=4,g.unstable_NormalPriority=3,g.unstable_Profiling=null,g.unstable_UserBlockingPriority=2,g.unstable_cancelCallback=function(j){j.callback=null},g.unstable_continueExecution=function(){Z||he||(Z=!0,Oe(de))},g.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Tr=0<j?Math.floor(1e3/j):5},g.unstable_getCurrentPriorityLevel=function(){return H},g.unstable_getFirstCallbackNode=function(){return f(U)},g.unstable_next=function(j){switch(H){case 1:case 2:case 3:var A=3;break;default:A=H}var E=H;H=A;try{return j()}finally{H=E}},g.unstable_pauseExecution=function(){},g.unstable_requestPaint=function(){},g.unstable_runWithPriority=function(j,A){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var E=H;H=j;try{return A()}finally{H=E}},g.unstable_scheduleCallback=function(j,A,E){var d=g.unstable_now();switch(typeof E=="object"&&E!==null?(E=E.delay,E=typeof E=="number"&&0<E?d+E:d):E=d,j){case 1:var y=-1;break;case 2:y=250;break;case 5:y=1073741823;break;case 4:y=1e4;break;default:y=5e3}return y=E+y,j={id:q++,callback:A,priorityLevel:j,startTime:E,expirationTime:y,sortIndex:-1},E>d?(j.sortIndex=E,x(ce,j),f(U)===null&&j===f(ce)&&(Q?(_e(Ye),Ye=-1):Q=!0,me(V,E-d))):(j.sortIndex=y,x(U,j),Z||he||(Z=!0,Oe(de))),j},g.unstable_shouldYield=Kr,g.unstable_wrapCallback=function(j){var A=H;return function(){var E=H;H=A;try{return j.apply(this,arguments)}finally{H=E}}}})(Na)),Na}var Pu;function Ud(){return Pu||(Pu=1,Ta.exports=zd()),Ta.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ru;function Bd(){if(Ru)return $e;Ru=1;var g=Pa(),x=Ud();function f(e){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)r+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var L=new Set,R={};function F(e,r){G(e,r),G(e+"Capture",r)}function G(e,r){for(R[e]=r,e=0;e<r.length;e++)L.add(r[e])}var te=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),U=Object.prototype.hasOwnProperty,ce=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,q={},$={};function H(e){return U.call($,e)?!0:U.call(q,e)?!1:ce.test(e)?$[e]=!0:(q[e]=!0,!1)}function he(e,r,t,n){if(t!==null&&t.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return n?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Z(e,r,t,n){if(r===null||typeof r>"u"||he(e,r,t,n))return!0;if(n)return!1;if(t!==null)switch(t.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function Q(e,r,t,n,s,o,a){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=n,this.attributeNamespace=s,this.mustUseProperty=t,this.propertyName=e,this.type=r,this.sanitizeURL=o,this.removeEmptyString=a}var K={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){K[e]=new Q(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var r=e[0];K[r]=new Q(r,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){K[e]=new Q(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){K[e]=new Q(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){K[e]=new Q(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){K[e]=new Q(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){K[e]=new Q(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){K[e]=new Q(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){K[e]=new Q(e,5,!1,e.toLowerCase(),null,!1,!1)});var _e=/[\-:]([a-z])/g;function Xe(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var r=e.replace(_e,Xe);K[r]=new Q(r,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var r=e.replace(_e,Xe);K[r]=new Q(r,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var r=e.replace(_e,Xe);K[r]=new Q(r,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){K[e]=new Q(e,1,!1,e.toLowerCase(),null,!1,!1)}),K.xlinkHref=new Q("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){K[e]=new Q(e,1,!1,e.toLowerCase(),null,!0,!0)});function D(e,r,t,n){var s=K.hasOwnProperty(r)?K[r]:null;(s!==null?s.type!==0:n||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(Z(r,t,s,n)&&(t=null),n||s===null?H(r)&&(t===null?e.removeAttribute(r):e.setAttribute(r,""+t)):s.mustUseProperty?e[s.propertyName]=t===null?s.type===3?!1:"":t:(r=s.attributeName,n=s.attributeNamespace,t===null?e.removeAttribute(r):(s=s.type,t=s===3||s===4&&t===!0?"":""+t,n?e.setAttributeNS(n,r,t):e.setAttribute(r,t))))}var V=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,de=Symbol.for("react.element"),be=Symbol.for("react.portal"),De=Symbol.for("react.fragment"),Ye=Symbol.for("react.strict_mode"),Tr=Symbol.for("react.profiler"),yr=Symbol.for("react.provider"),Kr=Symbol.for("react.context"),dr=Symbol.for("react.forward_ref"),Ve=Symbol.for("react.suspense"),nr=Symbol.for("react.suspense_list"),pr=Symbol.for("react.memo"),Oe=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),j=Symbol.iterator;function A(e){return e===null||typeof e!="object"?null:(e=j&&e[j]||e["@@iterator"],typeof e=="function"?e:null)}var E=Object.assign,d;function y(e){if(d===void 0)try{throw Error()}catch(t){var r=t.stack.trim().match(/\n( *(at )?)/);d=r&&r[1]||""}return`
`+d+e}var M=!1;function B(e,r){if(!e||M)return"";M=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(m){var n=m}Reflect.construct(e,[],r)}else{try{r.call()}catch(m){n=m}e.call(r.prototype)}else{try{throw Error()}catch(m){n=m}e()}}catch(m){if(m&&n&&typeof m.stack=="string"){for(var s=m.stack.split(`
`),o=n.stack.split(`
`),a=s.length-1,l=o.length-1;1<=a&&0<=l&&s[a]!==o[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==o[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==o[l]){var u=`
`+s[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=l);break}}}finally{M=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?y(e):""}function X(e){switch(e.tag){case 5:return y(e.type);case 16:return y("Lazy");case 13:return y("Suspense");case 19:return y("SuspenseList");case 0:case 2:case 15:return e=B(e.type,!1),e;case 11:return e=B(e.type.render,!1),e;case 1:return e=B(e.type,!0),e;default:return""}}function Y(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case De:return"Fragment";case be:return"Portal";case Tr:return"Profiler";case Ye:return"StrictMode";case Ve:return"Suspense";case nr:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Kr:return(e.displayName||"Context")+".Consumer";case yr:return(e._context.displayName||"Context")+".Provider";case dr:var r=e.render;return e=e.displayName,e||(e=r.displayName||r.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pr:return r=e.displayName||null,r!==null?r:Y(e.type)||"Memo";case Oe:r=e._payload,e=e._init;try{return Y(e(r))}catch{}}return null}function ne(e){var r=e.type;switch(e.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=r.render,e=e.displayName||e.name||"",r.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Y(r);case 8:return r===Ye?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function ee(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ie(e){var r=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function qe(e){var r=ie(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,r),n=""+e[r];if(!e.hasOwnProperty(r)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var s=t.get,o=t.set;return Object.defineProperty(e,r,{configurable:!0,get:function(){return s.call(this)},set:function(a){n=""+a,o.call(this,a)}}),Object.defineProperty(e,r,{enumerable:t.enumerable}),{getValue:function(){return n},setValue:function(a){n=""+a},stopTracking:function(){e._valueTracker=null,delete e[r]}}}}function wn(e){e._valueTracker||(e._valueTracker=qe(e))}function Ra(e){if(!e)return!1;var r=e._valueTracker;if(!r)return!0;var t=r.getValue(),n="";return e&&(n=ie(e)?e.checked?"true":"false":e.value),e=n,e!==t?(r.setValue(e),!0):!1}function bn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ps(e,r){var t=r.checked;return E({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function _a(e,r){var t=r.defaultValue==null?"":r.defaultValue,n=r.checked!=null?r.checked:r.defaultChecked;t=ee(r.value!=null?r.value:t),e._wrapperState={initialChecked:n,initialValue:t,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Ia(e,r){r=r.checked,r!=null&&D(e,"checked",r,!1)}function Rs(e,r){Ia(e,r);var t=ee(r.value),n=r.type;if(t!=null)n==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}r.hasOwnProperty("value")?_s(e,r.type,t):r.hasOwnProperty("defaultValue")&&_s(e,r.type,ee(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(e.defaultChecked=!!r.defaultChecked)}function Aa(e,r,t){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var n=r.type;if(!(n!=="submit"&&n!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+e._wrapperState.initialValue,t||r===e.value||(e.value=r),e.defaultValue=r}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function _s(e,r,t){(r!=="number"||bn(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var _t=Array.isArray;function it(e,r,t,n){if(e=e.options,r){r={};for(var s=0;s<t.length;s++)r["$"+t[s]]=!0;for(t=0;t<e.length;t++)s=r.hasOwnProperty("$"+e[t].value),e[t].selected!==s&&(e[t].selected=s),s&&n&&(e[t].defaultSelected=!0)}else{for(t=""+ee(t),r=null,s=0;s<e.length;s++){if(e[s].value===t){e[s].selected=!0,n&&(e[s].defaultSelected=!0);return}r!==null||e[s].disabled||(r=e[s])}r!==null&&(r.selected=!0)}}function Is(e,r){if(r.dangerouslySetInnerHTML!=null)throw Error(f(91));return E({},r,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Da(e,r){var t=r.value;if(t==null){if(t=r.children,r=r.defaultValue,t!=null){if(r!=null)throw Error(f(92));if(_t(t)){if(1<t.length)throw Error(f(93));t=t[0]}r=t}r==null&&(r=""),t=r}e._wrapperState={initialValue:ee(t)}}function Oa(e,r){var t=ee(r.value),n=ee(r.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),r.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),n!=null&&(e.defaultValue=""+n)}function Fa(e){var r=e.textContent;r===e._wrapperState.initialValue&&r!==""&&r!==null&&(e.value=r)}function Ma(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function As(e,r){return e==null||e==="http://www.w3.org/1999/xhtml"?Ma(r):e==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Sn,za=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,t,n,s){MSApp.execUnsafeLocalFunction(function(){return e(r,t,n,s)})}:e})(function(e,r){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=r;else{for(Sn=Sn||document.createElement("div"),Sn.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Sn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;r.firstChild;)e.appendChild(r.firstChild)}});function It(e,r){if(r){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=r;return}}e.textContent=r}var At={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Uu=["Webkit","ms","Moz","O"];Object.keys(At).forEach(function(e){Uu.forEach(function(r){r=r+e.charAt(0).toUpperCase()+e.substring(1),At[r]=At[e]})});function Ua(e,r,t){return r==null||typeof r=="boolean"||r===""?"":t||typeof r!="number"||r===0||At.hasOwnProperty(e)&&At[e]?(""+r).trim():r+"px"}function Ba(e,r){e=e.style;for(var t in r)if(r.hasOwnProperty(t)){var n=t.indexOf("--")===0,s=Ua(t,r[t],n);t==="float"&&(t="cssFloat"),n?e.setProperty(t,s):e[t]=s}}var Bu=E({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ds(e,r){if(r){if(Bu[e]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(f(137,e));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(f(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(f(61))}if(r.style!=null&&typeof r.style!="object")throw Error(f(62))}}function Os(e,r){if(e.indexOf("-")===-1)return typeof r.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fs=null;function Ms(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var zs=null,lt=null,ut=null;function $a(e){if(e=tn(e)){if(typeof zs!="function")throw Error(f(280));var r=e.stateNode;r&&(r=qn(r),zs(e.stateNode,e.type,r))}}function Va(e){lt?ut?ut.push(e):ut=[e]:lt=e}function qa(){if(lt){var e=lt,r=ut;if(ut=lt=null,$a(e),r)for(e=0;e<r.length;e++)$a(r[e])}}function Ha(e,r){return e(r)}function Qa(){}var Us=!1;function Ka(e,r,t){if(Us)return e(r,t);Us=!0;try{return Ha(e,r,t)}finally{Us=!1,(lt!==null||ut!==null)&&(Qa(),qa())}}function Dt(e,r){var t=e.stateNode;if(t===null)return null;var n=qn(t);if(n===null)return null;t=n[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(f(231,r,typeof t));return t}var Bs=!1;if(te)try{var Ot={};Object.defineProperty(Ot,"passive",{get:function(){Bs=!0}}),window.addEventListener("test",Ot,Ot),window.removeEventListener("test",Ot,Ot)}catch{Bs=!1}function $u(e,r,t,n,s,o,a,l,u){var m=Array.prototype.slice.call(arguments,3);try{r.apply(t,m)}catch(w){this.onError(w)}}var Ft=!1,xn=null,jn=!1,$s=null,Vu={onError:function(e){Ft=!0,xn=e}};function qu(e,r,t,n,s,o,a,l,u){Ft=!1,xn=null,$u.apply(Vu,arguments)}function Hu(e,r,t,n,s,o,a,l,u){if(qu.apply(this,arguments),Ft){if(Ft){var m=xn;Ft=!1,xn=null}else throw Error(f(198));jn||(jn=!0,$s=m)}}function Wr(e){var r=e,t=e;if(e.alternate)for(;r.return;)r=r.return;else{e=r;do r=e,(r.flags&4098)!==0&&(t=r.return),e=r.return;while(e)}return r.tag===3?t:null}function Wa(e){if(e.tag===13){var r=e.memoizedState;if(r===null&&(e=e.alternate,e!==null&&(r=e.memoizedState)),r!==null)return r.dehydrated}return null}function Xa(e){if(Wr(e)!==e)throw Error(f(188))}function Qu(e){var r=e.alternate;if(!r){if(r=Wr(e),r===null)throw Error(f(188));return r!==e?null:e}for(var t=e,n=r;;){var s=t.return;if(s===null)break;var o=s.alternate;if(o===null){if(n=s.return,n!==null){t=n;continue}break}if(s.child===o.child){for(o=s.child;o;){if(o===t)return Xa(s),e;if(o===n)return Xa(s),r;o=o.sibling}throw Error(f(188))}if(t.return!==n.return)t=s,n=o;else{for(var a=!1,l=s.child;l;){if(l===t){a=!0,t=s,n=o;break}if(l===n){a=!0,n=s,t=o;break}l=l.sibling}if(!a){for(l=o.child;l;){if(l===t){a=!0,t=o,n=s;break}if(l===n){a=!0,n=o,t=s;break}l=l.sibling}if(!a)throw Error(f(189))}}if(t.alternate!==n)throw Error(f(190))}if(t.tag!==3)throw Error(f(188));return t.stateNode.current===t?e:r}function Ya(e){return e=Qu(e),e!==null?Ja(e):null}function Ja(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var r=Ja(e);if(r!==null)return r;e=e.sibling}return null}var Ga=x.unstable_scheduleCallback,Za=x.unstable_cancelCallback,Ku=x.unstable_shouldYield,Wu=x.unstable_requestPaint,ve=x.unstable_now,Xu=x.unstable_getCurrentPriorityLevel,Vs=x.unstable_ImmediatePriority,ei=x.unstable_UserBlockingPriority,kn=x.unstable_NormalPriority,Yu=x.unstable_LowPriority,ri=x.unstable_IdlePriority,Cn=null,fr=null;function Ju(e){if(fr&&typeof fr.onCommitFiberRoot=="function")try{fr.onCommitFiberRoot(Cn,e,void 0,(e.current.flags&128)===128)}catch{}}var sr=Math.clz32?Math.clz32:ec,Gu=Math.log,Zu=Math.LN2;function ec(e){return e>>>=0,e===0?32:31-(Gu(e)/Zu|0)|0}var En=64,Tn=4194304;function Mt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Nn(e,r){var t=e.pendingLanes;if(t===0)return 0;var n=0,s=e.suspendedLanes,o=e.pingedLanes,a=t&268435455;if(a!==0){var l=a&~s;l!==0?n=Mt(l):(o&=a,o!==0&&(n=Mt(o)))}else a=t&~s,a!==0?n=Mt(a):o!==0&&(n=Mt(o));if(n===0)return 0;if(r!==0&&r!==n&&(r&s)===0&&(s=n&-n,o=r&-r,s>=o||s===16&&(o&4194240)!==0))return r;if((n&4)!==0&&(n|=t&16),r=e.entangledLanes,r!==0)for(e=e.entanglements,r&=n;0<r;)t=31-sr(r),s=1<<t,n|=e[t],r&=~s;return n}function rc(e,r){switch(e){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tc(e,r){for(var t=e.suspendedLanes,n=e.pingedLanes,s=e.expirationTimes,o=e.pendingLanes;0<o;){var a=31-sr(o),l=1<<a,u=s[a];u===-1?((l&t)===0||(l&n)!==0)&&(s[a]=rc(l,r)):u<=r&&(e.expiredLanes|=l),o&=~l}}function qs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ti(){var e=En;return En<<=1,(En&4194240)===0&&(En=64),e}function Hs(e){for(var r=[],t=0;31>t;t++)r.push(e);return r}function zt(e,r,t){e.pendingLanes|=r,r!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,r=31-sr(r),e[r]=t}function nc(e,r){var t=e.pendingLanes&~r;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=r,e.mutableReadLanes&=r,e.entangledLanes&=r,r=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<t;){var s=31-sr(t),o=1<<s;r[s]=0,n[s]=-1,e[s]=-1,t&=~o}}function Qs(e,r){var t=e.entangledLanes|=r;for(e=e.entanglements;t;){var n=31-sr(t),s=1<<n;s&r|e[n]&r&&(e[n]|=r),t&=~s}}var re=0;function ni(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var si,Ks,oi,ai,ii,Ws=!1,Ln=[],Nr=null,Lr=null,Pr=null,Ut=new Map,Bt=new Map,Rr=[],sc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function li(e,r){switch(e){case"focusin":case"focusout":Nr=null;break;case"dragenter":case"dragleave":Lr=null;break;case"mouseover":case"mouseout":Pr=null;break;case"pointerover":case"pointerout":Ut.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bt.delete(r.pointerId)}}function $t(e,r,t,n,s,o){return e===null||e.nativeEvent!==o?(e={blockedOn:r,domEventName:t,eventSystemFlags:n,nativeEvent:o,targetContainers:[s]},r!==null&&(r=tn(r),r!==null&&Ks(r)),e):(e.eventSystemFlags|=n,r=e.targetContainers,s!==null&&r.indexOf(s)===-1&&r.push(s),e)}function oc(e,r,t,n,s){switch(r){case"focusin":return Nr=$t(Nr,e,r,t,n,s),!0;case"dragenter":return Lr=$t(Lr,e,r,t,n,s),!0;case"mouseover":return Pr=$t(Pr,e,r,t,n,s),!0;case"pointerover":var o=s.pointerId;return Ut.set(o,$t(Ut.get(o)||null,e,r,t,n,s)),!0;case"gotpointercapture":return o=s.pointerId,Bt.set(o,$t(Bt.get(o)||null,e,r,t,n,s)),!0}return!1}function ui(e){var r=Xr(e.target);if(r!==null){var t=Wr(r);if(t!==null){if(r=t.tag,r===13){if(r=Wa(t),r!==null){e.blockedOn=r,ii(e.priority,function(){oi(t)});return}}else if(r===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pn(e){if(e.blockedOn!==null)return!1;for(var r=e.targetContainers;0<r.length;){var t=Ys(e.domEventName,e.eventSystemFlags,r[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var n=new t.constructor(t.type,t);Fs=n,t.target.dispatchEvent(n),Fs=null}else return r=tn(t),r!==null&&Ks(r),e.blockedOn=t,!1;r.shift()}return!0}function ci(e,r,t){Pn(e)&&t.delete(r)}function ac(){Ws=!1,Nr!==null&&Pn(Nr)&&(Nr=null),Lr!==null&&Pn(Lr)&&(Lr=null),Pr!==null&&Pn(Pr)&&(Pr=null),Ut.forEach(ci),Bt.forEach(ci)}function Vt(e,r){e.blockedOn===r&&(e.blockedOn=null,Ws||(Ws=!0,x.unstable_scheduleCallback(x.unstable_NormalPriority,ac)))}function qt(e){function r(s){return Vt(s,e)}if(0<Ln.length){Vt(Ln[0],e);for(var t=1;t<Ln.length;t++){var n=Ln[t];n.blockedOn===e&&(n.blockedOn=null)}}for(Nr!==null&&Vt(Nr,e),Lr!==null&&Vt(Lr,e),Pr!==null&&Vt(Pr,e),Ut.forEach(r),Bt.forEach(r),t=0;t<Rr.length;t++)n=Rr[t],n.blockedOn===e&&(n.blockedOn=null);for(;0<Rr.length&&(t=Rr[0],t.blockedOn===null);)ui(t),t.blockedOn===null&&Rr.shift()}var ct=V.ReactCurrentBatchConfig,Rn=!0;function ic(e,r,t,n){var s=re,o=ct.transition;ct.transition=null;try{re=1,Xs(e,r,t,n)}finally{re=s,ct.transition=o}}function lc(e,r,t,n){var s=re,o=ct.transition;ct.transition=null;try{re=4,Xs(e,r,t,n)}finally{re=s,ct.transition=o}}function Xs(e,r,t,n){if(Rn){var s=Ys(e,r,t,n);if(s===null)ho(e,r,n,_n,t),li(e,n);else if(oc(s,e,r,t,n))n.stopPropagation();else if(li(e,n),r&4&&-1<sc.indexOf(e)){for(;s!==null;){var o=tn(s);if(o!==null&&si(o),o=Ys(e,r,t,n),o===null&&ho(e,r,n,_n,t),o===s)break;s=o}s!==null&&n.stopPropagation()}else ho(e,r,n,null,t)}}var _n=null;function Ys(e,r,t,n){if(_n=null,e=Ms(n),e=Xr(e),e!==null)if(r=Wr(e),r===null)e=null;else if(t=r.tag,t===13){if(e=Wa(r),e!==null)return e;e=null}else if(t===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;e=null}else r!==e&&(e=null);return _n=e,null}function di(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xu()){case Vs:return 1;case ei:return 4;case kn:case Yu:return 16;case ri:return 536870912;default:return 16}default:return 16}}var _r=null,Js=null,In=null;function pi(){if(In)return In;var e,r=Js,t=r.length,n,s="value"in _r?_r.value:_r.textContent,o=s.length;for(e=0;e<t&&r[e]===s[e];e++);var a=t-e;for(n=1;n<=a&&r[t-n]===s[o-n];n++);return In=s.slice(e,1<n?1-n:void 0)}function An(e){var r=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&r===13&&(e=13)):e=r,e===10&&(e=13),32<=e||e===13?e:0}function Dn(){return!0}function fi(){return!1}function He(e){function r(t,n,s,o,a){this._reactName=t,this._targetInst=s,this.type=n,this.nativeEvent=o,this.target=a,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Dn:fi,this.isPropagationStopped=fi,this}return E(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Dn)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Dn)},persist:function(){},isPersistent:Dn}),r}var dt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gs=He(dt),Ht=E({},dt,{view:0,detail:0}),uc=He(Ht),Zs,eo,Qt,On=E({},Ht,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:to,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Qt&&(Qt&&e.type==="mousemove"?(Zs=e.screenX-Qt.screenX,eo=e.screenY-Qt.screenY):eo=Zs=0,Qt=e),Zs)},movementY:function(e){return"movementY"in e?e.movementY:eo}}),hi=He(On),cc=E({},On,{dataTransfer:0}),dc=He(cc),pc=E({},Ht,{relatedTarget:0}),ro=He(pc),fc=E({},dt,{animationName:0,elapsedTime:0,pseudoElement:0}),hc=He(fc),mc=E({},dt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gc=He(mc),vc=E({},dt,{data:0}),mi=He(vc),yc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sc(e){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(e):(e=bc[e])?!!r[e]:!1}function to(){return Sc}var xc=E({},Ht,{key:function(e){if(e.key){var r=yc[e.key]||e.key;if(r!=="Unidentified")return r}return e.type==="keypress"?(e=An(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:to,charCode:function(e){return e.type==="keypress"?An(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?An(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jc=He(xc),kc=E({},On,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gi=He(kc),Cc=E({},Ht,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:to}),Ec=He(Cc),Tc=E({},dt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nc=He(Tc),Lc=E({},On,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pc=He(Lc),Rc=[9,13,27,32],no=te&&"CompositionEvent"in window,Kt=null;te&&"documentMode"in document&&(Kt=document.documentMode);var _c=te&&"TextEvent"in window&&!Kt,vi=te&&(!no||Kt&&8<Kt&&11>=Kt),yi=" ",wi=!1;function bi(e,r){switch(e){case"keyup":return Rc.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Si(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pt=!1;function Ic(e,r){switch(e){case"compositionend":return Si(r);case"keypress":return r.which!==32?null:(wi=!0,yi);case"textInput":return e=r.data,e===yi&&wi?null:e;default:return null}}function Ac(e,r){if(pt)return e==="compositionend"||!no&&bi(e,r)?(e=pi(),In=Js=_r=null,pt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return vi&&r.locale!=="ko"?null:r.data;default:return null}}var Dc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xi(e){var r=e&&e.nodeName&&e.nodeName.toLowerCase();return r==="input"?!!Dc[e.type]:r==="textarea"}function ji(e,r,t,n){Va(n),r=Bn(r,"onChange"),0<r.length&&(t=new Gs("onChange","change",null,t,n),e.push({event:t,listeners:r}))}var Wt=null,Xt=null;function Oc(e){Bi(e,0)}function Fn(e){var r=vt(e);if(Ra(r))return e}function Fc(e,r){if(e==="change")return r}var ki=!1;if(te){var so;if(te){var oo="oninput"in document;if(!oo){var Ci=document.createElement("div");Ci.setAttribute("oninput","return;"),oo=typeof Ci.oninput=="function"}so=oo}else so=!1;ki=so&&(!document.documentMode||9<document.documentMode)}function Ei(){Wt&&(Wt.detachEvent("onpropertychange",Ti),Xt=Wt=null)}function Ti(e){if(e.propertyName==="value"&&Fn(Xt)){var r=[];ji(r,Xt,e,Ms(e)),Ka(Oc,r)}}function Mc(e,r,t){e==="focusin"?(Ei(),Wt=r,Xt=t,Wt.attachEvent("onpropertychange",Ti)):e==="focusout"&&Ei()}function zc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fn(Xt)}function Uc(e,r){if(e==="click")return Fn(r)}function Bc(e,r){if(e==="input"||e==="change")return Fn(r)}function $c(e,r){return e===r&&(e!==0||1/e===1/r)||e!==e&&r!==r}var or=typeof Object.is=="function"?Object.is:$c;function Yt(e,r){if(or(e,r))return!0;if(typeof e!="object"||e===null||typeof r!="object"||r===null)return!1;var t=Object.keys(e),n=Object.keys(r);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var s=t[n];if(!U.call(r,s)||!or(e[s],r[s]))return!1}return!0}function Ni(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Li(e,r){var t=Ni(e);e=0;for(var n;t;){if(t.nodeType===3){if(n=e+t.textContent.length,e<=r&&n>=r)return{node:t,offset:r-e};e=n}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ni(t)}}function Pi(e,r){return e&&r?e===r?!0:e&&e.nodeType===3?!1:r&&r.nodeType===3?Pi(e,r.parentNode):"contains"in e?e.contains(r):e.compareDocumentPosition?!!(e.compareDocumentPosition(r)&16):!1:!1}function Ri(){for(var e=window,r=bn();r instanceof e.HTMLIFrameElement;){try{var t=typeof r.contentWindow.location.href=="string"}catch{t=!1}if(t)e=r.contentWindow;else break;r=bn(e.document)}return r}function ao(e){var r=e&&e.nodeName&&e.nodeName.toLowerCase();return r&&(r==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||r==="textarea"||e.contentEditable==="true")}function Vc(e){var r=Ri(),t=e.focusedElem,n=e.selectionRange;if(r!==t&&t&&t.ownerDocument&&Pi(t.ownerDocument.documentElement,t)){if(n!==null&&ao(t)){if(r=n.start,e=n.end,e===void 0&&(e=r),"selectionStart"in t)t.selectionStart=r,t.selectionEnd=Math.min(e,t.value.length);else if(e=(r=t.ownerDocument||document)&&r.defaultView||window,e.getSelection){e=e.getSelection();var s=t.textContent.length,o=Math.min(n.start,s);n=n.end===void 0?o:Math.min(n.end,s),!e.extend&&o>n&&(s=n,n=o,o=s),s=Li(t,o);var a=Li(t,n);s&&a&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(r=r.createRange(),r.setStart(s.node,s.offset),e.removeAllRanges(),o>n?(e.addRange(r),e.extend(a.node,a.offset)):(r.setEnd(a.node,a.offset),e.addRange(r)))}}for(r=[],e=t;e=e.parentNode;)e.nodeType===1&&r.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<r.length;t++)e=r[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var qc=te&&"documentMode"in document&&11>=document.documentMode,ft=null,io=null,Jt=null,lo=!1;function _i(e,r,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;lo||ft==null||ft!==bn(n)||(n=ft,"selectionStart"in n&&ao(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Jt&&Yt(Jt,n)||(Jt=n,n=Bn(io,"onSelect"),0<n.length&&(r=new Gs("onSelect","select",null,r,t),e.push({event:r,listeners:n}),r.target=ft)))}function Mn(e,r){var t={};return t[e.toLowerCase()]=r.toLowerCase(),t["Webkit"+e]="webkit"+r,t["Moz"+e]="moz"+r,t}var ht={animationend:Mn("Animation","AnimationEnd"),animationiteration:Mn("Animation","AnimationIteration"),animationstart:Mn("Animation","AnimationStart"),transitionend:Mn("Transition","TransitionEnd")},uo={},Ii={};te&&(Ii=document.createElement("div").style,"AnimationEvent"in window||(delete ht.animationend.animation,delete ht.animationiteration.animation,delete ht.animationstart.animation),"TransitionEvent"in window||delete ht.transitionend.transition);function zn(e){if(uo[e])return uo[e];if(!ht[e])return e;var r=ht[e],t;for(t in r)if(r.hasOwnProperty(t)&&t in Ii)return uo[e]=r[t];return e}var Ai=zn("animationend"),Di=zn("animationiteration"),Oi=zn("animationstart"),Fi=zn("transitionend"),Mi=new Map,zi="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ir(e,r){Mi.set(e,r),F(r,[e])}for(var co=0;co<zi.length;co++){var po=zi[co],Hc=po.toLowerCase(),Qc=po[0].toUpperCase()+po.slice(1);Ir(Hc,"on"+Qc)}Ir(Ai,"onAnimationEnd"),Ir(Di,"onAnimationIteration"),Ir(Oi,"onAnimationStart"),Ir("dblclick","onDoubleClick"),Ir("focusin","onFocus"),Ir("focusout","onBlur"),Ir(Fi,"onTransitionEnd"),G("onMouseEnter",["mouseout","mouseover"]),G("onMouseLeave",["mouseout","mouseover"]),G("onPointerEnter",["pointerout","pointerover"]),G("onPointerLeave",["pointerout","pointerover"]),F("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),F("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),F("onBeforeInput",["compositionend","keypress","textInput","paste"]),F("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),F("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),F("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kc=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gt));function Ui(e,r,t){var n=e.type||"unknown-event";e.currentTarget=t,Hu(n,r,void 0,e),e.currentTarget=null}function Bi(e,r){r=(r&4)!==0;for(var t=0;t<e.length;t++){var n=e[t],s=n.event;n=n.listeners;e:{var o=void 0;if(r)for(var a=n.length-1;0<=a;a--){var l=n[a],u=l.instance,m=l.currentTarget;if(l=l.listener,u!==o&&s.isPropagationStopped())break e;Ui(s,l,m),o=u}else for(a=0;a<n.length;a++){if(l=n[a],u=l.instance,m=l.currentTarget,l=l.listener,u!==o&&s.isPropagationStopped())break e;Ui(s,l,m),o=u}}}if(jn)throw e=$s,jn=!1,$s=null,e}function oe(e,r){var t=r[bo];t===void 0&&(t=r[bo]=new Set);var n=e+"__bubble";t.has(n)||($i(r,e,2,!1),t.add(n))}function fo(e,r,t){var n=0;r&&(n|=4),$i(t,e,n,r)}var Un="_reactListening"+Math.random().toString(36).slice(2);function Zt(e){if(!e[Un]){e[Un]=!0,L.forEach(function(t){t!=="selectionchange"&&(Kc.has(t)||fo(t,!1,e),fo(t,!0,e))});var r=e.nodeType===9?e:e.ownerDocument;r===null||r[Un]||(r[Un]=!0,fo("selectionchange",!1,r))}}function $i(e,r,t,n){switch(di(r)){case 1:var s=ic;break;case 4:s=lc;break;default:s=Xs}t=s.bind(null,r,t,e),s=void 0,!Bs||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(s=!0),n?s!==void 0?e.addEventListener(r,t,{capture:!0,passive:s}):e.addEventListener(r,t,!0):s!==void 0?e.addEventListener(r,t,{passive:s}):e.addEventListener(r,t,!1)}function ho(e,r,t,n,s){var o=n;if((r&1)===0&&(r&2)===0&&n!==null)e:for(;;){if(n===null)return;var a=n.tag;if(a===3||a===4){var l=n.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(a===4)for(a=n.return;a!==null;){var u=a.tag;if((u===3||u===4)&&(u=a.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;a=a.return}for(;l!==null;){if(a=Xr(l),a===null)return;if(u=a.tag,u===5||u===6){n=o=a;continue e}l=l.parentNode}}n=n.return}Ka(function(){var m=o,w=Ms(t),b=[];e:{var v=Mi.get(e);if(v!==void 0){var k=Gs,T=e;switch(e){case"keypress":if(An(t)===0)break e;case"keydown":case"keyup":k=jc;break;case"focusin":T="focus",k=ro;break;case"focusout":T="blur",k=ro;break;case"beforeblur":case"afterblur":k=ro;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=hi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=dc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Ec;break;case Ai:case Di:case Oi:k=hc;break;case Fi:k=Nc;break;case"scroll":k=uc;break;case"wheel":k=Pc;break;case"copy":case"cut":case"paste":k=gc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=gi}var N=(r&4)!==0,ye=!N&&e==="scroll",p=N?v!==null?v+"Capture":null:v;N=[];for(var c=m,h;c!==null;){h=c;var S=h.stateNode;if(h.tag===5&&S!==null&&(h=S,p!==null&&(S=Dt(c,p),S!=null&&N.push(en(c,S,h)))),ye)break;c=c.return}0<N.length&&(v=new k(v,T,null,t,w),b.push({event:v,listeners:N}))}}if((r&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",v&&t!==Fs&&(T=t.relatedTarget||t.fromElement)&&(Xr(T)||T[wr]))break e;if((k||v)&&(v=w.window===w?w:(v=w.ownerDocument)?v.defaultView||v.parentWindow:window,k?(T=t.relatedTarget||t.toElement,k=m,T=T?Xr(T):null,T!==null&&(ye=Wr(T),T!==ye||T.tag!==5&&T.tag!==6)&&(T=null)):(k=null,T=m),k!==T)){if(N=hi,S="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(N=gi,S="onPointerLeave",p="onPointerEnter",c="pointer"),ye=k==null?v:vt(k),h=T==null?v:vt(T),v=new N(S,c+"leave",k,t,w),v.target=ye,v.relatedTarget=h,S=null,Xr(w)===m&&(N=new N(p,c+"enter",T,t,w),N.target=h,N.relatedTarget=ye,S=N),ye=S,k&&T)r:{for(N=k,p=T,c=0,h=N;h;h=mt(h))c++;for(h=0,S=p;S;S=mt(S))h++;for(;0<c-h;)N=mt(N),c--;for(;0<h-c;)p=mt(p),h--;for(;c--;){if(N===p||p!==null&&N===p.alternate)break r;N=mt(N),p=mt(p)}N=null}else N=null;k!==null&&Vi(b,v,k,N,!1),T!==null&&ye!==null&&Vi(b,ye,T,N,!0)}}e:{if(v=m?vt(m):window,k=v.nodeName&&v.nodeName.toLowerCase(),k==="select"||k==="input"&&v.type==="file")var P=Fc;else if(xi(v))if(ki)P=Bc;else{P=zc;var _=Mc}else(k=v.nodeName)&&k.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(P=Uc);if(P&&(P=P(e,m))){ji(b,P,t,w);break e}_&&_(e,v,m),e==="focusout"&&(_=v._wrapperState)&&_.controlled&&v.type==="number"&&_s(v,"number",v.value)}switch(_=m?vt(m):window,e){case"focusin":(xi(_)||_.contentEditable==="true")&&(ft=_,io=m,Jt=null);break;case"focusout":Jt=io=ft=null;break;case"mousedown":lo=!0;break;case"contextmenu":case"mouseup":case"dragend":lo=!1,_i(b,t,w);break;case"selectionchange":if(qc)break;case"keydown":case"keyup":_i(b,t,w)}var I;if(no)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else pt?bi(e,t)&&(O="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(O="onCompositionStart");O&&(vi&&t.locale!=="ko"&&(pt||O!=="onCompositionStart"?O==="onCompositionEnd"&&pt&&(I=pi()):(_r=w,Js="value"in _r?_r.value:_r.textContent,pt=!0)),_=Bn(m,O),0<_.length&&(O=new mi(O,e,null,t,w),b.push({event:O,listeners:_}),I?O.data=I:(I=Si(t),I!==null&&(O.data=I)))),(I=_c?Ic(e,t):Ac(e,t))&&(m=Bn(m,"onBeforeInput"),0<m.length&&(w=new mi("onBeforeInput","beforeinput",null,t,w),b.push({event:w,listeners:m}),w.data=I))}Bi(b,r)})}function en(e,r,t){return{instance:e,listener:r,currentTarget:t}}function Bn(e,r){for(var t=r+"Capture",n=[];e!==null;){var s=e,o=s.stateNode;s.tag===5&&o!==null&&(s=o,o=Dt(e,t),o!=null&&n.unshift(en(e,o,s)),o=Dt(e,r),o!=null&&n.push(en(e,o,s))),e=e.return}return n}function mt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Vi(e,r,t,n,s){for(var o=r._reactName,a=[];t!==null&&t!==n;){var l=t,u=l.alternate,m=l.stateNode;if(u!==null&&u===n)break;l.tag===5&&m!==null&&(l=m,s?(u=Dt(t,o),u!=null&&a.unshift(en(t,u,l))):s||(u=Dt(t,o),u!=null&&a.push(en(t,u,l)))),t=t.return}a.length!==0&&e.push({event:r,listeners:a})}var Wc=/\r\n?/g,Xc=/\u0000|\uFFFD/g;function qi(e){return(typeof e=="string"?e:""+e).replace(Wc,`
`).replace(Xc,"")}function $n(e,r,t){if(r=qi(r),qi(e)!==r&&t)throw Error(f(425))}function Vn(){}var mo=null,go=null;function vo(e,r){return e==="textarea"||e==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var yo=typeof setTimeout=="function"?setTimeout:void 0,Yc=typeof clearTimeout=="function"?clearTimeout:void 0,Hi=typeof Promise=="function"?Promise:void 0,Jc=typeof queueMicrotask=="function"?queueMicrotask:typeof Hi<"u"?function(e){return Hi.resolve(null).then(e).catch(Gc)}:yo;function Gc(e){setTimeout(function(){throw e})}function wo(e,r){var t=r,n=0;do{var s=t.nextSibling;if(e.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(n===0){e.removeChild(s),qt(r);return}n--}else t!=="$"&&t!=="$?"&&t!=="$!"||n++;t=s}while(t);qt(r)}function Ar(e){for(;e!=null;e=e.nextSibling){var r=e.nodeType;if(r===1||r===3)break;if(r===8){if(r=e.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return e}function Qi(e){e=e.previousSibling;for(var r=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(r===0)return e;r--}else t==="/$"&&r++}e=e.previousSibling}return null}var gt=Math.random().toString(36).slice(2),hr="__reactFiber$"+gt,rn="__reactProps$"+gt,wr="__reactContainer$"+gt,bo="__reactEvents$"+gt,Zc="__reactListeners$"+gt,ed="__reactHandles$"+gt;function Xr(e){var r=e[hr];if(r)return r;for(var t=e.parentNode;t;){if(r=t[wr]||t[hr]){if(t=r.alternate,r.child!==null||t!==null&&t.child!==null)for(e=Qi(e);e!==null;){if(t=e[hr])return t;e=Qi(e)}return r}e=t,t=e.parentNode}return null}function tn(e){return e=e[hr]||e[wr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function vt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(f(33))}function qn(e){return e[rn]||null}var So=[],yt=-1;function Dr(e){return{current:e}}function ae(e){0>yt||(e.current=So[yt],So[yt]=null,yt--)}function se(e,r){yt++,So[yt]=e.current,e.current=r}var Or={},Ne=Dr(Or),Fe=Dr(!1),Yr=Or;function wt(e,r){var t=e.type.contextTypes;if(!t)return Or;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===r)return n.__reactInternalMemoizedMaskedChildContext;var s={},o;for(o in t)s[o]=r[o];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=s),s}function Me(e){return e=e.childContextTypes,e!=null}function Hn(){ae(Fe),ae(Ne)}function Ki(e,r,t){if(Ne.current!==Or)throw Error(f(168));se(Ne,r),se(Fe,t)}function Wi(e,r,t){var n=e.stateNode;if(r=r.childContextTypes,typeof n.getChildContext!="function")return t;n=n.getChildContext();for(var s in n)if(!(s in r))throw Error(f(108,ne(e)||"Unknown",s));return E({},t,n)}function Qn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Or,Yr=Ne.current,se(Ne,e),se(Fe,Fe.current),!0}function Xi(e,r,t){var n=e.stateNode;if(!n)throw Error(f(169));t?(e=Wi(e,r,Yr),n.__reactInternalMemoizedMergedChildContext=e,ae(Fe),ae(Ne),se(Ne,e)):ae(Fe),se(Fe,t)}var br=null,Kn=!1,xo=!1;function Yi(e){br===null?br=[e]:br.push(e)}function rd(e){Kn=!0,Yi(e)}function Fr(){if(!xo&&br!==null){xo=!0;var e=0,r=re;try{var t=br;for(re=1;e<t.length;e++){var n=t[e];do n=n(!0);while(n!==null)}br=null,Kn=!1}catch(s){throw br!==null&&(br=br.slice(e+1)),Ga(Vs,Fr),s}finally{re=r,xo=!1}}return null}var bt=[],St=0,Wn=null,Xn=0,Je=[],Ge=0,Jr=null,Sr=1,xr="";function Gr(e,r){bt[St++]=Xn,bt[St++]=Wn,Wn=e,Xn=r}function Ji(e,r,t){Je[Ge++]=Sr,Je[Ge++]=xr,Je[Ge++]=Jr,Jr=e;var n=Sr;e=xr;var s=32-sr(n)-1;n&=~(1<<s),t+=1;var o=32-sr(r)+s;if(30<o){var a=s-s%5;o=(n&(1<<a)-1).toString(32),n>>=a,s-=a,Sr=1<<32-sr(r)+s|t<<s|n,xr=o+e}else Sr=1<<o|t<<s|n,xr=e}function jo(e){e.return!==null&&(Gr(e,1),Ji(e,1,0))}function ko(e){for(;e===Wn;)Wn=bt[--St],bt[St]=null,Xn=bt[--St],bt[St]=null;for(;e===Jr;)Jr=Je[--Ge],Je[Ge]=null,xr=Je[--Ge],Je[Ge]=null,Sr=Je[--Ge],Je[Ge]=null}var Qe=null,Ke=null,le=!1,ar=null;function Gi(e,r){var t=tr(5,null,null,0);t.elementType="DELETED",t.stateNode=r,t.return=e,r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)}function Zi(e,r){switch(e.tag){case 5:var t=e.type;return r=r.nodeType!==1||t.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(e.stateNode=r,Qe=e,Ke=Ar(r.firstChild),!0):!1;case 6:return r=e.pendingProps===""||r.nodeType!==3?null:r,r!==null?(e.stateNode=r,Qe=e,Ke=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(t=Jr!==null?{id:Sr,overflow:xr}:null,e.memoizedState={dehydrated:r,treeContext:t,retryLane:1073741824},t=tr(18,null,null,0),t.stateNode=r,t.return=e,e.child=t,Qe=e,Ke=null,!0):!1;default:return!1}}function Co(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Eo(e){if(le){var r=Ke;if(r){var t=r;if(!Zi(e,r)){if(Co(e))throw Error(f(418));r=Ar(t.nextSibling);var n=Qe;r&&Zi(e,r)?Gi(n,t):(e.flags=e.flags&-4097|2,le=!1,Qe=e)}}else{if(Co(e))throw Error(f(418));e.flags=e.flags&-4097|2,le=!1,Qe=e}}}function el(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Qe=e}function Yn(e){if(e!==Qe)return!1;if(!le)return el(e),le=!0,!1;var r;if((r=e.tag!==3)&&!(r=e.tag!==5)&&(r=e.type,r=r!=="head"&&r!=="body"&&!vo(e.type,e.memoizedProps)),r&&(r=Ke)){if(Co(e))throw rl(),Error(f(418));for(;r;)Gi(e,r),r=Ar(r.nextSibling)}if(el(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));e:{for(e=e.nextSibling,r=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(r===0){Ke=Ar(e.nextSibling);break e}r--}else t!=="$"&&t!=="$!"&&t!=="$?"||r++}e=e.nextSibling}Ke=null}}else Ke=Qe?Ar(e.stateNode.nextSibling):null;return!0}function rl(){for(var e=Ke;e;)e=Ar(e.nextSibling)}function xt(){Ke=Qe=null,le=!1}function To(e){ar===null?ar=[e]:ar.push(e)}var td=V.ReactCurrentBatchConfig;function nn(e,r,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(f(309));var n=t.stateNode}if(!n)throw Error(f(147,e));var s=n,o=""+e;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===o?r.ref:(r=function(a){var l=s.refs;a===null?delete l[o]:l[o]=a},r._stringRef=o,r)}if(typeof e!="string")throw Error(f(284));if(!t._owner)throw Error(f(290,e))}return e}function Jn(e,r){throw e=Object.prototype.toString.call(r),Error(f(31,e==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":e))}function tl(e){var r=e._init;return r(e._payload)}function nl(e){function r(p,c){if(e){var h=p.deletions;h===null?(p.deletions=[c],p.flags|=16):h.push(c)}}function t(p,c){if(!e)return null;for(;c!==null;)r(p,c),c=c.sibling;return null}function n(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function s(p,c){return p=Hr(p,c),p.index=0,p.sibling=null,p}function o(p,c,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<c?(p.flags|=2,c):h):(p.flags|=2,c)):(p.flags|=1048576,c)}function a(p){return e&&p.alternate===null&&(p.flags|=2),p}function l(p,c,h,S){return c===null||c.tag!==6?(c=ya(h,p.mode,S),c.return=p,c):(c=s(c,h),c.return=p,c)}function u(p,c,h,S){var P=h.type;return P===De?w(p,c,h.props.children,S,h.key):c!==null&&(c.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===Oe&&tl(P)===c.type)?(S=s(c,h.props),S.ref=nn(p,c,h),S.return=p,S):(S=Ss(h.type,h.key,h.props,null,p.mode,S),S.ref=nn(p,c,h),S.return=p,S)}function m(p,c,h,S){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=wa(h,p.mode,S),c.return=p,c):(c=s(c,h.children||[]),c.return=p,c)}function w(p,c,h,S,P){return c===null||c.tag!==7?(c=at(h,p.mode,S,P),c.return=p,c):(c=s(c,h),c.return=p,c)}function b(p,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=ya(""+c,p.mode,h),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case de:return h=Ss(c.type,c.key,c.props,null,p.mode,h),h.ref=nn(p,null,c),h.return=p,h;case be:return c=wa(c,p.mode,h),c.return=p,c;case Oe:var S=c._init;return b(p,S(c._payload),h)}if(_t(c)||A(c))return c=at(c,p.mode,h,null),c.return=p,c;Jn(p,c)}return null}function v(p,c,h,S){var P=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return P!==null?null:l(p,c,""+h,S);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case de:return h.key===P?u(p,c,h,S):null;case be:return h.key===P?m(p,c,h,S):null;case Oe:return P=h._init,v(p,c,P(h._payload),S)}if(_t(h)||A(h))return P!==null?null:w(p,c,h,S,null);Jn(p,h)}return null}function k(p,c,h,S,P){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(h)||null,l(c,p,""+S,P);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case de:return p=p.get(S.key===null?h:S.key)||null,u(c,p,S,P);case be:return p=p.get(S.key===null?h:S.key)||null,m(c,p,S,P);case Oe:var _=S._init;return k(p,c,h,_(S._payload),P)}if(_t(S)||A(S))return p=p.get(h)||null,w(c,p,S,P,null);Jn(c,S)}return null}function T(p,c,h,S){for(var P=null,_=null,I=c,O=c=0,Ce=null;I!==null&&O<h.length;O++){I.index>O?(Ce=I,I=null):Ce=I.sibling;var J=v(p,I,h[O],S);if(J===null){I===null&&(I=Ce);break}e&&I&&J.alternate===null&&r(p,I),c=o(J,c,O),_===null?P=J:_.sibling=J,_=J,I=Ce}if(O===h.length)return t(p,I),le&&Gr(p,O),P;if(I===null){for(;O<h.length;O++)I=b(p,h[O],S),I!==null&&(c=o(I,c,O),_===null?P=I:_.sibling=I,_=I);return le&&Gr(p,O),P}for(I=n(p,I);O<h.length;O++)Ce=k(I,p,O,h[O],S),Ce!==null&&(e&&Ce.alternate!==null&&I.delete(Ce.key===null?O:Ce.key),c=o(Ce,c,O),_===null?P=Ce:_.sibling=Ce,_=Ce);return e&&I.forEach(function(Qr){return r(p,Qr)}),le&&Gr(p,O),P}function N(p,c,h,S){var P=A(h);if(typeof P!="function")throw Error(f(150));if(h=P.call(h),h==null)throw Error(f(151));for(var _=P=null,I=c,O=c=0,Ce=null,J=h.next();I!==null&&!J.done;O++,J=h.next()){I.index>O?(Ce=I,I=null):Ce=I.sibling;var Qr=v(p,I,J.value,S);if(Qr===null){I===null&&(I=Ce);break}e&&I&&Qr.alternate===null&&r(p,I),c=o(Qr,c,O),_===null?P=Qr:_.sibling=Qr,_=Qr,I=Ce}if(J.done)return t(p,I),le&&Gr(p,O),P;if(I===null){for(;!J.done;O++,J=h.next())J=b(p,J.value,S),J!==null&&(c=o(J,c,O),_===null?P=J:_.sibling=J,_=J);return le&&Gr(p,O),P}for(I=n(p,I);!J.done;O++,J=h.next())J=k(I,p,O,J.value,S),J!==null&&(e&&J.alternate!==null&&I.delete(J.key===null?O:J.key),c=o(J,c,O),_===null?P=J:_.sibling=J,_=J);return e&&I.forEach(function(Dd){return r(p,Dd)}),le&&Gr(p,O),P}function ye(p,c,h,S){if(typeof h=="object"&&h!==null&&h.type===De&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case de:e:{for(var P=h.key,_=c;_!==null;){if(_.key===P){if(P=h.type,P===De){if(_.tag===7){t(p,_.sibling),c=s(_,h.props.children),c.return=p,p=c;break e}}else if(_.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===Oe&&tl(P)===_.type){t(p,_.sibling),c=s(_,h.props),c.ref=nn(p,_,h),c.return=p,p=c;break e}t(p,_);break}else r(p,_);_=_.sibling}h.type===De?(c=at(h.props.children,p.mode,S,h.key),c.return=p,p=c):(S=Ss(h.type,h.key,h.props,null,p.mode,S),S.ref=nn(p,c,h),S.return=p,p=S)}return a(p);case be:e:{for(_=h.key;c!==null;){if(c.key===_)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){t(p,c.sibling),c=s(c,h.children||[]),c.return=p,p=c;break e}else{t(p,c);break}else r(p,c);c=c.sibling}c=wa(h,p.mode,S),c.return=p,p=c}return a(p);case Oe:return _=h._init,ye(p,c,_(h._payload),S)}if(_t(h))return T(p,c,h,S);if(A(h))return N(p,c,h,S);Jn(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(t(p,c.sibling),c=s(c,h),c.return=p,p=c):(t(p,c),c=ya(h,p.mode,S),c.return=p,p=c),a(p)):t(p,c)}return ye}var jt=nl(!0),sl=nl(!1),Gn=Dr(null),Zn=null,kt=null,No=null;function Lo(){No=kt=Zn=null}function Po(e){var r=Gn.current;ae(Gn),e._currentValue=r}function Ro(e,r,t){for(;e!==null;){var n=e.alternate;if((e.childLanes&r)!==r?(e.childLanes|=r,n!==null&&(n.childLanes|=r)):n!==null&&(n.childLanes&r)!==r&&(n.childLanes|=r),e===t)break;e=e.return}}function Ct(e,r){Zn=e,No=kt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&r)!==0&&(ze=!0),e.firstContext=null)}function Ze(e){var r=e._currentValue;if(No!==e)if(e={context:e,memoizedValue:r,next:null},kt===null){if(Zn===null)throw Error(f(308));kt=e,Zn.dependencies={lanes:0,firstContext:e}}else kt=kt.next=e;return r}var Zr=null;function _o(e){Zr===null?Zr=[e]:Zr.push(e)}function ol(e,r,t,n){var s=r.interleaved;return s===null?(t.next=t,_o(r)):(t.next=s.next,s.next=t),r.interleaved=t,jr(e,n)}function jr(e,r){e.lanes|=r;var t=e.alternate;for(t!==null&&(t.lanes|=r),t=e,e=e.return;e!==null;)e.childLanes|=r,t=e.alternate,t!==null&&(t.childLanes|=r),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Mr=!1;function Io(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function al(e,r){e=e.updateQueue,r.updateQueue===e&&(r.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function kr(e,r){return{eventTime:e,lane:r,tag:0,payload:null,callback:null,next:null}}function zr(e,r,t){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(W&2)!==0){var s=n.pending;return s===null?r.next=r:(r.next=s.next,s.next=r),n.pending=r,jr(e,t)}return s=n.interleaved,s===null?(r.next=r,_o(n)):(r.next=s.next,s.next=r),n.interleaved=r,jr(e,t)}function es(e,r,t){if(r=r.updateQueue,r!==null&&(r=r.shared,(t&4194240)!==0)){var n=r.lanes;n&=e.pendingLanes,t|=n,r.lanes=t,Qs(e,t)}}function il(e,r){var t=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var s=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?s=o=a:o=o.next=a,t=t.next}while(t!==null);o===null?s=o=r:o=o.next=r}else s=o=r;t={baseState:n.baseState,firstBaseUpdate:s,lastBaseUpdate:o,shared:n.shared,effects:n.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=r:e.next=r,t.lastBaseUpdate=r}function rs(e,r,t,n){var s=e.updateQueue;Mr=!1;var o=s.firstBaseUpdate,a=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var u=l,m=u.next;u.next=null,a===null?o=m:a.next=m,a=u;var w=e.alternate;w!==null&&(w=w.updateQueue,l=w.lastBaseUpdate,l!==a&&(l===null?w.firstBaseUpdate=m:l.next=m,w.lastBaseUpdate=u))}if(o!==null){var b=s.baseState;a=0,w=m=u=null,l=o;do{var v=l.lane,k=l.eventTime;if((n&v)===v){w!==null&&(w=w.next={eventTime:k,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var T=e,N=l;switch(v=r,k=t,N.tag){case 1:if(T=N.payload,typeof T=="function"){b=T.call(k,b,v);break e}b=T;break e;case 3:T.flags=T.flags&-65537|128;case 0:if(T=N.payload,v=typeof T=="function"?T.call(k,b,v):T,v==null)break e;b=E({},b,v);break e;case 2:Mr=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,v=s.effects,v===null?s.effects=[l]:v.push(l))}else k={eventTime:k,lane:v,tag:l.tag,payload:l.payload,callback:l.callback,next:null},w===null?(m=w=k,u=b):w=w.next=k,a|=v;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;v=l,l=v.next,v.next=null,s.lastBaseUpdate=v,s.shared.pending=null}}while(!0);if(w===null&&(u=b),s.baseState=u,s.firstBaseUpdate=m,s.lastBaseUpdate=w,r=s.shared.interleaved,r!==null){s=r;do a|=s.lane,s=s.next;while(s!==r)}else o===null&&(s.shared.lanes=0);tt|=a,e.lanes=a,e.memoizedState=b}}function ll(e,r,t){if(e=r.effects,r.effects=null,e!==null)for(r=0;r<e.length;r++){var n=e[r],s=n.callback;if(s!==null){if(n.callback=null,n=t,typeof s!="function")throw Error(f(191,s));s.call(n)}}}var sn={},mr=Dr(sn),on=Dr(sn),an=Dr(sn);function et(e){if(e===sn)throw Error(f(174));return e}function Ao(e,r){switch(se(an,r),se(on,e),se(mr,sn),e=r.nodeType,e){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:As(null,"");break;default:e=e===8?r.parentNode:r,r=e.namespaceURI||null,e=e.tagName,r=As(r,e)}ae(mr),se(mr,r)}function Et(){ae(mr),ae(on),ae(an)}function ul(e){et(an.current);var r=et(mr.current),t=As(r,e.type);r!==t&&(se(on,e),se(mr,t))}function Do(e){on.current===e&&(ae(mr),ae(on))}var pe=Dr(0);function ts(e){for(var r=e;r!==null;){if(r.tag===13){var t=r.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break;for(;r.sibling===null;){if(r.return===null||r.return===e)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Oo=[];function Fo(){for(var e=0;e<Oo.length;e++)Oo[e]._workInProgressVersionPrimary=null;Oo.length=0}var ns=V.ReactCurrentDispatcher,Mo=V.ReactCurrentBatchConfig,rt=0,fe=null,Se=null,je=null,ss=!1,ln=!1,un=0,nd=0;function Le(){throw Error(f(321))}function zo(e,r){if(r===null)return!1;for(var t=0;t<r.length&&t<e.length;t++)if(!or(e[t],r[t]))return!1;return!0}function Uo(e,r,t,n,s,o){if(rt=o,fe=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,ns.current=e===null||e.memoizedState===null?id:ld,e=t(n,s),ln){o=0;do{if(ln=!1,un=0,25<=o)throw Error(f(301));o+=1,je=Se=null,r.updateQueue=null,ns.current=ud,e=t(n,s)}while(ln)}if(ns.current=is,r=Se!==null&&Se.next!==null,rt=0,je=Se=fe=null,ss=!1,r)throw Error(f(300));return e}function Bo(){var e=un!==0;return un=0,e}function gr(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return je===null?fe.memoizedState=je=e:je=je.next=e,je}function er(){if(Se===null){var e=fe.alternate;e=e!==null?e.memoizedState:null}else e=Se.next;var r=je===null?fe.memoizedState:je.next;if(r!==null)je=r,Se=e;else{if(e===null)throw Error(f(310));Se=e,e={memoizedState:Se.memoizedState,baseState:Se.baseState,baseQueue:Se.baseQueue,queue:Se.queue,next:null},je===null?fe.memoizedState=je=e:je=je.next=e}return je}function cn(e,r){return typeof r=="function"?r(e):r}function $o(e){var r=er(),t=r.queue;if(t===null)throw Error(f(311));t.lastRenderedReducer=e;var n=Se,s=n.baseQueue,o=t.pending;if(o!==null){if(s!==null){var a=s.next;s.next=o.next,o.next=a}n.baseQueue=s=o,t.pending=null}if(s!==null){o=s.next,n=n.baseState;var l=a=null,u=null,m=o;do{var w=m.lane;if((rt&w)===w)u!==null&&(u=u.next={lane:0,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),n=m.hasEagerState?m.eagerState:e(n,m.action);else{var b={lane:w,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null};u===null?(l=u=b,a=n):u=u.next=b,fe.lanes|=w,tt|=w}m=m.next}while(m!==null&&m!==o);u===null?a=n:u.next=l,or(n,r.memoizedState)||(ze=!0),r.memoizedState=n,r.baseState=a,r.baseQueue=u,t.lastRenderedState=n}if(e=t.interleaved,e!==null){s=e;do o=s.lane,fe.lanes|=o,tt|=o,s=s.next;while(s!==e)}else s===null&&(t.lanes=0);return[r.memoizedState,t.dispatch]}function Vo(e){var r=er(),t=r.queue;if(t===null)throw Error(f(311));t.lastRenderedReducer=e;var n=t.dispatch,s=t.pending,o=r.memoizedState;if(s!==null){t.pending=null;var a=s=s.next;do o=e(o,a.action),a=a.next;while(a!==s);or(o,r.memoizedState)||(ze=!0),r.memoizedState=o,r.baseQueue===null&&(r.baseState=o),t.lastRenderedState=o}return[o,n]}function cl(){}function dl(e,r){var t=fe,n=er(),s=r(),o=!or(n.memoizedState,s);if(o&&(n.memoizedState=s,ze=!0),n=n.queue,qo(hl.bind(null,t,n,e),[e]),n.getSnapshot!==r||o||je!==null&&je.memoizedState.tag&1){if(t.flags|=2048,dn(9,fl.bind(null,t,n,s,r),void 0,null),ke===null)throw Error(f(349));(rt&30)!==0||pl(t,r,s)}return s}function pl(e,r,t){e.flags|=16384,e={getSnapshot:r,value:t},r=fe.updateQueue,r===null?(r={lastEffect:null,stores:null},fe.updateQueue=r,r.stores=[e]):(t=r.stores,t===null?r.stores=[e]:t.push(e))}function fl(e,r,t,n){r.value=t,r.getSnapshot=n,ml(r)&&gl(e)}function hl(e,r,t){return t(function(){ml(r)&&gl(e)})}function ml(e){var r=e.getSnapshot;e=e.value;try{var t=r();return!or(e,t)}catch{return!0}}function gl(e){var r=jr(e,1);r!==null&&cr(r,e,1,-1)}function vl(e){var r=gr();return typeof e=="function"&&(e=e()),r.memoizedState=r.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:cn,lastRenderedState:e},r.queue=e,e=e.dispatch=ad.bind(null,fe,e),[r.memoizedState,e]}function dn(e,r,t,n){return e={tag:e,create:r,destroy:t,deps:n,next:null},r=fe.updateQueue,r===null?(r={lastEffect:null,stores:null},fe.updateQueue=r,r.lastEffect=e.next=e):(t=r.lastEffect,t===null?r.lastEffect=e.next=e:(n=t.next,t.next=e,e.next=n,r.lastEffect=e)),e}function yl(){return er().memoizedState}function os(e,r,t,n){var s=gr();fe.flags|=e,s.memoizedState=dn(1|r,t,void 0,n===void 0?null:n)}function as(e,r,t,n){var s=er();n=n===void 0?null:n;var o=void 0;if(Se!==null){var a=Se.memoizedState;if(o=a.destroy,n!==null&&zo(n,a.deps)){s.memoizedState=dn(r,t,o,n);return}}fe.flags|=e,s.memoizedState=dn(1|r,t,o,n)}function wl(e,r){return os(8390656,8,e,r)}function qo(e,r){return as(2048,8,e,r)}function bl(e,r){return as(4,2,e,r)}function Sl(e,r){return as(4,4,e,r)}function xl(e,r){if(typeof r=="function")return e=e(),r(e),function(){r(null)};if(r!=null)return e=e(),r.current=e,function(){r.current=null}}function jl(e,r,t){return t=t!=null?t.concat([e]):null,as(4,4,xl.bind(null,r,e),t)}function Ho(){}function kl(e,r){var t=er();r=r===void 0?null:r;var n=t.memoizedState;return n!==null&&r!==null&&zo(r,n[1])?n[0]:(t.memoizedState=[e,r],e)}function Cl(e,r){var t=er();r=r===void 0?null:r;var n=t.memoizedState;return n!==null&&r!==null&&zo(r,n[1])?n[0]:(e=e(),t.memoizedState=[e,r],e)}function El(e,r,t){return(rt&21)===0?(e.baseState&&(e.baseState=!1,ze=!0),e.memoizedState=t):(or(t,r)||(t=ti(),fe.lanes|=t,tt|=t,e.baseState=!0),r)}function sd(e,r){var t=re;re=t!==0&&4>t?t:4,e(!0);var n=Mo.transition;Mo.transition={};try{e(!1),r()}finally{re=t,Mo.transition=n}}function Tl(){return er().memoizedState}function od(e,r,t){var n=Vr(e);if(t={lane:n,action:t,hasEagerState:!1,eagerState:null,next:null},Nl(e))Ll(r,t);else if(t=ol(e,r,t,n),t!==null){var s=Ae();cr(t,e,n,s),Pl(t,r,n)}}function ad(e,r,t){var n=Vr(e),s={lane:n,action:t,hasEagerState:!1,eagerState:null,next:null};if(Nl(e))Ll(r,s);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=r.lastRenderedReducer,o!==null))try{var a=r.lastRenderedState,l=o(a,t);if(s.hasEagerState=!0,s.eagerState=l,or(l,a)){var u=r.interleaved;u===null?(s.next=s,_o(r)):(s.next=u.next,u.next=s),r.interleaved=s;return}}catch{}finally{}t=ol(e,r,s,n),t!==null&&(s=Ae(),cr(t,e,n,s),Pl(t,r,n))}}function Nl(e){var r=e.alternate;return e===fe||r!==null&&r===fe}function Ll(e,r){ln=ss=!0;var t=e.pending;t===null?r.next=r:(r.next=t.next,t.next=r),e.pending=r}function Pl(e,r,t){if((t&4194240)!==0){var n=r.lanes;n&=e.pendingLanes,t|=n,r.lanes=t,Qs(e,t)}}var is={readContext:Ze,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useInsertionEffect:Le,useLayoutEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useMutableSource:Le,useSyncExternalStore:Le,useId:Le,unstable_isNewReconciler:!1},id={readContext:Ze,useCallback:function(e,r){return gr().memoizedState=[e,r===void 0?null:r],e},useContext:Ze,useEffect:wl,useImperativeHandle:function(e,r,t){return t=t!=null?t.concat([e]):null,os(4194308,4,xl.bind(null,r,e),t)},useLayoutEffect:function(e,r){return os(4194308,4,e,r)},useInsertionEffect:function(e,r){return os(4,2,e,r)},useMemo:function(e,r){var t=gr();return r=r===void 0?null:r,e=e(),t.memoizedState=[e,r],e},useReducer:function(e,r,t){var n=gr();return r=t!==void 0?t(r):r,n.memoizedState=n.baseState=r,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},n.queue=e,e=e.dispatch=od.bind(null,fe,e),[n.memoizedState,e]},useRef:function(e){var r=gr();return e={current:e},r.memoizedState=e},useState:vl,useDebugValue:Ho,useDeferredValue:function(e){return gr().memoizedState=e},useTransition:function(){var e=vl(!1),r=e[0];return e=sd.bind(null,e[1]),gr().memoizedState=e,[r,e]},useMutableSource:function(){},useSyncExternalStore:function(e,r,t){var n=fe,s=gr();if(le){if(t===void 0)throw Error(f(407));t=t()}else{if(t=r(),ke===null)throw Error(f(349));(rt&30)!==0||pl(n,r,t)}s.memoizedState=t;var o={value:t,getSnapshot:r};return s.queue=o,wl(hl.bind(null,n,o,e),[e]),n.flags|=2048,dn(9,fl.bind(null,n,o,t,r),void 0,null),t},useId:function(){var e=gr(),r=ke.identifierPrefix;if(le){var t=xr,n=Sr;t=(n&~(1<<32-sr(n)-1)).toString(32)+t,r=":"+r+"R"+t,t=un++,0<t&&(r+="H"+t.toString(32)),r+=":"}else t=nd++,r=":"+r+"r"+t.toString(32)+":";return e.memoizedState=r},unstable_isNewReconciler:!1},ld={readContext:Ze,useCallback:kl,useContext:Ze,useEffect:qo,useImperativeHandle:jl,useInsertionEffect:bl,useLayoutEffect:Sl,useMemo:Cl,useReducer:$o,useRef:yl,useState:function(){return $o(cn)},useDebugValue:Ho,useDeferredValue:function(e){var r=er();return El(r,Se.memoizedState,e)},useTransition:function(){var e=$o(cn)[0],r=er().memoizedState;return[e,r]},useMutableSource:cl,useSyncExternalStore:dl,useId:Tl,unstable_isNewReconciler:!1},ud={readContext:Ze,useCallback:kl,useContext:Ze,useEffect:qo,useImperativeHandle:jl,useInsertionEffect:bl,useLayoutEffect:Sl,useMemo:Cl,useReducer:Vo,useRef:yl,useState:function(){return Vo(cn)},useDebugValue:Ho,useDeferredValue:function(e){var r=er();return Se===null?r.memoizedState=e:El(r,Se.memoizedState,e)},useTransition:function(){var e=Vo(cn)[0],r=er().memoizedState;return[e,r]},useMutableSource:cl,useSyncExternalStore:dl,useId:Tl,unstable_isNewReconciler:!1};function ir(e,r){if(e&&e.defaultProps){r=E({},r),e=e.defaultProps;for(var t in e)r[t]===void 0&&(r[t]=e[t]);return r}return r}function Qo(e,r,t,n){r=e.memoizedState,t=t(n,r),t=t==null?r:E({},r,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ls={isMounted:function(e){return(e=e._reactInternals)?Wr(e)===e:!1},enqueueSetState:function(e,r,t){e=e._reactInternals;var n=Ae(),s=Vr(e),o=kr(n,s);o.payload=r,t!=null&&(o.callback=t),r=zr(e,o,s),r!==null&&(cr(r,e,s,n),es(r,e,s))},enqueueReplaceState:function(e,r,t){e=e._reactInternals;var n=Ae(),s=Vr(e),o=kr(n,s);o.tag=1,o.payload=r,t!=null&&(o.callback=t),r=zr(e,o,s),r!==null&&(cr(r,e,s,n),es(r,e,s))},enqueueForceUpdate:function(e,r){e=e._reactInternals;var t=Ae(),n=Vr(e),s=kr(t,n);s.tag=2,r!=null&&(s.callback=r),r=zr(e,s,n),r!==null&&(cr(r,e,n,t),es(r,e,n))}};function Rl(e,r,t,n,s,o,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,o,a):r.prototype&&r.prototype.isPureReactComponent?!Yt(t,n)||!Yt(s,o):!0}function _l(e,r,t){var n=!1,s=Or,o=r.contextType;return typeof o=="object"&&o!==null?o=Ze(o):(s=Me(r)?Yr:Ne.current,n=r.contextTypes,o=(n=n!=null)?wt(e,s):Or),r=new r(t,o),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=ls,e.stateNode=r,r._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=o),r}function Il(e,r,t,n){e=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(t,n),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(t,n),r.state!==e&&ls.enqueueReplaceState(r,r.state,null)}function Ko(e,r,t,n){var s=e.stateNode;s.props=t,s.state=e.memoizedState,s.refs={},Io(e);var o=r.contextType;typeof o=="object"&&o!==null?s.context=Ze(o):(o=Me(r)?Yr:Ne.current,s.context=wt(e,o)),s.state=e.memoizedState,o=r.getDerivedStateFromProps,typeof o=="function"&&(Qo(e,r,o,t),s.state=e.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&ls.enqueueReplaceState(s,s.state,null),rs(e,t,s,n),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function Tt(e,r){try{var t="",n=r;do t+=X(n),n=n.return;while(n);var s=t}catch(o){s=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:r,stack:s,digest:null}}function Wo(e,r,t){return{value:e,source:null,stack:t??null,digest:r??null}}function Xo(e,r){try{console.error(r.value)}catch(t){setTimeout(function(){throw t})}}var cd=typeof WeakMap=="function"?WeakMap:Map;function Al(e,r,t){t=kr(-1,t),t.tag=3,t.payload={element:null};var n=r.value;return t.callback=function(){ms||(ms=!0,ca=n),Xo(e,r)},t}function Dl(e,r,t){t=kr(-1,t),t.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var s=r.value;t.payload=function(){return n(s)},t.callback=function(){Xo(e,r)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Xo(e,r),typeof n!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var a=r.stack;this.componentDidCatch(r.value,{componentStack:a!==null?a:""})}),t}function Ol(e,r,t){var n=e.pingCache;if(n===null){n=e.pingCache=new cd;var s=new Set;n.set(r,s)}else s=n.get(r),s===void 0&&(s=new Set,n.set(r,s));s.has(t)||(s.add(t),e=kd.bind(null,e,r,t),r.then(e,e))}function Fl(e){do{var r;if((r=e.tag===13)&&(r=e.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return e;e=e.return}while(e!==null);return null}function Ml(e,r,t,n,s){return(e.mode&1)===0?(e===r?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(r=kr(-1,1),r.tag=2,zr(t,r,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=s,e)}var dd=V.ReactCurrentOwner,ze=!1;function Ie(e,r,t,n){r.child=e===null?sl(r,null,t,n):jt(r,e.child,t,n)}function zl(e,r,t,n,s){t=t.render;var o=r.ref;return Ct(r,s),n=Uo(e,r,t,n,o,s),t=Bo(),e!==null&&!ze?(r.updateQueue=e.updateQueue,r.flags&=-2053,e.lanes&=~s,Cr(e,r,s)):(le&&t&&jo(r),r.flags|=1,Ie(e,r,n,s),r.child)}function Ul(e,r,t,n,s){if(e===null){var o=t.type;return typeof o=="function"&&!va(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(r.tag=15,r.type=o,Bl(e,r,o,n,s)):(e=Ss(t.type,null,n,r,r.mode,s),e.ref=r.ref,e.return=r,r.child=e)}if(o=e.child,(e.lanes&s)===0){var a=o.memoizedProps;if(t=t.compare,t=t!==null?t:Yt,t(a,n)&&e.ref===r.ref)return Cr(e,r,s)}return r.flags|=1,e=Hr(o,n),e.ref=r.ref,e.return=r,r.child=e}function Bl(e,r,t,n,s){if(e!==null){var o=e.memoizedProps;if(Yt(o,n)&&e.ref===r.ref)if(ze=!1,r.pendingProps=n=o,(e.lanes&s)!==0)(e.flags&131072)!==0&&(ze=!0);else return r.lanes=e.lanes,Cr(e,r,s)}return Yo(e,r,t,n,s)}function $l(e,r,t){var n=r.pendingProps,s=n.children,o=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},se(Lt,We),We|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:e,cachePool:null,transitions:null},r.updateQueue=null,se(Lt,We),We|=e,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=o!==null?o.baseLanes:t,se(Lt,We),We|=n}else o!==null?(n=o.baseLanes|t,r.memoizedState=null):n=t,se(Lt,We),We|=n;return Ie(e,r,s,t),r.child}function Vl(e,r){var t=r.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(r.flags|=512,r.flags|=2097152)}function Yo(e,r,t,n,s){var o=Me(t)?Yr:Ne.current;return o=wt(r,o),Ct(r,s),t=Uo(e,r,t,n,o,s),n=Bo(),e!==null&&!ze?(r.updateQueue=e.updateQueue,r.flags&=-2053,e.lanes&=~s,Cr(e,r,s)):(le&&n&&jo(r),r.flags|=1,Ie(e,r,t,s),r.child)}function ql(e,r,t,n,s){if(Me(t)){var o=!0;Qn(r)}else o=!1;if(Ct(r,s),r.stateNode===null)cs(e,r),_l(r,t,n),Ko(r,t,n,s),n=!0;else if(e===null){var a=r.stateNode,l=r.memoizedProps;a.props=l;var u=a.context,m=t.contextType;typeof m=="object"&&m!==null?m=Ze(m):(m=Me(t)?Yr:Ne.current,m=wt(r,m));var w=t.getDerivedStateFromProps,b=typeof w=="function"||typeof a.getSnapshotBeforeUpdate=="function";b||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==n||u!==m)&&Il(r,a,n,m),Mr=!1;var v=r.memoizedState;a.state=v,rs(r,n,a,s),u=r.memoizedState,l!==n||v!==u||Fe.current||Mr?(typeof w=="function"&&(Qo(r,t,w,n),u=r.memoizedState),(l=Mr||Rl(r,t,l,n,v,u,m))?(b||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(r.flags|=4194308)):(typeof a.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=n,r.memoizedState=u),a.props=n,a.state=u,a.context=m,n=l):(typeof a.componentDidMount=="function"&&(r.flags|=4194308),n=!1)}else{a=r.stateNode,al(e,r),l=r.memoizedProps,m=r.type===r.elementType?l:ir(r.type,l),a.props=m,b=r.pendingProps,v=a.context,u=t.contextType,typeof u=="object"&&u!==null?u=Ze(u):(u=Me(t)?Yr:Ne.current,u=wt(r,u));var k=t.getDerivedStateFromProps;(w=typeof k=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==b||v!==u)&&Il(r,a,n,u),Mr=!1,v=r.memoizedState,a.state=v,rs(r,n,a,s);var T=r.memoizedState;l!==b||v!==T||Fe.current||Mr?(typeof k=="function"&&(Qo(r,t,k,n),T=r.memoizedState),(m=Mr||Rl(r,t,m,n,v,T,u)||!1)?(w||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(n,T,u),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(n,T,u)),typeof a.componentDidUpdate=="function"&&(r.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof a.componentDidUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(r.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(r.flags|=1024),r.memoizedProps=n,r.memoizedState=T),a.props=n,a.state=T,a.context=u,n=m):(typeof a.componentDidUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(r.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(r.flags|=1024),n=!1)}return Jo(e,r,t,n,o,s)}function Jo(e,r,t,n,s,o){Vl(e,r);var a=(r.flags&128)!==0;if(!n&&!a)return s&&Xi(r,t,!1),Cr(e,r,o);n=r.stateNode,dd.current=r;var l=a&&typeof t.getDerivedStateFromError!="function"?null:n.render();return r.flags|=1,e!==null&&a?(r.child=jt(r,e.child,null,o),r.child=jt(r,null,l,o)):Ie(e,r,l,o),r.memoizedState=n.state,s&&Xi(r,t,!0),r.child}function Hl(e){var r=e.stateNode;r.pendingContext?Ki(e,r.pendingContext,r.pendingContext!==r.context):r.context&&Ki(e,r.context,!1),Ao(e,r.containerInfo)}function Ql(e,r,t,n,s){return xt(),To(s),r.flags|=256,Ie(e,r,t,n),r.child}var Go={dehydrated:null,treeContext:null,retryLane:0};function Zo(e){return{baseLanes:e,cachePool:null,transitions:null}}function Kl(e,r,t){var n=r.pendingProps,s=pe.current,o=!1,a=(r.flags&128)!==0,l;if((l=a)||(l=e!==null&&e.memoizedState===null?!1:(s&2)!==0),l?(o=!0,r.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),se(pe,s&1),e===null)return Eo(r),e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((r.mode&1)===0?r.lanes=1:e.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(a=n.children,e=n.fallback,o?(n=r.mode,o=r.child,a={mode:"hidden",children:a},(n&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=a):o=xs(a,n,0,null),e=at(e,n,t,null),o.return=r,e.return=r,o.sibling=e,r.child=o,r.child.memoizedState=Zo(t),r.memoizedState=Go,e):ea(r,a));if(s=e.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return pd(e,r,a,n,l,s,t);if(o){o=n.fallback,a=r.mode,s=e.child,l=s.sibling;var u={mode:"hidden",children:n.children};return(a&1)===0&&r.child!==s?(n=r.child,n.childLanes=0,n.pendingProps=u,r.deletions=null):(n=Hr(s,u),n.subtreeFlags=s.subtreeFlags&14680064),l!==null?o=Hr(l,o):(o=at(o,a,t,null),o.flags|=2),o.return=r,n.return=r,n.sibling=o,r.child=n,n=o,o=r.child,a=e.child.memoizedState,a=a===null?Zo(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},o.memoizedState=a,o.childLanes=e.childLanes&~t,r.memoizedState=Go,n}return o=e.child,e=o.sibling,n=Hr(o,{mode:"visible",children:n.children}),(r.mode&1)===0&&(n.lanes=t),n.return=r,n.sibling=null,e!==null&&(t=r.deletions,t===null?(r.deletions=[e],r.flags|=16):t.push(e)),r.child=n,r.memoizedState=null,n}function ea(e,r){return r=xs({mode:"visible",children:r},e.mode,0,null),r.return=e,e.child=r}function us(e,r,t,n){return n!==null&&To(n),jt(r,e.child,null,t),e=ea(r,r.pendingProps.children),e.flags|=2,r.memoizedState=null,e}function pd(e,r,t,n,s,o,a){if(t)return r.flags&256?(r.flags&=-257,n=Wo(Error(f(422))),us(e,r,a,n)):r.memoizedState!==null?(r.child=e.child,r.flags|=128,null):(o=n.fallback,s=r.mode,n=xs({mode:"visible",children:n.children},s,0,null),o=at(o,s,a,null),o.flags|=2,n.return=r,o.return=r,n.sibling=o,r.child=n,(r.mode&1)!==0&&jt(r,e.child,null,a),r.child.memoizedState=Zo(a),r.memoizedState=Go,o);if((r.mode&1)===0)return us(e,r,a,null);if(s.data==="$!"){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,o=Error(f(419)),n=Wo(o,n,void 0),us(e,r,a,n)}if(l=(a&e.childLanes)!==0,ze||l){if(n=ke,n!==null){switch(a&-a){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=(s&(n.suspendedLanes|a))!==0?0:s,s!==0&&s!==o.retryLane&&(o.retryLane=s,jr(e,s),cr(n,e,s,-1))}return ga(),n=Wo(Error(f(421))),us(e,r,a,n)}return s.data==="$?"?(r.flags|=128,r.child=e.child,r=Cd.bind(null,e),s._reactRetry=r,null):(e=o.treeContext,Ke=Ar(s.nextSibling),Qe=r,le=!0,ar=null,e!==null&&(Je[Ge++]=Sr,Je[Ge++]=xr,Je[Ge++]=Jr,Sr=e.id,xr=e.overflow,Jr=r),r=ea(r,n.children),r.flags|=4096,r)}function Wl(e,r,t){e.lanes|=r;var n=e.alternate;n!==null&&(n.lanes|=r),Ro(e.return,r,t)}function ra(e,r,t,n,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:s}:(o.isBackwards=r,o.rendering=null,o.renderingStartTime=0,o.last=n,o.tail=t,o.tailMode=s)}function Xl(e,r,t){var n=r.pendingProps,s=n.revealOrder,o=n.tail;if(Ie(e,r,n.children,t),n=pe.current,(n&2)!==0)n=n&1|2,r.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=r.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wl(e,t,r);else if(e.tag===19)Wl(e,t,r);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===r)break e;for(;e.sibling===null;){if(e.return===null||e.return===r)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(se(pe,n),(r.mode&1)===0)r.memoizedState=null;else switch(s){case"forwards":for(t=r.child,s=null;t!==null;)e=t.alternate,e!==null&&ts(e)===null&&(s=t),t=t.sibling;t=s,t===null?(s=r.child,r.child=null):(s=t.sibling,t.sibling=null),ra(r,!1,s,t,o);break;case"backwards":for(t=null,s=r.child,r.child=null;s!==null;){if(e=s.alternate,e!==null&&ts(e)===null){r.child=s;break}e=s.sibling,s.sibling=t,t=s,s=e}ra(r,!0,t,null,o);break;case"together":ra(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function cs(e,r){(r.mode&1)===0&&e!==null&&(e.alternate=null,r.alternate=null,r.flags|=2)}function Cr(e,r,t){if(e!==null&&(r.dependencies=e.dependencies),tt|=r.lanes,(t&r.childLanes)===0)return null;if(e!==null&&r.child!==e.child)throw Error(f(153));if(r.child!==null){for(e=r.child,t=Hr(e,e.pendingProps),r.child=t,t.return=r;e.sibling!==null;)e=e.sibling,t=t.sibling=Hr(e,e.pendingProps),t.return=r;t.sibling=null}return r.child}function fd(e,r,t){switch(r.tag){case 3:Hl(r),xt();break;case 5:ul(r);break;case 1:Me(r.type)&&Qn(r);break;case 4:Ao(r,r.stateNode.containerInfo);break;case 10:var n=r.type._context,s=r.memoizedProps.value;se(Gn,n._currentValue),n._currentValue=s;break;case 13:if(n=r.memoizedState,n!==null)return n.dehydrated!==null?(se(pe,pe.current&1),r.flags|=128,null):(t&r.child.childLanes)!==0?Kl(e,r,t):(se(pe,pe.current&1),e=Cr(e,r,t),e!==null?e.sibling:null);se(pe,pe.current&1);break;case 19:if(n=(t&r.childLanes)!==0,(e.flags&128)!==0){if(n)return Xl(e,r,t);r.flags|=128}if(s=r.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),se(pe,pe.current),n)break;return null;case 22:case 23:return r.lanes=0,$l(e,r,t)}return Cr(e,r,t)}var Yl,ta,Jl,Gl;Yl=function(e,r){for(var t=r.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break;for(;t.sibling===null;){if(t.return===null||t.return===r)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},ta=function(){},Jl=function(e,r,t,n){var s=e.memoizedProps;if(s!==n){e=r.stateNode,et(mr.current);var o=null;switch(t){case"input":s=Ps(e,s),n=Ps(e,n),o=[];break;case"select":s=E({},s,{value:void 0}),n=E({},n,{value:void 0}),o=[];break;case"textarea":s=Is(e,s),n=Is(e,n),o=[];break;default:typeof s.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Vn)}Ds(t,n);var a;t=null;for(m in s)if(!n.hasOwnProperty(m)&&s.hasOwnProperty(m)&&s[m]!=null)if(m==="style"){var l=s[m];for(a in l)l.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else m!=="dangerouslySetInnerHTML"&&m!=="children"&&m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(R.hasOwnProperty(m)?o||(o=[]):(o=o||[]).push(m,null));for(m in n){var u=n[m];if(l=s!=null?s[m]:void 0,n.hasOwnProperty(m)&&u!==l&&(u!=null||l!=null))if(m==="style")if(l){for(a in l)!l.hasOwnProperty(a)||u&&u.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in u)u.hasOwnProperty(a)&&l[a]!==u[a]&&(t||(t={}),t[a]=u[a])}else t||(o||(o=[]),o.push(m,t)),t=u;else m==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(o=o||[]).push(m,u)):m==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(m,""+u):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&(R.hasOwnProperty(m)?(u!=null&&m==="onScroll"&&oe("scroll",e),o||l===u||(o=[])):(o=o||[]).push(m,u))}t&&(o=o||[]).push("style",t);var m=o;(r.updateQueue=m)&&(r.flags|=4)}},Gl=function(e,r,t,n){t!==n&&(r.flags|=4)};function pn(e,r){if(!le)switch(e.tailMode){case"hidden":r=e.tail;for(var t=null;r!==null;)r.alternate!==null&&(t=r),r=r.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?r||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Pe(e){var r=e.alternate!==null&&e.alternate.child===e.child,t=0,n=0;if(r)for(var s=e.child;s!==null;)t|=s.lanes|s.childLanes,n|=s.subtreeFlags&14680064,n|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)t|=s.lanes|s.childLanes,n|=s.subtreeFlags,n|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=n,e.childLanes=t,r}function hd(e,r,t){var n=r.pendingProps;switch(ko(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(r),null;case 1:return Me(r.type)&&Hn(),Pe(r),null;case 3:return n=r.stateNode,Et(),ae(Fe),ae(Ne),Fo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Yn(r)?r.flags|=4:e===null||e.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,ar!==null&&(fa(ar),ar=null))),ta(e,r),Pe(r),null;case 5:Do(r);var s=et(an.current);if(t=r.type,e!==null&&r.stateNode!=null)Jl(e,r,t,n,s),e.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!n){if(r.stateNode===null)throw Error(f(166));return Pe(r),null}if(e=et(mr.current),Yn(r)){n=r.stateNode,t=r.type;var o=r.memoizedProps;switch(n[hr]=r,n[rn]=o,e=(r.mode&1)!==0,t){case"dialog":oe("cancel",n),oe("close",n);break;case"iframe":case"object":case"embed":oe("load",n);break;case"video":case"audio":for(s=0;s<Gt.length;s++)oe(Gt[s],n);break;case"source":oe("error",n);break;case"img":case"image":case"link":oe("error",n),oe("load",n);break;case"details":oe("toggle",n);break;case"input":_a(n,o),oe("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!o.multiple},oe("invalid",n);break;case"textarea":Da(n,o),oe("invalid",n)}Ds(t,o),s=null;for(var a in o)if(o.hasOwnProperty(a)){var l=o[a];a==="children"?typeof l=="string"?n.textContent!==l&&(o.suppressHydrationWarning!==!0&&$n(n.textContent,l,e),s=["children",l]):typeof l=="number"&&n.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&$n(n.textContent,l,e),s=["children",""+l]):R.hasOwnProperty(a)&&l!=null&&a==="onScroll"&&oe("scroll",n)}switch(t){case"input":wn(n),Aa(n,o,!0);break;case"textarea":wn(n),Fa(n);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(n.onclick=Vn)}n=s,r.updateQueue=n,n!==null&&(r.flags|=4)}else{a=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ma(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=a.createElement(t,{is:n.is}):(e=a.createElement(t),t==="select"&&(a=e,n.multiple?a.multiple=!0:n.size&&(a.size=n.size))):e=a.createElementNS(e,t),e[hr]=r,e[rn]=n,Yl(e,r,!1,!1),r.stateNode=e;e:{switch(a=Os(t,n),t){case"dialog":oe("cancel",e),oe("close",e),s=n;break;case"iframe":case"object":case"embed":oe("load",e),s=n;break;case"video":case"audio":for(s=0;s<Gt.length;s++)oe(Gt[s],e);s=n;break;case"source":oe("error",e),s=n;break;case"img":case"image":case"link":oe("error",e),oe("load",e),s=n;break;case"details":oe("toggle",e),s=n;break;case"input":_a(e,n),s=Ps(e,n),oe("invalid",e);break;case"option":s=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},s=E({},n,{value:void 0}),oe("invalid",e);break;case"textarea":Da(e,n),s=Is(e,n),oe("invalid",e);break;default:s=n}Ds(t,s),l=s;for(o in l)if(l.hasOwnProperty(o)){var u=l[o];o==="style"?Ba(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&za(e,u)):o==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&It(e,u):typeof u=="number"&&It(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(R.hasOwnProperty(o)?u!=null&&o==="onScroll"&&oe("scroll",e):u!=null&&D(e,o,u,a))}switch(t){case"input":wn(e),Aa(e,n,!1);break;case"textarea":wn(e),Fa(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ee(n.value));break;case"select":e.multiple=!!n.multiple,o=n.value,o!=null?it(e,!!n.multiple,o,!1):n.defaultValue!=null&&it(e,!!n.multiple,n.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=Vn)}switch(t){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Pe(r),null;case 6:if(e&&r.stateNode!=null)Gl(e,r,e.memoizedProps,n);else{if(typeof n!="string"&&r.stateNode===null)throw Error(f(166));if(t=et(an.current),et(mr.current),Yn(r)){if(n=r.stateNode,t=r.memoizedProps,n[hr]=r,(o=n.nodeValue!==t)&&(e=Qe,e!==null))switch(e.tag){case 3:$n(n.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&$n(n.nodeValue,t,(e.mode&1)!==0)}o&&(r.flags|=4)}else n=(t.nodeType===9?t:t.ownerDocument).createTextNode(n),n[hr]=r,r.stateNode=n}return Pe(r),null;case 13:if(ae(pe),n=r.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(le&&Ke!==null&&(r.mode&1)!==0&&(r.flags&128)===0)rl(),xt(),r.flags|=98560,o=!1;else if(o=Yn(r),n!==null&&n.dehydrated!==null){if(e===null){if(!o)throw Error(f(318));if(o=r.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(f(317));o[hr]=r}else xt(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Pe(r),o=!1}else ar!==null&&(fa(ar),ar=null),o=!0;if(!o)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=t,r):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(r.child.flags|=8192,(r.mode&1)!==0&&(e===null||(pe.current&1)!==0?xe===0&&(xe=3):ga())),r.updateQueue!==null&&(r.flags|=4),Pe(r),null);case 4:return Et(),ta(e,r),e===null&&Zt(r.stateNode.containerInfo),Pe(r),null;case 10:return Po(r.type._context),Pe(r),null;case 17:return Me(r.type)&&Hn(),Pe(r),null;case 19:if(ae(pe),o=r.memoizedState,o===null)return Pe(r),null;if(n=(r.flags&128)!==0,a=o.rendering,a===null)if(n)pn(o,!1);else{if(xe!==0||e!==null&&(e.flags&128)!==0)for(e=r.child;e!==null;){if(a=ts(e),a!==null){for(r.flags|=128,pn(o,!1),n=a.updateQueue,n!==null&&(r.updateQueue=n,r.flags|=4),r.subtreeFlags=0,n=t,t=r.child;t!==null;)o=t,e=n,o.flags&=14680066,a=o.alternate,a===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=a.childLanes,o.lanes=a.lanes,o.child=a.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=a.memoizedProps,o.memoizedState=a.memoizedState,o.updateQueue=a.updateQueue,o.type=a.type,e=a.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return se(pe,pe.current&1|2),r.child}e=e.sibling}o.tail!==null&&ve()>Pt&&(r.flags|=128,n=!0,pn(o,!1),r.lanes=4194304)}else{if(!n)if(e=ts(a),e!==null){if(r.flags|=128,n=!0,t=e.updateQueue,t!==null&&(r.updateQueue=t,r.flags|=4),pn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!a.alternate&&!le)return Pe(r),null}else 2*ve()-o.renderingStartTime>Pt&&t!==1073741824&&(r.flags|=128,n=!0,pn(o,!1),r.lanes=4194304);o.isBackwards?(a.sibling=r.child,r.child=a):(t=o.last,t!==null?t.sibling=a:r.child=a,o.last=a)}return o.tail!==null?(r=o.tail,o.rendering=r,o.tail=r.sibling,o.renderingStartTime=ve(),r.sibling=null,t=pe.current,se(pe,n?t&1|2:t&1),r):(Pe(r),null);case 22:case 23:return ma(),n=r.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(r.flags|=8192),n&&(r.mode&1)!==0?(We&1073741824)!==0&&(Pe(r),r.subtreeFlags&6&&(r.flags|=8192)):Pe(r),null;case 24:return null;case 25:return null}throw Error(f(156,r.tag))}function md(e,r){switch(ko(r),r.tag){case 1:return Me(r.type)&&Hn(),e=r.flags,e&65536?(r.flags=e&-65537|128,r):null;case 3:return Et(),ae(Fe),ae(Ne),Fo(),e=r.flags,(e&65536)!==0&&(e&128)===0?(r.flags=e&-65537|128,r):null;case 5:return Do(r),null;case 13:if(ae(pe),e=r.memoizedState,e!==null&&e.dehydrated!==null){if(r.alternate===null)throw Error(f(340));xt()}return e=r.flags,e&65536?(r.flags=e&-65537|128,r):null;case 19:return ae(pe),null;case 4:return Et(),null;case 10:return Po(r.type._context),null;case 22:case 23:return ma(),null;case 24:return null;default:return null}}var ds=!1,Re=!1,gd=typeof WeakSet=="function"?WeakSet:Set,C=null;function Nt(e,r){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(n){ge(e,r,n)}else t.current=null}function na(e,r,t){try{t()}catch(n){ge(e,r,n)}}var Zl=!1;function vd(e,r){if(mo=Rn,e=Ri(),ao(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var s=n.anchorOffset,o=n.focusNode;n=n.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var a=0,l=-1,u=-1,m=0,w=0,b=e,v=null;r:for(;;){for(var k;b!==t||s!==0&&b.nodeType!==3||(l=a+s),b!==o||n!==0&&b.nodeType!==3||(u=a+n),b.nodeType===3&&(a+=b.nodeValue.length),(k=b.firstChild)!==null;)v=b,b=k;for(;;){if(b===e)break r;if(v===t&&++m===s&&(l=a),v===o&&++w===n&&(u=a),(k=b.nextSibling)!==null)break;b=v,v=b.parentNode}b=k}t=l===-1||u===-1?null:{start:l,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(go={focusedElem:e,selectionRange:t},Rn=!1,C=r;C!==null;)if(r=C,e=r.child,(r.subtreeFlags&1028)!==0&&e!==null)e.return=r,C=e;else for(;C!==null;){r=C;try{var T=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(T!==null){var N=T.memoizedProps,ye=T.memoizedState,p=r.stateNode,c=p.getSnapshotBeforeUpdate(r.elementType===r.type?N:ir(r.type,N),ye);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var h=r.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(f(163))}}catch(S){ge(r,r.return,S)}if(e=r.sibling,e!==null){e.return=r.return,C=e;break}C=r.return}return T=Zl,Zl=!1,T}function fn(e,r,t){var n=r.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&e)===e){var o=s.destroy;s.destroy=void 0,o!==void 0&&na(r,t,o)}s=s.next}while(s!==n)}}function ps(e,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var t=r=r.next;do{if((t.tag&e)===e){var n=t.create;t.destroy=n()}t=t.next}while(t!==r)}}function sa(e){var r=e.ref;if(r!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof r=="function"?r(e):r.current=e}}function eu(e){var r=e.alternate;r!==null&&(e.alternate=null,eu(r)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(r=e.stateNode,r!==null&&(delete r[hr],delete r[rn],delete r[bo],delete r[Zc],delete r[ed])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ru(e){return e.tag===5||e.tag===3||e.tag===4}function tu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ru(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oa(e,r,t){var n=e.tag;if(n===5||n===6)e=e.stateNode,r?t.nodeType===8?t.parentNode.insertBefore(e,r):t.insertBefore(e,r):(t.nodeType===8?(r=t.parentNode,r.insertBefore(e,t)):(r=t,r.appendChild(e)),t=t._reactRootContainer,t!=null||r.onclick!==null||(r.onclick=Vn));else if(n!==4&&(e=e.child,e!==null))for(oa(e,r,t),e=e.sibling;e!==null;)oa(e,r,t),e=e.sibling}function aa(e,r,t){var n=e.tag;if(n===5||n===6)e=e.stateNode,r?t.insertBefore(e,r):t.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(aa(e,r,t),e=e.sibling;e!==null;)aa(e,r,t),e=e.sibling}var Ee=null,lr=!1;function Ur(e,r,t){for(t=t.child;t!==null;)nu(e,r,t),t=t.sibling}function nu(e,r,t){if(fr&&typeof fr.onCommitFiberUnmount=="function")try{fr.onCommitFiberUnmount(Cn,t)}catch{}switch(t.tag){case 5:Re||Nt(t,r);case 6:var n=Ee,s=lr;Ee=null,Ur(e,r,t),Ee=n,lr=s,Ee!==null&&(lr?(e=Ee,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ee.removeChild(t.stateNode));break;case 18:Ee!==null&&(lr?(e=Ee,t=t.stateNode,e.nodeType===8?wo(e.parentNode,t):e.nodeType===1&&wo(e,t),qt(e)):wo(Ee,t.stateNode));break;case 4:n=Ee,s=lr,Ee=t.stateNode.containerInfo,lr=!0,Ur(e,r,t),Ee=n,lr=s;break;case 0:case 11:case 14:case 15:if(!Re&&(n=t.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){s=n=n.next;do{var o=s,a=o.destroy;o=o.tag,a!==void 0&&((o&2)!==0||(o&4)!==0)&&na(t,r,a),s=s.next}while(s!==n)}Ur(e,r,t);break;case 1:if(!Re&&(Nt(t,r),n=t.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=t.memoizedProps,n.state=t.memoizedState,n.componentWillUnmount()}catch(l){ge(t,r,l)}Ur(e,r,t);break;case 21:Ur(e,r,t);break;case 22:t.mode&1?(Re=(n=Re)||t.memoizedState!==null,Ur(e,r,t),Re=n):Ur(e,r,t);break;default:Ur(e,r,t)}}function su(e){var r=e.updateQueue;if(r!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new gd),r.forEach(function(n){var s=Ed.bind(null,e,n);t.has(n)||(t.add(n),n.then(s,s))})}}function ur(e,r){var t=r.deletions;if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];try{var o=e,a=r,l=a;e:for(;l!==null;){switch(l.tag){case 5:Ee=l.stateNode,lr=!1;break e;case 3:Ee=l.stateNode.containerInfo,lr=!0;break e;case 4:Ee=l.stateNode.containerInfo,lr=!0;break e}l=l.return}if(Ee===null)throw Error(f(160));nu(o,a,s),Ee=null,lr=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(m){ge(s,r,m)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)ou(r,e),r=r.sibling}function ou(e,r){var t=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ur(r,e),vr(e),n&4){try{fn(3,e,e.return),ps(3,e)}catch(N){ge(e,e.return,N)}try{fn(5,e,e.return)}catch(N){ge(e,e.return,N)}}break;case 1:ur(r,e),vr(e),n&512&&t!==null&&Nt(t,t.return);break;case 5:if(ur(r,e),vr(e),n&512&&t!==null&&Nt(t,t.return),e.flags&32){var s=e.stateNode;try{It(s,"")}catch(N){ge(e,e.return,N)}}if(n&4&&(s=e.stateNode,s!=null)){var o=e.memoizedProps,a=t!==null?t.memoizedProps:o,l=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&Ia(s,o),Os(l,a);var m=Os(l,o);for(a=0;a<u.length;a+=2){var w=u[a],b=u[a+1];w==="style"?Ba(s,b):w==="dangerouslySetInnerHTML"?za(s,b):w==="children"?It(s,b):D(s,w,b,m)}switch(l){case"input":Rs(s,o);break;case"textarea":Oa(s,o);break;case"select":var v=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!o.multiple;var k=o.value;k!=null?it(s,!!o.multiple,k,!1):v!==!!o.multiple&&(o.defaultValue!=null?it(s,!!o.multiple,o.defaultValue,!0):it(s,!!o.multiple,o.multiple?[]:"",!1))}s[rn]=o}catch(N){ge(e,e.return,N)}}break;case 6:if(ur(r,e),vr(e),n&4){if(e.stateNode===null)throw Error(f(162));s=e.stateNode,o=e.memoizedProps;try{s.nodeValue=o}catch(N){ge(e,e.return,N)}}break;case 3:if(ur(r,e),vr(e),n&4&&t!==null&&t.memoizedState.isDehydrated)try{qt(r.containerInfo)}catch(N){ge(e,e.return,N)}break;case 4:ur(r,e),vr(e);break;case 13:ur(r,e),vr(e),s=e.child,s.flags&8192&&(o=s.memoizedState!==null,s.stateNode.isHidden=o,!o||s.alternate!==null&&s.alternate.memoizedState!==null||(ua=ve())),n&4&&su(e);break;case 22:if(w=t!==null&&t.memoizedState!==null,e.mode&1?(Re=(m=Re)||w,ur(r,e),Re=m):ur(r,e),vr(e),n&8192){if(m=e.memoizedState!==null,(e.stateNode.isHidden=m)&&!w&&(e.mode&1)!==0)for(C=e,w=e.child;w!==null;){for(b=C=w;C!==null;){switch(v=C,k=v.child,v.tag){case 0:case 11:case 14:case 15:fn(4,v,v.return);break;case 1:Nt(v,v.return);var T=v.stateNode;if(typeof T.componentWillUnmount=="function"){n=v,t=v.return;try{r=n,T.props=r.memoizedProps,T.state=r.memoizedState,T.componentWillUnmount()}catch(N){ge(n,t,N)}}break;case 5:Nt(v,v.return);break;case 22:if(v.memoizedState!==null){lu(b);continue}}k!==null?(k.return=v,C=k):lu(b)}w=w.sibling}e:for(w=null,b=e;;){if(b.tag===5){if(w===null){w=b;try{s=b.stateNode,m?(o=s.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=b.stateNode,u=b.memoizedProps.style,a=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=Ua("display",a))}catch(N){ge(e,e.return,N)}}}else if(b.tag===6){if(w===null)try{b.stateNode.nodeValue=m?"":b.memoizedProps}catch(N){ge(e,e.return,N)}}else if((b.tag!==22&&b.tag!==23||b.memoizedState===null||b===e)&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===e)break e;for(;b.sibling===null;){if(b.return===null||b.return===e)break e;w===b&&(w=null),b=b.return}w===b&&(w=null),b.sibling.return=b.return,b=b.sibling}}break;case 19:ur(r,e),vr(e),n&4&&su(e);break;case 21:break;default:ur(r,e),vr(e)}}function vr(e){var r=e.flags;if(r&2){try{e:{for(var t=e.return;t!==null;){if(ru(t)){var n=t;break e}t=t.return}throw Error(f(160))}switch(n.tag){case 5:var s=n.stateNode;n.flags&32&&(It(s,""),n.flags&=-33);var o=tu(e);aa(e,o,s);break;case 3:case 4:var a=n.stateNode.containerInfo,l=tu(e);oa(e,l,a);break;default:throw Error(f(161))}}catch(u){ge(e,e.return,u)}e.flags&=-3}r&4096&&(e.flags&=-4097)}function yd(e,r,t){C=e,au(e)}function au(e,r,t){for(var n=(e.mode&1)!==0;C!==null;){var s=C,o=s.child;if(s.tag===22&&n){var a=s.memoizedState!==null||ds;if(!a){var l=s.alternate,u=l!==null&&l.memoizedState!==null||Re;l=ds;var m=Re;if(ds=a,(Re=u)&&!m)for(C=s;C!==null;)a=C,u=a.child,a.tag===22&&a.memoizedState!==null?uu(s):u!==null?(u.return=a,C=u):uu(s);for(;o!==null;)C=o,au(o),o=o.sibling;C=s,ds=l,Re=m}iu(e)}else(s.subtreeFlags&8772)!==0&&o!==null?(o.return=s,C=o):iu(e)}}function iu(e){for(;C!==null;){var r=C;if((r.flags&8772)!==0){var t=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Re||ps(5,r);break;case 1:var n=r.stateNode;if(r.flags&4&&!Re)if(t===null)n.componentDidMount();else{var s=r.elementType===r.type?t.memoizedProps:ir(r.type,t.memoizedProps);n.componentDidUpdate(s,t.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var o=r.updateQueue;o!==null&&ll(r,o,n);break;case 3:var a=r.updateQueue;if(a!==null){if(t=null,r.child!==null)switch(r.child.tag){case 5:t=r.child.stateNode;break;case 1:t=r.child.stateNode}ll(r,a,t)}break;case 5:var l=r.stateNode;if(t===null&&r.flags&4){t=l;var u=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var m=r.alternate;if(m!==null){var w=m.memoizedState;if(w!==null){var b=w.dehydrated;b!==null&&qt(b)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(f(163))}Re||r.flags&512&&sa(r)}catch(v){ge(r,r.return,v)}}if(r===e){C=null;break}if(t=r.sibling,t!==null){t.return=r.return,C=t;break}C=r.return}}function lu(e){for(;C!==null;){var r=C;if(r===e){C=null;break}var t=r.sibling;if(t!==null){t.return=r.return,C=t;break}C=r.return}}function uu(e){for(;C!==null;){var r=C;try{switch(r.tag){case 0:case 11:case 15:var t=r.return;try{ps(4,r)}catch(u){ge(r,t,u)}break;case 1:var n=r.stateNode;if(typeof n.componentDidMount=="function"){var s=r.return;try{n.componentDidMount()}catch(u){ge(r,s,u)}}var o=r.return;try{sa(r)}catch(u){ge(r,o,u)}break;case 5:var a=r.return;try{sa(r)}catch(u){ge(r,a,u)}}}catch(u){ge(r,r.return,u)}if(r===e){C=null;break}var l=r.sibling;if(l!==null){l.return=r.return,C=l;break}C=r.return}}var wd=Math.ceil,fs=V.ReactCurrentDispatcher,ia=V.ReactCurrentOwner,rr=V.ReactCurrentBatchConfig,W=0,ke=null,we=null,Te=0,We=0,Lt=Dr(0),xe=0,hn=null,tt=0,hs=0,la=0,mn=null,Ue=null,ua=0,Pt=1/0,Er=null,ms=!1,ca=null,Br=null,gs=!1,$r=null,vs=0,gn=0,da=null,ys=-1,ws=0;function Ae(){return(W&6)!==0?ve():ys!==-1?ys:ys=ve()}function Vr(e){return(e.mode&1)===0?1:(W&2)!==0&&Te!==0?Te&-Te:td.transition!==null?(ws===0&&(ws=ti()),ws):(e=re,e!==0||(e=window.event,e=e===void 0?16:di(e.type)),e)}function cr(e,r,t,n){if(50<gn)throw gn=0,da=null,Error(f(185));zt(e,t,n),((W&2)===0||e!==ke)&&(e===ke&&((W&2)===0&&(hs|=t),xe===4&&qr(e,Te)),Be(e,n),t===1&&W===0&&(r.mode&1)===0&&(Pt=ve()+500,Kn&&Fr()))}function Be(e,r){var t=e.callbackNode;tc(e,r);var n=Nn(e,e===ke?Te:0);if(n===0)t!==null&&Za(t),e.callbackNode=null,e.callbackPriority=0;else if(r=n&-n,e.callbackPriority!==r){if(t!=null&&Za(t),r===1)e.tag===0?rd(du.bind(null,e)):Yi(du.bind(null,e)),Jc(function(){(W&6)===0&&Fr()}),t=null;else{switch(ni(n)){case 1:t=Vs;break;case 4:t=ei;break;case 16:t=kn;break;case 536870912:t=ri;break;default:t=kn}t=wu(t,cu.bind(null,e))}e.callbackPriority=r,e.callbackNode=t}}function cu(e,r){if(ys=-1,ws=0,(W&6)!==0)throw Error(f(327));var t=e.callbackNode;if(Rt()&&e.callbackNode!==t)return null;var n=Nn(e,e===ke?Te:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||r)r=bs(e,n);else{r=n;var s=W;W|=2;var o=fu();(ke!==e||Te!==r)&&(Er=null,Pt=ve()+500,st(e,r));do try{xd();break}catch(l){pu(e,l)}while(!0);Lo(),fs.current=o,W=s,we!==null?r=0:(ke=null,Te=0,r=xe)}if(r!==0){if(r===2&&(s=qs(e),s!==0&&(n=s,r=pa(e,s))),r===1)throw t=hn,st(e,0),qr(e,n),Be(e,ve()),t;if(r===6)qr(e,n);else{if(s=e.current.alternate,(n&30)===0&&!bd(s)&&(r=bs(e,n),r===2&&(o=qs(e),o!==0&&(n=o,r=pa(e,o))),r===1))throw t=hn,st(e,0),qr(e,n),Be(e,ve()),t;switch(e.finishedWork=s,e.finishedLanes=n,r){case 0:case 1:throw Error(f(345));case 2:ot(e,Ue,Er);break;case 3:if(qr(e,n),(n&130023424)===n&&(r=ua+500-ve(),10<r)){if(Nn(e,0)!==0)break;if(s=e.suspendedLanes,(s&n)!==n){Ae(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=yo(ot.bind(null,e,Ue,Er),r);break}ot(e,Ue,Er);break;case 4:if(qr(e,n),(n&4194240)===n)break;for(r=e.eventTimes,s=-1;0<n;){var a=31-sr(n);o=1<<a,a=r[a],a>s&&(s=a),n&=~o}if(n=s,n=ve()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*wd(n/1960))-n,10<n){e.timeoutHandle=yo(ot.bind(null,e,Ue,Er),n);break}ot(e,Ue,Er);break;case 5:ot(e,Ue,Er);break;default:throw Error(f(329))}}}return Be(e,ve()),e.callbackNode===t?cu.bind(null,e):null}function pa(e,r){var t=mn;return e.current.memoizedState.isDehydrated&&(st(e,r).flags|=256),e=bs(e,r),e!==2&&(r=Ue,Ue=t,r!==null&&fa(r)),e}function fa(e){Ue===null?Ue=e:Ue.push.apply(Ue,e)}function bd(e){for(var r=e;;){if(r.flags&16384){var t=r.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var n=0;n<t.length;n++){var s=t[n],o=s.getSnapshot;s=s.value;try{if(!or(o(),s))return!1}catch{return!1}}}if(t=r.child,r.subtreeFlags&16384&&t!==null)t.return=r,r=t;else{if(r===e)break;for(;r.sibling===null;){if(r.return===null||r.return===e)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function qr(e,r){for(r&=~la,r&=~hs,e.suspendedLanes|=r,e.pingedLanes&=~r,e=e.expirationTimes;0<r;){var t=31-sr(r),n=1<<t;e[t]=-1,r&=~n}}function du(e){if((W&6)!==0)throw Error(f(327));Rt();var r=Nn(e,0);if((r&1)===0)return Be(e,ve()),null;var t=bs(e,r);if(e.tag!==0&&t===2){var n=qs(e);n!==0&&(r=n,t=pa(e,n))}if(t===1)throw t=hn,st(e,0),qr(e,r),Be(e,ve()),t;if(t===6)throw Error(f(345));return e.finishedWork=e.current.alternate,e.finishedLanes=r,ot(e,Ue,Er),Be(e,ve()),null}function ha(e,r){var t=W;W|=1;try{return e(r)}finally{W=t,W===0&&(Pt=ve()+500,Kn&&Fr())}}function nt(e){$r!==null&&$r.tag===0&&(W&6)===0&&Rt();var r=W;W|=1;var t=rr.transition,n=re;try{if(rr.transition=null,re=1,e)return e()}finally{re=n,rr.transition=t,W=r,(W&6)===0&&Fr()}}function ma(){We=Lt.current,ae(Lt)}function st(e,r){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Yc(t)),we!==null)for(t=we.return;t!==null;){var n=t;switch(ko(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Hn();break;case 3:Et(),ae(Fe),ae(Ne),Fo();break;case 5:Do(n);break;case 4:Et();break;case 13:ae(pe);break;case 19:ae(pe);break;case 10:Po(n.type._context);break;case 22:case 23:ma()}t=t.return}if(ke=e,we=e=Hr(e.current,null),Te=We=r,xe=0,hn=null,la=hs=tt=0,Ue=mn=null,Zr!==null){for(r=0;r<Zr.length;r++)if(t=Zr[r],n=t.interleaved,n!==null){t.interleaved=null;var s=n.next,o=t.pending;if(o!==null){var a=o.next;o.next=s,n.next=a}t.pending=n}Zr=null}return e}function pu(e,r){do{var t=we;try{if(Lo(),ns.current=is,ss){for(var n=fe.memoizedState;n!==null;){var s=n.queue;s!==null&&(s.pending=null),n=n.next}ss=!1}if(rt=0,je=Se=fe=null,ln=!1,un=0,ia.current=null,t===null||t.return===null){xe=1,hn=r,we=null;break}e:{var o=e,a=t.return,l=t,u=r;if(r=Te,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var m=u,w=l,b=w.tag;if((w.mode&1)===0&&(b===0||b===11||b===15)){var v=w.alternate;v?(w.updateQueue=v.updateQueue,w.memoizedState=v.memoizedState,w.lanes=v.lanes):(w.updateQueue=null,w.memoizedState=null)}var k=Fl(a);if(k!==null){k.flags&=-257,Ml(k,a,l,o,r),k.mode&1&&Ol(o,m,r),r=k,u=m;var T=r.updateQueue;if(T===null){var N=new Set;N.add(u),r.updateQueue=N}else T.add(u);break e}else{if((r&1)===0){Ol(o,m,r),ga();break e}u=Error(f(426))}}else if(le&&l.mode&1){var ye=Fl(a);if(ye!==null){(ye.flags&65536)===0&&(ye.flags|=256),Ml(ye,a,l,o,r),To(Tt(u,l));break e}}o=u=Tt(u,l),xe!==4&&(xe=2),mn===null?mn=[o]:mn.push(o),o=a;do{switch(o.tag){case 3:o.flags|=65536,r&=-r,o.lanes|=r;var p=Al(o,u,r);il(o,p);break e;case 1:l=u;var c=o.type,h=o.stateNode;if((o.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Br===null||!Br.has(h)))){o.flags|=65536,r&=-r,o.lanes|=r;var S=Dl(o,l,r);il(o,S);break e}}o=o.return}while(o!==null)}mu(t)}catch(P){r=P,we===t&&t!==null&&(we=t=t.return);continue}break}while(!0)}function fu(){var e=fs.current;return fs.current=is,e===null?is:e}function ga(){(xe===0||xe===3||xe===2)&&(xe=4),ke===null||(tt&268435455)===0&&(hs&268435455)===0||qr(ke,Te)}function bs(e,r){var t=W;W|=2;var n=fu();(ke!==e||Te!==r)&&(Er=null,st(e,r));do try{Sd();break}catch(s){pu(e,s)}while(!0);if(Lo(),W=t,fs.current=n,we!==null)throw Error(f(261));return ke=null,Te=0,xe}function Sd(){for(;we!==null;)hu(we)}function xd(){for(;we!==null&&!Ku();)hu(we)}function hu(e){var r=yu(e.alternate,e,We);e.memoizedProps=e.pendingProps,r===null?mu(e):we=r,ia.current=null}function mu(e){var r=e;do{var t=r.alternate;if(e=r.return,(r.flags&32768)===0){if(t=hd(t,r,We),t!==null){we=t;return}}else{if(t=md(t,r),t!==null){t.flags&=32767,we=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{xe=6,we=null;return}}if(r=r.sibling,r!==null){we=r;return}we=r=e}while(r!==null);xe===0&&(xe=5)}function ot(e,r,t){var n=re,s=rr.transition;try{rr.transition=null,re=1,jd(e,r,t,n)}finally{rr.transition=s,re=n}return null}function jd(e,r,t,n){do Rt();while($r!==null);if((W&6)!==0)throw Error(f(327));t=e.finishedWork;var s=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(f(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(nc(e,o),e===ke&&(we=ke=null,Te=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||gs||(gs=!0,wu(kn,function(){return Rt(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=rr.transition,rr.transition=null;var a=re;re=1;var l=W;W|=4,ia.current=null,vd(e,t),ou(t,e),Vc(go),Rn=!!mo,go=mo=null,e.current=t,yd(t),Wu(),W=l,re=a,rr.transition=o}else e.current=t;if(gs&&(gs=!1,$r=e,vs=s),o=e.pendingLanes,o===0&&(Br=null),Ju(t.stateNode),Be(e,ve()),r!==null)for(n=e.onRecoverableError,t=0;t<r.length;t++)s=r[t],n(s.value,{componentStack:s.stack,digest:s.digest});if(ms)throw ms=!1,e=ca,ca=null,e;return(vs&1)!==0&&e.tag!==0&&Rt(),o=e.pendingLanes,(o&1)!==0?e===da?gn++:(gn=0,da=e):gn=0,Fr(),null}function Rt(){if($r!==null){var e=ni(vs),r=rr.transition,t=re;try{if(rr.transition=null,re=16>e?16:e,$r===null)var n=!1;else{if(e=$r,$r=null,vs=0,(W&6)!==0)throw Error(f(331));var s=W;for(W|=4,C=e.current;C!==null;){var o=C,a=o.child;if((C.flags&16)!==0){var l=o.deletions;if(l!==null){for(var u=0;u<l.length;u++){var m=l[u];for(C=m;C!==null;){var w=C;switch(w.tag){case 0:case 11:case 15:fn(8,w,o)}var b=w.child;if(b!==null)b.return=w,C=b;else for(;C!==null;){w=C;var v=w.sibling,k=w.return;if(eu(w),w===m){C=null;break}if(v!==null){v.return=k,C=v;break}C=k}}}var T=o.alternate;if(T!==null){var N=T.child;if(N!==null){T.child=null;do{var ye=N.sibling;N.sibling=null,N=ye}while(N!==null)}}C=o}}if((o.subtreeFlags&2064)!==0&&a!==null)a.return=o,C=a;else e:for(;C!==null;){if(o=C,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:fn(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,C=p;break e}C=o.return}}var c=e.current;for(C=c;C!==null;){a=C;var h=a.child;if((a.subtreeFlags&2064)!==0&&h!==null)h.return=a,C=h;else e:for(a=c;C!==null;){if(l=C,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:ps(9,l)}}catch(P){ge(l,l.return,P)}if(l===a){C=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,C=S;break e}C=l.return}}if(W=s,Fr(),fr&&typeof fr.onPostCommitFiberRoot=="function")try{fr.onPostCommitFiberRoot(Cn,e)}catch{}n=!0}return n}finally{re=t,rr.transition=r}}return!1}function gu(e,r,t){r=Tt(t,r),r=Al(e,r,1),e=zr(e,r,1),r=Ae(),e!==null&&(zt(e,1,r),Be(e,r))}function ge(e,r,t){if(e.tag===3)gu(e,e,t);else for(;r!==null;){if(r.tag===3){gu(r,e,t);break}else if(r.tag===1){var n=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Br===null||!Br.has(n))){e=Tt(t,e),e=Dl(r,e,1),r=zr(r,e,1),e=Ae(),r!==null&&(zt(r,1,e),Be(r,e));break}}r=r.return}}function kd(e,r,t){var n=e.pingCache;n!==null&&n.delete(r),r=Ae(),e.pingedLanes|=e.suspendedLanes&t,ke===e&&(Te&t)===t&&(xe===4||xe===3&&(Te&130023424)===Te&&500>ve()-ua?st(e,0):la|=t),Be(e,r)}function vu(e,r){r===0&&((e.mode&1)===0?r=1:(r=Tn,Tn<<=1,(Tn&130023424)===0&&(Tn=4194304)));var t=Ae();e=jr(e,r),e!==null&&(zt(e,r,t),Be(e,t))}function Cd(e){var r=e.memoizedState,t=0;r!==null&&(t=r.retryLane),vu(e,t)}function Ed(e,r){var t=0;switch(e.tag){case 13:var n=e.stateNode,s=e.memoizedState;s!==null&&(t=s.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(f(314))}n!==null&&n.delete(r),vu(e,t)}var yu;yu=function(e,r,t){if(e!==null)if(e.memoizedProps!==r.pendingProps||Fe.current)ze=!0;else{if((e.lanes&t)===0&&(r.flags&128)===0)return ze=!1,fd(e,r,t);ze=(e.flags&131072)!==0}else ze=!1,le&&(r.flags&1048576)!==0&&Ji(r,Xn,r.index);switch(r.lanes=0,r.tag){case 2:var n=r.type;cs(e,r),e=r.pendingProps;var s=wt(r,Ne.current);Ct(r,t),s=Uo(null,r,n,e,s,t);var o=Bo();return r.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Me(n)?(o=!0,Qn(r)):o=!1,r.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Io(r),s.updater=ls,r.stateNode=s,s._reactInternals=r,Ko(r,n,e,t),r=Jo(null,r,n,!0,o,t)):(r.tag=0,le&&o&&jo(r),Ie(null,r,s,t),r=r.child),r;case 16:n=r.elementType;e:{switch(cs(e,r),e=r.pendingProps,s=n._init,n=s(n._payload),r.type=n,s=r.tag=Nd(n),e=ir(n,e),s){case 0:r=Yo(null,r,n,e,t);break e;case 1:r=ql(null,r,n,e,t);break e;case 11:r=zl(null,r,n,e,t);break e;case 14:r=Ul(null,r,n,ir(n.type,e),t);break e}throw Error(f(306,n,""))}return r;case 0:return n=r.type,s=r.pendingProps,s=r.elementType===n?s:ir(n,s),Yo(e,r,n,s,t);case 1:return n=r.type,s=r.pendingProps,s=r.elementType===n?s:ir(n,s),ql(e,r,n,s,t);case 3:e:{if(Hl(r),e===null)throw Error(f(387));n=r.pendingProps,o=r.memoizedState,s=o.element,al(e,r),rs(r,n,null,t);var a=r.memoizedState;if(n=a.element,o.isDehydrated)if(o={element:n,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},r.updateQueue.baseState=o,r.memoizedState=o,r.flags&256){s=Tt(Error(f(423)),r),r=Ql(e,r,n,t,s);break e}else if(n!==s){s=Tt(Error(f(424)),r),r=Ql(e,r,n,t,s);break e}else for(Ke=Ar(r.stateNode.containerInfo.firstChild),Qe=r,le=!0,ar=null,t=sl(r,null,n,t),r.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xt(),n===s){r=Cr(e,r,t);break e}Ie(e,r,n,t)}r=r.child}return r;case 5:return ul(r),e===null&&Eo(r),n=r.type,s=r.pendingProps,o=e!==null?e.memoizedProps:null,a=s.children,vo(n,s)?a=null:o!==null&&vo(n,o)&&(r.flags|=32),Vl(e,r),Ie(e,r,a,t),r.child;case 6:return e===null&&Eo(r),null;case 13:return Kl(e,r,t);case 4:return Ao(r,r.stateNode.containerInfo),n=r.pendingProps,e===null?r.child=jt(r,null,n,t):Ie(e,r,n,t),r.child;case 11:return n=r.type,s=r.pendingProps,s=r.elementType===n?s:ir(n,s),zl(e,r,n,s,t);case 7:return Ie(e,r,r.pendingProps,t),r.child;case 8:return Ie(e,r,r.pendingProps.children,t),r.child;case 12:return Ie(e,r,r.pendingProps.children,t),r.child;case 10:e:{if(n=r.type._context,s=r.pendingProps,o=r.memoizedProps,a=s.value,se(Gn,n._currentValue),n._currentValue=a,o!==null)if(or(o.value,a)){if(o.children===s.children&&!Fe.current){r=Cr(e,r,t);break e}}else for(o=r.child,o!==null&&(o.return=r);o!==null;){var l=o.dependencies;if(l!==null){a=o.child;for(var u=l.firstContext;u!==null;){if(u.context===n){if(o.tag===1){u=kr(-1,t&-t),u.tag=2;var m=o.updateQueue;if(m!==null){m=m.shared;var w=m.pending;w===null?u.next=u:(u.next=w.next,w.next=u),m.pending=u}}o.lanes|=t,u=o.alternate,u!==null&&(u.lanes|=t),Ro(o.return,t,r),l.lanes|=t;break}u=u.next}}else if(o.tag===10)a=o.type===r.type?null:o.child;else if(o.tag===18){if(a=o.return,a===null)throw Error(f(341));a.lanes|=t,l=a.alternate,l!==null&&(l.lanes|=t),Ro(a,t,r),a=o.sibling}else a=o.child;if(a!==null)a.return=o;else for(a=o;a!==null;){if(a===r){a=null;break}if(o=a.sibling,o!==null){o.return=a.return,a=o;break}a=a.return}o=a}Ie(e,r,s.children,t),r=r.child}return r;case 9:return s=r.type,n=r.pendingProps.children,Ct(r,t),s=Ze(s),n=n(s),r.flags|=1,Ie(e,r,n,t),r.child;case 14:return n=r.type,s=ir(n,r.pendingProps),s=ir(n.type,s),Ul(e,r,n,s,t);case 15:return Bl(e,r,r.type,r.pendingProps,t);case 17:return n=r.type,s=r.pendingProps,s=r.elementType===n?s:ir(n,s),cs(e,r),r.tag=1,Me(n)?(e=!0,Qn(r)):e=!1,Ct(r,t),_l(r,n,s),Ko(r,n,s,t),Jo(null,r,n,!0,e,t);case 19:return Xl(e,r,t);case 22:return $l(e,r,t)}throw Error(f(156,r.tag))};function wu(e,r){return Ga(e,r)}function Td(e,r,t,n){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tr(e,r,t,n){return new Td(e,r,t,n)}function va(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nd(e){if(typeof e=="function")return va(e)?1:0;if(e!=null){if(e=e.$$typeof,e===dr)return 11;if(e===pr)return 14}return 2}function Hr(e,r){var t=e.alternate;return t===null?(t=tr(e.tag,r,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=r,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,r=e.dependencies,t.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Ss(e,r,t,n,s,o){var a=2;if(n=e,typeof e=="function")va(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case De:return at(t.children,s,o,r);case Ye:a=8,s|=8;break;case Tr:return e=tr(12,t,r,s|2),e.elementType=Tr,e.lanes=o,e;case Ve:return e=tr(13,t,r,s),e.elementType=Ve,e.lanes=o,e;case nr:return e=tr(19,t,r,s),e.elementType=nr,e.lanes=o,e;case me:return xs(t,s,o,r);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case yr:a=10;break e;case Kr:a=9;break e;case dr:a=11;break e;case pr:a=14;break e;case Oe:a=16,n=null;break e}throw Error(f(130,e==null?e:typeof e,""))}return r=tr(a,t,r,s),r.elementType=e,r.type=n,r.lanes=o,r}function at(e,r,t,n){return e=tr(7,e,n,r),e.lanes=t,e}function xs(e,r,t,n){return e=tr(22,e,n,r),e.elementType=me,e.lanes=t,e.stateNode={isHidden:!1},e}function ya(e,r,t){return e=tr(6,e,null,r),e.lanes=t,e}function wa(e,r,t){return r=tr(4,e.children!==null?e.children:[],e.key,r),r.lanes=t,r.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},r}function Ld(e,r,t,n,s){this.tag=r,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hs(0),this.expirationTimes=Hs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hs(0),this.identifierPrefix=n,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function ba(e,r,t,n,s,o,a,l,u){return e=new Ld(e,r,t,l,u),r===1?(r=1,o===!0&&(r|=8)):r=0,o=tr(3,null,null,r),e.current=o,o.stateNode=e,o.memoizedState={element:n,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Io(o),e}function Pd(e,r,t){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:be,key:n==null?null:""+n,children:e,containerInfo:r,implementation:t}}function bu(e){if(!e)return Or;e=e._reactInternals;e:{if(Wr(e)!==e||e.tag!==1)throw Error(f(170));var r=e;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Me(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(f(171))}if(e.tag===1){var t=e.type;if(Me(t))return Wi(e,t,r)}return r}function Su(e,r,t,n,s,o,a,l,u){return e=ba(t,n,!0,e,s,o,a,l,u),e.context=bu(null),t=e.current,n=Ae(),s=Vr(t),o=kr(n,s),o.callback=r??null,zr(t,o,s),e.current.lanes=s,zt(e,s,n),Be(e,n),e}function js(e,r,t,n){var s=r.current,o=Ae(),a=Vr(s);return t=bu(t),r.context===null?r.context=t:r.pendingContext=t,r=kr(o,a),r.payload={element:e},n=n===void 0?null:n,n!==null&&(r.callback=n),e=zr(s,r,a),e!==null&&(cr(e,s,a,o),es(e,s,a)),a}function ks(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function xu(e,r){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<r?t:r}}function Sa(e,r){xu(e,r),(e=e.alternate)&&xu(e,r)}function Rd(){return null}var ju=typeof reportError=="function"?reportError:function(e){console.error(e)};function xa(e){this._internalRoot=e}Cs.prototype.render=xa.prototype.render=function(e){var r=this._internalRoot;if(r===null)throw Error(f(409));js(e,r,null,null)},Cs.prototype.unmount=xa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var r=e.containerInfo;nt(function(){js(null,e,null,null)}),r[wr]=null}};function Cs(e){this._internalRoot=e}Cs.prototype.unstable_scheduleHydration=function(e){if(e){var r=ai();e={blockedOn:null,target:e,priority:r};for(var t=0;t<Rr.length&&r!==0&&r<Rr[t].priority;t++);Rr.splice(t,0,e),t===0&&ui(e)}};function ja(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Es(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ku(){}function _d(e,r,t,n,s){if(s){if(typeof n=="function"){var o=n;n=function(){var m=ks(a);o.call(m)}}var a=Su(r,n,e,0,null,!1,!1,"",ku);return e._reactRootContainer=a,e[wr]=a.current,Zt(e.nodeType===8?e.parentNode:e),nt(),a}for(;s=e.lastChild;)e.removeChild(s);if(typeof n=="function"){var l=n;n=function(){var m=ks(u);l.call(m)}}var u=ba(e,0,!1,null,null,!1,!1,"",ku);return e._reactRootContainer=u,e[wr]=u.current,Zt(e.nodeType===8?e.parentNode:e),nt(function(){js(r,u,t,n)}),u}function Ts(e,r,t,n,s){var o=t._reactRootContainer;if(o){var a=o;if(typeof s=="function"){var l=s;s=function(){var u=ks(a);l.call(u)}}js(r,a,e,s)}else a=_d(t,r,e,s,n);return ks(a)}si=function(e){switch(e.tag){case 3:var r=e.stateNode;if(r.current.memoizedState.isDehydrated){var t=Mt(r.pendingLanes);t!==0&&(Qs(r,t|1),Be(r,ve()),(W&6)===0&&(Pt=ve()+500,Fr()))}break;case 13:nt(function(){var n=jr(e,1);if(n!==null){var s=Ae();cr(n,e,1,s)}}),Sa(e,1)}},Ks=function(e){if(e.tag===13){var r=jr(e,134217728);if(r!==null){var t=Ae();cr(r,e,134217728,t)}Sa(e,134217728)}},oi=function(e){if(e.tag===13){var r=Vr(e),t=jr(e,r);if(t!==null){var n=Ae();cr(t,e,r,n)}Sa(e,r)}},ai=function(){return re},ii=function(e,r){var t=re;try{return re=e,r()}finally{re=t}},zs=function(e,r,t){switch(r){case"input":if(Rs(e,t),r=t.name,t.type==="radio"&&r!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<t.length;r++){var n=t[r];if(n!==e&&n.form===e.form){var s=qn(n);if(!s)throw Error(f(90));Ra(n),Rs(n,s)}}}break;case"textarea":Oa(e,t);break;case"select":r=t.value,r!=null&&it(e,!!t.multiple,r,!1)}},Ha=ha,Qa=nt;var Id={usingClientEntryPoint:!1,Events:[tn,vt,qn,Va,qa,ha]},vn={findFiberByHostInstance:Xr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ad={bundleType:vn.bundleType,version:vn.version,rendererPackageName:vn.rendererPackageName,rendererConfig:vn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:V.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ya(e),e===null?null:e.stateNode},findFiberByHostInstance:vn.findFiberByHostInstance||Rd,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ns=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ns.isDisabled&&Ns.supportsFiber)try{Cn=Ns.inject(Ad),fr=Ns}catch{}}return $e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Id,$e.createPortal=function(e,r){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ja(r))throw Error(f(200));return Pd(e,r,null,t)},$e.createRoot=function(e,r){if(!ja(e))throw Error(f(299));var t=!1,n="",s=ju;return r!=null&&(r.unstable_strictMode===!0&&(t=!0),r.identifierPrefix!==void 0&&(n=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),r=ba(e,1,!1,null,null,t,!1,n,s),e[wr]=r.current,Zt(e.nodeType===8?e.parentNode:e),new xa(r)},$e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var r=e._reactInternals;if(r===void 0)throw typeof e.render=="function"?Error(f(188)):(e=Object.keys(e).join(","),Error(f(268,e)));return e=Ya(r),e=e===null?null:e.stateNode,e},$e.flushSync=function(e){return nt(e)},$e.hydrate=function(e,r,t){if(!Es(r))throw Error(f(200));return Ts(null,e,r,!0,t)},$e.hydrateRoot=function(e,r,t){if(!ja(e))throw Error(f(405));var n=t!=null&&t.hydratedSources||null,s=!1,o="",a=ju;if(t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),r=Su(r,null,e,1,t??null,s,!1,o,a),e[wr]=r.current,Zt(e),n)for(e=0;e<n.length;e++)t=n[e],s=t._getVersion,s=s(t._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[t,s]:r.mutableSourceEagerHydrationData.push(t,s);return new Cs(r)},$e.render=function(e,r,t){if(!Es(r))throw Error(f(200));return Ts(null,e,r,!1,t)},$e.unmountComponentAtNode=function(e){if(!Es(e))throw Error(f(40));return e._reactRootContainer?(nt(function(){Ts(null,null,e,!1,function(){e._reactRootContainer=null,e[wr]=null})}),!0):!1},$e.unstable_batchedUpdates=ha,$e.unstable_renderSubtreeIntoContainer=function(e,r,t,n){if(!Es(t))throw Error(f(200));if(e==null||e._reactInternals===void 0)throw Error(f(38));return Ts(e,r,t,!1,n)},$e.version="18.3.1-next-f1338f8080-20240426",$e}var _u;function $d(){if(_u)return Ea.exports;_u=1;function g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g)}catch(x){console.error(x)}}return g(),Ea.exports=Bd(),Ea.exports}var Iu;function Vd(){if(Iu)return Ls;Iu=1;var g=$d();return Ls.createRoot=g.createRoot,Ls.hydrateRoot=g.hydrateRoot,Ls}var qd=Vd();function Ou({className:g="tab-button",isSelected:x,onClick:f,children:L,label:R}){return i.jsx("button",{type:"button",className:`${g} ${x?"selected":""}`,onClick:f,children:L||R})}const Hd=[{id:"SelfAssessment",label:"Self-Assessment"},{id:"CodeReview",label:"Code Review"},{id:"Artifacts",label:"Capstone Artifacts"},{id:"Projects",label:"Projects"}];function Qd({currentTab:g,onTabSelect:x,theme:f,onToggleTheme:L}){return i.jsxs("header",{className:"nav",children:[i.jsx("button",{type:"button",className:"logo",onClick:()=>x("SelfAssessment"),children:"PBesstDev"}),i.jsxs("menu",{children:[Hd.map(R=>i.jsx(Ou,{isSelected:g===R.id,onClick:()=>x(R.id),children:R.label},R.id)),i.jsx("button",{id:"theme",type:"button",onClick:L,"aria-label":"Toggle color theme",title:"Toggle light/dark theme",children:f==="dark"?"☀️":"🌙"})]})]})}const Kd=["React & JavaScript","Java / Android","Node.js & Express","Data Structures & Algorithms","PostgreSQL & pgvector","SQLite & Databases","Secure Software Design","Docker & Git"],Wd=[{id:"overview",label:"Overview"},{id:"collaboration",label:"Collaboration"},{id:"enhancements",label:"Enhancements"},{id:"security",label:"Security"},{id:"ahead",label:"Looking Ahead"}];function Au({onNavigate:g}){const[x,f]=ue.useState("overview");return i.jsxs("section",{className:"hero",children:[i.jsx("p",{className:"eyebrow",children:"Computer Science ePortfolio"}),i.jsx("h1",{children:"PBesstDev"}),i.jsx("p",{className:"tagline",children:"Software Engineer focused on full-stack applications, algorithmic efficiency, and secure system design."}),i.jsxs("div",{className:"cta",children:[i.jsx("button",{type:"button",className:"btn primary",onClick:()=>g("Artifacts"),children:"Explore Capstone Artifacts"}),i.jsx("button",{type:"button",className:"btn",onClick:()=>g("Projects"),children:"View Completed Projects"})]}),i.jsxs("article",{className:"card assessment-card",children:[i.jsxs("div",{className:"assessment-top",children:[i.jsx("span",{className:"badge",children:"Professional Self-Assessment"}),i.jsx("div",{className:"assessment-tabs",role:"tablist","aria-label":"Self-Assessment Sections",children:Wd.map(L=>i.jsx(Ou,{isSelected:x===L.id,onClick:()=>f(L.id),children:L.label},L.id))})]}),i.jsxs("div",{className:"assessment-body",role:"tabpanel",children:[x==="overview"&&i.jsxs(i.Fragment,{children:[i.jsx("h3",{children:"Overview"}),i.jsxs("p",{children:["Completing the Computer Science program at Southern New Hampshire University has shaped my transition from a student writing isolated academic scripts to a developer formulating and bringing to life full-stack, data-driven software systems. The focus of my degree revolved around ",i.jsx("strong",{children:"full-stack software engineering"}),", re-aligning a bit towards ",i.jsx("strong",{children:"AI-integrated applications"})," to accommodate the evolving field of study. Specifically, my concentration articulated the building of responsive user interfaces backed by secure APIs, setting up conventional (relational) databases — as well as implementing the more cutting-edge, vector-based databases associated with LLMs and AI."]}),i.jsx("p",{children:"Building on the latter, my education also touched on practical machine learning pipelines and the fine-tuning therein. This ePortfolio brings together the fruition of my 4 years: my coursework, my code review, and my capstone enhancements all stacked side by side to demonstrate how I've come to approach real-world engineering problems with a security-first mindset and quality-driven code."})]}),x==="collaboration"&&i.jsxs(i.Fragment,{children:[i.jsx("h3",{children:"Collaboration and Technical Communication"}),i.jsxs("p",{children:["Modern software engineering is rarely a solo endeavor — though with the advent of AI code-monkeys, it might be heading in that direction. Luckily, my professors and I undertook this journey with the assumption that human interaction will always be a necessity and not a luxury. As such, the program has drilled into me again and again that clean architecture and thorough documentation are quintessential to sound team decision-making. Conversely, my Capstone was done with minimal collaboration, and yet I nevertheless structured the codebase into modular frontend components (",i.jsx("code",{children:"Header"}),", ",i.jsx("code",{children:"Body"}),", ",i.jsx("code",{children:"Search"}),", ",i.jsx("code",{children:"Create"}),","," ",i.jsx("code",{children:"SaveLoad"}),", ",i.jsx("code",{children:"StudyCard"}),") and separated my backend concerns into dedicated Express routers and utility modules (",i.jsx("code",{children:"users.js"}),","," ",i.jsx("code",{children:"databases.js"}),", ",i.jsx("code",{children:"saveload.js"}),", ",i.jsx("code",{children:"embedding.js"}),", etc.) as one would expect when working with a small team. Pairing this structure with comprehensive setup documentation — including a detailed ",i.jsx("code",{children:"README.md"})," ","and step-by-step ",i.jsx("code",{children:"DOCKER.txt"})," container instructions — ensures that another developer or stakeholder can onboard, run, and evaluate the system without friction."]}),i.jsx("p",{children:"I've reinforced team-oriented development through multiple forms of technical communication, to include:"}),i.jsxs("ul",{className:"assessment-list",children:[i.jsxs("li",{children:[i.jsx("strong",{children:"Oral & Visual Walkthrough:"})," I've delivered informal code review videos tailored to peers, co-workers, and engineering managers, wherein I focused on existing functionality, bringing up visible architectural weaknesses, their possible solutions, and the rationale behind every one of those enhancements."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Written Narratives:"})," My code includes documentation of the technical trade-offs, design decisions, and measurable outcomes behind every milestone (equivalent of a “sprint” in Agile methodology)."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"User-Centered Presentation:"})," I have also designed this React and Vite GitHub Pages ePortfolio with interactive before-and-after previews so recruiters and reviewers can inspect both the original prototype and the enhanced source code directly in the browser."]})]})]}),x==="enhancements"&&i.jsxs(i.Fragment,{children:[i.jsx("h3",{children:"Capstone Enhancements: Bridging Theory and Practice"}),i.jsxs("p",{children:["To demonstrate comprehensive growth across — and the grasp of — all three core computer science categories, I evolved a single-file, client-side"," ",i.jsx("strong",{children:"Flash Cards"})," prototype (originally a Minimum Viable Product (MVP) mock-up reliant on browser ",i.jsx("code",{children:"localStorage"})," and basic subject filtering) into ",i.jsx("strong",{children:"StudyApp"}),", a full-stack, semantically searchable study platform."]}),i.jsx("h4",{children:"Software Design and Engineering"}),i.jsxs("p",{children:["For the first enhancement, I refactored the initial prototype into a decoupled client-server architecture using ",i.jsx("strong",{children:"React, Vite, Node.js, and Express"}),". On the frontend, this meant implementing a stateful single-page tab workflow, implementing reusable forms and dropdown components, as well as utilizing the work of others in the importing of libraries so that my app would have a more natural feel to the concept of “dragging” the flashcards off-screen. On the backend, I built RESTful API routes supporting user authentication, flashcard CRUD operations, and bulk subject import/export across ",i.jsx("code",{children:".csv"}),","," ",i.jsx("code",{children:".json"}),", and ",i.jsx("code",{children:".jsonl"})," formats. All in all, these updates transformed a brittle local tool into a scalable, multi-user web application."]}),i.jsx("h4",{children:"Algorithms and Data Structures"}),i.jsxs("p",{children:["For my second enhancement, I addressed a core limitation of traditional study tools: oftentimes, the student remembers the general concept without memorizing the exact wording of the question. But how would such a user find the relative card if they kinda-sorta know the gist, but are missing key phrases? Moving beyond the baseline SQL ",i.jsx("code",{children:"ILIKE"})," substring search, I integrated"," ",i.jsx("strong",{children:"semantic vector searching"})," powered by a lightweight Transformers LLM to convert flashcard text and user queries into 384-dimensional normalized vector embeddings. Vectors with larger dimensions would naturally produce better results, but alas — I do not have access to data-center-quality machines whereupon I can run such massive models. Yet."]}),i.jsxs("p",{children:["To manage the algorithmic trade-offs between recall quality and query latency, I paired cosine distance ranking (",i.jsx("code",{children:"<=>"}),") with"," ",i.jsx("strong",{children:"HNSW (Hierarchical Navigable Small World) indexing"})," (",i.jsx("code",{children:"vector_cosine_ops"}),") in PostgreSQL, and instrumented the database calls with a custom performance timer (",i.jsx("code",{children:"dbTimer.js"}),"). In human-speak, I segmented off only the most relevant flashcards and graded them by a percentage-match score while keeping search times responsive across multiple subject tables. Overall, implementing Vector Searching over a small test pool of +/- 1,000 questions resulted in a ",i.jsx("strong",{children:"13% speed increase"})," in data retrieval."]}),i.jsx("h4",{children:"Databases"}),i.jsxs("p",{children:["In the third enhancement, to ensure data persistence and accessibility (as well as a means to implement Vector searching), I replaced temporary client-side storage with a persistent ",i.jsx("strong",{children:"PostgreSQL"})," database layer managed through connection pooling (",i.jsx("code",{children:"pg"}),") and containerized via ",i.jsx("strong",{children:"Docker"})," (",i.jsx("code",{children:"pgvector/pgvector:pg19"}),"). Furthermore, I implemented dynamic per-subject table creation, automated schema migration and vector column provisioning (",i.jsx("code",{children:"ensureVectorColumn"}),"), and startup embedding backfilling (",i.jsx("code",{children:"backfillEmbeddings"})," middleware). What does this mean to the layman? That the data now lasts despite the application shutting down, and even if the end user never intended for their flashcards to be summarized, newly uploaded datasets are chewed up, re-processed, and are immediately searchable in vector space."]})]}),x==="security"&&i.jsxs(i.Fragment,{children:[i.jsx("h3",{children:"Security-First Mindset"}),i.jsx("p",{children:"We've all heard the stories: certain company/bank/government has been hacked, secrets have been stolen, and money has been ransomed. Anticipating adversarial exploits — especially now in the age of AI — was a continuous priority throughout my career as a student, drilled to be a premeditation rather than an afterthought. As I molded the application from a local prototype and into a networked full-stack system, I systematically mitigated common web and database vulnerabilities:"}),i.jsxs("ul",{className:"assessment-list",children:[i.jsxs("li",{children:[i.jsx("strong",{children:"Credential Protection:"})," As a professional who is to be handling the data of others, it is essential that sensitive user data entrusted to me should never be leaked or exposed. To enforce this, I replaced plaintext password handling with ",i.jsx("code",{children:"bcrypt"})," hashing (12 salt rounds) during registration and"," ",i.jsx("code",{children:"bcrypt.compare"})," during login. As a result, only garbled hashes are compared, which are useless to anyone looking at them from the outside."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Session & Access Control:"})," To enforce authentication across both the database and the file-transfer routes, I utilized"," ",i.jsx("code",{children:"express-session"})," with ",i.jsx("code",{children:"httpOnly"})," and"," ",i.jsx("code",{children:"sameSite: 'lax'"})," cookies. An additional layer of security was added via the ",i.jsx("code",{children:"requireLogin"})," middleware, as well as restricting administrative modifications to sensitive tables using ",i.jsx("code",{children:"protectTables"}),". This ensures that sessions time out after a set number of hours, that certain sensitive databases can only be accessed by specific people, and that no malicious code can be injected into the system."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"SQL Injection Prevention:"})," I ensured to combine parameterized PostgreSQL queries (",i.jsx("code",{children:"$1"}),", ",i.jsx("code",{children:"$2"}),", etc.) for all user-supplied values with strict regular-expression validation (",i.jsx("code",{children:"checkName.js"}),") on dynamic table identifiers, thus adding another safety net to preventing injections, unsafe characters, and unauthorized access to the ",i.jsx("code",{children:"users"})," ","table."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Secret Management:"})," Naturally, as many anecdotal stories speak of horrors regarding passwords being uploaded to GitHub, I isolated database credentials and session secrets in environment variables (",i.jsx("code",{children:"dotenv"}),") excluded from version control."]})]})]}),x==="ahead"&&i.jsxs(i.Fragment,{children:[i.jsx("h3",{children:"Portfolio Integration and Looking Ahead"}),i.jsxs("p",{children:["Alongside my ",i.jsx("strong",{children:"StudyApp"})," capstone, this ePortfolio highlights my versatility across some of the platforms I've had the pleasure of interacting with. Just like my native ",i.jsx("strong",{children:"Android Inventory App"}),", built with SQLite persistence and runtime SMS alert handling, this custom React ePortfolio reflects my preference for developing a modular front-end with a robust back-end that leaves the end-user fully engaged with their app while remaining oblivious of any complex logic happening behind the scenes. All in all, these projects reflect my ability to take an idea from an initial prototype through architectural refactoring, algorithmic optimization, and database engineering, to a final and secure deployment."]}),i.jsx("p",{children:"As I move forward in my career as a software engineer, I am prepared to continue bettering my knowledge of this ever-evolving field, and to push the boundaries of innovation. To give my all to collaborative engineering teams, wherein I intend to better myself, my peers, and our product by making grounded architectural decisions in building user-focused software that delivers unparalleled benefits. And to leave this world just a little bit better than I found it."})]})]}),i.jsx("ul",{className:"skills",children:Kd.map(L=>i.jsx("li",{children:L},L))})]})]})}function Xd(){return i.jsxs("section",{children:[i.jsx("h2",{children:"Informal Code Review"}),i.jsx("p",{className:"muted",children:"Pre-enhancement walkthrough covering existing functionality, code analysis, and planned improvements across software design, algorithms, and databases."}),i.jsxs("div",{className:"card",style:{marginTop:"24px"},children:[i.jsx("span",{className:"badge",children:"Video Walkthrough"}),i.jsx("h3",{children:"Capstone Enhancement Plan"}),i.jsx("div",{className:"video-frame",children:i.jsx("iframe",{src:"https://www.youtube.com/embed/YOUR_VIDEO_ID",title:"Capstone Informal Code Review",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),i.jsxs("div",{className:"meta",children:[i.jsx("span",{children:"1. Existing Functionality"}),i.jsx("span",{children:"2. Code Analysis"}),i.jsx("span",{children:"3. Planned Enhancements"})]})]})]})}const Fu="flashcards-v1";function Yd(){try{return JSON.parse(localStorage.getItem(Fu))||[]}catch{return[]}}const Mu=()=>crypto.randomUUID();function Jd(g){const x=g.trim();let f;return x.startsWith("[")?f=JSON.parse(x):f=x.split(`
`).filter(L=>L.trim()).map(L=>JSON.parse(L)),f.filter(L=>L&&L.subject&&L.question&&L.answer).map(L=>({id:Mu(),subject:String(L.subject).trim(),question:String(L.question),answer:String(L.answer)}))}function Du(g,x,f){const L=URL.createObjectURL(new Blob([x],{type:f})),R=document.createElement("a");R.href=L,R.download=g,R.click(),URL.revokeObjectURL(L)}function Gd(){const[g,x]=ue.useState(Yd),[f,L]=ue.useState({subject:"",question:"",answer:""}),[R,F]=ue.useState(""),[G,te]=ue.useState({}),[U,ce]=ue.useState(""),q=ue.useRef(null);ue.useEffect(()=>{localStorage.setItem(Fu,JSON.stringify(g))},[g]);const $=[...new Set(g.map(D=>D.subject))].sort(),H=g.filter(D=>D.subject===R),he=D=>V=>L({...f,[D]:V.target.value});function Z(D){D.preventDefault();const V=f.subject.trim();!V||!f.question.trim()||!f.answer.trim()||(x([...g,{id:Mu(),subject:V,question:f.question.trim(),answer:f.answer.trim()}]),F(V),L({subject:V,question:"",answer:""}))}function Q(D){const V=g.filter(de=>de.id!==D);x(V),V.some(de=>de.subject===R)||F("")}function K(){const D=g.map(({subject:V,question:de,answer:be})=>({subject:V,question:de,answer:be}));Du("flashcards.json",JSON.stringify(D,null,2),"application/json")}function _e(){const D=g.map(({subject:V,question:de,answer:be})=>JSON.stringify({subject:V,question:de,answer:be}));Du("flashcards.jsonl",D.join(`
`)+`
`,"application/x-ndjson")}async function Xe(D){const V=D.target.files[0];if(D.target.value="",!!V)try{const de=Jd(await V.text());x([...g,...de]),ce(`Imported ${de.length} card${de.length===1?"":"s"}.`)}catch{ce("Could not read that file. Use a .json array or a .jsonl file with subject, question, and answer fields.")}}return i.jsx("div",{className:"fc-orig",children:i.jsxs("div",{className:"fc-app",children:[i.jsx("h1",{children:"Flash Cards"}),i.jsx("p",{className:"sub",children:"Add cards, pick a subject, and study."}),i.jsxs("section",{children:[i.jsx("h2",{children:"Add a card"}),i.jsxs("form",{onSubmit:Z,children:[i.jsx("label",{htmlFor:"fc-subject",children:"Subject"}),i.jsx("input",{id:"fc-subject",list:"fc-subject-list",value:f.subject,onChange:he("subject"),placeholder:"e.g. Biology"}),i.jsx("datalist",{id:"fc-subject-list",children:$.map(D=>i.jsx("option",{value:D},D))}),i.jsx("label",{htmlFor:"fc-question",children:"Question"}),i.jsx("textarea",{id:"fc-question",value:f.question,onChange:he("question")}),i.jsx("label",{htmlFor:"fc-answer",children:"Answer"}),i.jsx("textarea",{id:"fc-answer",value:f.answer,onChange:he("answer")}),i.jsx("div",{className:"row",children:i.jsx("button",{type:"submit",children:"Save card"})})]})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Study"}),$.length===0?i.jsx("p",{className:"muted",children:"No cards yet. Add one above or import a file."}):i.jsxs(i.Fragment,{children:[i.jsx("label",{htmlFor:"fc-pick",children:"Subject"}),i.jsxs("select",{id:"fc-pick",value:R,onChange:D=>{F(D.target.value),te({})},children:[i.jsx("option",{value:"",children:"Select a subject…"}),$.map(D=>i.jsxs("option",{value:D,children:[D," (",g.filter(V=>V.subject===D).length,")"]},D))]}),H.map(D=>i.jsxs("div",{className:"fc-card",children:[i.jsx("div",{className:"q",children:D.question}),G[D.id]&&i.jsx("div",{className:"a",children:D.answer}),i.jsxs("div",{className:"card-actions",children:[i.jsx("button",{type:"button",className:"secondary",onClick:()=>te({...G,[D.id]:!G[D.id]}),children:G[D.id]?"Hide answer":"Show answer"}),i.jsx("button",{type:"button",className:"danger",onClick:()=>Q(D.id),children:"Delete"})]})]},D.id))]})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Import / Export"}),i.jsxs("div",{className:"row",children:[i.jsx("button",{type:"button",onClick:()=>q.current.click(),children:"Import .json / .jsonl"}),i.jsx("button",{type:"button",className:"secondary",onClick:K,disabled:!g.length,children:"Export .json"}),i.jsx("button",{type:"button",className:"secondary",onClick:_e,disabled:!g.length,children:"Export .jsonl"})]}),i.jsx("input",{ref:q,type:"file",accept:".json,.jsonl",onChange:Xe,hidden:!0}),U&&i.jsx("div",{className:"msg",children:U})]})]})})}function Zd({kicker:g,title:x,files:f,defaultFile:L,featuredFiles:R=[],onClose:F}){const G=Object.keys(f).sort((Z,Q)=>{const K=R.indexOf(Z),_e=R.indexOf(Q);return K!==-1&&_e!==-1?K-_e:K!==-1?-1:_e!==-1?1:Z.localeCompare(Q)}),te=L&&f[L]?L:G[0]||"",[U,ce]=ue.useState(te),[q,$]=ue.useState(!1);ue.useEffect(()=>{ce(te)},[te]),ue.useEffect(()=>{const Z=Q=>{Q.key==="Escape"&&F()};return window.addEventListener("keydown",Z),()=>window.removeEventListener("keydown",Z)},[F]);const H=f[U]||"";async function he(){try{await navigator.clipboard.writeText(H),$(!0),setTimeout(()=>$(!1),1800)}catch{}}return i.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-label":x,onClick:F,children:i.jsxs("div",{className:"modal-window modal-window-wide",onClick:Z=>Z.stopPropagation(),children:[i.jsxs("div",{className:"modal-header",children:[i.jsxs("div",{children:[i.jsx("span",{className:"modal-kicker",children:g}),i.jsx("h3",{children:x})]}),i.jsx("button",{type:"button",className:"chat-close",onClick:F,"aria-label":"Close code viewer",children:"✕"})]}),i.jsxs("div",{className:"code-viewer-layout",children:[i.jsx("aside",{className:"code-file-list","aria-label":"Project files",children:G.map(Z=>{const Q=R.includes(Z);return i.jsxs("button",{type:"button",className:`code-file-item ${U===Z?"active":""}`,onClick:()=>ce(Z),title:Z,children:[i.jsx("span",{className:"code-file-name",children:Z}),Q&&i.jsx("span",{className:"code-file-dot",title:"Highlighted file"})]},Z)})}),i.jsxs("div",{className:"code-pane",children:[i.jsxs("div",{className:"code-pane-bar",children:[i.jsx("span",{className:"code-pane-path",children:U}),i.jsx("button",{type:"button",className:"code-copy-btn",onClick:he,children:q?"Copied!":"Copy"})]}),i.jsx("pre",{className:"code-pre",children:i.jsx("code",{children:H})})]})]})]})})}const La={"server/routes/users.js":`import express from 'express';\r
import pool from '../db.js'; // Import the database connection pool\r
import dbSearchAndPerformance  from '../utils/dbTimer.js';\r
import bcrypt from 'bcrypt';\r
\r
\r
const userRouter = express.Router();\r
\r
\r
userRouter.post('/login', async (req, res) => {\r
  const username = req.body.user_name;\r
  const password = req.body.pass_word;\r
  // console.log('Received login request:', username, password);\r
\r
  // Asking database for an entry that has identica  username to the one provided; \r
  // if found, will compare the passwords. If passwords match, will return a success message to the client. \r
  // Otherwise, will return an error message to the client.\r
  try {\r
    let dbQuery = 'SELECT id, user_name, pass_word FROM users WHERE user_name = $1';\r
    //Run the query and time it.\r
    const result = await dbSearchAndPerformance(dbQuery, [username]);\r
\r
    const foundUser = result.rows[0];\r
    /*\r
    ***********************************UPDATED***********************************\r
    The password comparison is now done using bcrypt.compare.\r
    This securely compares the hashed password stored in the database with the plaintext password provided by the user. \r
    It also ensures that even if the database is compromised, the actual passwords are not exposed.\r
    *****************************************************************************\r
    */\r
    // Check if user exists and password matches\r
    if (!foundUser || !(await bcrypt.compare(password, foundUser.pass_word))) {\r
      return res.status(401).json({ error: 'Invalid username or password.' });\r
    }\r
    req.session.userId = foundUser.id;\r
    req.session.isAdmin = foundUser.is_admin\r
    // Never send pass_word back to the client\r
    res.json({ message: 'Login successful', user: { id: foundUser.id, user_name: foundUser.user_name } });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Server error' });\r
  }\r
});\r
\r
\r
// Logout route to destroy the session and log the user out.\r
userRouter.post('/logout', (req, res) => {\r
  req.session.destroy(() => res.json({ message: 'Logged out' }));\r
});\r
\r
// Asking database for an entry that has identica  username to the one provided; \r
// if found, will return an error message to the client saying that username is in use.\r
// Otherwise, add new user to the database.\r
userRouter.post('/register', async (req, res) => {\r
  const { username, password } = req.body;\r
  \r
  \r
\r
  /*\r
    ***********************************UPDATED***********************************\r
    The password is now hashed using bcrypt before being stored in the database. \r
    This ensures that even if the database is compromised, the actual passwords are not exposed.\r
    *****************************************************************************\r
    */\r
  try {\r
    let dbQuery = 'SELECT id, user_name, pass_word FROM users WHERE user_name = $1';\r
    const result = await dbSearchAndPerformance(dbQuery, [username]);\r
    const hash = await bcrypt.hash(password, 12);\r
\r
    const foundUser = result.rows[0];\r
\r
    // if no identical user name was found, add new user to the database.\r
    // else, return an error message to the client.\r
    if (!foundUser){\r
      try {\r
       const result = await pool.query(\r
          'INSERT INTO users (user_name, pass_word) VALUES ($1, $2) RETURNING id, user_name',\r
          [username, hash]\r
        );\r
        res.status(201).json(result.rows[0]);\r
      } catch (err) {\r
        console.error(err);\r
        res.status(500).json({ error: 'Insert failed' });\r
      }\r
    } else {\r
      return res.status(401).json({ error: 'User already exists' });\r
    }\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Server error' });\r
  }\r
});\r
\r
export default userRouter;`,"server/routes/databases.js":`import express from 'express';\r
import dbSearchAndPerformance  from '../utils/dbTimer.js';\r
import badName from '../utils/checkName.js';\r
import protectTables from '../utils/protectTables.js';\r
\r
const dbRouter = express.Router();\r
\r
\r
\r
\r
\r
// Function to get all subject tables (databases) from Postgres, excluding the 'users' table.\r
// This function is used locally by the /searchflashcards route to search all databases if no specific database is provided.\r
async function getSubjectTables() {\r
  const dbQuery = \`\r
    SELECT table_name\r
    FROM information_schema.tables\r
    WHERE table_schema = 'public'\r
      AND table_type = 'BASE TABLE'\r
      AND table_name != 'users'\r
    ORDER BY table_name ASC;\r
  \`;\r
  const result = await dbSearchAndPerformance(dbQuery);\r
  return result.rows.map((row) => row.table_name);\r
}\r
\r
// Posting a new database (table) to Postgres.\r
// Error catching is Postgres-specific; will have to modify if swapping to a different system.\r
dbRouter.post('/newdb', async (req, res) => {\r
  let dbName = req.body.dbName;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let createQuery = \`CREATE TABLE IF NOT EXISTS \${dbName} (id SERIAL PRIMARY KEY, keyword TEXT NOT NULL, notes TEXT NOT NULL, topic TEXT, level TEXT);\`;\r
  try {\r
    //Run the query and time it.\r
    await dbSearchAndPerformance(createQuery, []);\r
    res.status(201).json({ message: 'Table created successfully' });\r
  } catch (err) {\r
    //PostgreSQL error code 42P07 indicates that a table with the same name already exists.\r
    if (err.code === '42P07') {\r
      return res.status(409).json({ error: 'Table with that name already exists' });\r
    }\r
    console.error(err);\r
    res.status(500).json({ error: 'Database creation failed' });\r
  }\r
});\r
\r
// Deleting a database (table) from Postgres.\r
dbRouter.post('/deletedb', protectTables, async (req, res) => {\r
    let dbName = req.body.dbName;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let dbQuery = (\`DROP TABLE IF EXISTS \${dbName};\`);\r
  try {\r
    await dbSearchAndPerformance(dbQuery);\r
    console.log(\`Table \${dbName} deleted successfully\`);\r
    res.status(200).json({ message: 'Table deleted successfully' });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database deletion failed' });\r
  }\r
});\r
\r
// Adding a new flashcard to a specific database (table) in Postgres.\r
// If the database (table) does not exist, it will be created first.\r
dbRouter.post('/newflashcard', protectTables,  async (req, res) => {\r
  let { dbName, keyword, notes } = req.body;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Subject names can only use letters, numbers and _' });\r
  }\r
\r
  let createQuery = \`CREATE TABLE IF NOT EXISTS \${dbName} (id SERIAL PRIMARY KEY, keyword TEXT NOT NULL, notes TEXT NOT NULL, topic TEXT, level TEXT);\`;\r
  let insertQuery = \`INSERT INTO \${dbName} (keyword, notes, topic, level) VALUES ($1, $2, $3, $4) RETURNING id;\`;\r
\r
  try {\r
    await dbSearchAndPerformance(createQuery, []);\r
    const result = await dbSearchAndPerformance(insertQuery, [keyword, notes, null, null]);\r
    console.log(\`Flashcard added to \${dbName} successfully\`);\r
    res.status(201).json({ message: 'Flashcard added successfully', id: result.rows[0].id });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database insertion failed' });\r
  }\r
});\r
\r
// Deleting a flashcard from a specific database (table) in Postgres.\r
dbRouter.post('/deleteflashcard', protectTables,async (req, res) => {\r
  let { dbName, id } = req.body;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let dbQuery = (\`DELETE FROM \${dbName} WHERE id = $1;\`);\r
  try {\r
    await dbSearchAndPerformance(dbQuery, [id]);\r
    console.log(\`Flashcard deleted from \${dbName} successfully\`);\r
    res.status(200).json({ message: 'Flashcard deleted successfully' });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database Flashcard deletion failed' });\r
  }\r
});\r
\r
// Retrieving all flashcards from a specific database (table) in Postgres.\r
dbRouter.post('/getflashcards', protectTables, async (req, res) => {\r
  let { dbName } = req.body;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let dbQuery = (\`SELECT * FROM \${dbName};\`);\r
  try {\r
    const result = await dbSearchAndPerformance(dbQuery);\r
    res.status(200).json(result.rows);\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database query failed' });\r
  }\r
});\r
\r
// Searching for specific flashcards in a specific database (table) in Postgres based on a search text.\r
// If no databases are specified, it will search all databases (tables) except for the 'users' table.\r
dbRouter.post('/searchflashcards', protectTables, async (req, res) => {\r
  let { dbName, searchText } = req.body;\r
  if (dbName && badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name' });\r
  }\r
\r
  // If no search text is provided, return a 400 error.\r
  if (!searchText || searchText.trim() === '') {\r
    return res.status(400).json({ error: 'Please type something to search for' });\r
  }\r
\r
  // Prepare the search pattern for case-insensitive matching in Postgres.\r
  let searchPattern = \`%\${searchText.trim()}%\`;\r
\r
  // Function to get all subject tables (databases) from Postgres, excluding the 'users' table.\r
  try {\r
    let tables = dbName ? [dbName] : await getSubjectTables();\r
    let results = [];\r
    const startBigSearch = performance.now();\r
\r
    // Assuming no specific database was requested, we will loop through  ALL available tablesand perform the search.\r
    for (let table of tables) {\r
      let dbQuery = \`SELECT * FROM \${table} WHERE keyword ILIKE $1 OR notes ILIKE $1 OR topic ILIKE $1 ORDER BY id;\`;\r
      let result = await dbSearchAndPerformance(dbQuery, [searchPattern]);\r
      results.push(...result.rows.map((row) => ({ ...row, subject: table }))); \r
    }\r
\r
    if (results.length === 0) {\r
      return res.status(404).json({ message: \`No flashcards found for "\${searchText}"\` });\r
    }\r
\r
    // Log the total time taken for the search across all tables.\r
    const endBigSearch = (performance.now() - startBigSearch).toFixed(2);\r
    console.log(\`Full DB search took \${endBigSearch} ms (\${results.length} matches)\`);\r
\r
    res.status(200).json({\r
      cards: results,\r
      dbTimeMs: endBigSearch,\r
      totalMatches: results.length,\r
    });\r
  } catch (err) {\r
    if (err.code === '42P01') {\r
      return res.status(404).json({ error: 'That table does not exist' });\r
    }\r
    console.error(err);\r
    res.status(500).json({ error: 'Database search failed' });\r
  }\r
});\r
\r
// Retrieving all subject names (table names) from Postgres, excluding the 'users' table.\r
dbRouter.get('/getsubjects', async (req, res) => {\r
  try {\r
    const subjectNames = await getSubjectTables();\r
    res.status(200).json(subjectNames);\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Failed to fetch subjects' });\r
  }\r
});\r
\r
\r
export default dbRouter;`,"server/routes/saveload.js":`import express from 'express';\r
import dbSearchAndPerformance  from '../utils/dbTimer.js';\r
import badName from '../utils/checkName.js';\r
\r
const saveloadRouter = express.Router();\r
\r
saveloadRouter.post('/uploadsubject', async (req, res) => {\r
  let { dbName, cards } = req.body;\r
\r
  // Validating the database name for proper naming conventions.\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Subject names can only use letters, numbers and _' });\r
  }\r
   // Ensuring that the cards array is actually an array, and is not empty.\r
  if (!Array.isArray(cards) || cards.length === 0) {\r
    return res.status(400).json({ error: 'The file had no flashcards in it' });\r
  }\r
\r
  let createQuery = \`CREATE TABLE IF NOT EXISTS \${dbName} (id SERIAL PRIMARY KEY, keyword TEXT NOT NULL, notes TEXT NOT NULL, topic TEXT, level TEXT);\`;\r
  let alterQuery = \`ALTER TABLE \${dbName} ADD COLUMN IF NOT EXISTS topic TEXT, ADD COLUMN IF NOT EXISTS level TEXT;\`;\r
  let insertQuery = \`INSERT INTO \${dbName} (keyword, notes, topic, level) VALUES ($1, $2, $3, $4);\`;\r
\r
  try {\r
  await dbSearchAndPerformance(createQuery, []);\r
  await dbSearchAndPerformance(alterQuery, []);\r
\r
  let added = 0;\r
  for (const card of cards) {\r
    let keyword = card.keyword || card.question;\r
    let notes = card.notes || card.answer;\r
    if (keyword && notes) {\r
      await dbSearchAndPerformance(insertQuery, [keyword, notes, card.topic || null, card.level || null]);\r
      added = added + 1;\r
    }\r
  }\r
\r
    res.status(201).json({ message: \`Added \${added} flashcards to \${dbName}\` });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Upload failed' });\r
  }\r
});\r
\r
\r
\r
export default saveloadRouter;\r
\r
`,"server/utils/dbTimer.js":`import pool from '../db.js'; // Import the database connection pool\r
\r
export  default async function dbSearchAndPerformance(dbQuery, params = []) {\r
  const start = performance.now();\r
\r
  const result = await pool.query(dbQuery, params);\r
\r
  const duration = (performance.now() - start).toFixed(2);\r
  console.log(\`DB query took \${duration} ms\`);\r
\r
  return result;\r
}`,"server/utils/checkName.js":`// Returns true when a table name is unsafe or is the protected users table.\r
export default function badName(dbName) {\r
  return !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(dbName || '') || dbName.toLowerCase() === 'users';\r
}`,"server/utils/requireLogin.js":`// Middleware to ensure that a user is logged in before accessing certain routes. \r
// If the user is not logged in, it will return a 401 Unauthorized error.\r
\r
export default function requireLogin(req, res, next) {\r
  if (!req.session.userId) {\r
    return res.status(401).json({ error: 'Please log in' });\r
  }\r
  next();\r
}`,"server/utils/protectTables.js":`const PROTECTED_TABLES = [\r
  'users', \r
];\r
\r
export default function protectTables(req, res, next) {\r
  const dbName = (req.body.dbName || '').toLowerCase();\r
  if (PROTECTED_TABLES.includes(dbName) && !req.session.isAdmin) {\r
    return res.status(403).json({ error: \`\${dbName} is protected and can't be changed\` });\r
  }\r
  next();\r
}`,"server/db.js":`\r
import dotenv from 'dotenv';\r
import { Pool } from 'pg';\r
\r
\r
dotenv.config({ path: './stuff.env' }); // Load environment variables from stuff.env\r
\r
\r
// const { Pool } = require('pg');\r
// require('dotenv').config({ path: './stuff.env' }); // Load environment variables from stuff.env\r
\r
// Connecting to local Postgres server; using enviroment variables for security.\r
const pool = new Pool({\r
  user: process.env.DB_USER,        \r
  host: process.env.DB_HOST,\r
  database: process.env.DB_NAME,\r
  password: process.env.DB_PASSWORD,\r
  port: process.env.DB_PORT,              \r
});\r
\r
export default pool;`,"server/hashPasswords.js":`import bcrypt from 'bcrypt';\r
import pool from './db.js';\r
\r
const result = await pool.query('SELECT id, pass_word FROM users');\r
\r
for (let user of result.rows) {\r
  if (user.pass_word.startsWith('$2')) continue; // already hashed\r
  const hash = await bcrypt.hash(user.pass_word, 12);\r
  await pool.query('UPDATE users SET pass_word = $1 WHERE id = $2', [hash, user.id]);\r
  console.log(\`Hashed user \${user.id}\`);\r
}\r
\r
await pool.end();`,"server/package.json":`{
  "name": "server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \\"Error: no test specified\\" && exit 1",
    "start": "node server.js"
  },
  "keywords": [],
  "type": "module",
  "dependencies": {
    "bcrypt": "^6.0.0",
    "cors": "^2.8.6",
    "dotenv": "^18.0.10",
    "express": "^5.3.0",
    "express-session": "^1.19.0",
    "pg": "^8.23.1"
  },
  "author": "",
  "license": "ISC",
  "allowScripts": {
    "bcrypt@6.0.0": true
  }
}
`,"server/server.js":`import express from 'express';\r
import cors from 'cors';\r
import userRouter from './routes/users.js';\r
import dbRouter from './routes/databases.js';\r
import saveloadRouter from './routes/saveload.js';\r
import session from 'express-session';\r
import requireLogin from './utils/requireLogin.js';\r
import 'dotenv/config'\r
\r
const hoursAllowed = 8; // Number of hours a session is valid for\r
\r
const app = express();\r
\r
// Currently set to expire after 8 hours. Adjust as needed.\r
app.use(session({\r
  secret: process.env.SESSION_SECRET,\r
  resave: false,\r
  saveUninitialized: false,\r
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * hoursAllowed }, \r
}));\r
\r
app.use(cors()); // Allows the React app (e.g., port 3000/5173) to call this API\r
app.use(express.json({ limit: '10mb' }));\r
\r
app.use('/api/users', userRouter); // Use the userRouter for all routes starting with /api/users\r
\r
// The following two lines are protected by the requireLogin middleware.\r
// This will prevent unauthorized access from without the server.\r
app.use('/api/databases', requireLogin, dbRouter); // Use the dbRouter for all routes starting with /api/databases\r
app.use('/api/saveload', requireLogin, saveloadRouter); // Use the saveloadRouter for all routes starting with /api/saveload\r
\r
app.listen(5000, () => {\r
  console.log('Backend running on http://localhost:5000');\r
});`,"src/App.css":`/* =========================================================
   App.css - component styles for the flashcard study app
   (imported by App.jsx; colors come from index.css variables)
   ========================================================= */

/* ---------- Header and tab menu ---------- */
header {
  padding: 20px 0 0;
  text-align: center;
}

header h2 {
  margin: 0 0 16px;
  font-size: 26px;
  letter-spacing: -0.3px;
}

header menu {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 0;
  padding: 6px;
  list-style: none;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  box-shadow: var(--shadow);
}

.tab-button {
  background: transparent;
  color: var(--text);
  padding: 8px 18px;
  border-radius: 999px;
  box-shadow: none;
}

.tab-button:hover:not(:disabled) {
  background: var(--accent-soft);
  color: var(--accent);
}

/* Log Out sits first in the menu; tint it gently */
header menu .tab-button:first-child:hover {
  background: var(--discard-soft);
  color: var(--discard);
}

/* ---------- Panels: forms and content blocks ---------- */
form,
#content,
#root > div > div:has(> h2) {
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  padding: 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
}

form,
#content,
#root > div > div:has(> h2) {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Create: the dropdown sits in #content, so flatten the form inside it */
#content > form {
  padding: 0;
  border: none;
  box-shadow: none;
  background: transparent;
}

/* Save/Load: flatten the download form inside its panel */
#root > div > div:has(> h2) > form {
  padding: 16px 0 0;
  border: none;
  box-shadow: none;
  background: transparent;
}

#root > div > div:has(> h2) > h2:not(:first-child) {
  margin-top: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

/* ---------- Inputs and selects ---------- */
input[type="text"],
input[type="password"],
select {
  width: 100%;
  padding: 11px 14px;
  font: inherit;
  color: var(--text-h);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 10px;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
}

input::placeholder {
  color: var(--text);
  opacity: 0.7;
}

input[type="text"]:focus,
input[type="password"]:focus,
select:focus {
  outline: none;
  background: var(--surface);
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

select {
  cursor: pointer;
}

#flashcard-subject {
  width: 100%;
}

/* File picker on the Save/Load page */
input[type="file"] {
  display: block;
  width: 100%;
  margin-top: 12px;
  padding: 20px 14px;
  font: inherit;
  color: var(--text);
  background: var(--surface-2);
  border: 2px dashed var(--border);
  border-radius: 14px;
  cursor: pointer;
}

input[type="file"]:hover {
  border-color: var(--accent);
}

input[type="file"]::file-selector-button {
  margin-right: 12px;
  padding: 8px 14px;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

/* ---------- Buttons ---------- */
button {
  padding: 10px 20px;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
}

button:hover:not(:disabled) {
  background: var(--accent-hover);
}

button:active:not(:disabled) {
  transform: translateY(1px);
}

button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Register button: secondary outline style */
.study-button {
  color: var(--accent);
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--accent);
}

.study-button:hover:not(:disabled) {
  color: var(--accent);
  background: var(--accent-soft);
}

/* Login / Register side by side */
form:has(> .study-button) {
  flex-direction: row;
  flex-wrap: wrap;
}

form:has(> .study-button) input {
  flex: 1 1 100%;
}

form:has(> .study-button) button {
  flex: 1 1 0;
}

/* Search results toolbar: "Select all" / "Add N to study session" */
#root > div > div:has(> button) {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding: 12px;
}

#root > div > div:has(> button) > button:first-child {
  color: var(--accent);
  background: var(--accent-soft);
}

/* ---------- Search results list ---------- */
#root ul {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
  text-align: left;
}

#root ul li {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow);
  transition: border-color 0.15s, transform 0.15s;
}

#root ul li:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

#root ul li label {
  position: relative;
  display: block;
  padding: 14px 16px 14px 44px;
  cursor: pointer;
  line-height: 1.45;
}

#root ul li input[type="checkbox"] {
  position: absolute;
  left: 16px;
  top: 17px;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

/* Highlight checked cards */
#root ul li:has(input:checked) {
  border-color: var(--accent);
  background: var(--accent-soft);
}

#root ul li strong {
  color: var(--text-h);
  font-weight: 600;
}

/* ---------- The study flashcard ----------
   NOTE: react-draggable sets "transform" on .study-card, so this rule
   must NOT use transform or a transform transition. */
.study-card {
  position: relative;
  width: min(420px, 100%);
  min-height: 280px;
  margin: 24px auto 8px;
  padding: 56px 28px 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 22px;
  box-shadow: var(--shadow-card);
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-y;
  overflow: hidden;
}

.study-card:active {
  cursor: grabbing;
}

/* Colored bar across the top of the card */
.study-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 8px;
  background: linear-gradient(90deg, var(--accent), #9b8cf5);
}

/* Subject name as a small pill */
.study-card .title {
  position: absolute;
  top: 22px;
  left: 0;
  right: 0;
  width: fit-content;
  margin: 0 auto;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 999px;
}

.study-card .data {
  font-size: 24px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--text-h);
  overflow-wrap: anywhere;
}

/* "Keep" / "Discard" label shown while dragging */
.study-card .hint {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.study-card .hint:empty {
  display: none;
}

/* Swipe directions for users: left = Keep (green), right = Discard (red).
   These use the optional hint classes from StudyCard.jsx. */
.study-card .hint.keep {
  color: var(--keep);
}

.study-card .hint.discard {
  color: var(--discard);
}

.study-card:has(.hint.keep) {
  border-color: var(--keep);
  background: linear-gradient(var(--keep-soft), var(--surface) 45%);
}

.study-card:has(.hint.discard) {
  border-color: var(--discard);
  background: linear-gradient(var(--discard-soft), var(--surface) 45%);
}

/* Static reminder under the card (only if the optional markup is added) */
.swipe-help {
  margin-top: 12px;
  font-size: 14px;
  color: var(--text);
}

.swipe-help .keep {
  color: var(--keep);
  font-weight: 600;
}

.swipe-help .discard {
  color: var(--discard);
  font-weight: 600;
}

/* ---------- Mobile ---------- */
@media (max-width: 600px) {
  header h2 {
    font-size: 22px;
  }

  header menu {
    border-radius: 18px;
  }

  .tab-button {
    padding: 8px 12px;
  }

  /* Currently open tab */
  .tab-button.selected,
  .tab-button.selected:hover:not(:disabled) {
    background: var(--accent);
    color: #fff;
  }
  
  form,
  #content,
  #root > div > div:has(> h2) {
    padding: 18px;
  }

  .study-card {
    min-height: 240px;
    padding: 56px 20px 44px;
  }

  .study-card .data {
    font-size: 20px;
  }
}
`,"src/App.jsx":`import { useState } from 'react';

import Header from './components/Header';
import Body from './components/Body';

import './App.css';


function App() {
  // usually React states are held in de-structured array pairs
  // but for combining them into a single object allows for passing them as a single prop to child components.
  const selectedTab = useState('LogIn');
  const loginState = useState(false);

  // Function to handle tab selection from the Header component.
  // It will receive the selected tab from the Header component, pass it back to App (parent).
  // This will in turn be passed to the Body component to determine what to render.
  const handleTabSelect = (headerSelector) => {
    selectedTab[1](headerSelector);
  };

  // Render the Header and Body components;
  // passing the handleTabSelect function to the Header component to use the Header's state as a means to modify body composition.
  return (
    <>
      <Header parentValueChange={ handleTabSelect } parentLoginState={ loginState } currentTab={ selectedTab[0] }/>
      <Body view={selectedTab} parentLoginState={ loginState } />
    </>
  )
}

export default App
`,"src/index.css":`/* =========================================================
   index.css - global theme, typography and page layout
   (imported by main.jsx)
   ========================================================= */

/* ---------- Theme colors (light) ---------- */
:root {
  --bg: #f4f6fb;
  --bg-glow: #e6ebff;
  --surface: #ffffff;
  --surface-2: #f7f8fc;
  --text: #4b5263;
  --text-h: #1d2233;
  --border: #e1e5ef;
  --accent: #5b5bd6;
  --accent-hover: #4a4ac0;
  --accent-soft: #ececff;
  --keep: #1f9d62;
  --keep-soft: #e3f6ec;
  --discard: #d9485f;
  --discard-soft: #fdeaf0;
  --shadow: 0 1px 2px rgba(29, 34, 51, 0.06), 0 12px 28px -12px rgba(29, 34, 51, 0.22);
  --shadow-card: 0 2px 4px rgba(29, 34, 51, 0.06), 0 24px 48px -20px rgba(29, 34, 51, 0.35);

  --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --heading: var(--sans);

  font: 16px/1.5 var(--sans);
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ---------- Theme colors (dark) ---------- */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #12141c;
    --bg-glow: #1d2140;
    --surface: #1b1e2a;
    --surface-2: #222636;
    --text: #a9b0c3;
    --text-h: #eef0f7;
    --border: #2d3245;
    --accent: #8b8bf0;
    --accent-hover: #a0a0f5;
    --accent-soft: #262a4a;
    --keep: #4cc98a;
    --keep-soft: #173326;
    --discard: #f27a8c;
    --discard-soft: #3b1d26;
    --shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 28px -12px rgba(0, 0, 0, 0.6);
    --shadow-card: 0 2px 4px rgba(0, 0, 0, 0.3), 0 24px 48px -20px rgba(0, 0, 0, 0.7);
  }
}

/* ---------- Base ---------- */
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100svh;
  background:
    radial-gradient(900px 420px at 50% -120px, var(--bg-glow), transparent 70%),
    var(--bg);
}

#root {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  min-height: 100svh;
  padding: 0 20px 48px;
  display: flex;
  flex-direction: column;
}

/* ---------- Typography ---------- */
h1,
h2 {
  font-family: var(--heading);
  font-weight: 600;
  color: var(--text-h);
}

h1 {
  font-size: 32px;
  letter-spacing: -0.5px;
  margin: 24px 0;
}

h2 {
  font-size: 22px;
  line-height: 1.25;
  margin: 0 0 8px;
}

p {
  margin: 0;
}

code {
  font-family: ui-monospace, Consolas, monospace;
  font-size: 0.9em;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--surface-2);
  color: var(--text-h);
}

/* ---------- Page content area (Body's wrapper div) ---------- */
#root > div {
  width: 100%;
  max-width: 720px;
  margin: 24px auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}

#root > div > *:not(.study-card) {
  width: 100%;
}

/* Friendly message boxes: study-session notes, search/upload/download messages */
#root > div > p:not(:empty),
#root > div form + p:not(:empty) {
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--text-h);
}

#root > div p:empty {
  display: none;
}

/* ---------- Mobile ---------- */
@media (max-width: 600px) {
  #root {
    padding: 0 12px 32px;
  }

  #root > div {
    margin-top: 16px;
  }

  h1 {
    font-size: 26px;
  }

  h2 {
    font-size: 19px;
  }
}
`,"src/main.jsx":`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`,"src/components/Body.jsx":`import { useState, useEffect } from 'react';\r
\r
import Create from './Create';\r
import Login from './Login';\r
import Search from './Search';\r
import SaveLoad from './SaveLoad';\r
import StudyCardBody from './StudyCardBody';\r
\r
\r
\r
//Body imports the appropriate component based on the view prop passed to it.\r
export default function Body({ view, parentLoginState }) {\r
  // console.log(\`Body component received login state: \${parentLoginState[0]}, view: \${view[0]}\`);\r
  \r
  //temporary login state to be passed to the Login component. This will be replaced with a more robust login system in the future.\r
  const isLoggedIn = parentLoginState[0];\r
  const currentView = view[0];\r
\r
  const studySession = useState([]);\r
\r
\r
  // This function will render the appropriate component based on the current view and login state.\r
  function renderContent(view, parentLoginState) {\r
\r
    // If the user is not logged in, or if the current view is the login view, render the Login component.\r
    if (currentView === 'LogIn' || !isLoggedIn ) {\r
      return (<Login LoginState={parentLoginState} view={view} />);\r
    } else if (currentView === 'Create') {\r
      return (<Create />);\r
    } else if (currentView === 'Save') {\r
      return (<SaveLoad />);\r
    } else if (currentView === 'Search') {  \r
      return (<Search studySession={studySession}/>);\r
    } else if( currentView === 'Study') {\r
      return( <StudyCardBody studySession={studySession}/>);\r
    } else {\r
      return (<h1>Invalid view</h1>);}\r
  } \r
\r
\r
  return (\r
    <div>\r
      {renderContent(view, parentLoginState)}\r
    </div>\r
  )\r
}`,"src/components/Create.jsx":`import {useState, useEffect } from 'react'\r
\r
import CreateFields from './CreateFields'\r
import SubjectDropdown, { loadSubjects } from './SubjectDropdown.jsx'\r
\r
//To-DO: Add a catch statement for situations when no subject is selected but a card is submitted to the server.\r
\r
\r
\r
\r
\r
export default function Create(){\r
\r
\r
\r
  //State to ensure that page gets updated once a subject is picked\r
  const SelectedSubject = useState('');\r
  const [newSubject, setNewSubject] = useState('');\r
  const [subjects, setSubjects] = useState([]);\r
\r
  useEffect(() => {\r
    loadSubjects(setSubjects);\r
  }, []);\r
\r
  function handleSubjectChange(event) {\r
    SelectedSubject[1](event.target.value);\r
    \r
  }\r
  let subject = SelectedSubject[0] === '__new__' ? newSubject.trim() : SelectedSubject[0];\r
\r
\r
  return (\r
  <div id="content">\r
    <div id="flashcard-subject">\r
      <SubjectDropdown \r
        SelectedSubject={SelectedSubject} \r
        subjectArray={subjects} \r
        handleSubjectChange={handleSubjectChange}\r
        additionalOptions={[\r
          { value: '', label: 'Choose a subject', disabled: true, hidden: true, top: true },\r
          { value: '__new__', label: '+ New Subject' },\r
        ]} />\r
      {SelectedSubject[0] === '__new__' && (\r
        <input\r
          type="text"\r
          placeholder="New subject name"\r
          value={newSubject}\r
          onChange={(e) => setNewSubject(e.target.value)}\r
        />\r
      )}\r
    </div>\r
    <CreateFields thisSelectedSubject={subject} />\r
  </div>\r
)\r
}`,"src/components/Header.jsx":`//Header will be the top bar of the app, containing the title and the tab buttons for navigation\r
import { useState } from 'react';\r
import TabButton from './TabButton';\r
\r
\r
\r
\r
async function handleLogoutRequest(headerLoginState, parentValueChange){\r
  const res = await fetch('/api/users/logout', { method: 'POST' });\r
  const result = await res.json();\r
  if (res.ok) {\r
    console.log('Logout successful');\r
    headerLoginState[1](false);\r
    parentValueChange('LogIn');\r
  } else {\r
    console.error('Logout failed:', result.error);\r
  }\r
}\r
\r
// Function to handle logout button click.\r
function handleLogout(headerLoginState, parentValueChange) {\r
  console.log('Logging out...');\r
  handleLogoutRequest(headerLoginState, parentValueChange);\r
}\r
\r
\r
//Displaying menu only if logged in.\r
function DisplayHeader(headerLoginState, parentValueChange, currentTab) {\r
  console.log(currentTab);\r
\r
  if (headerLoginState[0]) {\r
    return (\r
      <>\r
        <h2>Welcome to the Study App</h2>\r
        <menu>\r
          <TabButton \r
            isSelected= {currentTab === 'LogOut'} \r
            className="tab-button" \r
            onClick={() => handleLogout(headerLoginState, parentValueChange)}> \r
              Log Out \r
            </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Create'} \r
            className="tab-button" \r
            onClick={() => parentValueChange('Create') }> \r
              Create \r
          </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Save'} \r
            className="tab-button" \r
            onClick={() => parentValueChange('Save') }> \r
              Save/Load \r
          </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Search'} \r
            className="tab-button" \r
            onClick={() => parentValueChange('Search') }> \r
              Search \r
          </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Study'} \r
            className="tab-button"  \r
            onClick={() => parentValueChange('Study') }> \r
              Study \r
          </TabButton>\r
          {/* <TabButton className="tab-button" label="Log Out" onClick={() => handleLogout(headerLoginState, parentValueChange)} />\r
          <TabButton className="tab-button" label="Create" onClick={() => {selectedTab[1]('Create'); parentValueChange('Create')} } />\r
          <TabButton className="tab-button" label="Save/Load" onClick={() => {selectedTab[1]('Save/Load'); parentValueChange('Save/Load')} } />\r
          <TabButton className="tab-button" label="Search" onClick={() => {selectedTab[1]('Search'); parentValueChange('Search')} } />\r
          <TabButton className="tab-button" label="Study" onClick={() => {selectedTab[1]('Study'); parentValueChange('Study')} } /> */}\r
        </menu>\r
      </>\r
    )\r
  } else {\r
    return (\r
      <>\r
        <h2>Welcome to the Study App</h2>\r
      </>\r
    )\r
  }\r
}\r
\r
\r
\r
\r
\r
export default function Header({ parentValueChange, parentLoginState, currentTab }) {\r
  // const [headerLoginState, setHeaderLoginState] = useState([parentLoginState[0]]);\r
  const headerLoginState = parentLoginState; \r
\r
  return(\r
    <header>\r
      {DisplayHeader(headerLoginState, parentValueChange, currentTab)}\r
    </header>\r
  )\r
}`,"src/components/Search.jsx":`import { useState, useEffect } from "react";\r
import SubjectDropdown, { loadSubjects } from './SubjectDropdown.jsx'\r
\r
// Function to search flashcards in the database based on the selected subject and search text.\r
async function searchFlashcards(dbName, searchText) {\r
  const response = await fetch('/api/databases/searchflashcards', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ dbName, searchText }),\r
  });\r
  const data = await response.json();\r
  // console.log(response.status, data);\r
\r
  // Handle different response statuses and return appropriate data or error messages.\r
  if (response.status === 404) {\r
    return { cards: [], message: data.message || data.error };\r
  }\r
  if (!response.ok) {\r
    throw new Error(data.error);\r
  }\r
  return { cards: data.cards, message: '' };\r
}\r
\r
// Function to generate a unique key for each card based on its subject and ID.\r
function cardKey(card) {\r
  return \`\${card.subject}-\${card.id}\`;\r
}\r
\r
// Component to display the list of found cards with checkboxes for selection.\r
function FoundCardsList({ cards, checkedKeys, toggleCard }) {\r
  if (cards.length === 0) {\r
    return null;\r
  }\r
  return (\r
    <ul>\r
      {cards.map((card) => (\r
        <li key={\`\${card.subject}-\${card.id}\`}>\r
          <label>\r
            <input\r
              type="checkbox"\r
              checked={checkedKeys.includes(cardKey(card))}\r
              onChange={() => toggleCard(card)}\r
            />\r
            <strong>Subject:</strong> {card.subject} <br />\r
            <strong>Topic:</strong> {card.topic} ({card.level}) <br />\r
            <strong>Keyword:</strong> {card.keyword} <br />\r
            <strong>Notes:</strong> {card.notes}\r
          </label>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
\r
export default function Search({ studySession }) {\r
  const [subjects, setSubjects] = useState([]);\r
  const SelectedSubject = useState('');\r
  const [findMe, setFindMe] = useState("");\r
  const [foundCards, setFoundCards] = useState([]);\r
  const [searchMessage, setSearchMessage] = useState('');\r
  const [checkedKeys, setCheckedKeys] = useState([]);\r
\r
  useEffect(() => {\r
    loadSubjects(setSubjects);\r
  }, []);\r
\r
  function handleSubjectChange(event) {\r
    SelectedSubject[1](event.target.value);\r
  }\r
\r
  async function handleSearch(event) {\r
    event.preventDefault();\r
\r
    let subject = SelectedSubject[0];\r
    try {\r
      const { cards, message } = await searchFlashcards(subject, findMe);\r
      setFoundCards(cards.map((card) => ({ ...card, subject: card.subject || subject })));\r
      setSearchMessage(message);\r
    } catch (err) {\r
      setFoundCards([]);\r
      setSearchMessage(err.message);\r
    }\r
    setCheckedKeys([]);\r
  }\r
\r
  function toggleCard(card) {\r
    let key = cardKey(card);\r
    if (checkedKeys.includes(key)) {\r
      setCheckedKeys(checkedKeys.filter((k) => k !== key));\r
    } else {\r
      setCheckedKeys([...checkedKeys, key]);\r
    }\r
  }\r
\r
  function selectAll() {\r
    setCheckedKeys(foundCards.map((card) => cardKey(card)));\r
  }\r
\r
  function addToStudySession() {\r
    let session = studySession[0];\r
    let setSession = studySession[1];\r
\r
    let picked = foundCards\r
      .filter((card) => checkedKeys.includes(cardKey(card)))\r
      .map((card) => ({ subject: card.subject, id: card.id }));\r
\r
    let newOnes = picked.filter((p) =>\r
      !session.some((s) => s.subject === p.subject && s.id === p.id)\r
    );\r
\r
    setSession([...session, ...newOnes]);\r
    setSearchMessage(\`Added \${newOnes.length} cards. Study session now has \${session.length + newOnes.length}.\`);\r
    setCheckedKeys([]);\r
  }\r
\r
\r
  return (\r
    // The Search component allows the user to select a subject, enter a search term, and search for flashcards in the database. \r
    // It then displays the results and allows the user to select cards to add to their study session.\r
    <>\r
      <form onSubmit={handleSearch}>\r
        <SubjectDropdown\r
          SelectedSubject={SelectedSubject}\r
          subjectArray={subjects}\r
          handleSubjectChange={handleSubjectChange}\r
          additionalOptions={[{ value: '', label: 'All subjects', top: true }]}\r
        />\r
        <input\r
          type="text"\r
          placeholder="Search for..."\r
          value={findMe}\r
          onChange={(e) => setFindMe(e.target.value)}\r
        />\r
        <button type="submit">Search</button>\r
      </form>\r
\r
      <p>{searchMessage}</p>\r
\r
      {/* If there are found cards, display the "Select all" and "Add to study session" buttons. \r
          If any cards have been selected, display the "Deselect all" button instead of "Select all".\r
      */}\r
      {foundCards.length > 0 && (\r
        <div>\r
          {checkedKeys.length > 0\r
            ? <button type="button" onClick={() => setCheckedKeys([])}>Deselect all</button>\r
            : <button type="button" onClick={selectAll}>Select all</button>\r
          }\r
          <button type="button" onClick={addToStudySession} disabled={checkedKeys.length === 0}>\r
            Add {checkedKeys.length} to study session\r
          </button>\r
        </div>\r
      )}\r
\r
      <FoundCardsList cards={foundCards} checkedKeys={checkedKeys} toggleCard={toggleCard} />\r
    </>\r
  );\r
}`,"src/components/StudyCard.jsx":`//StudyCard will be the component that displays the question and answer for each study card.\r
// It will be draggable to left (keep) or right (discard), and will flip to show the answer when clicked.\r
\r
import { useState, useRef } from 'react';\r
import Draggable from 'react-draggable';\r
\r
\r
export default function StudyCard(props) {\r
  const [isFlipped, setIsFlipped] = useState(false);\r
  const [position, setPosition] = useState({ x: 0, y: 0 });\r
  const cardRef = useRef(null);\r
\r
  // Constants for swipe and click distances to determine user actions.\r
  // TO-DO: Change SWIPE_DISTANCE based on screen size\r
  const SWIPE_DISTANCE = 150;\r
  const CLICK_DISTANCE = 5;\r
\r
\r
  let data = (isFlipped ? props.answer : props.question);\r
\r
  // Handle the drag event to update the position of the card. \r
\r
  function handleDrag(event, dragData) {\r
    setPosition({ x: dragData.x, y: 0 });\r
  }\r
\r
  // Handle the stop event to determine if the card was clicked, or ultimately swiped left (keep) or right (discard).\r
  function handleStop(event, dragData) {\r
    if (Math.abs(dragData.x) < CLICK_DISTANCE) {\r
      setIsFlipped(!isFlipped);\r
    } else if (dragData.x < -SWIPE_DISTANCE) {\r
      setIsFlipped(false);\r
      props.onKeep();\r
    } else if (dragData.x > SWIPE_DISTANCE) {\r
      setIsFlipped(false);\r
      props.onDiscard();\r
    }\r
    setPosition({ x: 0, y: 0 });\r
  }\r
\r
\r
  // Left dragging indicates a "keep" action, while right dragging indicates a "discard" action.\r
  let hint = '';\r
  if (position.x < -SWIPE_DISTANCE) hint = 'Keep';\r
  if (position.x > SWIPE_DISTANCE) hint = 'Discard';\r
\r
\r
   return (\r
    <Draggable nodeRef={cardRef} axis="x" position={position} onDrag={handleDrag} onStop={handleStop}>\r
      <div ref={cardRef} className="study-card" onDoubleClick={() => setIsFlipped(!isFlipped)}>\r
        <div className="title">{props.title}</div>\r
        <div className="data">{data}</div>\r
        <div className={\`hint \${hint.toLowerCase()}\`}>{hint}</div>\r
      </div>\r
    </Draggable>\r
  );\r
}`,"src/components/TabButton.jsx":`//Tab Buttons are, well, buttons with some fancy additional React features.\r
\r
export default function TabButton(props){\r
    return(\r
      <button \r
        type="button"\r
        className={\`\${props.className} \${props.isSelected ? 'selected' : ''}\`}\r
        onClick={props.onClick}>\r
        {props.children || props.label}\r
      </button>\r
    )\r
}\r
`,"src/components/CreateFields.jsx":`import { useState } from 'react';\r
\r
\r
async function confirmCardCreate(props){\r
  if (!props.subject || !props.key_phrase || !props.notes) {\r
    return [false, 'Missing required fields'];\r
  }\r
  const res = await fetch('/api/databases/newflashcard', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ dbName: props.subject, keyword: props.key_phrase, notes: props.notes }),\r
  });\r
  const result = await res.json();\r
  return res.ok ? [true, ''] : [false, result.error];\r
}\r
\r
\r
export default function CreateFields({thisSelectedSubject}){\r
  let [keyPhrase, setKeyPhrase] = useState('');\r
  let [notes, setNotes] = useState('');\r
  let thisSubject = thisSelectedSubject\r
\r
\r
  // Function to handle the creation of a new flashcard.\r
  // It will submit the new flashcard data to the server and update the local state accordingly.\r
  async function handleCardCreate(event) {\r
    event.preventDefault();\r
\r
    try {\r
      const [success, error ] = await confirmCardCreate({\r
        subject: thisSubject,\r
        key_phrase: keyPhrase,\r
        notes: notes\r
      });\r
      if (success) {\r
        console.log('Flashcard created successfully');\r
        setKeyPhrase('');\r
        setNotes('');\r
      } else {\r
        console.log(\`Flashcard creation failed: \${error}\`);\r
      }\r
    } catch (err) {\r
      console.error('Error during flashcard creation:', err);\r
    }\r
    \r
  }\r
\r
  return (\r
    <form onSubmit={handleCardCreate}>\r
        <input \r
          type="text" \r
          placeholder="Key Word, Concept, or Phrase" \r
          value={keyPhrase} \r
          onChange={(e) => setKeyPhrase(e.target.value)} \r
        />\r
        <input \r
          type="text" \r
          placeholder="Relative Notes" \r
          value={notes} \r
          onChange={(e) => setNotes(e.target.value)}   \r
        />\r
         <button type="submit">Create Card</button>\r
      </form>\r
  )\r
}`,"src/components/SaveLoad.jsx":`import { useState, useEffect } from 'react';\r
import SubjectDropdown, { loadSubjects } from './SubjectDropdown.jsx'\r
\r
\r
//Parsing a CSV line into an array of values, looking out for quoted values that may contain commas.\r
function parseCsvLine(line) {\r
  let values = [];\r
  let current = '';\r
  let inQuotes = false;\r
\r
  for (const char of line) {\r
    if (char === '"') {\r
      inQuotes = !inQuotes;\r
    } else if (char === ',' && !inQuotes) {\r
      values.push(current.trim());\r
      current = '';\r
    } else {\r
      current = current + char;\r
    }\r
  }\r
  values.push(current.trim());\r
  return values;\r
}\r
\r
// Parsing the file based on its extension. \r
// If it's a .jsonl file, it will parse each line as a JSON object.\r
// If it's a .json file, it will parse the entire file as a JSON object.\r
// If it's a .csv file, it will parse the first line as headers and the rest as values.\r
function parseFile(fileName, text) {\r
  if (fileName.endsWith('.jsonl')) {\r
    let lines = text.split('\\n').filter((line) => line.trim() !== '');\r
    return lines.map((line) => JSON.parse(line));\r
  }\r
\r
  if (fileName.endsWith('.json')) {\r
    return JSON.parse(text);\r
  }\r
\r
  if (fileName.endsWith('.csv')) {\r
    let lines = text.split('\\n').filter((line) => line.trim() !== '');\r
    let headers = parseCsvLine(lines[0]);\r
    return lines.slice(1).map((line) => {\r
      let values = parseCsvLine(line);\r
      let card = {};\r
      headers.forEach((header, i) => {\r
        card[header] = values[i];\r
      });\r
      return card;\r
    });\r
  }\r
\r
  throw new Error('Please choose a .json, .jsonl or .csv file');\r
}\r
\r
// This function will upload a subject to the server. \r
// It will take a file as input, parse it, and send it to the server.\r
async function uploadSubject(file) {\r
  let dbName = file.name.replace(/\\.(jsonl|json|csv)$/, '');\r
  let text = await file.text();\r
  let cards = parseFile(file.name, text);\r
\r
  let groups = {};\r
  for (const card of cards) {\r
    let name = card.subject ? card.subject.toLowerCase().replace(/\\W+/g, '_') : dbName;\r
    (groups[name] ||= []).push(card);\r
  }\r
\r
  let messages = [];\r
  for (const [name, group] of Object.entries(groups)) {\r
    const response = await fetch('/api/saveload/uploadsubject', {\r
      method: 'POST',\r
      headers: { 'Content-Type': 'application/json' },\r
      body: JSON.stringify({ dbName: name, cards: group }),\r
    });\r
    const data = await response.json();\r
    if (!response.ok) throw new Error(data.error);\r
    messages.push(data.message);\r
  }\r
  return messages.join(', ');\r
}\r
\r
function csvValue(value) {\r
  let text = String(value ?? '').replaceAll('"', "'");\r
  return \`"\${text}"\`;\r
}\r
\r
// This function will create a text representation of the cards in the specified format.\r
function makeFileText(cards, format) {\r
  if (format === 'json') {\r
    return JSON.stringify(cards, null, 2);\r
  }\r
\r
  if (format === 'jsonl') {\r
    return cards.map((card) => JSON.stringify(card)).join('\\n');\r
  }\r
\r
  let lines = ['keyword,notes,topic,level'];\r
  for (const card of cards) {\r
    lines.push(\`\${csvValue(card.keyword)},\${csvValue(card.notes)},\${csvValue(card.topic)},\${csvValue(card.level)}\`);\r
  }\r
  return lines.join('\\n');\r
}\r
\r
function saveToComputer(text, fileName) {\r
  const blob = new Blob([text], { type: 'text/plain' });\r
  const url = URL.createObjectURL(blob);\r
  const link = document.createElement('a');\r
  link.href = url;\r
  link.download = fileName;\r
  link.click();\r
  URL.revokeObjectURL(url);\r
}\r
\r
async function downloadSubject(dbName, format) {\r
  const response = await fetch('/api/databases/getflashcards', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ dbName }),\r
  });\r
  const data = await response.json();\r
\r
  if (!response.ok) {\r
    throw new Error(data.error);\r
  }\r
  if (data.length === 0) {\r
    throw new Error(\`\${dbName} has no flashcards to download\`);\r
  }\r
\r
  let cards = data.map((row) => ({ keyword: row.keyword, notes: row.notes, topic: row.topic, level: row.level }));\r
  saveToComputer(makeFileText(cards, format), \`\${dbName}.\${format}\`);\r
  return \`Downloaded \${cards.length} flashcards as \${dbName}.\${format}\`;\r
}\r
\r
export default function SaveLoad() {\r
  const [uploadMessage, setUploadMessage] = useState('');\r
  const [downloadName, setDownloadName] = useState('');\r
  const [downloadFormat, setDownloadFormat] = useState('');\r
  const [downloadMessage, setDownloadMessage] = useState('');\r
  const [subjects, setSubjects] = useState([]);\r
\r
  useEffect(() => {\r
    loadSubjects(setSubjects);\r
  }, []);\r
\r
  // Handle the file input change event.\r
  // If no file is uploaded, or somehow the file is invalid, it will set an error message.\r
  // Else it will attempt to upload the subject, and set the message to the result of the upload.\r
  async function handleFileChosen(event) {\r
    const file = event.target.files[0];\r
    if (!file) {\r
      setUploadMessage('No file uploaded');\r
    } else {\r
      setUploadMessage(\`Uploading \${file.name}...\`);\r
      try {\r
        setUploadMessage(await uploadSubject(file));\r
        loadSubjects(setSubjects);\r
      } catch (err) {\r
        setUploadMessage(err.message);\r
      }\r
      event.target.value = '';\r
    }\r
    \r
  }\r
\r
  // Handle the download form submission event.\r
  // It will attempt to download the subject from the server, and set the message to the result of the download.\r
  async function handleDownload(event) {\r
    event.preventDefault();\r
    setDownloadMessage('Downloading...');\r
    try {\r
      setDownloadMessage(await downloadSubject(downloadName.trim(), downloadFormat));\r
    } catch (err) {\r
      setDownloadMessage(err.message);\r
    }\r
  }\r
\r
  return(\r
    <div>\r
      <h2>Drop a subject here to upload</h2>\r
      <input type="file" accept=".json,.jsonl,.csv" onChange={handleFileChosen} />\r
      <p>{uploadMessage}</p>\r
\r
      <h2>Download a subject</h2>\r
      <form onSubmit={handleDownload}>\r
        <SubjectDropdown \r
          SelectedSubject={[downloadName, setDownloadName]}\r
          subjectArray={subjects} \r
          handleSubjectChange={(e) => {setDownloadName(e.target.value)}} \r
          additionalOptions={[{ value: '', label: 'Choose a subject', disabled: true, hidden: true, top: true }]}\r
        />\r
        <select value={downloadFormat} onChange={(e) => setDownloadFormat(e.target.value)}>\r
          <option value="" disabled hidden>Choose a file type</option>\r
          <option value="csv">.csv</option>\r
          <option value="json">.json</option>\r
          <option value="jsonl">.jsonl</option>\r
        </select>\r
        <button type="submit" disabled={downloadName.trim() === '' || downloadFormat === ''}>\r
          Download\r
        </button>\r
      </form>\r
      <p>{downloadMessage}</p>\r
    </div>\r
  )\r
}`,"src/components/Login.jsx":`import { useState } from 'react';\r
import TabButton from './TabButton.jsx';\r
\r
\r
// This function will send a POST request to the backend with the username and password provided by the user.\r
// Currently the password comparison is plaintext, which is a security risk. \r
// In a production environment, we should hash passwords and compare those.\r
async function confirmLogin(props){\r
  // console.log("ConfirmLogin props: ", props.user_name, props.pass_word);\r
  let user_name = props.user_name;\r
  let pass_word = props.pass_word;\r
  // console.log("ConfirmLogin props: ", user_name, pass_word);\r
  let success = false;\r
  let failureReason = '';\r
\r
  const res = await fetch('/api/users/login', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ user_name, pass_word }),\r
  });\r
  const result = await res.json();\r
  if (res.ok) {\r
    success = true;\r
    failureReason = '';\r
  } else {\r
    success = false;\r
    failureReason = result.error || 'Unknown error';\r
  }\r
  return [success, failureReason];\r
}\r
\r
// This function will send a POST request to the backend with the username and password provided by the user.\r
// If the username is already in use, it will return an error message to the client. \r
// Otherwise, it will add the new user to the database.\r
async function confirmRegister(props){\r
  // console.log("ConfirmRegister props: ", props.username, props.password);\r
  let username = props.username;\r
  let password = props.password;\r
  let success = false;\r
  let failureReason = '';\r
\r
  try {\r
    const res = await fetch('/api/users/register', {\r
      method: 'POST',\r
      headers: { 'Content-Type': 'application/json' },\r
      body: JSON.stringify({ username, password }),\r
    });\r
    const result = await res.json();\r
    if (res.ok) {\r
      success = true;\r
      failureReason = '';\r
    } else {\r
      success = false;\r
      failureReason = result.error || 'Unknown error';\r
    }\r
  } catch (err) {\r
      console.error('Error during registration:', err);\r
    }\r
  return [success, failureReason];\r
}\r
\r
\r
\r
\r
export default function Login( { LoginState, view }) {\r
\r
  //setting username and password state to be used in the login function.\r
  let [username, setUsername] = useState('');\r
  let [password, setPassword] = useState('');\r
\r
\r
  // Function to handle login button click. \r
  // Calls an async function that communicates with the server.\r
  async function handleLogin(event) {\r
    event.preventDefault();\r
    try {\r
      const [success, failureReason] = await confirmLogin({\r
          user_name: username,\r
          pass_word: password\r
        });\r
\r
        if (success) {\r
          console.log('Login successful');\r
          view[1]('Create');\r
        } else {\r
          console.log(\`Login failed: \${failureReason}\`);\r
        }\r
        LoginState[1](success);\r
    } catch (err) {\r
      console.error('Error during login:', err);\r
      LoginState[1](false);\r
    }\r
  }\r
\r
\r
  // Function to handle register button click. \r
  // Calls an async function that communicates with the server.\r
  async function handleRegister() {\r
    try{\r
      const [success, failureReason] = await confirmRegister({\r
      username: username,\r
      password: password\r
      });\r
\r
      if (success) {\r
        console.log('Register successful');\r
        view[1]('Create');\r
      } else {\r
        console.log(\`Register failed: \${failureReason}\`);\r
      }\r
      LoginState[1](success);\r
    } catch (err) {\r
      console.error('Error during registration:', err);\r
      LoginState[1](false);\r
    }\r
  }\r
\r
\r
  /*\r
    ***********************************UPDATED***********************************\r
    Changed the password input type to "password" to hide the characters being typed.\r
    *****************************************************************************\r
    */\r
  return (\r
\r
      <form onSubmit={handleLogin}>\r
        <input \r
          type="text" \r
          placeholder="Username" \r
          value={username} \r
          onChange={(e) => setUsername(e.target.value)} \r
        />\r
        <input \r
          type="password" \r
          placeholder="Password" \r
          value={password} \r
          onChange={(e) => setPassword(e.target.value)}   \r
        />\r
         <button type="submit">Log in</button>\r
        <TabButton className="study-button" label="Register" type="button" onClick={() => handleRegister()} />\r
      </form>\r
  )\r
}`,"src/components/StudyCardBody.jsx":`import { useState, useEffect } from 'react';\r
\r
import StudyCard from './StudyCard';\r
\r
// Load the cards for the study session from the server.\r
async function loadSessionCards(session) {\r
  let subjects = [...new Set(session.map((item) => item.subject))];\r
  let allCards = [];\r
\r
  // For each subject in the study session, fetch the flashcards from the server and filter them based on the IDs in the session.\r
  for (const subject of subjects) {\r
    const response = await fetch('/api/databases/getflashcards', {\r
      method: 'POST',\r
      headers: { 'Content-Type': 'application/json' },\r
      body: JSON.stringify({ dbName: subject }),\r
    });\r
    const rows = await response.json();\r
    let wantedIds = session.filter((item) => item.subject === subject).map((item) => item.id);\r
    let wanted = rows.filter((row) => wantedIds.includes(row.id));\r
    allCards.push(...wanted.map((row) => ({ ...row, subject: subject })));\r
  }\r
\r
  return allCards;\r
}\r
\r
// The parent component for the study cards (StudyCard.jsx). \r
// It manages the state of the study session and renders the StudyCard component for the active card in the pile.\r
export default function StudyCardBody({ studySession }) {\r
  const [pile, setPile] = useState([]);\r
  const [isLoading, setIsLoading] = useState(true);\r
\r
  useEffect(() => {\r
    async function loadPile() {\r
      try {\r
        const cards = await loadSessionCards(studySession[0]);\r
        setPile(cards);\r
      } catch (err) {\r
        console.error('Error loading study cards:', err);\r
      }\r
      setIsLoading(false);\r
    }\r
\r
    loadPile();\r
  }, []);\r
\r
  // When the user keeps a card, move it to the end of the pile.\r
  function keepCard() {\r
    setPile([...pile.slice(1), pile[0]]);\r
  }\r
\r
  // When the user discards a card, remove it from the pile.\r
  function discardCard() {\r
    setPile(pile.slice(1));\r
  }\r
\r
  //Housekeeping messages below.\r
  if (studySession[0].length === 0) {\r
    return <p>Your study session is empty. Add some cards from Search first.</p>;\r
  }\r
\r
  if (isLoading) {\r
    return <p>Loading cards...</p>;\r
  }\r
\r
  if (pile.length === 0) {\r
    return <p>All done! The study pile is empty.</p>;\r
  }\r
\r
  let current = pile[0];\r
\r
  // Render the StudyCard component for the active card in the pile.\r
  return (\r
    <StudyCard\r
      key={\`\${current.subject}-\${current.id}\`}\r
      title={current.topic ? \`\${current.subject}: \${current.topic}\` : current.subject}\r
      question={current.keyword}\r
      answer={current.notes}\r
      onKeep={keepCard}\r
      onDiscard={discardCard}\r
    />\r
  );\r
}`,"src/components/SubjectDropdown.jsx":`import { useState, useEffect } from 'react';\r
\r
  // This function will create a dropdown menu of subjects for the user to select from.\r
  // subjectArray is a (currently mocked up) list of all available subjects as downloaded from the server (or in this case, local)\r
  // additionalOptions is an array of additional options to be added to the dropdown menu.\r
\r
export async function loadSubjects(setSubjects) {\r
  try {\r
    const response = await fetch('/api/databases/getsubjects');\r
    if (!response.ok) throw new Error('Failed to load subjects');\r
    setSubjects(await response.json());\r
  } catch (err) {\r
    console.error('Error loading subjects:', err);\r
  }\r
}\r
\r
  export default function SubjectDropdown({ SelectedSubject, subjectArray, handleSubjectChange, additionalOptions }) {\r
  let tempSubjects = subjectArray.map((subject) => (\r
    <option key={subject} value={subject}>{subject}</option>\r
  ));\r
\r
  if (additionalOptions) {\r
    additionalOptions.forEach((option) => {\r
      let subjectElement = (\r
        <option key={option.value} value={option.value} disabled={option.disabled} hidden={option.hidden}>\r
          {option.label}\r
        </option>\r
      );\r
      option.top ? tempSubjects.unshift(subjectElement) : tempSubjects.push(subjectElement)\r
    });\r
  }\r
\r
    //Adding a default option to the beginning of the array to prompt the user to select a subject. \r
    // This option is disabled and hidden once a subject is selected; only a placeholder for the dropdown menu.\r
    return(\r
        <select value = {SelectedSubject[0]} onChange={handleSubjectChange}>\r
          {tempSubjects}\r
        </select>\r
    )\r
  }`,"index.html":`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>study-app</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"><\/script>
  </body>
</html>
`,"package.json":`{
  "name": "study-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-draggable": "^4.4.5"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/devtools": "^0.8.3",
    "@vitejs/devtools-rolldown": "^0.8.3",
    "@vitejs/devtools-vite": "^0.8.3",
    "@vitejs/plugin-react": "^6.3.0",
    "eslint": "^10.15.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.8",
    "globals": "^17.14.0",
    "vite": "^8.4.0"
  }
}
`,"README.md":"# Study App\n\nThis is a Computer Science Capstone project illustrating my capacity as a Software Engineer.\nThis app is a flashcard study app, which builds on the fairly new and fascinating concept of vector databases. It retains all of the basic concepts one would expect from such an app, such as the ability to create cards, upload or download whole subjects (CSV, JSON, JSONL), search across every subject, and study with draggable flip cards: the user can swipe one way to keep a card, or the other to discard it.\nOn the backend, all data will be sorted into vector space(s), which should drastically increase the speed with which data can be returned to the end user.\n\n- **Frontend:** React + Vite (`K:\\study-app`)\n- **Backend:** Node.js + Express (`K:\\study-app\\server`)\n- **Database:** PostgreSQL. Each subject is its own table; accounts live in the `users` table.\n\n## Packages and libraries\n\n### Frontend\n\n| Package | Purpose |\n| --- | --- |\n| `react`, `react-dom` | UI components and rendering |\n| `react-draggable` | Draggable study cards (keep / discard swipes) |\n| `vite` | Dev server, `/api` proxy and production build |\n| `@vitejs/plugin-react` | React support for Vite (Fast Refresh / HMR) |\n| `eslint` | Linting (from the Vite template) |\n\n### Backend\n\n| Package | Purpose |\n| --- | --- |\n| `express` | Web server and API routes (`/api/users`, `/api/databases`, `/api/saveload`) |\n| `pg` | PostgreSQL client and connection pool (`server/db.js`) |\n| `bcrypt` | Password hashing (12 salt rounds) |\n| `express-session` | Login sessions; `requireLogin` and `protectTables` middleware rely on it |\n| `dotenv` | Loads database credentials and `SESSION_SECRET` from `server/.env` |\n\n### Requirements\n\n- Node.js 18 or newer (the server uses the built-in `fetch` and `performance`)\n- PostgreSQL 14 or newer\n\n## Installation\n\n1. **Install dependencies.**\n\n   ```bash\n   cd K:\\study-app\n   npm install\n\n   cd server\n   npm install\n   ```\n\n2. **Create the database** in PostgreSQL (psql or pgAdmin):\n\n   ```sql\n   CREATE DATABASE study_app;\n\n   \\c study_app\n\n   CREATE TABLE users (\n     id SERIAL PRIMARY KEY,\n     user_name TEXT UNIQUE NOT NULL,\n     pass_word TEXT NOT NULL,          -- bcrypt hash, never plain text\n     is_admin BOOLEAN DEFAULT false\n   );\n   ```\n\n   Subject tables are created automatically when you add a card or upload a subject file.\n\n3. **Create `server/.env`** (and make sure `.env` is listed in `.gitignore`):\n\n   ```env\n   PGHOST=localhost\n   PGPORT=5432\n   PGDATABASE=study_app\n   PGUSER=postgres\n   PGPASSWORD=your_postgres_password\n   SESSION_SECRET=a_long_random_string\n   ```\n\n   Generate a session secret with:\n\n   ```bash\n   node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\"\n   ```\n\n4. **Make an admin account (optional).** Register through the app, then run:\n\n   ```sql\n   UPDATE users SET is_admin = true WHERE user_name = 'your_name';\n   ```\n\n   Only admins can edit or delete the protected tables listed in `server/utils/protectTables.js`.\n\n## Launching\n\nRun the backend and frontend in two separate terminals.\n\n**Terminal 1: API server**\n\n```bash\ncd K:\\study-app\\server\nnode --watch index.js      # use your server entry file; --watch restarts on changes\n```\n\n**Terminal 2: React app**\n\n```bash\ncd K:\\study-app\nnpm run dev\n```\n\nOpen <http://localhost:5173>. Vite proxies every `/api` request to the Express server, so the browser only ever talks to port 5173.\n\n**Production build**\n\n```bash\nnpm run build      # output goes to dist/\nnpm run preview    # serves the build locally to check it\n```\n\n## Importing flashcards\n\nUse the **Save/Load** tab to upload `.csv`, `.json` or `.jsonl` files.\n\n- Each card needs `keyword` and `notes`, or `question` and `answer`.\n- Optional fields: `topic` and `level`.\n- If cards have a `subject` field, each subject goes into its own table (`Computer Science` becomes `computer_science`). Otherwise the file name is used as the table name.\n\n## Troubleshooting\n\n- **401 errors after restarting the server:** sessions are kept in memory, so log out and back in.\n- **`duplicate key value violates unique constraint \"users_pkey\"`:** the id counter is behind after a bulk import. Fix it with:\n  ```sql\n  SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT MAX(id) FROM users));\n  ```\n- **Subject names:** letters, numbers and `_` only; Postgres stores them in lowercase.\n","vite.config.js":`import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this \`apply\` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
`},zu={"server/routes/users.js":`import express from 'express';\r
import pool from '../db.js'; // Import the database connection pool\r
import dbSearchAndPerformance  from '../utils/dbTimer.js';\r
import bcrypt from 'bcrypt';\r
\r
\r
const userRouter = express.Router();\r
\r
\r
userRouter.post('/login', async (req, res) => {\r
  const username = req.body.user_name;\r
  const password = req.body.pass_word;\r
  // console.log('Received login request:', username, password);\r
\r
  // Asking database for an entry that has identica  username to the one provided; \r
  // if found, will compare the passwords. If passwords match, will return a success message to the client. \r
  // Otherwise, will return an error message to the client.\r
  try {\r
    let dbQuery = 'SELECT id, user_name, pass_word FROM users WHERE user_name = $1';\r
    //Run the query and time it.\r
    const result = await dbSearchAndPerformance(dbQuery, [username]);\r
\r
    const foundUser = result.rows[0];\r
    /*\r
    ***********************************UPDATED***********************************\r
    The password comparison is now done using bcrypt.compare.\r
    This securely compares the hashed password stored in the database with the plaintext password provided by the user. \r
    It also ensures that even if the database is compromised, the actual passwords are not exposed.\r
    *****************************************************************************\r
    */\r
    // Check if user exists and password matches\r
    if (!foundUser || !(await bcrypt.compare(password, foundUser.pass_word))) {\r
      return res.status(401).json({ error: 'Invalid username or password.' });\r
    }\r
    req.session.userId = foundUser.id;\r
    req.session.isAdmin = foundUser.is_admin\r
    // Never send pass_word back to the client\r
    res.json({ message: 'Login successful', user: { id: foundUser.id, user_name: foundUser.user_name } });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Server error' });\r
  }\r
});\r
\r
\r
// Logout route to destroy the session and log the user out.\r
userRouter.post('/logout', (req, res) => {\r
  req.session.destroy(() => res.json({ message: 'Logged out' }));\r
});\r
\r
// Asking database for an entry that has identica  username to the one provided; \r
// if found, will return an error message to the client saying that username is in use.\r
// Otherwise, add new user to the database.\r
userRouter.post('/register', async (req, res) => {\r
  const { username, password } = req.body;\r
  \r
  \r
\r
  /*\r
    ***********************************UPDATED***********************************\r
    The password is now hashed using bcrypt before being stored in the database. \r
    This ensures that even if the database is compromised, the actual passwords are not exposed.\r
    *****************************************************************************\r
    */\r
  try {\r
    let dbQuery = 'SELECT id, user_name, pass_word FROM users WHERE user_name = $1';\r
    const result = await dbSearchAndPerformance(dbQuery, [username]);\r
    const hash = await bcrypt.hash(password, 12);\r
\r
    const foundUser = result.rows[0];\r
\r
    // if no identical user name was found, add new user to the database.\r
    // else, return an error message to the client.\r
    if (!foundUser){\r
      try {\r
       const result = await pool.query(\r
          'INSERT INTO users (user_name, pass_word) VALUES ($1, $2) RETURNING id, user_name',\r
          [username, hash]\r
        );\r
        res.status(201).json(result.rows[0]);\r
      } catch (err) {\r
        console.error(err);\r
        res.status(500).json({ error: 'Insert failed' });\r
      }\r
    } else {\r
      return res.status(401).json({ error: 'User already exists' });\r
    }\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Server error' });\r
  }\r
});\r
\r
export default userRouter;`,"server/routes/databases.js":`import express from 'express';\r
import dbSearchAndPerformance  from '../utils/dbTimer.js';\r
import badName from '../utils/checkName.js';\r
import protectTables from '../utils/protectTables.js';\r
import { embed, ensureVectorColumn } from '../utils/embedding.js';\r
\r
const dbRouter = express.Router();\r
\r
\r
// Function to get all subject tables (databases) from Postgres, excluding the 'users' table.\r
// This function is used locally by the /searchflashcards route to search all databases if no specific database is provided.\r
export async function getSubjectTables() {\r
  const dbQuery = \`\r
    SELECT table_name\r
    FROM information_schema.tables\r
    WHERE table_schema = 'public'\r
      AND table_type = 'BASE TABLE'\r
      AND table_name != 'users'\r
    ORDER BY table_name ASC;\r
  \`;\r
  const result = await dbSearchAndPerformance(dbQuery);\r
  return result.rows.map((row) => row.table_name);\r
}\r
\r
// Posting a new database (table) to Postgres.\r
// Error catching is Postgres-specific; will have to modify if swapping to a different system.\r
dbRouter.post('/newdb', async (req, res) => {\r
  let dbName = req.body.dbName;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let createQuery = \`CREATE TABLE IF NOT EXISTS \${dbName} (\r
    id SERIAL PRIMARY KEY, \r
    keyword TEXT NOT NULL, \r
    notes TEXT NOT NULL, \r
    topic TEXT, \r
    level TEXT,\r
    embedding vector(384)\r
  );\`;\r
  try {\r
    //Run the query and time it.\r
    await dbSearchAndPerformance(createQuery, []);\r
    await ensureVectorColumn(dbName);\r
    res.status(201).json({ message: 'Table created successfully' });\r
  } catch (err) {\r
    //PostgreSQL error code 42P07 indicates that a table with the same name already exists.\r
    if (err.code === '42P07') {\r
      return res.status(409).json({ error: 'Table with that name already exists' });\r
    }\r
    console.error(err);\r
    res.status(500).json({ error: 'Database creation failed' });\r
  }\r
});\r
\r
// Deleting a database (table) from Postgres.\r
dbRouter.post('/deletedb', protectTables, async (req, res) => {\r
    let dbName = req.body.dbName;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let dbQuery = (\`DROP TABLE IF EXISTS \${dbName};\`);\r
  try {\r
    await dbSearchAndPerformance(dbQuery);\r
    console.log(\`Table \${dbName} deleted successfully\`);\r
    res.status(200).json({ message: 'Table deleted successfully' });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database deletion failed' });\r
  }\r
});\r
\r
// Adding a new flashcard to a specific database (table) in Postgres.\r
// If the database (table) does not exist, it will be created first.\r
dbRouter.post('/newflashcard', protectTables,  async (req, res) => {\r
  let { dbName, keyword, notes } = req.body;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Subject names can only use letters, numbers and _' });\r
  }\r
\r
  let createQuery = \`CREATE TABLE IF NOT EXISTS \${dbName} (id SERIAL PRIMARY KEY, keyword TEXT NOT NULL, notes TEXT NOT NULL, topic TEXT, level TEXT, embedding vector(384));\`;\r
  let insertQuery = \`INSERT INTO \${dbName} (keyword, notes, topic, level, embedding) VALUES ($1, $2, $3, $4, $5) RETURNING id;\`;\r
  \r
  try {\r
    await dbSearchAndPerformance(createQuery, []);\r
    await ensureVectorColumn(dbName);\r
    const vec = await embed(\`\${keyword} \${notes}\`);\r
    const result = await dbSearchAndPerformance(insertQuery, [keyword, notes, null, null, vec]);\r
    console.log(\`Flashcard added to \${dbName} successfully\`);\r
    res.status(201).json({ message: 'Flashcard added successfully', id: result.rows[0].id });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database insertion failed' });\r
  }\r
});\r
\r
// Deleting a flashcard from a specific database (table) in Postgres.\r
dbRouter.post('/deleteflashcard', protectTables,async (req, res) => {\r
  let { dbName, id } = req.body;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let dbQuery = (\`DELETE FROM \${dbName} WHERE id = $1;\`);\r
  try {\r
    await dbSearchAndPerformance(dbQuery, [id]);\r
    console.log(\`Flashcard deleted from \${dbName} successfully\`);\r
    res.status(200).json({ message: 'Flashcard deleted successfully' });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database Flashcard deletion failed' });\r
  }\r
});\r
\r
// Retrieving all flashcards from a specific database (table) in Postgres.\r
dbRouter.post('/getflashcards', protectTables, async (req, res) => {\r
  let { dbName } = req.body;\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name.' });\r
  }\r
  let dbQuery = (\`SELECT id, keyword, notes, topic, level FROM \${dbName};\`);\r
  try {\r
    const result = await dbSearchAndPerformance(dbQuery);\r
    res.status(200).json(result.rows);\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Database query failed' });\r
  }\r
});\r
\r
// Searching for specific flashcards in a specific database (table) in Postgres based on a search text.\r
// If no databases are specified, it will search all databases (tables) except for the 'users' table.\r
dbRouter.post('/searchflashcards', protectTables, async (req, res) => {\r
  let { dbName, searchText } = req.body;\r
  if (dbName && badName(dbName)) {\r
    return res.status(400).json({ error: 'Invalid subject name' });\r
  }\r
\r
  // If no search text is provided, return a 400 error.\r
  if (!searchText || searchText.trim() === '') {\r
    return res.status(400).json({ error: 'Please type something to search for' });\r
  }\r
\r
  // Prepare the search pattern for case-insensitive matching in Postgres.\r
  let searchPattern = \`%\${searchText.trim()}%\`;\r
\r
  // Function to get all subject tables (databases) from Postgres, excluding the 'users' table.\r
  try {\r
    let tables = dbName ? [dbName] : await getSubjectTables();\r
    let results = [];\r
    const startBigSearch = performance.now();\r
\r
    // Assuming no specific database was requested, we will loop through  ALL available tablesand perform the search.\r
    for (let table of tables) {\r
      let dbQuery = \`SELECT id, keyword, notes, topic, level FROM \${table} WHERE keyword ILIKE $1 OR notes ILIKE $1 OR topic ILIKE $1 ORDER BY id;\`;\r
      let result = await dbSearchAndPerformance(dbQuery, [searchPattern]);\r
      results.push(...result.rows.map((row) => ({ ...row, subject: table }))); \r
    }\r
\r
    if (results.length === 0) {\r
      return res.status(404).json({ message: \`No flashcards found for "\${searchText}"\` });\r
    }\r
\r
    // Log the total time taken for the search across all tables.\r
    const endBigSearch = (performance.now() - startBigSearch).toFixed(2);\r
    console.log(\`Full DB search took \${endBigSearch} ms (\${results.length} matches)\`);\r
\r
    res.status(200).json({\r
      cards: results,\r
      dbTimeMs: endBigSearch,\r
      totalMatches: results.length,\r
    });\r
  } catch (err) {\r
    if (err.code === '42P01') {\r
      return res.status(404).json({ error: 'That table does not exist' });\r
    }\r
    console.error(err);\r
    res.status(500).json({ error: 'Database search failed' });\r
  }\r
});\r
\r
// Retrieving all subject names (table names) from Postgres, excluding the 'users' table.\r
dbRouter.get('/getsubjects', async (req, res) => {\r
  try {\r
    const subjectNames = await getSubjectTables();\r
    res.status(200).json(subjectNames);\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Failed to fetch subjects' });\r
  }\r
});\r
\r
\r
\r
//**************************************************************\r
//                     NEW AND IMPROVED!!!!\r
//                       Semantic Search\r
//**************************************************************\r
// tThe 'match' runs from 0 to 1, with 1 being a perfect match. \r
// The query uses the pgvector operator <=> to calculate the cosine distance between the embedding of the search text \r
// and the embeddings of the flashcards in the database. \r
// The result is then subtracted from 1 to get a match score, where higher values indicate better matches.\r
dbRouter.post('/semanticsearch', protectTables, async (req, res) => {\r
  let { dbName, searchText } = req.body;\r
  if (dbName && badName(dbName)) return res.status(400).json({ error: 'Invalid subject name' });\r
  if (!searchText || !searchText.trim()) return res.status(400).json({ error: 'Please type something to search for' });\r
  try {\r
    const q = await embed(searchText.trim());\r
    const tables = dbName ? [dbName] : await getSubjectTables();\r
    let results = [];\r
    for (const table of tables) {\r
      const r = await dbSearchAndPerformance(\r
        \`SELECT id, keyword, notes, topic, level, 1 - (embedding <=> $1) AS match\r
         FROM \${table} WHERE embedding IS NOT NULL\r
         ORDER BY embedding <=> $1 LIMIT 10;\`, [q]);\r
      results.push(...r.rows.map((row) => ({ ...row, subject: table })));\r
    }\r
    results.sort((a, b) => b.match - a.match);\r
    res.status(200).json({ cards: results.slice(0, 25), totalMatches: results.length });\r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Semantic search failed' });\r
  }\r
});\r
\r
\r
export default dbRouter;`,"server/routes/saveload.js":`import express from 'express';\r
import dbSearchAndPerformance  from '../utils/dbTimer.js';\r
import badName from '../utils/checkName.js';\r
import { backfillEmbeddings, ensureVectorColumn  } from '../utils/embedding.js';\r
\r
const saveloadRouter = express.Router();\r
\r
saveloadRouter.post('/uploadsubject', async (req, res) => {\r
  let { dbName, cards } = req.body;\r
\r
  // Validating the database name for proper naming conventions.\r
  if (badName(dbName)) {\r
    return res.status(400).json({ error: 'Subject names can only use letters, numbers and _' });\r
  }\r
   // Ensuring that the cards array is actually an array, and is not empty.\r
  if (!Array.isArray(cards) || cards.length === 0) {\r
    return res.status(400).json({ error: 'The file had no flashcards in it' });\r
  }\r
\r
  let createQuery = \`CREATE TABLE IF NOT EXISTS \${dbName} (id SERIAL PRIMARY KEY, keyword TEXT NOT NULL, notes TEXT NOT NULL, topic TEXT, level TEXT);\`;\r
  let alterQuery = \`ALTER TABLE \${dbName} ADD COLUMN IF NOT EXISTS topic TEXT, ADD COLUMN IF NOT EXISTS level TEXT;\`;\r
  let insertQuery = \`INSERT INTO \${dbName} (keyword, notes, topic, level) VALUES ($1, $2, $3, $4);\`;\r
\r
  try {\r
  await dbSearchAndPerformance(createQuery, []);\r
  await dbSearchAndPerformance(alterQuery, []);\r
  await ensureVectorColumn(dbName);\r
\r
  let added = 0;\r
  for (const card of cards) {\r
    let keyword = card.keyword || card.question;\r
    let notes = card.notes || card.answer;\r
    if (keyword && notes) {\r
      await dbSearchAndPerformance(insertQuery, [keyword, notes, card.topic || null, card.level || null]);\r
      added = added + 1;\r
    }\r
  }\r
\r
    await backfillEmbeddings(dbName);\r
\r
    res.status(201).json({ message: \`Added \${added} flashcards to \${dbName}\` });\r
    \r
  } catch (err) {\r
    console.error(err);\r
    res.status(500).json({ error: 'Upload failed' });\r
  }\r
});\r
\r
\r
\r
export default saveloadRouter;\r
\r
`,"server/utils/dbTimer.js":`import pool from '../db.js'; // Import the database connection pool\r
\r
export  default async function dbSearchAndPerformance(dbQuery, params = []) {\r
  const start = performance.now();\r
\r
  const result = await pool.query(dbQuery, params);\r
\r
  const duration = (performance.now() - start).toFixed(2);\r
  console.log(\`DB query took \${duration} ms\`);\r
\r
  return result;\r
}`,"server/utils/checkName.js":`// Returns true when a table name is unsafe or is the protected users table.\r
export default function badName(dbName) {\r
  return !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(dbName || '') || dbName.toLowerCase() === 'users';\r
}`,"server/utils/requireLogin.js":`// Middleware to ensure that a user is logged in before accessing certain routes. \r
// If the user is not logged in, it will return a 401 Unauthorized error.\r
\r
export default function requireLogin(req, res, next) {\r
  if (!req.session.userId) {\r
    return res.status(401).json({ error: 'Please log in' });\r
  }\r
  next();\r
}`,"server/utils/protectTables.js":`const PROTECTED_TABLES = [\r
  'users', \r
];\r
\r
export default function protectTables(req, res, next) {\r
  const dbName = (req.body.dbName || '').toLowerCase();\r
  if (PROTECTED_TABLES.includes(dbName) && !req.session.isAdmin) {\r
    return res.status(403).json({ error: \`\${dbName} is protected and can't be changed\` });\r
  }\r
  next();\r
}`,"server/utils/embedding.js":`import { pipeline } from '@huggingface/transformers';\r
import pool from '../db.js';\r
\r
// Load the embedding model from Hugging Face. \r
// This will be the vector-creating gremlin that converts text into a numerical representation for storage in the database.\r
const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');\r
\r
// Function to embed text into a vector representation using the Hugging Face model.\r
export async function embed(text) {\r
  const out = await extractor(text, { pooling: 'mean', normalize: true });\r
  return JSON.stringify(Array.from(out.data)); // pgvector accepts '[0.1,0.2,...]'\r
}\r
\r
// Ensure that all existing tables have the embedding column and an index for efficient vector searches.\r
export async function ensureVectorColumn(table) {\r
  await pool.query(\`ALTER TABLE \${table} ADD COLUMN IF NOT EXISTS embedding vector(384)\`);\r
  await pool.query(\`CREATE INDEX IF NOT EXISTS \${table}_embedding_idx ON \${table} USING hnsw (embedding vector_cosine_ops)\`);\r
}\r
\r
\r
// Backfill embeddings for rows in a specified database table that does not yet have them.\r
export async function backfillEmbeddings(dbName) {\r
  const { rows } = await pool.query(\`SELECT id, keyword, notes FROM \${dbName} WHERE embedding IS NULL\`);\r
  for (const r of rows) {\r
    await pool.query(\`UPDATE \${dbName} SET embedding = $1 WHERE id = $2\`,\r
    [await embed(\`\${r.keyword} \${r.notes}\`), r.id]);\r
  }\r
}`,"server/db.js":`import dotenv from 'dotenv';\r
import { Pool } from 'pg';\r
import path from 'path';\r
import { fileURLToPath } from 'url';\r
\r
\r
const __dirname = path.dirname(fileURLToPath(import.meta.url));\r
dotenv.config({ path: path.join(__dirname, '.env') }); // Load environment variables from .env\r
\r
// const { Pool } = require('pg');\r
// require('dotenv').config({ path: './stuff.env' }); // Load environment variables from .env\r
\r
// Connecting to local Postgres server; using enviroment variables for security.\r
const pool = new Pool({\r
  user: process.env.DB_USER,        \r
  host: process.env.DB_HOST,\r
  database: process.env.DB_NAME,\r
  password: process.env.DB_PASSWORD,\r
  port: process.env.DB_PORT,              \r
});\r
\r
export default pool;`,"server/hashPasswords.js":`import bcrypt from 'bcrypt';\r
import pool from './db.js';\r
\r
const result = await pool.query('SELECT id, pass_word FROM users');\r
\r
for (let user of result.rows) {\r
  if (user.pass_word.startsWith('$2')) continue; // already hashed\r
  const hash = await bcrypt.hash(user.pass_word, 12);\r
  await pool.query('UPDATE users SET pass_word = $1 WHERE id = $2', [hash, user.id]);\r
  console.log(\`Hashed user \${user.id}\`);\r
}\r
\r
await pool.end();`,"server/package.json":`{
  "name": "server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \\"Error: no test specified\\" && exit 1",
    "start": "node server.js"
  },
  "keywords": [],
  "type": "module",
  "dependencies": {
    "@huggingface/transformers": "^4.3.2",
    "bcrypt": "^6.0.0",
    "cors": "^2.8.6",
    "dotenv": "^18.0.10",
    "express": "^5.3.0",
    "express-session": "^1.19.0",
    "pg": "^8.23.1"
  },
  "author": "",
  "license": "ISC",
  "allowScripts": {
    "bcrypt@6.0.0": true
  }
}
`,"server/server.js":`import express from 'express';\r
import cors from 'cors';\r
import userRouter from './routes/users.js';\r
import dbRouter from './routes/databases.js';\r
import {getSubjectTables} from './routes/databases.js';\r
import saveloadRouter from './routes/saveload.js';\r
import session from 'express-session';\r
import requireLogin from './utils/requireLogin.js';\r
import dotenv from 'dotenv';\r
import path from 'path';\r
import { fileURLToPath } from 'url';\r
import { ensureVectorColumn, backfillEmbeddings } from './utils/embedding.js';\r
\r
// Setting up the Express server and middleware for handling sessions, CORS, and JSON requests.\r
const __dirname = path.dirname(fileURLToPath(import.meta.url));\r
dotenv.config({ path: path.join(__dirname, '.env') }); // adjust if .env is one level up: '../.env'\r
\r
const PORT = process.env.PORT || 5000;// Use the PORT environment variable if available, otherwise default to 5000\r
\r
const hoursAllowed = 8; // Number of hours a session is valid for\r
\r
const app = express();\r
\r
// Currently set to expire after 8 hours. Adjust as needed.\r
app.use(session({\r
  secret: process.env.SESSION_SECRET,\r
  resave: false,\r
  saveUninitialized: false,\r
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * hoursAllowed }, \r
}));\r
\r
app.use(cors()); // Allows the React app (e.g., port 3000/5173) to call this API\r
app.use(express.json({ limit: '10mb' }));\r
\r
app.use('/api/users', userRouter); // Use the userRouter for all routes starting with /api/users\r
\r
// The following two lines are protected by the requireLogin middleware.\r
// This will prevent unauthorized access from without the server.\r
app.use('/api/databases', requireLogin, dbRouter); // Use the dbRouter for all routes starting with /api/databases\r
app.use('/api/saveload', requireLogin, saveloadRouter); // Use the saveloadRouter for all routes starting with /api/saveload\r
\r
// Ensure that all existing tables have the embedding column and an index for efficient vector searches.\r
async function checkDatabaseVectors(){\r
  for (const table of await getSubjectTables()) {\r
    await ensureVectorColumn(table);\r
    await backfillEmbeddings(table);\r
  }\r
}\r
\r
app.listen(PORT, () => {\r
  checkDatabaseVectors().then(() => {\r
    console.log('Database vector columns ensured and embeddings backfilled.');\r
    console.log(\`Backend running on http://localhost:\${PORT}\`);\r
  });\r
});`,"src/App.css":`/* =========================================================
   App.css - component styles for the flashcard study app
   (imported by App.jsx; colors come from index.css variables)
   ========================================================= */

/* ---------- Header and tab menu ---------- */
header {
  padding: 20px 0 0;
  text-align: center;
}

header h2 {
  margin: 0 0 16px;
  font-size: 26px;
  letter-spacing: -0.3px;
}

header menu {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 0;
  padding: 6px;
  list-style: none;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  box-shadow: var(--shadow);
}

.tab-button {
  background: transparent;
  color: var(--text);
  padding: 8px 18px;
  border-radius: 999px;
  box-shadow: none;
}

.tab-button:hover:not(:disabled) {
  background: var(--accent-soft);
  color: var(--accent);
}

/* Log Out sits first in the menu; tint it gently */
header menu .tab-button:first-child:hover {
  background: var(--discard-soft);
  color: var(--discard);
}

/* ---------- Panels: forms and content blocks ---------- */
form,
#content,
#root > div > div:has(> h2) {
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  padding: 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
}

form,
#content,
#root > div > div:has(> h2) {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Create: the dropdown sits in #content, so flatten the form inside it */
#content > form {
  padding: 0;
  border: none;
  box-shadow: none;
  background: transparent;
}

/* Save/Load: flatten the download form inside its panel */
#root > div > div:has(> h2) > form {
  padding: 16px 0 0;
  border: none;
  box-shadow: none;
  background: transparent;
}

#root > div > div:has(> h2) > h2:not(:first-child) {
  margin-top: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

/* ---------- Inputs and selects ---------- */
input[type="text"],
input[type="password"],
select {
  width: 100%;
  padding: 11px 14px;
  font: inherit;
  color: var(--text-h);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 10px;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
}

input::placeholder {
  color: var(--text);
  opacity: 0.7;
}

input[type="text"]:focus,
input[type="password"]:focus,
select:focus {
  outline: none;
  background: var(--surface);
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

select {
  cursor: pointer;
}

#flashcard-subject {
  width: 100%;
}

/* File picker on the Save/Load page */
input[type="file"] {
  display: block;
  width: 100%;
  margin-top: 12px;
  padding: 20px 14px;
  font: inherit;
  color: var(--text);
  background: var(--surface-2);
  border: 2px dashed var(--border);
  border-radius: 14px;
  cursor: pointer;
}

input[type="file"]:hover {
  border-color: var(--accent);
}

input[type="file"]::file-selector-button {
  margin-right: 12px;
  padding: 8px 14px;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

/* ---------- Buttons ---------- */
button {
  padding: 10px 20px;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
}

button:hover:not(:disabled) {
  background: var(--accent-hover);
}

button:active:not(:disabled) {
  transform: translateY(1px);
}

button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Register button: secondary outline style */
.study-button {
  color: var(--accent);
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--accent);
}

.study-button:hover:not(:disabled) {
  color: var(--accent);
  background: var(--accent-soft);
}

/* Login / Register side by side */
form:has(> .study-button) {
  flex-direction: row;
  flex-wrap: wrap;
}

form:has(> .study-button) input {
  flex: 1 1 100%;
}

form:has(> .study-button) button {
  flex: 1 1 0;
}

/* Search results toolbar: "Select all" / "Add N to study session" */
#root > div > div:has(> button) {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding: 12px;
}

#root > div > div:has(> button) > button:first-child {
  color: var(--accent);
  background: var(--accent-soft);
}

/* ---------- Search results list ---------- */
#root ul {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
  text-align: left;
}

#root ul li {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow);
  transition: border-color 0.15s, transform 0.15s;
}

#root ul li:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

#root ul li label {
  position: relative;
  display: block;
  padding: 14px 16px 14px 44px;
  cursor: pointer;
  line-height: 1.45;
}

#root ul li input[type="checkbox"] {
  position: absolute;
  left: 16px;
  top: 17px;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

/* Highlight checked cards */
#root ul li:has(input:checked) {
  border-color: var(--accent);
  background: var(--accent-soft);
}

#root ul li strong {
  color: var(--text-h);
  font-weight: 600;
}

/* Search results - Semantic search score: */ 
/* A tag, not part of the card's study info */
#root ul li .match-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fff;
  background: linear-gradient(135deg, var(--accent), #9b8cf5);
  border-radius: 999px;
}

/* Leave room so long text doesn't run under the badge */
#root ul li label:has(.match-badge) {
  padding-right: 92px;
}

/* ---------- The study flashcard ----------
   NOTE: react-draggable sets "transform" on .study-card, so this rule
   must NOT use transform or a transform transition. */
.study-card {
  position: relative;
  width: min(420px, 100%);
  min-height: 280px;
  margin: 24px auto 8px;
  padding: 56px 28px 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 22px;
  box-shadow: var(--shadow-card);
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-y;
  overflow: hidden;
}

.study-card:active {
  cursor: grabbing;
}

/* Colored bar across the top of the card */
.study-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 8px;
  background: linear-gradient(90deg, var(--accent), #9b8cf5);
}

/* Subject name as a small pill */
.study-card .title {
  position: absolute;
  top: 22px;
  left: 0;
  right: 0;
  width: fit-content;
  margin: 0 auto;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 999px;
}

.study-card .data {
  font-size: 24px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--text-h);
  overflow-wrap: anywhere;
}

/* "Keep" / "Discard" label shown while dragging */
.study-card .hint {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.study-card .hint:empty {
  display: none;
}

/* Swipe directions for users: left = Keep (green), right = Discard (red).
   These use the optional hint classes from StudyCard.jsx. */
.study-card .hint.keep {
  color: var(--keep);
}

.study-card .hint.discard {
  color: var(--discard);
}

.study-card:has(.hint.keep) {
  border-color: var(--keep);
  background: linear-gradient(var(--keep-soft), var(--surface) 45%);
}

.study-card:has(.hint.discard) {
  border-color: var(--discard);
  background: linear-gradient(var(--discard-soft), var(--surface) 45%);
}

/* Static reminder under the card (only if the optional markup is added) */
.swipe-help {
  margin-top: 12px;
  font-size: 14px;
  color: var(--text);
}

.swipe-help .keep {
  color: var(--keep);
  font-weight: 600;
}

.swipe-help .discard {
  color: var(--discard);
  font-weight: 600;
}

/* ---------- AI (semantic) search button ---------- */
.search-form {
  position: relative;
}

.ai-search-button {
  position: absolute;
  top: -14px;
  right: -14px;
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: linear-gradient(135deg, var(--accent), #9b8cf5, #6ec3ff, var(--accent));
  background-size: 300% 300%;
  animation: ai-glow 2.4s ease-in-out infinite, ai-shift 6s linear infinite;
}

/* Shine that sweeps across the button */
.ai-search-button::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.6) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: ai-shine 3s ease-in-out infinite;
  pointer-events: none;
}

.ai-search-button:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--accent), #9b8cf5, #6ec3ff, var(--accent));
  background-size: 300% 300%;
}

.ai-search-button svg {
  position: relative;
  z-index: 1;
  width: 20px;
  height: 20px;
  fill: #fff;
  animation: ai-twinkle 2.4s ease-in-out infinite;
}

.ai-search-button .spark {
  transform-box: fill-box;
  transform-origin: center;
  animation: ai-spark 1.2s ease-in-out infinite;
}

/* Pop when clicked */
.ai-search-button:active:not(:disabled) {
  transform: scale(0.88);
}

.ai-search-button:active svg {
  animation: ai-spin 0.5s ease-out;
}

@keyframes ai-glow {
  0%, 100% { box-shadow: 0 0 0 3px var(--surface), 0 0 6px 1px rgba(155, 140, 245, 0.4); }
  50%      { box-shadow: 0 0 0 3px var(--surface), 0 0 20px 6px rgba(155, 140, 245, 0.85); }
}

@keyframes ai-shift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes ai-shine {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}

@keyframes ai-twinkle {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50%      { transform: scale(0.8) rotate(20deg); }
}

@keyframes ai-spark {
  0%, 100% { transform: scale(0.3); opacity: 0.1; }
  50%      { transform: scale(1.2); opacity: 1; }
}

@keyframes ai-spin {
  from { transform: rotate(0deg) scale(1.2); }
  to   { transform: rotate(180deg) scale(1); }
}

/* Reduced motion: keep only a gentle glow instead of switching everything off */
@media (prefers-reduced-motion: reduce) {
  .ai-search-button { animation: ai-glow 4s ease-in-out infinite; }
  .ai-search-button::after,
  .ai-search-button svg,
  .ai-search-button .spark { animation: none; }
}

/* ---------- Mobile ---------- */
@media (max-width: 600px) {
  header h2 {
    font-size: 22px;
  }

  header menu {
    border-radius: 18px;
  }

  .tab-button {
    padding: 8px 12px;
  }

  /* Currently open tab */
  .tab-button.selected,
  .tab-button.selected:hover:not(:disabled) {
    background: var(--accent);
    color: #fff;
  }
  
  form,
  #content,
  #root > div > div:has(> h2) {
    padding: 18px;
  }

  .study-card {
    min-height: 240px;
    padding: 56px 20px 44px;
  }

  .study-card .data {
    font-size: 20px;
  }
  .ai-search-button { 
    top: -10px; 
    right: -6px; 
  }
}
`,"src/App.jsx":`import { useState } from 'react';

import Header from './components/Header';
import Body from './components/Body';

import './App.css';


function App() {
  // usually React states are held in de-structured array pairs
  // but for combining them into a single object allows for passing them as a single prop to child components.
  const selectedTab = useState('LogIn');
  const loginState = useState(false);

  // Function to handle tab selection from the Header component.
  // It will receive the selected tab from the Header component, pass it back to App (parent).
  // This will in turn be passed to the Body component to determine what to render.
  const handleTabSelect = (headerSelector) => {
    selectedTab[1](headerSelector);
  };

  // Render the Header and Body components;
  // passing the handleTabSelect function to the Header component to use the Header's state as a means to modify body composition.
  return (
    <>
      <Header parentValueChange={ handleTabSelect } parentLoginState={ loginState } currentTab={ selectedTab[0] }/>
      <Body view={selectedTab} parentLoginState={ loginState } />
    </>
  )
}

export default App
`,"src/index.css":`/* =========================================================
   index.css - global theme, typography and page layout
   (imported by main.jsx)
   ========================================================= */

/* ---------- Theme colors (light) ---------- */
:root {
  --bg: #f4f6fb;
  --bg-glow: #e6ebff;
  --surface: #ffffff;
  --surface-2: #f7f8fc;
  --text: #4b5263;
  --text-h: #1d2233;
  --border: #e1e5ef;
  --accent: #5b5bd6;
  --accent-hover: #4a4ac0;
  --accent-soft: #ececff;
  --keep: #1f9d62;
  --keep-soft: #e3f6ec;
  --discard: #d9485f;
  --discard-soft: #fdeaf0;
  --shadow: 0 1px 2px rgba(29, 34, 51, 0.06), 0 12px 28px -12px rgba(29, 34, 51, 0.22);
  --shadow-card: 0 2px 4px rgba(29, 34, 51, 0.06), 0 24px 48px -20px rgba(29, 34, 51, 0.35);

  --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --heading: var(--sans);

  font: 16px/1.5 var(--sans);
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ---------- Theme colors (dark) ---------- */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #12141c;
    --bg-glow: #1d2140;
    --surface: #1b1e2a;
    --surface-2: #222636;
    --text: #a9b0c3;
    --text-h: #eef0f7;
    --border: #2d3245;
    --accent: #8b8bf0;
    --accent-hover: #a0a0f5;
    --accent-soft: #262a4a;
    --keep: #4cc98a;
    --keep-soft: #173326;
    --discard: #f27a8c;
    --discard-soft: #3b1d26;
    --shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 28px -12px rgba(0, 0, 0, 0.6);
    --shadow-card: 0 2px 4px rgba(0, 0, 0, 0.3), 0 24px 48px -20px rgba(0, 0, 0, 0.7);
  }
}

/* ---------- Base ---------- */
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100svh;
  background:
    radial-gradient(900px 420px at 50% -120px, var(--bg-glow), transparent 70%),
    var(--bg);
}

#root {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  min-height: 100svh;
  padding: 0 20px 48px;
  display: flex;
  flex-direction: column;
}

/* ---------- Typography ---------- */
h1,
h2 {
  font-family: var(--heading);
  font-weight: 600;
  color: var(--text-h);
}

h1 {
  font-size: 32px;
  letter-spacing: -0.5px;
  margin: 24px 0;
}

h2 {
  font-size: 22px;
  line-height: 1.25;
  margin: 0 0 8px;
}

p {
  margin: 0;
}

code {
  font-family: ui-monospace, Consolas, monospace;
  font-size: 0.9em;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--surface-2);
  color: var(--text-h);
}

/* ---------- Page content area (Body's wrapper div) ---------- */
#root > div {
  width: 100%;
  max-width: 720px;
  margin: 24px auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}

#root > div > *:not(.study-card) {
  width: 100%;
}

/* Friendly message boxes: study-session notes, search/upload/download messages */
#root > div > p:not(:empty),
#root > div form + p:not(:empty) {
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--text-h);
}

#root > div p:empty {
  display: none;
}

/* ---------- Mobile ---------- */
@media (max-width: 600px) {
  #root {
    padding: 0 12px 32px;
  }

  #root > div {
    margin-top: 16px;
  }

  h1 {
    font-size: 26px;
  }

  h2 {
    font-size: 19px;
  }
}
`,"src/main.jsx":`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`,"src/components/Body.jsx":`import { useState, useEffect } from 'react';\r
\r
import Create from './Create';\r
import Login from './Login';\r
import Search from './Search';\r
import SaveLoad from './SaveLoad';\r
import StudyCardBody from './StudyCardBody';\r
\r
\r
\r
//Body imports the appropriate component based on the view prop passed to it.\r
export default function Body({ view, parentLoginState }) {\r
  // console.log(\`Body component received login state: \${parentLoginState[0]}, view: \${view[0]}\`);\r
  \r
  //temporary login state to be passed to the Login component. This will be replaced with a more robust login system in the future.\r
  const isLoggedIn = parentLoginState[0];\r
  const currentView = view[0];\r
\r
  const studySession = useState([]);\r
\r
\r
  // This function will render the appropriate component based on the current view and login state.\r
  function renderContent(view, parentLoginState) {\r
\r
    // If the user is not logged in, or if the current view is the login view, render the Login component.\r
    if (currentView === 'LogIn' || !isLoggedIn ) {\r
      return (<Login LoginState={parentLoginState} view={view} />);\r
    } else if (currentView === 'Create') {\r
      return (<Create />);\r
    } else if (currentView === 'Save') {\r
      return (<SaveLoad />);\r
    } else if (currentView === 'Search') {  \r
      return (<Search studySession={studySession}/>);\r
    } else if( currentView === 'Study') {\r
      return( <StudyCardBody studySession={studySession}/>);\r
    } else {\r
      return (<h1>Invalid view</h1>);}\r
  } \r
\r
\r
  return (\r
    <div>\r
      {renderContent(view, parentLoginState)}\r
    </div>\r
  )\r
}`,"src/components/Create.jsx":`import {useState, useEffect } from 'react'\r
\r
import CreateFields from './CreateFields'\r
import SubjectDropdown, { loadSubjects } from './SubjectDropdown.jsx'\r
\r
//To-DO: Add a catch statement for situations when no subject is selected but a card is submitted to the server.\r
\r
\r
\r
\r
\r
export default function Create(){\r
\r
\r
\r
  //State to ensure that page gets updated once a subject is picked\r
  const SelectedSubject = useState('');\r
  const [newSubject, setNewSubject] = useState('');\r
  const [subjects, setSubjects] = useState([]);\r
\r
  useEffect(() => {\r
    loadSubjects(setSubjects);\r
  }, []);\r
\r
  function handleSubjectChange(event) {\r
    SelectedSubject[1](event.target.value);\r
    \r
  }\r
  let subject = SelectedSubject[0] === '__new__' ? newSubject.trim() : SelectedSubject[0];\r
\r
\r
  return (\r
  <div id="content">\r
    <div id="flashcard-subject">\r
      <SubjectDropdown \r
        SelectedSubject={SelectedSubject} \r
        subjectArray={subjects} \r
        handleSubjectChange={handleSubjectChange}\r
        additionalOptions={[\r
          { value: '', label: 'Choose a subject', disabled: true, hidden: true, top: true },\r
          { value: '__new__', label: '+ New Subject' },\r
        ]} />\r
      {SelectedSubject[0] === '__new__' && (\r
        <input\r
          type="text"\r
          placeholder="New subject name"\r
          value={newSubject}\r
          onChange={(e) => setNewSubject(e.target.value)}\r
        />\r
      )}\r
    </div>\r
    <CreateFields thisSelectedSubject={subject} />\r
  </div>\r
)\r
}`,"src/components/Header.jsx":`//Header will be the top bar of the app, containing the title and the tab buttons for navigation\r
import { useState } from 'react';\r
import TabButton from './TabButton';\r
\r
\r
\r
\r
async function handleLogoutRequest(headerLoginState, parentValueChange){\r
  const res = await fetch('/api/users/logout', { method: 'POST' });\r
  const result = await res.json();\r
  if (res.ok) {\r
    console.log('Logout successful');\r
    headerLoginState[1](false);\r
    parentValueChange('LogIn');\r
  } else {\r
    console.error('Logout failed:', result.error);\r
  }\r
}\r
\r
// Function to handle logout button click.\r
function handleLogout(headerLoginState, parentValueChange) {\r
  console.log('Logging out...');\r
  handleLogoutRequest(headerLoginState, parentValueChange);\r
}\r
\r
\r
//Displaying menu only if logged in.\r
function DisplayHeader(headerLoginState, parentValueChange, currentTab) {\r
  console.log(currentTab);\r
\r
  if (headerLoginState[0]) {\r
    return (\r
      <>\r
        <h2>Welcome to the Study App</h2>\r
        <menu>\r
          <TabButton \r
            isSelected= {currentTab === 'LogOut'} \r
            className="tab-button" \r
            onClick={() => handleLogout(headerLoginState, parentValueChange)}> \r
              Log Out \r
            </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Create'} \r
            className="tab-button" \r
            onClick={() => parentValueChange('Create') }> \r
              Create \r
          </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Save'} \r
            className="tab-button" \r
            onClick={() => parentValueChange('Save') }> \r
              Save/Load \r
          </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Search'} \r
            className="tab-button" \r
            onClick={() => parentValueChange('Search') }> \r
              Search \r
          </TabButton>\r
          <TabButton \r
            isSelected= {currentTab === 'Study'} \r
            className="tab-button"  \r
            onClick={() => parentValueChange('Study') }> \r
              Study \r
          </TabButton>\r
          {/* <TabButton className="tab-button" label="Log Out" onClick={() => handleLogout(headerLoginState, parentValueChange)} />\r
          <TabButton className="tab-button" label="Create" onClick={() => {selectedTab[1]('Create'); parentValueChange('Create')} } />\r
          <TabButton className="tab-button" label="Save/Load" onClick={() => {selectedTab[1]('Save/Load'); parentValueChange('Save/Load')} } />\r
          <TabButton className="tab-button" label="Search" onClick={() => {selectedTab[1]('Search'); parentValueChange('Search')} } />\r
          <TabButton className="tab-button" label="Study" onClick={() => {selectedTab[1]('Study'); parentValueChange('Study')} } /> */}\r
        </menu>\r
      </>\r
    )\r
  } else {\r
    return (\r
      <>\r
        <h2>Welcome to the Study App</h2>\r
      </>\r
    )\r
  }\r
}\r
\r
\r
\r
\r
\r
export default function Header({ parentValueChange, parentLoginState, currentTab }) {\r
  // const [headerLoginState, setHeaderLoginState] = useState([parentLoginState[0]]);\r
  const headerLoginState = parentLoginState; \r
\r
  return(\r
    <header>\r
      {DisplayHeader(headerLoginState, parentValueChange, currentTab)}\r
    </header>\r
  )\r
}`,"src/components/Search.jsx":`import { useState, useEffect } from "react";\r
import SubjectDropdown, { loadSubjects } from './SubjectDropdown.jsx'\r
import SearchAIButton from './SearchAI.jsx'\r
\r
// Function to search flashcards in the database based on the selected subject and search text.\r
async function searchFlashcards(url, dbName, searchText) {\r
  const response = await fetch(url, {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ dbName, searchText }),\r
  });\r
  const data = await response.json();\r
  // console.log(response.status, data);\r
\r
  // Handle different response statuses and return appropriate data or error messages.\r
  if (response.status === 404) {\r
    return { cards: [], message: data.message || data.error };\r
  }\r
  if (!response.ok) {\r
    throw new Error(data.error);\r
  }\r
  return { cards: data.cards, message: '' };\r
}\r
\r
// Function to generate a unique key for each card based on its subject and ID.\r
function cardKey(card) {\r
  return \`\${card.subject}-\${card.id}\`;\r
}\r
\r
// Component to display the list of found cards with checkboxes for selection.\r
function FoundCardsList({ cards, checkedKeys, toggleCard }) {\r
  if (cards.length === 0) {\r
    return null;\r
  }\r
  return (\r
    <ul>\r
      {cards.map((card) => (\r
        <li key={\`\${card.subject}-\${card.id}\`}>\r
          <label>\r
            <input\r
              type="checkbox"\r
              checked={checkedKeys.includes(cardKey(card))}\r
              onChange={() => toggleCard(card)}\r
            />\r
            <strong>Subject:</strong> {card.subject} <br />\r
            <strong>Topic:</strong> {card.topic} ({card.level}) <br />\r
            <strong>Keyword:</strong> {card.keyword} <br />\r
            <strong>Notes:</strong> {card.notes} <br />\r
            {card.match != null && (\r
              <span className="match-badge" title="How closely this card matches your search">\r
                {Math.round(card.match * 100)}% match\r
              </span>\r
            )}\r
          </label>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
\r
export default function Search({ studySession }) {\r
  const [subjects, setSubjects] = useState([]);\r
  const SelectedSubject = useState('');\r
  const [findMe, setFindMe] = useState("");\r
  const [foundCards, setFoundCards] = useState([]);\r
  const [searchMessage, setSearchMessage] = useState('');\r
  const [checkedKeys, setCheckedKeys] = useState([]);\r
\r
  useEffect(() => {\r
    loadSubjects(setSubjects);\r
  }, []);\r
\r
  function handleSubjectChange(event) {\r
    SelectedSubject[1](event.target.value);\r
  }\r
\r
  async function runSearch(url) {\r
    let subject = SelectedSubject[0];\r
    try {\r
      const { cards, message } = await searchFlashcards(url, subject, findMe);\r
      setFoundCards(cards.map((card) => ({ ...card, subject: card.subject || subject })));\r
      setSearchMessage(message);\r
    } catch (err) {\r
      setFoundCards([]);\r
      setSearchMessage(err.message);\r
    }\r
    setCheckedKeys([]);\r
  }\r
\r
  function handleSearch(event) {\r
    event.preventDefault();\r
    runSearch('/api/databases/searchflashcards');\r
  }\r
\r
  function handleSemanticSearch() {\r
    runSearch('/api/databases/semanticsearch');\r
  }\r
\r
  function toggleCard(card) {\r
    let key = cardKey(card);\r
    if (checkedKeys.includes(key)) {\r
      setCheckedKeys(checkedKeys.filter((k) => k !== key));\r
    } else {\r
      setCheckedKeys([...checkedKeys, key]);\r
    }\r
  }\r
\r
  function selectAll() {\r
    setCheckedKeys(foundCards.map((card) => cardKey(card)));\r
  }\r
\r
  function addToStudySession() {\r
    let session = studySession[0];\r
    let setSession = studySession[1];\r
\r
    let picked = foundCards\r
      .filter((card) => checkedKeys.includes(cardKey(card)))\r
      .map((card) => ({ subject: card.subject, id: card.id }));\r
\r
    let newOnes = picked.filter((p) =>\r
      !session.some((s) => s.subject === p.subject && s.id === p.id)\r
    );\r
\r
    setSession([...session, ...newOnes]);\r
    setSearchMessage(\`Added \${newOnes.length} cards. Study session now has \${session.length + newOnes.length}.\`);\r
    setCheckedKeys([]);\r
  }\r
\r
\r
  return (\r
    // The Search component allows the user to select a subject, enter a search term, and search for flashcards in the database. \r
    // It then displays the results and allows the user to select cards to add to their study session.\r
    <>\r
      <form className="search-form" onSubmit={handleSearch}>\r
        <SearchAIButton handleClick={handleSemanticSearch} />\r
        <SubjectDropdown\r
          SelectedSubject={SelectedSubject}\r
          subjectArray={subjects}\r
          handleSubjectChange={handleSubjectChange}\r
          additionalOptions={[{ value: '', label: 'All subjects', top: true }]}\r
        />\r
        <input\r
          type="text"\r
          placeholder="Search for..."\r
          value={findMe}\r
          onChange={(e) => setFindMe(e.target.value)}\r
        />\r
        <button type="submit">Search</button>\r
      </form>\r
\r
      <p>{searchMessage}</p>\r
\r
      {/* If there are found cards, display the "Select all" and "Add to study session" buttons. \r
          If any cards have been selected, display the "Deselect all" button instead of "Select all".\r
      */}\r
      {foundCards.length > 0 && (\r
        <div>\r
          {checkedKeys.length > 0\r
            ? <button type="button" onClick={() => setCheckedKeys([])}>Deselect all</button>\r
            : <button type="button" onClick={selectAll}>Select all</button>\r
          }\r
          <button type="button" onClick={addToStudySession} disabled={checkedKeys.length === 0}>\r
            Add {checkedKeys.length} to study session\r
          </button>\r
        </div>\r
      )}\r
\r
      <FoundCardsList \r
        cards={foundCards} \r
        checkedKeys={checkedKeys} \r
        toggleCard={toggleCard} \r
      />\r
    </>\r
  );\r
}`,"src/components/StudyCard.jsx":`//StudyCard will be the component that displays the question and answer for each study card.\r
// It will be draggable to left (keep) or right (discard), and will flip to show the answer when clicked.\r
\r
import { useState, useRef } from 'react';\r
import Draggable from 'react-draggable';\r
\r
\r
export default function StudyCard(props) {\r
  const [isFlipped, setIsFlipped] = useState(false);\r
  const [position, setPosition] = useState({ x: 0, y: 0 });\r
  const cardRef = useRef(null);\r
\r
  // Constants for swipe and click distances to determine user actions.\r
  // TO-DO: Change SWIPE_DISTANCE based on screen size\r
  const SWIPE_DISTANCE = 150;\r
  const CLICK_DISTANCE = 5;\r
\r
\r
  let data = (isFlipped ? props.answer : props.question);\r
\r
  // Handle the drag event to update the position of the card. \r
\r
  function handleDrag(event, dragData) {\r
    setPosition({ x: dragData.x, y: 0 });\r
  }\r
\r
  // Handle the stop event to determine if the card was clicked, or ultimately swiped left (keep) or right (discard).\r
  function handleStop(event, dragData) {\r
    if (Math.abs(dragData.x) < CLICK_DISTANCE) {\r
      setIsFlipped(!isFlipped);\r
    } else if (dragData.x < -SWIPE_DISTANCE) {\r
      setIsFlipped(false);\r
      props.onKeep();\r
    } else if (dragData.x > SWIPE_DISTANCE) {\r
      setIsFlipped(false);\r
      props.onDiscard();\r
    }\r
    setPosition({ x: 0, y: 0 });\r
  }\r
\r
\r
  // Left dragging indicates a "keep" action, while right dragging indicates a "discard" action.\r
  let hint = '';\r
  if (position.x < -SWIPE_DISTANCE) hint = 'Keep';\r
  if (position.x > SWIPE_DISTANCE) hint = 'Discard';\r
\r
\r
   return (\r
    <Draggable nodeRef={cardRef} axis="x" position={position} onDrag={handleDrag} onStop={handleStop}>\r
      <div ref={cardRef} className="study-card" onDoubleClick={() => setIsFlipped(!isFlipped)}>\r
        <div className="title">{props.title}</div>\r
        <div className="data">{data}</div>\r
        <div className={\`hint \${hint.toLowerCase()}\`}>{hint}</div>\r
      </div>\r
    </Draggable>\r
  );\r
}`,"src/components/TabButton.jsx":`//Tab Buttons are, well, buttons with some fancy additional React features.\r
\r
export default function TabButton(props){\r
    return(\r
      <button \r
        type="button"\r
        className={\`\${props.className} \${props.isSelected ? 'selected' : ''}\`}\r
        onClick={props.onClick}>\r
        {props.children || props.label}\r
      </button>\r
    )\r
}\r
`,"src/components/CreateFields.jsx":`import { useState } from 'react';\r
\r
\r
async function confirmCardCreate(props){\r
  if (!props.subject || !props.key_phrase || !props.notes) {\r
    return [false, 'Missing required fields'];\r
  }\r
  const res = await fetch('/api/databases/newflashcard', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ dbName: props.subject, keyword: props.key_phrase, notes: props.notes }),\r
  });\r
  const result = await res.json();\r
  return res.ok ? [true, ''] : [false, result.error];\r
}\r
\r
\r
export default function CreateFields({thisSelectedSubject}){\r
  let [keyPhrase, setKeyPhrase] = useState('');\r
  let [notes, setNotes] = useState('');\r
  let thisSubject = thisSelectedSubject\r
\r
\r
  // Function to handle the creation of a new flashcard.\r
  // It will submit the new flashcard data to the server and update the local state accordingly.\r
  async function handleCardCreate(event) {\r
    event.preventDefault();\r
\r
    try {\r
      const [success, error ] = await confirmCardCreate({\r
        subject: thisSubject,\r
        key_phrase: keyPhrase,\r
        notes: notes\r
      });\r
      if (success) {\r
        console.log('Flashcard created successfully');\r
        setKeyPhrase('');\r
        setNotes('');\r
      } else {\r
        console.log(\`Flashcard creation failed: \${error}\`);\r
      }\r
    } catch (err) {\r
      console.error('Error during flashcard creation:', err);\r
    }\r
    \r
  }\r
\r
  return (\r
    <form onSubmit={handleCardCreate}>\r
        <input \r
          type="text" \r
          placeholder="Key Word, Concept, or Phrase" \r
          value={keyPhrase} \r
          onChange={(e) => setKeyPhrase(e.target.value)} \r
        />\r
        <input \r
          type="text" \r
          placeholder="Relative Notes" \r
          value={notes} \r
          onChange={(e) => setNotes(e.target.value)}   \r
        />\r
         <button type="submit">Create Card</button>\r
      </form>\r
  )\r
}`,"src/components/SaveLoad.jsx":`import { useState, useEffect } from 'react';\r
import SubjectDropdown, { loadSubjects } from './SubjectDropdown.jsx'\r
\r
\r
//Parsing a CSV line into an array of values, looking out for quoted values that may contain commas.\r
function parseCsvLine(line) {\r
  let values = [];\r
  let current = '';\r
  let inQuotes = false;\r
\r
  for (const char of line) {\r
    if (char === '"') {\r
      inQuotes = !inQuotes;\r
    } else if (char === ',' && !inQuotes) {\r
      values.push(current.trim());\r
      current = '';\r
    } else {\r
      current = current + char;\r
    }\r
  }\r
  values.push(current.trim());\r
  return values;\r
}\r
\r
// Parsing the file based on its extension. \r
// If it's a .jsonl file, it will parse each line as a JSON object.\r
// If it's a .json file, it will parse the entire file as a JSON object.\r
// If it's a .csv file, it will parse the first line as headers and the rest as values.\r
function parseFile(fileName, text) {\r
  if (fileName.endsWith('.jsonl')) {\r
    let lines = text.split('\\n').filter((line) => line.trim() !== '');\r
    return lines.map((line) => JSON.parse(line));\r
  }\r
\r
  if (fileName.endsWith('.json')) {\r
    return JSON.parse(text);\r
  }\r
\r
  if (fileName.endsWith('.csv')) {\r
    let lines = text.split('\\n').filter((line) => line.trim() !== '');\r
    let headers = parseCsvLine(lines[0]);\r
    return lines.slice(1).map((line) => {\r
      let values = parseCsvLine(line);\r
      let card = {};\r
      headers.forEach((header, i) => {\r
        card[header] = values[i];\r
      });\r
      return card;\r
    });\r
  }\r
\r
  throw new Error('Please choose a .json, .jsonl or .csv file');\r
}\r
\r
// This function will upload a subject to the server. \r
// It will take a file as input, parse it, and send it to the server.\r
async function uploadSubject(file) {\r
  let dbName = file.name.replace(/\\.(jsonl|json|csv)$/, '');\r
  let text = await file.text();\r
  let cards = parseFile(file.name, text);\r
\r
  let groups = {};\r
  for (const card of cards) {\r
    let name = card.subject ? card.subject.toLowerCase().replace(/\\W+/g, '_') : dbName;\r
    (groups[name] ||= []).push(card);\r
  }\r
\r
  let messages = [];\r
  for (const [name, group] of Object.entries(groups)) {\r
    const response = await fetch('/api/saveload/uploadsubject', {\r
      method: 'POST',\r
      headers: { 'Content-Type': 'application/json' },\r
      body: JSON.stringify({ dbName: name, cards: group }),\r
    });\r
    const data = await response.json();\r
    if (!response.ok) throw new Error(data.error);\r
    messages.push(data.message);\r
  }\r
  return messages.join(', ');\r
}\r
\r
function csvValue(value) {\r
  let text = String(value ?? '').replaceAll('"', "'");\r
  return \`"\${text}"\`;\r
}\r
\r
// This function will create a text representation of the cards in the specified format.\r
function makeFileText(cards, format) {\r
  if (format === 'json') {\r
    return JSON.stringify(cards, null, 2);\r
  }\r
\r
  if (format === 'jsonl') {\r
    return cards.map((card) => JSON.stringify(card)).join('\\n');\r
  }\r
\r
  let lines = ['keyword,notes,topic,level'];\r
  for (const card of cards) {\r
    lines.push(\`\${csvValue(card.keyword)},\${csvValue(card.notes)},\${csvValue(card.topic)},\${csvValue(card.level)}\`);\r
  }\r
  return lines.join('\\n');\r
}\r
\r
function saveToComputer(text, fileName) {\r
  const blob = new Blob([text], { type: 'text/plain' });\r
  const url = URL.createObjectURL(blob);\r
  const link = document.createElement('a');\r
  link.href = url;\r
  link.download = fileName;\r
  link.click();\r
  URL.revokeObjectURL(url);\r
}\r
\r
async function downloadSubject(dbName, format) {\r
  const response = await fetch('/api/databases/getflashcards', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ dbName }),\r
  });\r
  const data = await response.json();\r
\r
  if (!response.ok) {\r
    throw new Error(data.error);\r
  }\r
  if (data.length === 0) {\r
    throw new Error(\`\${dbName} has no flashcards to download\`);\r
  }\r
\r
  let cards = data.map((row) => ({ keyword: row.keyword, notes: row.notes, topic: row.topic, level: row.level }));\r
  saveToComputer(makeFileText(cards, format), \`\${dbName}.\${format}\`);\r
  return \`Downloaded \${cards.length} flashcards as \${dbName}.\${format}\`;\r
}\r
\r
export default function SaveLoad() {\r
  const [uploadMessage, setUploadMessage] = useState('');\r
  const [downloadName, setDownloadName] = useState('');\r
  const [downloadFormat, setDownloadFormat] = useState('');\r
  const [downloadMessage, setDownloadMessage] = useState('');\r
  const [subjects, setSubjects] = useState([]);\r
\r
  useEffect(() => {\r
    loadSubjects(setSubjects);\r
  }, []);\r
\r
  // Handle the file input change event.\r
  // If no file is uploaded, or somehow the file is invalid, it will set an error message.\r
  // Else it will attempt to upload the subject, and set the message to the result of the upload.\r
  async function handleFileChosen(event) {\r
    const file = event.target.files[0];\r
    if (!file) {\r
      setUploadMessage('No file uploaded');\r
    } else {\r
      setUploadMessage(\`Uploading \${file.name}...\`);\r
      try {\r
        setUploadMessage(await uploadSubject(file));\r
        loadSubjects(setSubjects);\r
      } catch (err) {\r
        setUploadMessage(err.message);\r
      }\r
      event.target.value = '';\r
    }\r
    \r
  }\r
\r
  // Handle the download form submission event.\r
  // It will attempt to download the subject from the server, and set the message to the result of the download.\r
  async function handleDownload(event) {\r
    event.preventDefault();\r
    setDownloadMessage('Downloading...');\r
    try {\r
      setDownloadMessage(await downloadSubject(downloadName.trim(), downloadFormat));\r
    } catch (err) {\r
      setDownloadMessage(err.message);\r
    }\r
  }\r
\r
  return(\r
    <div>\r
      <h2>Drop a subject here to upload</h2>\r
      <input type="file" accept=".json,.jsonl,.csv" onChange={handleFileChosen} />\r
      <p>{uploadMessage}</p>\r
\r
      <h2>Download a subject</h2>\r
      <form onSubmit={handleDownload}>\r
        <SubjectDropdown \r
          SelectedSubject={[downloadName, setDownloadName]}\r
          subjectArray={subjects} \r
          handleSubjectChange={(e) => {setDownloadName(e.target.value)}} \r
          additionalOptions={[{ value: '', label: 'Choose a subject', disabled: true, hidden: true, top: true }]}\r
        />\r
        <select value={downloadFormat} onChange={(e) => setDownloadFormat(e.target.value)}>\r
          <option value="" disabled hidden>Choose a file type</option>\r
          <option value="csv">.csv</option>\r
          <option value="json">.json</option>\r
          <option value="jsonl">.jsonl</option>\r
        </select>\r
        <button type="submit" disabled={downloadName.trim() === '' || downloadFormat === ''}>\r
          Download\r
        </button>\r
      </form>\r
      <p>{downloadMessage}</p>\r
    </div>\r
  )\r
}`,"src/components/Login.jsx":`import { useState } from 'react';\r
import TabButton from './TabButton.jsx';\r
\r
\r
// This function will send a POST request to the backend with the username and password provided by the user.\r
// Currently the password comparison is plaintext, which is a security risk. \r
// In a production environment, we should hash passwords and compare those.\r
async function confirmLogin(props){\r
  // console.log("ConfirmLogin props: ", props.user_name, props.pass_word);\r
  let user_name = props.user_name;\r
  let pass_word = props.pass_word;\r
  // console.log("ConfirmLogin props: ", user_name, pass_word);\r
  let success = false;\r
  let failureReason = '';\r
\r
  const res = await fetch('/api/users/login', {\r
    method: 'POST',\r
    headers: { 'Content-Type': 'application/json' },\r
    body: JSON.stringify({ user_name, pass_word }),\r
  });\r
  const result = await res.json();\r
  if (res.ok) {\r
    success = true;\r
    failureReason = '';\r
  } else {\r
    success = false;\r
    failureReason = result.error || 'Unknown error';\r
  }\r
  return [success, failureReason];\r
}\r
\r
// This function will send a POST request to the backend with the username and password provided by the user.\r
// If the username is already in use, it will return an error message to the client. \r
// Otherwise, it will add the new user to the database.\r
async function confirmRegister(props){\r
  // console.log("ConfirmRegister props: ", props.username, props.password);\r
  let username = props.username;\r
  let password = props.password;\r
  let success = false;\r
  let failureReason = '';\r
\r
  try {\r
    const res = await fetch('/api/users/register', {\r
      method: 'POST',\r
      headers: { 'Content-Type': 'application/json' },\r
      body: JSON.stringify({ username, password }),\r
    });\r
    const result = await res.json();\r
    if (res.ok) {\r
      success = true;\r
      failureReason = '';\r
    } else {\r
      success = false;\r
      failureReason = result.error || 'Unknown error';\r
    }\r
  } catch (err) {\r
      console.error('Error during registration:', err);\r
    }\r
  return [success, failureReason];\r
}\r
\r
\r
\r
\r
export default function Login( { LoginState, view }) {\r
\r
  //setting username and password state to be used in the login function.\r
  let [username, setUsername] = useState('');\r
  let [password, setPassword] = useState('');\r
\r
\r
  // Function to handle login button click. \r
  // Calls an async function that communicates with the server.\r
  async function handleLogin(event) {\r
    event.preventDefault();\r
    try {\r
      const [success, failureReason] = await confirmLogin({\r
          user_name: username,\r
          pass_word: password\r
        });\r
\r
        if (success) {\r
          console.log('Login successful');\r
          view[1]('Create');\r
        } else {\r
          console.log(\`Login failed: \${failureReason}\`);\r
        }\r
        LoginState[1](success);\r
    } catch (err) {\r
      console.error('Error during login:', err);\r
      LoginState[1](false);\r
    }\r
  }\r
\r
\r
  // Function to handle register button click. \r
  // Calls an async function that communicates with the server.\r
  async function handleRegister() {\r
    try{\r
      const [success, failureReason] = await confirmRegister({\r
      username: username,\r
      password: password\r
      });\r
\r
      if (success) {\r
        console.log('Register successful');\r
        view[1]('Create');\r
      } else {\r
        console.log(\`Register failed: \${failureReason}\`);\r
      }\r
      LoginState[1](success);\r
    } catch (err) {\r
      console.error('Error during registration:', err);\r
      LoginState[1](false);\r
    }\r
  }\r
\r
\r
  /*\r
    ***********************************UPDATED***********************************\r
    Changed the password input type to "password" to hide the characters being typed.\r
    *****************************************************************************\r
    */\r
  return (\r
\r
      <form onSubmit={handleLogin}>\r
        <input \r
          type="text" \r
          placeholder="Username" \r
          value={username} \r
          onChange={(e) => setUsername(e.target.value)} \r
        />\r
        <input \r
          type="password" \r
          placeholder="Password" \r
          value={password} \r
          onChange={(e) => setPassword(e.target.value)}   \r
        />\r
         <button type="submit">Log in</button>\r
        <TabButton className="study-button" label="Register" type="button" onClick={() => handleRegister()} />\r
      </form>\r
  )\r
}`,"src/components/StudyCardBody.jsx":`import { useState, useEffect } from 'react';\r
\r
import StudyCard from './StudyCard';\r
\r
// Load the cards for the study session from the server.\r
async function loadSessionCards(session) {\r
  let subjects = [...new Set(session.map((item) => item.subject))];\r
  let allCards = [];\r
\r
  // For each subject in the study session, fetch the flashcards from the server and filter them based on the IDs in the session.\r
  for (const subject of subjects) {\r
    const response = await fetch('/api/databases/getflashcards', {\r
      method: 'POST',\r
      headers: { 'Content-Type': 'application/json' },\r
      body: JSON.stringify({ dbName: subject }),\r
    });\r
    const rows = await response.json();\r
    let wantedIds = session.filter((item) => item.subject === subject).map((item) => item.id);\r
    let wanted = rows.filter((row) => wantedIds.includes(row.id));\r
    allCards.push(...wanted.map((row) => ({ ...row, subject: subject })));\r
  }\r
\r
  return allCards;\r
}\r
\r
// The parent component for the study cards (StudyCard.jsx). \r
// It manages the state of the study session and renders the StudyCard component for the active card in the pile.\r
export default function StudyCardBody({ studySession }) {\r
  const [pile, setPile] = useState([]);\r
  const [isLoading, setIsLoading] = useState(true);\r
\r
  useEffect(() => {\r
    async function loadPile() {\r
      try {\r
        const cards = await loadSessionCards(studySession[0]);\r
        setPile(cards);\r
      } catch (err) {\r
        console.error('Error loading study cards:', err);\r
      }\r
      setIsLoading(false);\r
    }\r
\r
    loadPile();\r
  }, []);\r
\r
  // When the user keeps a card, move it to the end of the pile.\r
  function keepCard() {\r
    setPile([...pile.slice(1), pile[0]]);\r
  }\r
\r
  // When the user discards a card, remove it from the pile.\r
  function discardCard() {\r
    setPile(pile.slice(1));\r
  }\r
\r
  //Housekeeping messages below.\r
  if (studySession[0].length === 0) {\r
    return <p>Your study session is empty. Add some cards from Search first.</p>;\r
  }\r
\r
  if (isLoading) {\r
    return <p>Loading cards...</p>;\r
  }\r
\r
  if (pile.length === 0) {\r
    return <p>All done! The study pile is empty.</p>;\r
  }\r
\r
  let current = pile[0];\r
\r
  // Render the StudyCard component for the active card in the pile.\r
  return (\r
    <StudyCard\r
      key={\`\${current.subject}-\${current.id}\`}\r
      title={current.topic ? \`\${current.subject}: \${current.topic}\` : current.subject}\r
      question={current.keyword}\r
      answer={current.notes}\r
      onKeep={keepCard}\r
      onDiscard={discardCard}\r
    />\r
  );\r
}`,"src/components/SubjectDropdown.jsx":`import { useState, useEffect } from 'react';\r
\r
  // This function will create a dropdown menu of subjects for the user to select from.\r
  // subjectArray is a (currently mocked up) list of all available subjects as downloaded from the server (or in this case, local)\r
  // additionalOptions is an array of additional options to be added to the dropdown menu.\r
\r
export async function loadSubjects(setSubjects) {\r
  try {\r
    const response = await fetch('/api/databases/getsubjects');\r
    if (!response.ok) throw new Error('Failed to load subjects');\r
    setSubjects(await response.json());\r
  } catch (err) {\r
    console.error('Error loading subjects:', err);\r
  }\r
}\r
\r
  export default function SubjectDropdown({ SelectedSubject, subjectArray, handleSubjectChange, additionalOptions }) {\r
  let tempSubjects = subjectArray.map((subject) => (\r
    <option key={subject} value={subject}>{subject}</option>\r
  ));\r
\r
  if (additionalOptions) {\r
    additionalOptions.forEach((option) => {\r
      let subjectElement = (\r
        <option key={option.value} value={option.value} disabled={option.disabled} hidden={option.hidden}>\r
          {option.label}\r
        </option>\r
      );\r
      option.top ? tempSubjects.unshift(subjectElement) : tempSubjects.push(subjectElement)\r
    });\r
  }\r
\r
    //Adding a default option to the beginning of the array to prompt the user to select a subject. \r
    // This option is disabled and hidden once a subject is selected; only a placeholder for the dropdown menu.\r
    return(\r
        <select value = {SelectedSubject[0]} onChange={handleSubjectChange}>\r
          {tempSubjects}\r
        </select>\r
    )\r
  }`,"src/components/SearchAI.jsx":`// Exporting a button for the Search components form. This button is external, because it is meant to be a bit prettier.\r
// This button is used to trigger a semantic search using AI, allowing users to find cards based on meaning rather than exact keywords.\r
\r
export default function SearchAIButton({ handleClick }) {\r
  return (\r
      <button\r
        type="button"\r
        className="ai-search-button"\r
        onClick={handleClick}\r
        aria-label="Smart search (AI)"\r
        title="Smart search: finds cards by meaning, not exact words"\r
      >\r
        <svg viewBox="0 0 24 24" aria-hidden="true">\r
          <path d="M11 4l2.2 6.6L20 13l-6.8 2.4L11 22l-2.2-6.6L2 13l6.8-2.4z" />\r
          <path className="spark" d="M19 1l.8 2.2L22 4l-2.2.8L19 7l-.8-2.2L16 4l2.2-.8z" />\r
        </svg>\r
      </button>\r
  )\r
};`,"DOCKER.txt":`Step 0) Launch PowerShell\r
\r
\r
Step 1) Pull the image:\r
docker pull postgres:16\r
\r
Step 2) Start the container:\r
docker run -d --name study-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=StudyH%40rd123 -e POSTGRES_DB=studyapp -p 5432:5432 -v pgdata:/var/lib/postgresql/data --restart unless-stopped pgvector/pgvector:pg19\r
\r
Step 2.5) Enable pgVector extension (once per database)\r
docker exec -it study-db psql -U postgres -d studyapp -c "CREATE EXTENSION IF NOT EXISTS vector;"\r
\r
Step 3) Confirm that it is running:\r
docker ps\r
docker logs study-db\r
\r
Step 4) Confirm that database works:\r
SELECT extversion FROM pg_extension WHERE extname = 'vector';\r
CREATE TABLE items (id serial PRIMARY KEY, embedding vector(3));\r
INSERT INTO items (embedding) VALUES ('[1,2,3]'), ('[4,5,6]');\r
SELECT * FROM items ORDER BY embedding <-> '[3,1,2]' LIMIT 1;\r
\r
*************************\r
Daily commands\r
*************************\r
01) Connect to docker:\r
docker exec -it study-db psql -U postgres -d studyapp\r
\r
02) Exit:\r
\\q\r
\r
03) pgAdmin:\r
GUI tools like pgAdmin or DBeaver connect to localhost:5432 with the same user and password.\r
\r
04) Study app connecting to server:\r
Update the .env file, a la DATABASE_URL=postgres://postgres:changeme@localhost:5432/studyapp\r
\r
05) Start/stop:\r
docker stop study-db = stop\r
docker start study-db = start\r
\r
06) Partial stop:\r
docker rm -f study-db  = removes the container but keeps the pgdata volume. \r
docker volume rm pgdata  = afterwards deletes the data for good.`,"index.html":`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>study-app</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"><\/script>
  </body>
</html>
`,"package.json":`{
  "name": "study-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-draggable": "^4.4.5"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/devtools": "^0.8.3",
    "@vitejs/devtools-rolldown": "^0.8.3",
    "@vitejs/devtools-vite": "^0.8.3",
    "@vitejs/plugin-react": "^6.3.0",
    "eslint": "^10.15.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.8",
    "globals": "^17.14.0",
    "vite": "^8.4.0"
  }
}
`,"README.md":"# Study App\n\nThis is a Computer Science Capstone project illustrating my capacity as a Software Engineer.\nThis app is a flashcard study app, which builds on the fairly new and fascinating concept of vector databases. It retains all of the basic concepts one would expect from such an app, such as the ability to create cards, upload or download whole subjects (CSV, JSON, JSONL), search across every subject, and study with draggable flip cards: the user can swipe one way to keep a card, or the other to discard it.\nOn the backend, all data will be sorted into vector space(s), which should drastically increase the speed with which data can be returned to the end user.\n\n- **Frontend:** React + Vite (`K:\\study-app`)\n- **Backend:** Node.js + Express (`K:\\study-app\\server`)\n- **Database:** PostgreSQL. Each subject is its own table; accounts live in the `users` table.\n\n## Packages and libraries\n\n### Frontend\n\n| Package | Purpose |\n| --- | --- |\n| `react`, `react-dom` | UI components and rendering |\n| `react-draggable` | Draggable study cards (keep / discard swipes) |\n| `vite` | Dev server, `/api` proxy and production build |\n| `@vitejs/plugin-react` | React support for Vite (Fast Refresh / HMR) |\n| `eslint` | Linting (from the Vite template) |\n\n### Backend\n\n| Package | Purpose |\n| --- | --- |\n| `express` | Web server and API routes (`/api/users`, `/api/databases`, `/api/saveload`) |\n| `pg` | PostgreSQL client and connection pool (`server/db.js`) |\n| `bcrypt` | Password hashing (12 salt rounds) |\n| `express-session` | Login sessions; `requireLogin` and `protectTables` middleware rely on it |\n| `dotenv` | Loads database credentials and `SESSION_SECRET` from `server/.env` |\n\n### Requirements\n\n- Node.js 18 or newer (the server uses the built-in `fetch` and `performance`)\n- PostgreSQL 14 or newer\n\n## Installation\n\n1. **Install dependencies.**\n\n   ```bash\n   cd K:\\study-app\n   npm install\n\n   cd server\n   npm install\n   ```\n\n2. **Create the database** in PostgreSQL (psql or pgAdmin):\n\n   ```sql\n   CREATE DATABASE study_app;\n\n   \\c study_app\n\n   CREATE TABLE users (\n     id SERIAL PRIMARY KEY,\n     user_name TEXT UNIQUE NOT NULL,\n     pass_word TEXT NOT NULL,          -- bcrypt hash, never plain text\n     is_admin BOOLEAN DEFAULT false\n   );\n   ```\n\n   Subject tables are created automatically when you add a card or upload a subject file.\n\n3. **Create `server/.env`** (and make sure `.env` is listed in `.gitignore`):\n\n   ```env\n   PGHOST=localhost\n   PGPORT=5432\n   PGDATABASE=study_app\n   PGUSER=postgres\n   PGPASSWORD=your_postgres_password\n   SESSION_SECRET=a_long_random_string\n   ```\n\n   Generate a session secret with:\n\n   ```bash\n   node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\"\n   ```\n\n4. **Make an admin account (optional).** Register through the app, then run:\n\n   ```sql\n   UPDATE users SET is_admin = true WHERE user_name = 'your_name';\n   ```\n\n   Only admins can edit or delete the protected tables listed in `server/utils/protectTables.js`.\n\n## Launching\n\nRun the backend and frontend in two separate terminals.\n\n**Terminal 1: API server**\n\n```bash\ncd K:\\study-app\\server\nnode --watch index.js      # use your server entry file; --watch restarts on changes\n```\n\n**Terminal 2: React app**\n\n```bash\ncd K:\\study-app\nnpm run dev\n```\n\nOpen <http://localhost:5173>. Vite proxies every `/api` request to the Express server, so the browser only ever talks to port 5173.\n\n**Production build**\n\n```bash\nnpm run build      # output goes to dist/\nnpm run preview    # serves the build locally to check it\n```\n\n## Importing flashcards\n\nUse the **Save/Load** tab to upload `.csv`, `.json` or `.jsonl` files.\n\n- Each card needs `keyword` and `notes`, or `question` and `answer`.\n- Optional fields: `topic` and `level`.\n- If cards have a `subject` field, each subject goes into its own table (`Computer Science` becomes `computer_science`). Otherwise the file name is used as the table name.\n\n## Troubleshooting\n\n- **401 errors after restarting the server:** sessions are kept in memory, so log out and back in.\n- **`duplicate key value violates unique constraint \"users_pkey\"`:** the id counter is behind after a bulk import. Fix it with:\n  ```sql\n  SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT MAX(id) FROM users));\n  ```\n- **Subject names:** letters, numbers and `_` only; Postgres stores them in lowercase.\n","vite.config.js":`import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this \`apply\` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
`},ep=zu,rp=[{id:"enhancement-1",category:"Software Design & Engineering",title:"Enhancement One",summary:"Refactored the single-file client-side Flash Cards app into a modular full-stack React + Express architecture with user authentication, structured routing, and reusable UI components.",originalModal:{type:"app",kicker:"Enhancement One · Original Artifact",title:"Flash Cards (Interactive Preview)"},enhancedModal:{type:"code",kicker:"Enhancement One · Enhanced (Milestone 2)",title:"StudyApp — Modular React & Express Architecture",files:La,defaultFile:"src/App.jsx",featuredFiles:["src/App.jsx","src/components/Body.jsx","src/components/Header.jsx","src/components/StudyCard.jsx","server/server.js","server/routes/users.js"]},skills:["Architecture","Maintainability","Security"]},{id:"enhancement-2",category:"Algorithms & Data Structures",title:"Enhancement Two",summary:"Upgraded keyword-only lookup to semantic vector search using text embeddings and similarity scoring, paired with an AI search interface and optimized query ranking.",originalModal:{type:"code",kicker:"Enhancement Two · Original (Milestone 2)",title:"Milestone 2 — Keyword Search Baseline",files:La,defaultFile:"src/components/Search.jsx",featuredFiles:["src/components/Search.jsx","server/routes/databases.js","src/components/StudyCardBody.jsx","src/components/StudyCard.jsx"]},enhancedModal:{type:"code",kicker:"Enhancement Two · Enhanced (Milestone 3)",title:"Milestone 3 — Semantic Search & Embeddings",files:zu,defaultFile:"server/utils/embedding.js",featuredFiles:["server/utils/embedding.js","src/components/SearchAI.jsx","src/components/Search.jsx","server/routes/databases.js","server/server.js"]},skills:["Semantic Search","Vector Embeddings","Algorithmic Trade-offs"]},{id:"enhancement-3",category:"Databases",title:"Enhancement Three",summary:"Enhanced database persistence with parameterized PostgreSQL queries, pgvector embedding storage, table-name validation, and containerized deployment support.",originalModal:{type:"code",kicker:"Enhancement Three · Original (Milestone 2)",title:"Milestone 2 — Initial Database Layer",files:La,defaultFile:"server/db.js",featuredFiles:["server/db.js","server/routes/databases.js","server/routes/saveload.js","server/utils/protectTables.js","server/utils/checkName.js"]},enhancedModal:{type:"code",kicker:"Enhancement Three · Enhanced (Milestone 4)",title:"Milestone 4 — Enhanced Database & Vector Storage",files:ep,defaultFile:"server/routes/databases.js",featuredFiles:["server/routes/databases.js","server/db.js","server/routes/saveload.js","server/utils/protectTables.js","DOCKER.txt"]},skills:["PostgreSQL & pgvector","SQL Security","Full-Stack"]}];function tp(){const[g,x]=ue.useState(null);return ue.useEffect(()=>{if(!g||g.type!=="app")return;const f=L=>{L.key==="Escape"&&x(null)};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[g]),i.jsxs("section",{children:[i.jsx("h2",{children:"Capstone Artifacts & Narratives"}),i.jsx("p",{className:"muted",children:"Compare the original submissions with their enhanced capstone milestones directly in the browser."}),i.jsx("div",{className:"grid",children:rp.map(f=>i.jsxs("article",{className:"card",children:[i.jsx("span",{className:"badge",children:f.category}),i.jsx("h3",{children:f.title}),i.jsx("p",{children:f.summary}),i.jsx("div",{className:"meta",children:f.skills.map(L=>i.jsx("span",{children:L},L))}),i.jsxs("div",{className:"cta",style:{justifyContent:"flex-start",marginTop:"14px"},children:[i.jsx("button",{type:"button",className:"btn",onClick:()=>x(f.originalModal),children:"Original"}),i.jsx("button",{type:"button",className:"btn primary",onClick:()=>x(f.enhancedModal),children:"Enhanced"})]})]},f.id))}),(g==null?void 0:g.type)==="app"&&i.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-label":g.title,onClick:()=>x(null),children:i.jsxs("div",{className:"modal-window",onClick:f=>f.stopPropagation(),children:[i.jsxs("div",{className:"modal-header",children:[i.jsxs("div",{children:[i.jsx("span",{className:"modal-kicker",children:g.kicker}),i.jsx("h3",{children:g.title})]}),i.jsx("button",{type:"button",className:"chat-close",onClick:()=>x(null),"aria-label":"Close preview",children:"✕"})]}),i.jsx("div",{className:"modal-body",children:i.jsx(Gd,{})})]})}),(g==null?void 0:g.type)==="code"&&i.jsx(Zd,{kicker:g.kicker,title:g.title,files:g.files,defaultFile:g.defaultFile,featuredFiles:g.featuredFiles,onClose:()=>x(null)})]})}const np=[{badge:"Featured",title:"StudyApp",description:"Interactive flashcard study application featuring swipe-based review, semantic AI search, and local save/load support.",url:"https://github.com/PBesstDev/StudyApp",tags:["React","Semantic Search","UI/UX"]},{badge:"Mobile",title:"Android Inventory App",description:"Native Android inventory tracker with user authentication, SQLite CRUD persistence, and low-stock SMS alerts.",url:"https://github.com/PBesstDev/Android_Inventory_App",tags:["Android","SQLite","Mobile Dev"]}];function sp(){return i.jsxs("section",{children:[i.jsx("h2",{children:"Completed Projects"}),i.jsx("p",{className:"muted",children:"Selected repositories showcasing full-stack web and mobile application development."}),i.jsx("div",{className:"grid",children:np.map(g=>i.jsxs("a",{className:"card",href:g.url,target:"_blank",rel:"noopener noreferrer",children:[i.jsx("span",{className:"badge",children:g.badge}),i.jsx("h3",{children:g.title}),i.jsx("p",{children:g.description}),i.jsx("div",{className:"meta",children:g.tags.map(x=>i.jsx("span",{children:x},x))})]},g.title))})]})}function op({currentView:g,onNavigate:x}){switch(g){case"SelfAssessment":return i.jsx(Au,{onNavigate:x});case"CodeReview":return i.jsx(Xd,{});case"Artifacts":return i.jsx(tp,{});case"Projects":return i.jsx(sp,{});default:return i.jsx(Au,{onNavigate:x})}}const ap="",ip=[{role:"assistant",content:"Hi! I'm PBesstDev's portfolio assistant. Ask me about my SNHU capstone enhancements, StudyApp, or the Android Inventory App."}];function lp(g){const x=g.toLowerCase();return x.includes("studyapp")||x.includes("flashcard")?"StudyApp is a React flashcard app with draggable swipe-to-study cards, semantic AI search, and save/load support. Check it out on the Projects tab!":x.includes("android")||x.includes("inventory")?"The Android Inventory App is a native mobile app using SQLite for CRUD persistence, user authentication, and low-stock SMS notifications.":x.includes("capstone")||x.includes("artifact")?"The capstone covers Software Design & Engineering, Algorithms & Data Structures, and Databases—all accessible under the Capstone Artifacts tab.":"Demo mode is active! Set CHAT_API_URL in src/components/AiChatDrawer.jsx to connect this drawer to your Mini-PC Ollama tunnel or serverless LLM API."}function up(){const[g,x]=ue.useState(!1),[f,L]=ue.useState(ip),[R,F]=ue.useState(""),[G,te]=ue.useState(!1),U=ue.useRef(null);ue.useEffect(()=>{var q;(q=U.current)==null||q.scrollIntoView({behavior:"smooth"})},[f,g]);async function ce(q){q.preventDefault();const $=R.trim();if(!$||G)return;const H=[...f,{role:"user",content:$}];L(H),F(""),te(!0);try{ap||(await new Promise(he=>setTimeout(he,350)),L([...H,{role:"assistant",content:lp($)}]))}catch(he){console.error("Chat API error:",he),L([...H,{role:"assistant",content:"The AI assistant is currently offline. Feel free to explore the portfolio tabs or check out my GitHub repos!"}])}finally{te(!1)}}return i.jsxs(i.Fragment,{children:[g&&i.jsxs("aside",{className:"chat-drawer","aria-label":"Portfolio AI Assistant",children:[i.jsxs("div",{className:"chat-header",children:[i.jsxs("div",{className:"chat-title",children:[i.jsx("span",{className:"chat-status"}),i.jsx("strong",{children:"Portfolio Assistant"})]}),i.jsx("button",{type:"button",className:"chat-close",onClick:()=>x(!1),"aria-label":"Close chat",children:"✕"})]}),i.jsxs("div",{className:"chat-messages",children:[f.map((q,$)=>i.jsx("div",{className:`chat-bubble ${q.role}`,children:q.content},$)),G&&i.jsx("div",{className:"chat-bubble assistant",children:"Thinking..."}),i.jsx("div",{ref:U})]}),i.jsxs("form",{className:"chat-form",onSubmit:ce,children:[i.jsx("input",{type:"text",placeholder:"Ask about my projects...",value:R,onChange:q=>F(q.target.value),disabled:G}),i.jsx("button",{type:"submit",disabled:G||!R.trim(),children:"Send"})]})]}),i.jsx("button",{type:"button",className:"ai-chat-fab",onClick:()=>x(q=>!q),"aria-label":g?"Close AI chat assistant":"Open AI chat assistant",title:"Ask my AI Portfolio Assistant",children:i.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[i.jsx("path",{d:"M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"}),i.jsx("circle",{className:"spark",cx:"19",cy:"5",r:"1.5"}),i.jsx("circle",{className:"spark",cx:"5",cy:"19",r:"1.2"})]})})]})}function cp(){const[g,x]=ue.useState("SelfAssessment"),[f,L]=ue.useState("dark");ue.useEffect(()=>{document.documentElement.setAttribute("data-theme",f)},[f]);const R=()=>{L(F=>F==="dark"?"light":"dark")};return i.jsxs(i.Fragment,{children:[i.jsx(Qd,{currentTab:g,onTabSelect:x,theme:f,onToggleTheme:R}),i.jsx("main",{children:i.jsx(op,{currentView:g,onNavigate:x})}),i.jsx("footer",{children:i.jsxs("p",{children:["© ",new Date().getFullYear()," PBesstDev · Computer Science ePortfolio"]})}),i.jsx(up,{})]})}qd.createRoot(document.getElementById("root")).render(i.jsx(ue.StrictMode,{children:i.jsx(cp,{})}));
