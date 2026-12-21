(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var vh={exports:{}},ml={};var mv;function Zy(){if(mv)return ml;mv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return ml.Fragment=n,ml.jsx=a,ml.jsxs=a,ml}var gv;function Ky(){return gv||(gv=1,vh.exports=Zy()),vh.exports}var H=Ky(),xh={exports:{}},de={};var _v;function Qy(){if(_v)return de;_v=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(G){return G===null||typeof G!="object"?null:(G=y&&G[y]||G["@@iterator"],typeof G=="function"?G:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function U(G,mt,P){this.props=G,this.context=mt,this.refs=x,this.updater=P||C}U.prototype.isReactComponent={},U.prototype.setState=function(G,mt){if(typeof G!="object"&&typeof G!="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,mt,"setState")},U.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};function L(){}L.prototype=U.prototype;function w(G,mt,P){this.props=G,this.context=mt,this.refs=x,this.updater=P||C}var O=w.prototype=new L;O.constructor=w,M(O,U.prototype),O.isPureReactComponent=!0;var B=Array.isArray;function I(){}var K={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function D(G,mt,P){var V=P.ref;return{$$typeof:o,type:G,key:mt,ref:V!==void 0?V:null,props:P}}function X(G,mt){return D(G.type,mt,G.props)}function ot(G){return typeof G=="object"&&G!==null&&G.$$typeof===o}function rt(G){var mt={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(P){return mt[P]})}var dt=/\/+/g;function ct(G,mt){return typeof G=="object"&&G!==null&&G.key!=null?rt(""+G.key):mt.toString(36)}function j(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status=="string"?G.then(I,I):(G.status="pending",G.then(function(mt){G.status==="pending"&&(G.status="fulfilled",G.value=mt)},function(mt){G.status==="pending"&&(G.status="rejected",G.reason=mt)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function Y(G,mt,P,V,pt){var Rt=typeof G;(Rt==="undefined"||Rt==="boolean")&&(G=null);var yt=!1;if(G===null)yt=!0;else switch(Rt){case"bigint":case"string":case"number":yt=!0;break;case"object":switch(G.$$typeof){case o:case n:yt=!0;break;case v:return yt=G._init,Y(yt(G._payload),mt,P,V,pt)}}if(yt)return pt=pt(G),yt=V===""?"."+ct(G,0):V,B(pt)?(P="",yt!=null&&(P=yt.replace(dt,"$&/")+"/"),Y(pt,mt,P,"",function(se){return se})):pt!=null&&(ot(pt)&&(pt=X(pt,P+(pt.key==null||G&&G.key===pt.key?"":(""+pt.key).replace(dt,"$&/")+"/")+yt)),mt.push(pt)),1;yt=0;var Et=V===""?".":V+":";if(B(G))for(var Ht=0;Ht<G.length;Ht++)V=G[Ht],Rt=Et+ct(V,Ht),yt+=Y(V,mt,P,Rt,pt);else if(Ht=b(G),typeof Ht=="function")for(G=Ht.call(G),Ht=0;!(V=G.next()).done;)V=V.value,Rt=Et+ct(V,Ht++),yt+=Y(V,mt,P,Rt,pt);else if(Rt==="object"){if(typeof G.then=="function")return Y(j(G),mt,P,V,pt);throw mt=String(G),Error("Objects are not valid as a React child (found: "+(mt==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":mt)+"). If you meant to render a collection of children, use an array instead.")}return yt}function nt(G,mt,P){if(G==null)return G;var V=[],pt=0;return Y(G,V,"","",function(Rt){return mt.call(P,Rt,pt++)}),V}function Mt(G){if(G._status===-1){var mt=G._result,P=mt();P.then(function(V){(G._status===0||G._status===-1)&&(G._status=1,G._result=V,P.status===void 0&&(P.status="fulfilled",P.value=V))},function(V){(G._status===0||G._status===-1)&&(G._status=2,G._result=V,P.status===void 0&&(P.status="rejected",P.reason=V))}),G._status===-1&&(G._status=0,G._result=P)}if(G._status===1)return G._result.default;throw G._result}var xt=typeof reportError=="function"?reportError:function(G){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var mt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G=="object"&&G!==null&&typeof G.message=="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(mt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",G);return}console.error(G)};function At(G){var mt=K.T,P={};P.types=mt!==null?mt.types:null,K.T=P;try{var V=G(),pt=K.S;pt!==null&&pt(P,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(I,xt)}catch(Rt){xt(Rt)}finally{mt!==null&&P.types!==null&&(mt.types=P.types),K.T=mt}}function Qt(G){var mt=K.T;if(mt!==null){var P=mt.types;P===null?mt.types=[G]:P.indexOf(G)===-1&&P.push(G)}else At(Qt.bind(null,G))}var ie={map:nt,forEach:function(G,mt,P){nt(G,function(){mt.apply(this,arguments)},P)},count:function(G){var mt=0;return nt(G,function(){mt++}),mt},toArray:function(G){return nt(G,function(mt){return mt})||[]},only:function(G){if(!ot(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};return de.Activity=m,de.Children=ie,de.Component=U,de.Fragment=a,de.Profiler=u,de.PureComponent=w,de.StrictMode=s,de.Suspense=g,de.ViewTransition=S,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K,de.__COMPILER_RUNTIME={__proto__:null,c:function(G){return K.H.useMemoCache(G)}},de.addTransitionType=Qt,de.cache=function(G){return function(){return G.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(G,mt,P){if(G==null)throw Error("The argument must be a React element, but you passed "+G+".");var V=M({},G.props),pt=G.key;if(mt!=null)for(Rt in mt.key!==void 0&&(pt=""+mt.key),mt)!A.call(mt,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&mt.ref===void 0||(V[Rt]=mt[Rt]);var Rt=arguments.length-2;if(Rt===1)V.children=P;else if(1<Rt){for(var yt=Array(Rt),Et=0;Et<Rt;Et++)yt[Et]=arguments[Et+2];V.children=yt}return D(G.type,pt,V)},de.createContext=function(G){return G={$$typeof:d,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:f,_context:G},G},de.createElement=function(G,mt,P){var V,pt={},Rt=null;if(mt!=null)for(V in mt.key!==void 0&&(Rt=""+mt.key),mt)A.call(mt,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(pt[V]=mt[V]);var yt=arguments.length-2;if(yt===1)pt.children=P;else if(1<yt){for(var Et=Array(yt),Ht=0;Ht<yt;Ht++)Et[Ht]=arguments[Ht+2];pt.children=Et}if(G&&G.defaultProps)for(V in yt=G.defaultProps,yt)pt[V]===void 0&&(pt[V]=yt[V]);return D(G,Rt,pt)},de.createRef=function(){return{current:null}},de.forwardRef=function(G){return{$$typeof:h,render:G}},de.isValidElement=ot,de.lazy=function(G){return{$$typeof:v,_payload:{_status:-1,_result:G},_init:Mt}},de.memo=function(G,mt){return{$$typeof:p,type:G,compare:mt===void 0?null:mt}},de.startTransition=At,de.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()},de.use=function(G){return K.H.use(G)},de.useActionState=function(G,mt,P){return K.H.useActionState(G,mt,P)},de.useCallback=function(G,mt){return K.H.useCallback(G,mt)},de.useContext=function(G){return K.H.useContext(G)},de.useDebugValue=function(){},de.useDeferredValue=function(G,mt){return K.H.useDeferredValue(G,mt)},de.useEffect=function(G,mt){return K.H.useEffect(G,mt)},de.useEffectEvent=function(G){return K.H.useEffectEvent(G)},de.useId=function(){return K.H.useId()},de.useImperativeHandle=function(G,mt,P){return K.H.useImperativeHandle(G,mt,P)},de.useInsertionEffect=function(G,mt){return K.H.useInsertionEffect(G,mt)},de.useLayoutEffect=function(G,mt){return K.H.useLayoutEffect(G,mt)},de.useMemo=function(G,mt){return K.H.useMemo(G,mt)},de.useOptimistic=function(G,mt){return K.H.useOptimistic(G,mt)},de.useReducer=function(G,mt,P){return K.H.useReducer(G,mt,P)},de.useRef=function(G){return K.H.useRef(G)},de.useState=function(G){return K.H.useState(G)},de.useSyncExternalStore=function(G,mt,P){return K.H.useSyncExternalStore(G,mt,P)},de.useTransition=function(){return K.H.useTransition()},de.version="19.3.1",de}var vv;function Qp(){return vv||(vv=1,xh.exports=Qy()),xh.exports}var ye=Qp(),Sh={exports:{}},gl={},Mh={exports:{}},yh={};var xv;function Jy(){return xv||(xv=1,(function(o){function n(j,Y){var nt=j.length;j.push(Y);t:for(;0<nt;){var Mt=nt-1>>>1,xt=j[Mt];if(0<u(xt,Y))j[Mt]=Y,j[nt]=xt,nt=Mt;else break t}}function a(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var Y=j[0],nt=j.pop();if(nt!==Y){j[0]=nt;t:for(var Mt=0,xt=j.length,At=xt>>>1;Mt<At;){var Qt=2*(Mt+1)-1,ie=j[Qt],G=Qt+1,mt=j[G];if(0>u(ie,nt))G<xt&&0>u(mt,ie)?(j[Mt]=mt,j[G]=nt,Mt=G):(j[Mt]=ie,j[Qt]=nt,Mt=Qt);else if(G<xt&&0>u(mt,nt))j[Mt]=mt,j[G]=nt,Mt=G;else break t}}return Y}function u(j,Y){var nt=j.sortIndex-Y.sortIndex;return nt!==0?nt:j.id-Y.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],p=[],v=1,m=null,S=3,y=!1,b=!1,C=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(j){for(var Y=a(p);Y!==null;){if(Y.callback===null)s(p);else if(Y.startTime<=j)s(p),Y.sortIndex=Y.expirationTime,n(g,Y);else break;Y=a(p)}}function O(j){if(C=!1,w(j),!b)if(a(g)!==null)b=!0,B||(B=!0,ot());else{var Y=a(p);Y!==null&&ct(O,Y.startTime-j)}}var B=!1,I=-1,K=5,A=-1;function D(){return M?!0:!(o.unstable_now()-A<K)}function X(){if(M=!1,B){var j=o.unstable_now();A=j;var Y=!0;try{t:{b=!1,C&&(C=!1,U(I),I=-1),y=!0;var nt=S;try{e:{for(w(j),m=a(g);m!==null&&!(m.expirationTime>j&&D());){var Mt=m.callback;if(typeof Mt=="function"){m.callback=null,S=m.priorityLevel;var xt=Mt(m.expirationTime<=j);if(j=o.unstable_now(),typeof xt=="function"){m.callback=xt,w(j),Y=!0;break e}m===a(g)&&s(g),w(j)}else s(g);m=a(g)}if(m!==null)Y=!0;else{var At=a(p);At!==null&&ct(O,At.startTime-j),Y=!1}}break t}finally{m=null,S=nt,y=!1}Y=void 0}}finally{Y?ot():B=!1}}}var ot;if(typeof L=="function")ot=function(){L(X)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,dt=rt.port2;rt.port1.onmessage=X,ot=function(){dt.postMessage(null)}}else ot=function(){x(X,0)};function ct(j,Y){I=x(function(){j(o.unstable_now())},Y)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(j){switch(S){case 1:case 2:case 3:var Y=3;break;default:Y=S}var nt=S;S=Y;try{return j()}finally{S=nt}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,Y){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var nt=S;S=j;try{return Y()}finally{S=nt}},o.unstable_scheduleCallback=function(j,Y,nt){var Mt=o.unstable_now();switch(typeof nt=="object"&&nt!==null?(nt=nt.delay,nt=typeof nt=="number"&&0<nt?Mt+nt:Mt):nt=Mt,j){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=nt+xt,j={id:v++,callback:Y,priorityLevel:j,startTime:nt,expirationTime:xt,sortIndex:-1},nt>Mt?(j.sortIndex=nt,n(p,j),a(g)===null&&j===a(p)&&(C?(U(I),I=-1):C=!0,ct(O,nt-Mt))):(j.sortIndex=xt,n(g,j),b||y||(b=!0,B||(B=!0,ot()))),j},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(j){var Y=S;return function(){var nt=S;S=Y;try{return j.apply(this,arguments)}finally{S=nt}}}})(yh)),yh}var Sv;function $y(){return Sv||(Sv=1,Mh.exports=Jy()),Mh.exports}var Eh={exports:{}},Un={};var Mv;function tE(){if(Mv)return Un;Mv=1;var o=Qp();function n(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,m,S){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:y==null?null:y===d?d:""+y,children:v,containerInfo:m,implementation:S}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(v){return{$$typeof:f,_reason:v}},Un.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return h(v,m,null,S)},Un.flushSync=function(v){var m=g.T,S=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=m,s.p=S,s.d.f()}},Un.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Un.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Un.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,y=p(S,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:C}):S==="script"&&s.d.X(v,{crossOrigin:y,integrity:b,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Un.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Un.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,y=p(S,m.crossOrigin);s.d.L(v,S,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Un.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=p(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Un.requestFormReset=function(v){s.d.r(v)},Un.unstable_batchedUpdates=function(v,m){return v(m)},Un.useFormState=function(v,m,S){return g.H.useFormState(v,m,S)},Un.useFormStatus=function(){return g.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var yv;function eE(){if(yv)return Eh.exports;yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Eh.exports=tE(),Eh.exports}var Ev;function nE(){if(Ev)return gl;Ev=1;var o=$y(),n=Qp(),a=eE();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function p(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return g(l),t;if(c===r)return g(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var _=!1,T=l.child;T;){if(T===i){_=!0,i=l,r=c;break}if(T===r){_=!0,r=l,i=c;break}T=T.sibling}if(!_){for(T=c.child;T;){if(T===i){_=!0,i=c,r=l;break}if(T===r){_=!0,r=c,i=l;break}T=T.sibling}if(!_)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=S(t);return i===null||C(e,t,i.child,{foundSelf:!1}),e}function C(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,e,i.child,r))return!0;i=i.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,U=null;function L(t,e,i){return t===i?!0:t===e?(x=t,!0):!1}function w(t,e,i){return t===i?(U=t,!1):t===e?(U!==null&&(x=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var I=Object.assign,K=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),nt=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),Qt=Symbol.for("react.legacy_hidden"),ie=Symbol.for("react.memo_cache_sentinel"),G=Symbol.for("react.view_transition"),mt=Symbol.for("react.recoverable"),P=Symbol.iterator;function V(t){return t===null||typeof t!="object"?null:(t=P&&t[P]||t["@@iterator"],typeof t=="function"?t:null)}var pt=Symbol.for("react.client.reference");function Rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===pt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case rt:return"Profiler";case ot:return"StrictMode";case Y:return"Suspense";case nt:return"SuspenseList";case At:return"Activity";case G:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case D:return"Portal";case ct:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case j:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return e=t.displayName||null,e!==null?e:Rt(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return Rt(t(e))}catch{}}return null}var yt=Array.isArray,Et=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},Ee=[],ae=-1;function Jt(t){return{current:t}}function ue(t){0>ae||(t.current=Ee[ae],Ee[ae]=null,ae--)}function F(t,e){ae++,Ee[ae]=t.current,t.current=e}var ee=Jt(null),he=Jt(null),ce=Jt(null),Pt=Jt(null);function N(t,e){switch(F(ce,e),F(he,t),F(ee,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?T_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=T_(e),t=b_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ue(ee),F(ee,t)}function E(){ue(ee),ue(he),ue(ce)}function W(t){var e=t.memoizedState;e!==null&&(Ys._currentValue=e.memoizedState,F(Pt,t)),e=ee.current;var i=b_(e,t.type);e!==i&&(F(he,t),F(ee,i))}function ht(t){he.current===t&&(ue(ee),ue(he)),Pt.current===t&&(ue(Pt),Ys._currentValue=se)}var vt,ft;function Bt(t){if(vt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);vt=e&&e[1]||"",ft=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ft}var wt=!1;function qt(t,e){if(!t||wt)return"";wt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ot){var Z=Ot}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Ot){Z=Ot}_t=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Z=Ot}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ot){if(Ot&&Z&&typeof Ot.stack=="string")return[Ot.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],T=c[1];if(_&&T){var z=_.split(`
`),J=T.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<J.length&&!J[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===J.length)for(r=z.length-1,l=J.length-1;1<=r&&0<=l&&z[r]!==J[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==J[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==J[l]){var st=`
`+z[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{wt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Bt(i):""}function oe(t,e){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==e&&e!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return qt(t.type,!1);case 11:return qt(t.type.render,!1);case 1:return qt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function bt(t){try{var e="",i=null;do e+=oe(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ut=Object.prototype.hasOwnProperty,jt=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,Lt=o.unstable_shouldYield,ve=o.unstable_requestPaint,q=o.unstable_now,Ft=o.unstable_getCurrentPriorityLevel,Ct=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,St=o.unstable_LowPriority,Nt=o.unstable_IdlePriority,fe=o.log,qe=o.unstable_setDisableYieldValue,we=null,tn=null;function Sn(t){if(typeof fe=="function"&&qe(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(we,t)}catch{}}var Hn=Math.clz32?Math.clz32:qc,zl=Math.log,To=Math.LN2;function qc(t){return t>>>=0,t===0?32:31-(zl(t)/To|0)|0}var Tr=256,br=262144,gi=4194304;function Ni(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ar(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~c,r!==0?l=Ni(r):(_&=T,_!==0?l=Ni(_):i||(i=T&~t,i!==0&&(l=Ni(i))))):(T=r&~c,T!==0?l=Ni(T):_!==0?l=Ni(_):i||(i=r&~t,i!==0&&(l=Ni(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ia(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Rr(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-Hn(i),l=1<<r;e|=t[r],i&=~l}return e}function Il(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cr(){var t=gi;return gi<<=1,(gi&62914560)===0&&(gi=4194304),t}function cs(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function Fa(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function jc(t,e,i,r,l,c){var _=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var T=t.entanglements,z=t.expirationTimes,J=t.hiddenUpdates;for(i=_&~i;0<i;){var st=31-Hn(i),_t=1<<st;T[st]=0,z[st]=-1;var Z=J[st];if(Z!==null)for(J[st]=null,st=0;st<Z.length;st++){var at=Z[st];at!==null&&(at.lane&=-536870913)}i&=~_t}r!==0&&Fl(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~e))}function Fl(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-Hn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Bl(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-Hn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Hl(t,e){var i=e&-e;return i=(i&42)!==0?1:bo(i),(i&(t.suspendedLanes|e))!==0?0:i}function bo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ao(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function R(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:lv(t.type))}function $(t,e){var i=Ht.p;try{return Ht.p=t,e()}finally{Ht.p=i}}var lt=Math.random().toString(36).slice(2),it="__reactFiber$"+lt,tt="__reactProps$"+lt,Dt="__reactContainer$"+lt,Xt="__reactEvents$"+lt,zt="__reactListeners$"+lt,Yt="__reactHandles$"+lt,Kt="__reactResources$"+lt,ne="__reactMarker$"+lt,$t="__reactLoad$"+lt;function me(t){delete t[it],delete t[tt],delete t[zt],delete t[Yt]}function Ae(t){var e;if(e=t[it])return e;for(var i=t.parentNode;i;){if(e=i[Dt]||i[it]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=V_(t);t!==null;){if(i=t[it])return i;t=V_(t)}return e}t=i,i=t.parentNode}return null}function Be(t){if(t=t[it]||t[Dt]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function je(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Ue(t){var e=t[Kt];return e||(e=t[Kt]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Vt(t){t[ne]=!0}function Pe(t){t[$t]=void 0}var De=new Set,On={};function Yn(t,e){cn(t,e),cn(t+"Capture",e)}function cn(t,e){for(On[t]=e,t=0;t<e.length;t++)De.add(e[t])}var wr=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),He={},bn={};function Wn(t){return Ut.call(bn,t)?!0:Ut.call(He,t)?!1:wr.test(t)?bn[t]=!0:(He[t]=!0,!1)}var le=!1;function An(){var t=le;return le=!1,t}function Ba(t,e,i){if(Wn(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function _i(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function da(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fm(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function mS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(_){i=""+_,c.call(this,_)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(_){i=""+_},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Yc(t){if(!t._valueTracker){var e=fm(t)?"checked":"value";t._valueTracker=mS(t,e,""+t[e])}}function dm(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=fm(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var gS=/[\n"\\]/g;function vi(t){return t.replace(gS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Wc(t,e,i,r,l,c,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),e!=null?_==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ni(e)):t.value!==""+ni(e)&&(t.value=""+ni(e)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),e!=null?_==="number"&&t.value==e?Zc(t,ni(t.value)):Zc(t,ni(e)):i!=null?Zc(t,ni(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ni(T):t.removeAttribute("name")}function hm(t,e,i,r,l,c,_,T){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Yc(t);return}i=i!=null?""+ni(i):"",e=e!=null?""+ni(e):i,T||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Yc(t)}function Zc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function fs(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+ni(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function pm(t,e,i){if(e!=null&&(e=""+ni(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+ni(i):""}function mm(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(yt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=ni(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Yc(t)}function ds(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var _S=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gm(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||_S.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function _m(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",le=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(gm(t,l,r),le=!0)}else for(var c in e)e.hasOwnProperty(c)&&gm(t,c,e[c])}function Kc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(t){return xS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var Qc=null;function Jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hs=null,ps=null;function vm(t){var e=Be(t);if(e&&(t=e.stateNode)){var i=t[tt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Wc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+vi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[tt]||null;if(!l)throw Error(s(90));Wc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&dm(r)}break t;case"textarea":pm(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&fs(t,!!i.multiple,e,!1)}}}var $c=!1;function xm(t,e,i){if($c)return t(e,i);$c=!0;try{var r=t(e);return r}finally{if($c=!1,(hs!==null||ps!==null)&&(Gu(),hs&&(e=hs,t=ps,ps=hs=null,vm(e),t)))for(e=0;e<t.length;e++)vm(t[e])}}function Ro(t,e){var i=t.stateNode;if(i===null)return null;var r=i[tt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(ha)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){tf=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{tf=!1}var Ha=null,ef=null,Vl=null;function Sm(){if(Vl)return Vl;var t,e=ef,i=e.length,r,l="value"in Ha?Ha.value:Ha.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var _=i-t;for(r=1;r<=_&&e[i-r]===l[c-r];r++);return Vl=l.slice(t,1<r?1-r:void 0)}function Xl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function kl(){return!0}function Mm(){return!1}function Gn(t){function e(i,r,l,c,_){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(i=t[T],this[T]=i?i(c):c[T]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?kl:Mm,this.isPropagationStopped=Mm,this}return I(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),e}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ql=Gn(Ga),wo=I({},Ga,{view:0,detail:0}),SS=Gn(wo),nf,af,Do,jl=I({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(nf=t.screenX-Do.screenX,af=t.screenY-Do.screenY):af=nf=0,Do=t),nf)},movementY:function(t){return"movementY"in t?t.movementY:af}}),ym=Gn(jl),MS=I({},jl,{dataTransfer:0}),yS=Gn(MS),ES=I({},wo,{relatedTarget:0}),rf=Gn(ES),TS=I({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=Gn(TS),AS=I({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),RS=Gn(AS),CS=I({},Ga,{data:0}),Em=Gn(CS),wS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},DS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},NS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function US(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=NS[t])?!!e[t]:!1}function sf(){return US}var LS=I({},wo,{key:function(t){if(t.key){var e=wS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Xl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?DS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Xl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),OS=Gn(LS),PS=I({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tm=Gn(PS),zS=I({},Ga,{submitter:0}),IS=Gn(zS),FS=I({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),BS=Gn(FS),HS=I({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),GS=Gn(HS),VS=I({},jl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),XS=Gn(VS),kS=I({},Ga,{newState:0,oldState:0,source:0}),qS=Gn(kS),jS=[9,13,27,32],of=ha&&"CompositionEvent"in window,No=null;ha&&"documentMode"in document&&(No=document.documentMode);var YS=ha&&"TextEvent"in window&&!No,bm=ha&&(!of||No&&8<No&&11>=No),Am=" ",Rm=!1;function Cm(t,e){switch(t){case"keyup":return jS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ms=!1;function WS(t,e){switch(t){case"compositionend":return wm(e);case"keypress":return e.which!==32?null:(Rm=!0,Am);case"textInput":return t=e.data,t===Am&&Rm?null:t;default:return null}}function ZS(t,e){if(ms)return t==="compositionend"||!of&&Cm(t,e)?(t=Sm(),Vl=ef=Ha=null,ms=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return bm&&e.locale!=="ko"?null:e.data;default:return null}}var KS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!KS[t.type]:e==="textarea"}function Nm(t,e,i,r){hs?ps?ps.push(r):ps=[r]:hs=r,e=Yu(e,"onChange"),0<e.length&&(i=new ql("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var Uo=null,Lo=null;function QS(t){v_(t,0)}function Yl(t){var e=je(t);if(dm(e))return t}function Um(t,e){if(t==="change")return e}var Lm=!1;if(ha){var lf;if(ha){var uf="oninput"in document;if(!uf){var Om=document.createElement("div");Om.setAttribute("oninput","return;"),uf=typeof Om.oninput=="function"}lf=uf}else lf=!1;Lm=lf&&(!document.documentMode||9<document.documentMode)}function Pm(){Uo&&(Uo.detachEvent("onpropertychange",zm),Lo=Uo=null)}function zm(t){if(t.propertyName==="value"&&Yl(Lo)){var e=[];Nm(e,Lo,t,Jc(t)),xm(QS,e)}}function JS(t,e,i){t==="focusin"?(Pm(),Uo=e,Lo=i,Uo.attachEvent("onpropertychange",zm)):t==="focusout"&&Pm()}function $S(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Yl(Lo)}function tM(t,e){if(t==="click")return Yl(e)}function eM(t,e){if(t==="input"||t==="change")return Yl(e)}function nM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ii=typeof Object.is=="function"?Object.is:nM;function Oo(t,e){if(ii(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ut.call(e,l)||!ii(t[l],e[l]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,e){var i=Im(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=Im(i)}}function Bm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Bm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Hm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=cf(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=cf(t.document)}return e}function ff(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var iM=ha&&"documentMode"in document&&11>=document.documentMode,gs=null,df=null,Po=null,hf=!1;function Gm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;hf||gs==null||gs!==cf(r)||(r=gs,"selectionStart"in r&&ff(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=Yu(df,"onSelect"),0<r.length&&(e=new ql("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=gs)))}function Dr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var _s={animationend:Dr("Animation","AnimationEnd"),animationiteration:Dr("Animation","AnimationIteration"),animationstart:Dr("Animation","AnimationStart"),transitionrun:Dr("Transition","TransitionRun"),transitionstart:Dr("Transition","TransitionStart"),transitioncancel:Dr("Transition","TransitionCancel"),transitionend:Dr("Transition","TransitionEnd")},pf={},Vm={};ha&&(Vm=document.createElement("div").style,"AnimationEvent"in window||(delete _s.animationend.animation,delete _s.animationiteration.animation,delete _s.animationstart.animation),"TransitionEvent"in window||delete _s.transitionend.transition);function Nr(t){if(pf[t])return pf[t];if(!_s[t])return t;var e=_s[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Vm)return pf[t]=e[i];return t}var Xm=Nr("animationend"),km=Nr("animationiteration"),qm=Nr("animationstart"),aM=Nr("transitionrun"),rM=Nr("transitionstart"),sM=Nr("transitioncancel"),jm=Nr("transitionend"),Ym=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ui(t,e){Ym.set(t,e),Yn(e,[t])}var oM=0;function pa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=zi.identifierPrefix;var i=oM++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Wm(t){if(t==null||typeof t=="string")return t;var e=null,i=Is;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ma(t,e){return t=Wm(t),e=Wm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],vs=0,gf=0;function Zl(){for(var t=vs,e=gf=vs=0;e<t;){var i=xi[e];xi[e++]=null;var r=xi[e];xi[e++]=null;var l=xi[e];xi[e++]=null;var c=xi[e];if(xi[e++]=null,r!==null&&l!==null){var _=r.pending;_===null?l.next=l:(l.next=_.next,_.next=l),r.pending=l}c!==0&&Zm(i,l,c)}}function Kl(t,e,i,r){xi[vs++]=t,xi[vs++]=e,xi[vs++]=i,xi[vs++]=r,gf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function _f(t,e,i,r){return Kl(t,e,i,r),Ql(t)}function Ur(t,e){return Kl(t,null,null,e),Ql(t)}function Zm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-Hn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Ql(t){if(50<il)throw il=0,Hu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var xs={};function lM(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,e,i,r){return new lM(t,e,i,r)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ga(t,e){var i=t.alternate;return i===null?(i=Zn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Km(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Jl(t,e,i,r,l,c){var _=0;if(r=t,typeof r=="function")vf(r)&&(_=1);else if(typeof r=="string")_=zy(t,i,ee.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case At:return t=Zn(31,i,e,l),t.elementType=At,t.lanes=c,t;case X:return Lr(i.children,l,c,e);case ot:_=8,l|=24;break;case rt:return t=Zn(12,i,e,l|2),t.elementType=rt,t.lanes=c,t;case Y:return t=Zn(13,i,e,l),t.elementType=Y,t.lanes=c,t;case nt:return t=Zn(19,i,e,l),t.elementType=nt,t.lanes=c,t;case Qt:case G:return t=l|32,t=Zn(30,i,e,t),t.elementType=G,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:_=10;break t;case dt:_=9;break t;case j:_=11;break t;case Mt:_=14;break t;case xt:_=16,r=null;break t}_=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Zn(_,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function Lr(t,e,i,r){return t=Zn(7,t,r,e),t.lanes=i,t}function xf(t,e,i){return t=Zn(6,t,null,e),t.lanes=i,t}function Qm(t){var e=Zn(18,null,null,0);return e.stateNode=t,e}function Sf(t,e,i){return e=Zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Jm=new WeakMap;function Si(t,e){if(typeof t=="object"&&t!==null){var i=Jm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:bt(e)},Jm.set(t,e),e)}return{value:t,source:e,stack:bt(e)}}var Ss=[],Ms=0,$l=null,zo=0,Mi=[],yi=0,Va=null,ji=1,Yi="";function _a(t,e){Ss[Ms++]=zo,Ss[Ms++]=$l,$l=t,zo=e}function $m(t,e,i){Mi[yi++]=ji,Mi[yi++]=Yi,Mi[yi++]=Va,Va=t;var r=ji;t=Yi;var l=32-Hn(r)-1;r&=~(1<<l),i+=1;var c=32-Hn(e)+l;if(30<c){var _=l-l%5;c=(r&(1<<_)-1).toString(32),r>>=_,l-=_,ji=1<<32-Hn(e)+l|i<<l|r,Yi=c+t}else ji=1<<c|i<<l|r,Yi=t}function tu(t){t.return!==null&&(_a(t,1),$m(t,1,0))}function Mf(t){for(;t===$l;)$l=Ss[--Ms],Ss[Ms]=null,zo=Ss[--Ms],Ss[Ms]=null;for(;t===Va;)Va=Mi[--yi],Mi[yi]=null,Yi=Mi[--yi],Mi[yi]=null,ji=Mi[--yi],Mi[yi]=null}function t0(t,e){Mi[yi++]=ji,Mi[yi++]=Yi,Mi[yi++]=Va,ji=e.id,Yi=e.overflow,Va=t}var Mn=null,Je=null,Me=!1,Xa=null,Ei=!1,yf=Error(s(519));function ka(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(Si(e,t)),yf}function e0(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[it]=t,e[tt]=r,i){case"dialog":be("cancel",e),be("close",e);break;case"iframe":case"object":case"embed":be("load",e);break;case"video":case"audio":for(i=0;i<rl.length;i++)be(rl[i],e);break;case"source":be("error",e);break;case"img":case"image":case"link":be("error",e),be("load",e);break;case"details":be("toggle",e);break;case"input":be("invalid",e),hm(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",e);break;case"textarea":be("invalid",e),mm(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||y_(e.textContent,i)?(r.popover!=null&&(be("beforetoggle",e),be("toggle",e)),r.onScroll!=null&&be("scroll",e),r.onScrollEnd!=null&&be("scrollend",e),r.onClick!=null&&(e.onclick=qi),e=!0):e=!1,e||ka(t,!0)}function eu(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:Mn=Mn.return}}function ys(t){if(t!==Mn)return!1;if(!Me)return eu(t),Me=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Jd(t.type,t.memoizedProps)),i=!i),i&&Je&&ka(t),eu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=G_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=G_(t)}else e===27?(e=Je,sr(t.type)?(t=oh,oh=null,Je=t):Je=e):Je=Mn?bi(t.stateNode.nextSibling):null;return!0}function Or(){Je=Mn=null,Me=!1}function Ef(){var t=Xa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Xa=null),t}function Io(t){Xa===null?Xa=[t]:Xa.push(t)}var Tf=Jt(null),Pr=null,va=null;function qa(t,e,i){F(Tf,e._currentValue),e._currentValue=i}function xa(t){t._currentValue=Tf.current,ue(Tf)}function nu(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function bf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var _=l.child;c=c.firstContext;t:for(;c!==null;){var T=c;c=l;for(var z=0;z<e.length;z++)if(T.context===e[z]){c.lanes|=i,T=c.alternate,T!==null&&(T.lanes|=i),nu(c.return,i,t),r||(_=null);break t}c=T.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(s(341));_.lanes|=i,c=_.alternate,c!==null&&(c.lanes|=i),nu(_,i,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,_=l.alternate,_!==null&&(_.lanes|=i),nu(l.return,i,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function zr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=l.type;ii(l.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(l===Pt.current){if(_=l.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ys):t=[Ys])}l=l.return}return t!==null&&bf(e,t,i,r),e.flags|=262144,t!==null}function iu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ir(t){Pr=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return n0(Pr,t)}function au(t,e){return Pr===null&&Ir(t),n0(t,e)}function n0(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},va===null){if(t===null)throw Error(s(308));va=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else va=va.next=e;return i}var uM=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},cM=o.unstable_scheduleCallback,fM=o.unstable_NormalPriority,fn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new uM,data:new Map,refCount:0}}function Fo(t){t.refCount--,t.refCount===0&&cM(fM,function(){t.controller.abort()})}function i0(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Bo=null;function dM(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ho=null,Rf=0,Fr=0,Es=null;function hM(t,e){if(Ho===null){var i=Ho=[];Rf=0,Fr=Xd(),Es={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Rf++,e.then(a0,a0),e}function a0(){if(--Rf===0&&(Bo=null,Ho!==null)){Es!==null&&(Es.status="fulfilled");var t=Ho;Ho=null,Fr=0,Es=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function pM(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var r0=Et.S;Et.S=function(t,e){if(Qg=q(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&hM(t,e),Bo!==null)for(var i=Gs;i!==null;)i0(i,Bo),i=i.next;if(i=t.types,i!==null){for(var r=Gs;r!==null;)i0(r,i),r=r.next;if(Fr!==0){r=Bo,r===null&&(r=Bo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}r0!==null&&r0(t,e)};var Br=Jt(null);function Cf(){var t=Br.current;return t!==null?t:Qe.pooledCache}function ru(t,e){e===null?F(Br,Br.current):F(Br,e.pool)}function s0(){var t=Cf();return t===null?null:{parent:fn._currentValue,pool:t}}var Ts=Error(s(460)),wf=Error(s(474)),su=Error(s(542)),ou={then:function(){}};function o0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function l0(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(qi,qi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,c0(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(qi,qi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,c0(t),t}throw Gr=e,Ts}}function Hr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Gr=i,Ts):i}}var Gr=null;function u0(){if(Gr===null)throw Error(s(459));var t=Gr;return Gr=null,t}function c0(t){if(t===Ts||t===su)throw Error(s(483))}var bs=null,Go=0;function lu(t){var e=Go;return Go+=1,bs===null&&(bs=[]),l0(bs,t,e)}function ja(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function uu(t,e){throw e.$$typeof===K?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function f0(t){function e(Q,k){if(t){var et=Q.deletions;et===null?(Q.deletions=[k],Q.flags|=16):et.push(k)}}function i(Q,k){if(!t)return null;for(;k!==null;)e(Q,k),k=k.sibling;return null}function r(Q){for(var k=new Map;Q!==null;)Q.key===null?k.set(Q.index,Q):k.set(Q.key,Q),Q=Q.sibling;return k}function l(Q,k){return Q=ga(Q,k),Q.index=0,Q.sibling=null,Q}function c(Q,k,et){return Q.index=et,t?(et=Q.alternate,et!==null?(et=et.index,et<k?(Q.flags|=2,k):et):(Q.flags|=134217730,k)):(Q.flags|=1048576,k)}function _(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function T(Q,k,et,gt){return k===null||k.tag!==6?(k=xf(et,Q.mode,gt),k.return=Q,k):(k=l(k,et),k.return=Q,k)}function z(Q,k,et,gt){var kt=et.type;return kt===X?(Q=st(Q,k,et.props.children,gt,et.key),ja(Q,et),Q):k!==null&&(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===xt&&Hr(kt)===k.type)?(k=l(k,et.props),ja(k,et),k.return=Q,k):(k=Jl(et.type,et.key,et.props,null,Q.mode,gt),ja(k,et),k.return=Q,k)}function J(Q,k,et,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==et.containerInfo||k.stateNode.implementation!==et.implementation?(k=Sf(et,Q.mode,gt),k.return=Q,k):(k=l(k,et.children||[]),k.return=Q,k)}function st(Q,k,et,gt,kt){return k===null||k.tag!==7?(k=Lr(et,Q.mode,gt,kt),k.return=Q,k):(k=l(k,et),k.return=Q,k)}function _t(Q,k,et){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=xf(""+k,Q.mode,et),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case A:return et=Jl(k.type,k.key,k.props,null,Q.mode,et),ja(et,k),et.return=Q,et;case D:return k=Sf(k,Q.mode,et),k.return=Q,k;case xt:return k=Hr(k),_t(Q,k,et)}if(yt(k)||V(k))return k=Lr(k,Q.mode,et,null),k.return=Q,k;if(typeof k.then=="function")return _t(Q,lu(k),et);if(k.$$typeof===ct)return _t(Q,au(Q,k),et);uu(Q,k)}return null}function Z(Q,k,et,gt){var kt=k!==null?k.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return kt!==null?null:T(Q,k,""+et,gt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case A:return et.key===kt?z(Q,k,et,gt):null;case D:return et.key===kt?J(Q,k,et,gt):null;case xt:return et=Hr(et),Z(Q,k,et,gt)}if(yt(et)||V(et))return kt!==null?null:st(Q,k,et,gt,null);if(typeof et.then=="function")return Z(Q,k,lu(et),gt);if(et.$$typeof===ct)return Z(Q,k,au(Q,et),gt);uu(Q,et)}return null}function at(Q,k,et,gt,kt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Q=Q.get(et)||null,T(k,Q,""+gt,kt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case A:return Q=Q.get(gt.key===null?et:gt.key)||null,z(k,Q,gt,kt);case D:return Q=Q.get(gt.key===null?et:gt.key)||null,J(k,Q,gt,kt);case xt:return gt=Hr(gt),at(Q,k,et,gt,kt)}if(yt(gt)||V(gt))return Q=Q.get(et)||null,st(k,Q,gt,kt,null);if(typeof gt.then=="function")return at(Q,k,et,lu(gt),kt);if(gt.$$typeof===ct)return at(Q,k,et,au(k,gt),kt);uu(k,gt)}return null}function Ot(Q,k,et,gt){for(var kt=null,Ce=null,te=k,re=k=0,pn=null;te!==null&&re<et.length;re++){te.index>re?(pn=te,te=null):pn=te.sibling;var Le=Z(Q,te,et[re],gt);if(Le===null){te===null&&(te=pn);break}t&&te&&Le.alternate===null&&e(Q,te),k=c(Le,k,re),Ce===null?kt=Le:Ce.sibling=Le,Ce=Le,te=pn}if(re===et.length)return i(Q,te),Me&&_a(Q,re),kt;if(te===null){for(;re<et.length;re++)te=_t(Q,et[re],gt),te!==null&&(k=c(te,k,re),Ce===null?kt=te:Ce.sibling=te,Ce=te);return Me&&_a(Q,re),kt}for(te=r(te);re<et.length;re++)pn=at(te,Q,re,et[re],gt),pn!==null&&(t&&(Le=pn.alternate,Le!==null&&te.delete(Le.key===null?re:Le.key)),k=c(pn,k,re),Ce===null?kt=pn:Ce.sibling=pn,Ce=pn);return t&&te.forEach(function(fr){return e(Q,fr)}),Me&&_a(Q,re),kt}function Wt(Q,k,et,gt){if(et==null)throw Error(s(151));for(var kt=null,Ce=null,te=k,re=k=0,pn=null,Le=et.next();te!==null&&!Le.done;re++,Le=et.next()){te.index>re?(pn=te,te=null):pn=te.sibling;var fr=Z(Q,te,Le.value,gt);if(fr===null){te===null&&(te=pn);break}t&&te&&fr.alternate===null&&e(Q,te),k=c(fr,k,re),Ce===null?kt=fr:Ce.sibling=fr,Ce=fr,te=pn}if(Le.done)return i(Q,te),Me&&_a(Q,re),kt;if(te===null){for(;!Le.done;re++,Le=et.next())Le=_t(Q,Le.value,gt),Le!==null&&(k=c(Le,k,re),Ce===null?kt=Le:Ce.sibling=Le,Ce=Le);return Me&&_a(Q,re),kt}for(te=r(te);!Le.done;re++,Le=et.next())Le=at(te,Q,re,Le.value,gt),Le!==null&&(t&&(pn=Le.alternate,pn!==null&&te.delete(pn.key===null?re:pn.key)),k=c(Le,k,re),Ce===null?kt=Le:Ce.sibling=Le,Ce=Le);return t&&te.forEach(function(Wy){return e(Q,Wy)}),Me&&_a(Q,re),kt}function _e(Q,k,et,gt){if(typeof et=="object"&&et!==null&&et.type===X&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case A:t:{for(var kt=et.key;k!==null;){if(k.key===kt){if(kt=et.type,kt===X){if(k.tag===7){i(Q,k.sibling),gt=l(k,et.props.children),ja(gt,et),gt.return=Q,Q=gt;break t}}else if(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===xt&&Hr(kt)===k.type){i(Q,k.sibling),gt=l(k,et.props),ja(gt,et),gt.return=Q,Q=gt;break t}i(Q,k);break}else e(Q,k);k=k.sibling}et.type===X?(gt=Lr(et.props.children,Q.mode,gt,et.key),ja(gt,et),gt.return=Q,Q=gt):(gt=Jl(et.type,et.key,et.props,null,Q.mode,gt),ja(gt,et),gt.return=Q,Q=gt)}return _(Q);case D:t:{for(kt=et.key;k!==null;){if(k.key===kt)if(k.tag===4&&k.stateNode.containerInfo===et.containerInfo&&k.stateNode.implementation===et.implementation){i(Q,k.sibling),gt=l(k,et.children||[]),gt.return=Q,Q=gt;break t}else{i(Q,k);break}else e(Q,k);k=k.sibling}gt=Sf(et,Q.mode,gt),gt.return=Q,Q=gt}return _(Q);case xt:return et=Hr(et),_e(Q,k,et,gt)}if(yt(et))return Ot(Q,k,et,gt);if(V(et)){if(kt=V(et),typeof kt!="function")throw Error(s(150));return et=kt.call(et),Wt(Q,k,et,gt)}if(typeof et.then=="function")return _e(Q,k,lu(et),gt);if(et.$$typeof===ct)return _e(Q,k,au(Q,et),gt);uu(Q,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,k!==null&&k.tag===6?(i(Q,k.sibling),gt=l(k,et),gt.return=Q,Q=gt):(i(Q,k),gt=xf(et,Q.mode,gt),gt.return=Q,Q=gt),_(Q)):i(Q,k)}return function(Q,k,et,gt){try{Go=0;var kt=_e(Q,k,et,gt);return bs=null,kt}catch(te){if(te===Ts||te===su)throw te;var Ce=Zn(29,te,null,Q.mode);return Ce.lanes=gt,Ce.return=Q,Ce}}}var Vr=f0(!0),d0=f0(!1),Ya=!1;function Df(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Za(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Ql(t),Zm(t,null,i),e}return Kl(t,r,e,i),Ql(t)}function Vo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Bl(t,i)}}function Uf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var _={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=_:c=c.next=_,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Lf=!1;function Xo(){if(Lf){var t=Es;if(t!==null)throw t}}function ko(t,e,i,r){Lf=!1;var l=t.updateQueue;Ya=!1;var c=l.firstBaseUpdate,_=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var z=T,J=z.next;z.next=null,_===null?c=J:_.next=J,_=z;var st=t.alternate;st!==null&&(st=st.updateQueue,T=st.lastBaseUpdate,T!==_&&(T===null?st.firstBaseUpdate=J:T.next=J,st.lastBaseUpdate=z))}if(c!==null){var _t=l.baseState;_=0,st=J=z=null,T=c;do{var Z=T.lane&-536870913,at=Z!==T.lane;if(at?(Re&Z)===Z:(r&Z)===Z){Z!==0&&Z===Fr&&(Lf=!0),st!==null&&(st=st.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ot=t,Wt=T;Z=e;var _e=i;switch(Wt.tag){case 1:if(Ot=Wt.payload,typeof Ot=="function"){_t=Ot.call(_e,_t,Z);break t}_t=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Wt.payload,Z=typeof Ot=="function"?Ot.call(_e,_t,Z):Ot,Z==null)break t;_t=I({},_t,Z);break t;case 2:Ya=!0}}Z=T.callback,Z!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[Z]:at.push(Z))}else at={lane:Z,tag:T.tag,payload:T.payload,callback:T.callback,next:null},st===null?(J=st=at,z=_t):st=st.next=at,_|=Z;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;at=T,T=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);st===null&&(z=_t),l.baseState=z,l.firstBaseUpdate=J,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),nr|=_,t.lanes=_,t.memoizedState=_t}}function h0(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function p0(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)h0(i[t],e)}var Ka=Jt(null),cu=Jt(0);function m0(t,e){t=Ta,F(cu,t),F(Ka,e),Ta=t|e.baseLanes}function Of(){F(cu,Ta),F(Ka,Ka.current)}function Pf(){Ta=cu.current,ue(Ka),ue(cu)}var Cn=Jt(null),Pn=null;function Qa(t){var e=t.alternate;F(wn,wn.current&1),F(Cn,t),Pn===null&&(e===null||Ka.current!==null||e.memoizedState!==null)&&(Pn=t)}function zf(t){F(wn,wn.current),F(Cn,t),Pn===null&&(Pn=t)}function g0(t){t.tag===22?(F(wn,wn.current),F(Cn,t),Pn===null&&(Pn=t)):Ja()}function Ja(){F(wn,wn.current),F(Cn,Cn.current)}function ai(t){ue(Cn),Pn===t&&(Pn=null),ue(wn)}var wn=Jt(0);function qo(t,e){F(Cn,Cn.current),F(wn,e)}function If(t){ue(wn),ue(Cn),Pn===t&&(Pn=null)}function fu(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||rh(i)||sh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Sa=0,ge=null,Ye=null,dn=null,du=!1,As=!1,Xr=!1,hu=0,jo=0,Rs=null,mM=0;function sn(){throw Error(s(321))}function Ff(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ii(t[i],e[i]))return!1;return!0}function Bf(t,e,i,r,l,c){return Sa=c,ge=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Et.H=t===null||t.memoizedState===null?$0:tg,Xr=!1,c=i(r,l),Xr=!1,As&&(c=v0(e,i,r,l)),_0(t),c}function _0(t){Et.H=Su;var e=Ye!==null&&Ye.next!==null;if(Sa=0,dn=Ye=ge=null,du=!1,jo=0,Rs=null,e)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&iu(t)&&(hn=!0))}function v0(t,e,i,r){ge=t;var l=0;do{if(As&&(Rs=null),jo=0,As=!1,25<=l)throw Error(s(301));if(l+=1,dn=Ye=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=EM,c=e(i,r)}while(As);return c}function gM(){var t=Et.H,e=t.useState()[0];return e=typeof e.then=="function"?Yo(e):e,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(ge.flags|=1024),e}function Hf(){var t=hu!==0;return hu=0,t}function Gf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Vf(t){if(du){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}du=!1}Sa=0,dn=Ye=ge=null,As=!1,jo=hu=0,Rs=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?ge.memoizedState=dn=t:dn=dn.next=t,dn}function ln(){if(Ye===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var e=dn===null?ge.memoizedState:dn.next;if(e!==null)dn=e,Ye=t;else{if(t===null)throw ge.alternate===null?Error(s(467)):Error(s(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},dn===null?ge.memoizedState=dn=t:dn=dn.next=t}return dn}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var e=jo;return jo+=1,Rs===null&&(Rs=[]),t=l0(Rs,t,e),e=ge,(dn===null?e.memoizedState:dn.next)===null&&(e=e.alternate,Et.H=e===null||e.memoizedState===null?$0:tg),t}function mu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===mt)return;if(t.$$typeof===ct)return Rn(t)}throw Error(s(438,String(t)))}function Xf(t){var e=null,i=ge.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=ge.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=pu(),ge.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=ie;return e.index++,i}function Ma(t,e){return typeof e=="function"?e(t):e}function gu(t){var e=ln();return kf(e,Ye,t)}function kf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var _=l.next;l.next=c.next,c.next=_}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var T=_=null,z=null,J=e,st=!1;do{var _t=J.lane&-536870913;if(_t!==J.lane?(Re&_t)===_t:(Sa&_t)===_t){var Z=J.revertLane;if(Z===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),_t===Fr&&(st=!0);else if((Sa&Z)===Z){J=J.next,Z===Fr&&(st=!0);continue}else _t={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},z===null?(T=z=_t,_=c):z=z.next=_t,ge.lanes|=Z,nr|=Z;_t=J.action,Xr&&i(c,_t),c=J.hasEagerState?J.eagerState:i(c,_t)}else Z={lane:_t,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},z===null?(T=z=Z,_=c):z=z.next=Z,ge.lanes|=_t,nr|=_t;J=J.next}while(J!==null&&J!==e);if(z===null?_=c:z.next=T,!ii(c,t.memoizedState)&&(hn=!0,st&&(i=Es,i!==null)))throw i;t.memoizedState=c,t.baseState=_,t.baseQueue=z,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function qf(t){var e=ln(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var _=l=l.next;do c=t(c,_.action),_=_.next;while(_!==l);ii(c,e.memoizedState)||(hn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function x0(t,e,i){var r=ge,l=ln(),c=Me;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var _=!ii((Ye||l).memoizedState,i);if(_&&(l.memoizedState=i,hn=!0),l=l.queue,Wf(y0.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||_||dn!==null&&(dn.memoizedState.tag&1)!==0,Cs(t?9:8,{destroy:void 0},M0.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Qe===null)throw Error(s(349));c||(Sa&127)!==0||S0(r,e,i)}return i}function S0(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=ge.updateQueue,e===null?(e=pu(),ge.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function M0(t,e,i,r){e.value=i,e.getSnapshot=r,E0(e)&&T0(t)}function y0(t,e,i){return i(function(){E0(e)&&T0(t)})}function E0(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ii(t,i)}catch{return!0}}function T0(t){var e=Ur(t,2);e!==null&&$n(e,t,2)}function jf(t){var e=Vn();if(typeof t=="function"){var i=t;if(t=i(),Xr){Sn(!0);try{i()}finally{Sn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:t},e}function b0(t,e,i,r){return t.baseState=i,kf(t,Ye,typeof r=="function"?r:Ma)}function _M(t,e,i,r,l){if(xu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Et.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,A0(e,c)):(c.next=i.next,e.pending=i.next=c)}}function A0(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Et.T,_={};_.types=c!==null?c.types:null,Et.T=_;try{var T=i(l,r),z=Et.S;z!==null&&z(_,T),R0(t,e,T)}catch(J){Yf(t,e,J)}finally{c!==null&&_.types!==null&&(c.types=_.types),Et.T=c}}else try{c=i(l,r),R0(t,e,c)}catch(J){Yf(t,e,J)}}function R0(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){C0(t,e,r)},function(r){return Yf(t,e,r)}):C0(t,e,i)}function C0(t,e,i){e.status="fulfilled",e.value=i,w0(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,A0(t,i)))}function Yf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,w0(e),e=e.next;while(e!==r)}t.action=null}function w0(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function D0(t,e){return e}function N0(t,e){if(Me){var i=Qe.formState;if(i!==null){t:{var r=ge;if(Me){if(Je){e:{for(var l=Je,c=Ei;l.nodeType!==8;){if(!c){l=null;break e}if(l=bi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Je=bi(l.nextSibling),r=l.data==="F!";break t}}ka(r)}r=!1}r&&(e=i[0])}}return i=Vn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:D0,lastRenderedState:e},i.queue=r,i=K0.bind(null,ge,r),r.dispatch=i,r=jf(!1),c=$f.bind(null,ge,!1,r.queue),r=Vn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=_M.bind(null,ge,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function U0(t){var e=ln();return L0(e,Ye,t)}function L0(t,e,i){if(e=kf(t,e,D0)[0],t=gu(Ma)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Yo(e)}catch(_){throw _===Ts?su:_}else r=e;e=ln();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(ge.flags|=2048,Cs(9,{destroy:void 0},vM.bind(null,l,i),null)),[r,c,t]}function vM(t,e){t.action=e}function O0(t){var e=ln(),i=Ye;if(i!==null)return L0(e,i,t);ln(),e=e.memoizedState,i=ln();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function Cs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=ge.updateQueue,e===null&&(e=pu(),ge.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function P0(){return ln().memoizedState}function _u(t,e,i,r){var l=Vn();ge.flags|=t,l.memoizedState=Cs(1|e,{destroy:void 0},i,r===void 0?null:r)}function vu(t,e,i,r){var l=ln();r=r===void 0?null:r;var c=l.memoizedState.inst;Ye!==null&&r!==null&&Ff(r,Ye.memoizedState.deps)?l.memoizedState=Cs(e,c,i,r):(ge.flags|=t,l.memoizedState=Cs(1|e,c,i,r))}function z0(t,e){_u(8390656,8,t,e)}function Wf(t,e){vu(2048,8,t,e)}function xM(t){ge.flags|=4;var e=ge.updateQueue;if(e===null)e=pu(),ge.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function I0(t){var e=ln().memoizedState;return xM({ref:e,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function F0(t,e){return vu(4,2,t,e)}function B0(t,e){return vu(4,4,t,e)}function H0(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function G0(t,e,i){i=i!=null?i.concat([t]):null,vu(4,4,H0.bind(null,e,t),i)}function Zf(){}function V0(t,e){var i=ln();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Ff(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function X0(t,e){var i=ln();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Ff(e,r[1]))return r[0];if(r=t(),Xr){Sn(!0);try{t()}finally{Sn(!1)}}return i.memoizedState=[r,e],r}function Kf(t,e,i){return i===void 0||(Sa&1073741824)!==0&&(Re&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=$g(),ge.lanes|=t,nr|=t,i)}function k0(t,e,i,r){return ii(i,e)?i:Ka.current!==null?(t=Kf(t,i,r),ii(t,e)||(hn=!0),t):(Sa&106)===0||(Sa&1073741824)!==0&&(Re&261930)===0?(hn=!0,t.memoizedState=i):(t=$g(),ge.lanes|=t,nr|=t,e)}function q0(t,e,i,r,l){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var _=Et.T,T={};T.types=_!==null?_.types:null,Et.T=T,$f(t,!1,e,i);try{var z=l(),J=Et.S;if(J!==null&&J(T,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var st=pM(z,r);Wo(t,e,st,li(t))}else Wo(t,e,r,li(t))}catch(_t){Wo(t,e,{then:function(){},status:"rejected",reason:_t},li())}finally{Ht.p=c,_!==null&&T.types!==null&&(_.types=T.types),Et.T=_}}function SM(){}function Qf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=j0(t).queue;q0(t,l,e,se,i===null?SM:function(){return Y0(t),i(r)})}function j0(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:se},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Y0(t){var e=j0(t);e.next===null&&(e=t.alternate.memoizedState),Wo(t,e.next.queue,{},li())}function Jf(){return Rn(Ys)}function W0(){return ln().memoizedState}function Z0(){return ln().memoizedState}function MM(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=li();t=Wa(i);var r=Za(e,t,i);r!==null&&($n(r,e,i),Vo(r,e,i)),e={cache:Af()},t.payload=e;return}e=e.return}}function yM(t,e,i){var r=li();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},xu(t)?Q0(e,i):(i=_f(t,e,i,r),i!==null&&($n(i,t,r),J0(i,e,r)))}function K0(t,e,i){var r=li();Wo(t,e,i,r)}function Wo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(xu(t))Q0(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var _=e.lastRenderedState,T=c(_,i);if(l.hasEagerState=!0,l.eagerState=T,ii(T,_))return Kl(t,e,l,0),Qe===null&&Zl(),!1}catch{}if(i=_f(t,e,l,r),i!==null)return $n(i,t,r),J0(i,e,r),!0}return!1}function $f(t,e,i,r){if(r={lane:2,revertLane:Xd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xu(t)){if(e)throw Error(s(479))}else e=_f(t,i,r,2),e!==null&&$n(e,t,2)}function xu(t){var e=t.alternate;return t===ge||e!==null&&e===ge}function Q0(t,e){As=du=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function J0(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Bl(t,i)}}var Su={readContext:Rn,use:mu,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},$0={readContext:Rn,use:mu,useCallback:function(t,e){return Vn().memoizedState=[t,e===void 0?null:e],t},useContext:Rn,useEffect:z0,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,_u(4194308,4,H0.bind(null,e,t),i)},useLayoutEffect:function(t,e){return _u(4194308,4,t,e)},useInsertionEffect:function(t,e){_u(4,2,t,e)},useMemo:function(t,e){var i=Vn();e=e===void 0?null:e;var r=t();if(Xr){Sn(!0);try{t()}finally{Sn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Vn();if(i!==void 0){var l=i(e);if(Xr){Sn(!0);try{i(e)}finally{Sn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=yM.bind(null,ge,t),[r.memoizedState,t]},useRef:function(t){var e=Vn();return t={current:t},e.memoizedState=t},useState:function(t){t=jf(t);var e=t.queue,i=K0.bind(null,ge,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Zf,useDeferredValue:function(t,e){var i=Vn();return Kf(i,t,e)},useTransition:function(){var t=jf(!1);return t=q0.bind(null,ge,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=ge,l=Vn();if(Me){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Qe===null)throw Error(s(349));(Re&127)!==0||S0(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,z0(y0.bind(null,r,c,t),[t]),r.flags|=2048,Cs(9,{destroy:void 0},M0.bind(null,r,c,i,e),null),i},useId:function(){var t=Vn(),e=Qe.identifierPrefix;if(Me){var i=Yi,r=ji;i=(r&~(1<<32-Hn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=hu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=mM++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Jf,useFormState:N0,useActionState:N0,useOptimistic:function(t){var e=Vn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=$f.bind(null,ge,!0,i),i.dispatch=e,[t,e]},useMemoCache:Xf,useCacheRefresh:function(){return Vn().memoizedState=MM.bind(null,ge)},useEffectEvent:function(t){var e=Vn(),i={impl:t};return e.memoizedState=i,function(){if((Ie&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},tg={readContext:Rn,use:mu,useCallback:V0,useContext:Rn,useEffect:Wf,useImperativeHandle:G0,useInsertionEffect:F0,useLayoutEffect:B0,useMemo:X0,useReducer:gu,useRef:P0,useState:function(){return gu(Ma)},useDebugValue:Zf,useDeferredValue:function(t,e){var i=ln();return k0(i,Ye.memoizedState,t,e)},useTransition:function(){var t=gu(Ma)[0],e=ln().memoizedState;return[typeof t=="boolean"?t:Yo(t),e]},useSyncExternalStore:x0,useId:W0,useHostTransitionStatus:Jf,useFormState:U0,useActionState:U0,useOptimistic:function(t,e){var i=ln();return b0(i,Ye,t,e)},useMemoCache:Xf,useCacheRefresh:Z0,useEffectEvent:I0},EM={readContext:Rn,use:mu,useCallback:V0,useContext:Rn,useEffect:Wf,useImperativeHandle:G0,useInsertionEffect:F0,useLayoutEffect:B0,useMemo:X0,useReducer:qf,useRef:P0,useState:function(){return qf(Ma)},useDebugValue:Zf,useDeferredValue:function(t,e){var i=ln();return Ye===null?Kf(i,t,e):k0(i,Ye.memoizedState,t,e)},useTransition:function(){var t=qf(Ma)[0],e=ln().memoizedState;return[typeof t=="boolean"?t:Yo(t),e]},useSyncExternalStore:x0,useId:W0,useHostTransitionStatus:Jf,useFormState:O0,useActionState:O0,useOptimistic:function(t,e){var i=ln();return Ye!==null?b0(i,Ye,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Xf,useCacheRefresh:Z0,useEffectEvent:I0};function td(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:I({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var ed={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=li(),l=Wa(r);l.payload=e,i!=null&&(l.callback=i),e=Za(t,l,r),e!==null&&($n(e,t,r),Vo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=li(),l=Wa(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Za(t,l,r),e!==null&&($n(e,t,r),Vo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=li(),r=Wa(i);r.tag=2,e!=null&&(r.callback=e),e=Za(t,r,i),e!==null&&($n(e,t,i),Vo(e,t,i))}};function eg(t,e,i,r,l,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):e.prototype&&e.prototype.isPureReactComponent?!Oo(i,r)||!Oo(l,c):!0}function ng(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&ed.enqueueReplaceState(e,e.state,null)}function kr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=I({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function ig(t){Wl(t)}function ag(t){console.error(t)}function rg(t){Wl(t)}function Mu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function sg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function nd(t,e,i){return i=Wa(i),i.tag=3,i.payload={element:null},i.callback=function(){Mu(t,e)},i}function og(t){return t=Wa(t),t.tag=3,t}function lg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){sg(e,i,r)}}var _=i.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){sg(e,i,r),typeof l!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function TM(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&zr(e,i,l,!0),i=Cn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pn===null?Vu():i.alternate===null&&on===0&&(on=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===ou?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Hd(t,r,l)),!1;case 22:return i.flags|=65536,r===ou?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Hd(t,r,l)),!1}throw Error(s(435,i.tag))}return Hd(t,r,l),Vu(),!1}if(Me)return e=Cn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==yf&&(t=Error(s(422),{cause:r}),Io(Si(t,i)))):(r!==yf&&(e=Error(s(423),{cause:r}),Io(Si(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Si(r,i),l=nd(t.stateNode,r,l),Uf(t,l),on!==4&&(on=2)),!1;var c=Error(s(520),{cause:r});if(c=Si(c,i),nl===null?nl=[c]:nl.push(c),on!==4&&(on=2),e===null)return!0;r=Si(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=nd(i.stateNode,r,t),Uf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ir===null||!ir.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=og(l),lg(l,t,i,r),Uf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var id=Error(s(461)),hn=!1;function _n(t,e,i,r){e.child=t===null?d0(e,null,i,r):Vr(e,t.child,i,r)}function ug(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Ir(e),r=Bf(t,e,i,_,c,l),T=Hf(),t!==null&&!hn?(Gf(t,e,l),ya(t,e,l)):(Me&&T&&tu(e),e.flags|=1,_n(t,e,r,l),e.child)}function cg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!vf(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,fg(t,e,c,r,l)):(t=Jl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!fd(t,l)){var _=c.memoizedProps;if(i=i.compare,i=i!==null?i:Oo,i(_,r)&&t.ref===e.ref)return ya(t,e,l)}return e.flags|=1,t=ga(c,r),t.ref=e.ref,t.return=e,e.child=t}function fg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===e.ref)if(hn=!1,e.pendingProps=r=c,fd(t,l))(t.flags&131072)!==0&&(hn=!0);else return e.lanes=t.lanes,ya(t,e,l)}return ad(t,e,i,r,l)}function dg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return hg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&ru(e,c!==null?c.cachePool:null),c!==null?m0(e,c):Of(),g0(e);else return r=e.lanes=536870912,hg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(ru(e,c.cachePool),m0(e,c),Ja(),e.memoizedState=null):(t!==null&&ru(e,null),Of(),Ja());return _n(t,e,l,i),e.child}function Zo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function hg(t,e,i,r,l){var c=Cf();return c=c===null?null:{parent:fn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&ru(e,null),Of(),g0(e),t!==null&&zr(t,e,r,!0),e.childLanes=l,null}function yu(t,e){return e=Eu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function pg(t,e,i){return Vr(e,t.child,null,i),t=yu(e,e.pendingProps),t.flags|=2,ai(e),e.memoizedState=null,t}function bM(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Me){if(r.mode==="hidden")return t=yu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(zf(e),(t=Je)?(t=H_(t,Ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Va!==null?{id:ji,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},i=Qm(t),i.return=e,e.child=i,Mn=e,Je=null)):t=null,t===null)throw ka(e);return e.lanes=536870912,null}return yu(e,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(zf(e),l)if(e.flags&256)e.flags&=-257,e=pg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(hn||zr(t,e,i,!1),l=(i&t.childLanes)!==0,hn||l){if(Ka.current===null){if(r=Qe,r!==null&&(_=Hl(r,i),_!==0&&_!==c.retryLane))throw c.retryLane=_,Ur(t,_),$n(r,t,_),id;Vu()}e=pg(t,e,i)}else t=c.treeContext,Je=bi(_.nextSibling),Mn=e,Me=!0,Xa=null,Ei=!1,t!==null&&t0(e,t),e=yu(e,r),e.flags|=134221824;return e}return t=ga(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ws(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function ad(t,e,i,r,l){return Ir(e),i=Bf(t,e,i,r,void 0,l),r=Hf(),t!==null&&!hn?(Gf(t,e,l),ya(t,e,l)):(Me&&r&&tu(e),e.flags|=1,_n(t,e,i,l),e.child)}function mg(t,e,i,r,l,c){return Ir(e),e.updateQueue=null,i=v0(e,r,i,l),_0(t),r=Hf(),t!==null&&!hn?(Gf(t,e,c),ya(t,e,c)):(Me&&r&&tu(e),e.flags|=1,_n(t,e,i,c),e.child)}function gg(t,e,i,r,l){if(Ir(e),e.stateNode===null){var c=xs,_=i.contextType;typeof _=="object"&&_!==null&&(c=Rn(_)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ed,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},Df(e),_=i.contextType,c.context=typeof _=="object"&&_!==null?Rn(_):xs,c.state=e.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(td(e,i,_,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&ed.enqueueReplaceState(c,c.state,null),ko(e,r,c,l),Xo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var T=e.memoizedProps,z=kr(i,T);c.props=z;var J=c.context,st=i.contextType;_=xs,typeof st=="object"&&st!==null&&(_=Rn(st));var _t=i.getDerivedStateFromProps;st=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",T=e.pendingProps!==T,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(T||J!==_)&&ng(e,c,r,_),Ya=!1;var Z=e.memoizedState;c.state=Z,ko(e,r,c,l),Xo(),J=e.memoizedState,T||Z!==J||Ya?(typeof _t=="function"&&(td(e,i,_t,r),J=e.memoizedState),(z=Ya||eg(e,i,z,r,Z,J,_))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=J),c.props=r,c.state=J,c.context=_,r=z):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,Nf(t,e),_=e.memoizedProps,st=kr(i,_),c.props=st,_t=e.pendingProps,Z=c.context,J=i.contextType,z=xs,typeof J=="object"&&J!==null&&(z=Rn(J)),T=i.getDerivedStateFromProps,(J=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==_t||Z!==z)&&ng(e,c,r,z),Ya=!1,Z=e.memoizedState,c.state=Z,ko(e,r,c,l),Xo();var at=e.memoizedState;_!==_t||Z!==at||Ya||t!==null&&t.dependencies!==null&&iu(t.dependencies)?(typeof T=="function"&&(td(e,i,T,r),at=e.memoizedState),(st=Ya||eg(e,i,st,r,Z,at,z)||t!==null&&t.dependencies!==null&&iu(t.dependencies))?(J||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,at,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,at,z)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=at),c.props=r,c.state=at,c.context=z,r=st):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,ws(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Vr(e,t.child,null,l),e.child=Vr(e,null,i,l)):_n(t,e,i,l),e.memoizedState=c.state,t=e.child):t=ya(t,e,l),t}function _g(t,e,i,r){return Or(),e.flags|=256,_n(t,e,i,r),e.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(t){return{baseLanes:t,cachePool:s0()}}function od(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=oi),t}function vg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),_&&(l=!0,e.flags&=-129),_=(e.flags&32)!==0,e.flags&=-33,t===null){if(Me){if(l?Qa(e):Ja(),(t=Je)?(t=H_(t,Ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Va!==null?{id:ji,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},i=Qm(t),i.return=e,e.child=i,Mn=e,Je=null)):t=null,t===null)throw ka(e);return sh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ja(),l=e.mode,c=Eu({mode:"hidden",children:c},l),r=Lr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=sd(i),r.childLanes=od(t,_,i),e.memoizedState=rd,Zo(null,r)):(Qa(e),ld(e,c))}var T=t.memoizedState;if(T!==null){var z=T.dehydrated;if(z!==null)return AM(t,e,c,_,r,z,T,i)}return l?(Ja(),l=r.fallback,c=e.mode,T=t.child,z=T.sibling,r=ga(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,z!==null?l=ga(z,l):(l=Lr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Zo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=sd(i):(c=l.cachePool,c!==null?(T=fn._currentValue,c=c.parent!==T?{parent:T,pool:T}:c):c=s0(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=od(t,_,i),e.memoizedState=rd,Zo(t.child,r)):(Qa(e),i=t.child,t=i.sibling,i=ga(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(_=e.deletions,_===null?(e.deletions=[t],e.flags|=16):_.push(t)),e.child=i,e.memoizedState=null,i)}function ld(t,e){return e=Eu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Eu(t,e){return t=Zn(22,t,null,e),t.lanes=0,t}function Tu(t,e,i){return Vr(e,t.child,null,i),t=ld(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function AM(t,e,i,r,l,c,_,T){if(i)return e.flags&256?(Qa(e),e.flags&=-257,Tu(t,e,T)):e.memoizedState!==null?(Ja(),e.child=t.child,e.flags|=128,null):(Ja(),c=l.fallback,_=e.mode,l=Eu({mode:"visible",children:l.children},_),c=Lr(c,_,T,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Vr(e,t.child,null,T),l=e.child,l.memoizedState=sd(T),l.childLanes=od(t,r,T),e.memoizedState=rd,Zo(null,l));if(Qa(e),sh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Io({value:l,source:null,stack:null})),Tu(t,e,T)}if(hn||zr(t,e,T,!1),r=(T&t.childLanes)!==0,hn||r){if(Ka.current!==null)return Tu(t,e,T);if(r=Qe,r!==null&&(l=Hl(r,T),l!==0&&l!==_.retryLane))throw _.retryLane=l,Ur(t,l),$n(r,t,l),id;return rh(c)||Vu(),Tu(t,e,T)}return rh(c)?(e.flags|=192,e.child=t.child,null):(t=_.treeContext,Je=bi(c.nextSibling),Mn=e,Me=!0,Xa=null,Ei=!1,t!==null&&t0(e,t),e=ld(e,l.children),e.flags|=134221824,e)}function xg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),nu(t.return,e,i)}function Sg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&fu(i)===null&&(e=t),t=t.sibling}return e}function bu(t,e,i,r,l,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(_.isBackwards=e,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=i,_.tailMode=l,_.treeForkCount=c)}function ud(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function cd(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var _=wn.current;if(e.flags&128)return qo(e,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,e.flags|=128):_&=1,qo(e,_),l==="backwards"&&t!==null?(ud(t),_n(t,e,r,i),ud(t)):_n(t,e,r,i),r=Me?zo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&xg(t,i,e);else if(t.tag===19)xg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Sg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,ud(e)),bu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&fu(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}bu(e,!0,i,null,c,r);break;case"together":bu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Sg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),bu(e,!1,l,i,c,r)}return e.child}function Mg(t,e,i){var r=e.pendingProps;return qa(e,e.type,r.value),_n(t,e,r.children,i),e.child}function ya(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),nr|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(zr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ga(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ga(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function fd(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&iu(t)))}function RM(t,e,i){switch(e.tag){case 3:N(e,e.stateNode.containerInfo),qa(e,fn,t.memoizedState.cache),Or();break;case 27:case 5:W(e);break;case 4:N(e,e.stateNode.containerInfo);break;case 10:qa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,zf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(e),e.flags|=128,null;r=zr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?vg(t,e,i):(Qa(e),t=ya(t,e,i),t!==null?t.sibling:null)}Qa(e);break;case 19:if(e.flags&128)return cd(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(zr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return cd(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(e,wn.current),r)break;return null;case 22:return e.lanes=0,dg(t,e,i,e.pendingProps);case 24:qa(e,fn,t.memoizedState.cache)}return ya(t,e,i)}function yg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)hn=!0;else{if(!fd(t,i)&&(e.flags&128)===0)return hn=!1,RM(t,e,i);hn=(t.flags&131072)!==0}else hn=!1,Me&&(e.flags&1048576)!==0&&$m(e,zo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Hr(e.elementType),e.type=t,typeof t=="function")vf(t)?(r=kr(t,r),e.tag=1,e=gg(null,e,t,r,i)):(e.tag=0,e=ad(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===j){e.tag=11,e=ug(null,e,t,r,i);break t}else if(l===Mt){e.tag=14,e=cg(null,e,t,r,i);break t}else if(l===ct){e.tag=10,e.type=t,e=Mg(null,e,i);break t}}throw e=Rt(t)||t,Error(s(306,e,""))}}return e;case 0:return ad(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=kr(r,e.pendingProps),gg(t,e,r,l,i);case 3:t:{if(N(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,Nf(t,e),ko(e,r,null,i);var _=e.memoizedState;if(r=_.cache,qa(e,fn,r),r!==c.cache&&bf(e,[fn],i,!0),Xo(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=_g(t,e,r,i);break t}else if(r!==l){l=Si(Error(s(424)),e),Io(l),e=_g(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=bi(t.firstChild),Mn=e,Me=!0,Xa=null,Ei=!0,i=d0(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(Or(),r===l){e=ya(t,e,i);break t}_n(t,e,r,i)}e=e.child}return e;case 26:return ws(t,e),t===null?(i=Y_(e.type,null,e.pendingProps,null))?e.memoizedState=i:Me||(e.stateNode=A_(e.type,e.pendingProps,ce.current,e)):e.memoizedState=Y_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return W(e),t===null&&Me&&(r=e.stateNode=X_(e.type,e.pendingProps,ce.current),Mn=e,Ei=!0,l=Je,sr(e.type)?(oh=l,Je=bi(r.firstChild)):Je=l),_n(t,e,e.pendingProps.children,i),ws(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Me&&((l=r=Je)&&(r=My(r,e.type,e.pendingProps,Ei),r!==null?(e.stateNode=r,Mn=e,Je=bi(r.firstChild),Ei=!1,l=!0):l=!1),l||ka(e)),W(e),l=e.type,c=e.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,Jd(l,c)?r=null:_!==null&&Jd(l,_)&&(e.flags|=32),e.memoizedState!==null&&(l=Bf(t,e,gM,null,null,i),Ys._currentValue=l),ws(t,e),_n(t,e,r,i),e.child;case 6:return t===null&&Me&&((t=i=Je)&&(i=yy(i,e.pendingProps,Ei),i!==null?(e.stateNode=i,Mn=e,Je=null,t=!0):t=!1),t||ka(e)),null;case 13:return vg(t,e,i);case 4:return N(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Vr(e,null,r,i):_n(t,e,r,i),e.child;case 11:return ug(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,ws(t,e),_n(t,e,r,i),e.child;case 8:return _n(t,e,e.pendingProps.children,i),e.child;case 12:return _n(t,e,e.pendingProps.children,i),e.child;case 10:return Mg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Ir(e),l=Rn(l),r=r(l),e.flags|=1,_n(t,e,r,i),e.child;case 14:return cg(t,e,e.type,e.pendingProps,i);case 15:return fg(t,e,e.type,e.pendingProps,i);case 19:return cd(t,e,i);case 31:return bM(t,e,i);case 22:return dg(t,e,i,e.pendingProps);case 24:return Ir(e),r=Rn(fn),t===null?(l=Cf(),l===null&&(l=Qe,c=Af(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},Df(e),qa(e,fn,l)):((t.lanes&i)!==0&&(Nf(t,e),ko(e,null,null,i),Xo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),qa(e,fn,r)):(r=c.cache,qa(e,fn,r),r!==l.cache&&bf(e,[fn],i,!0))),_n(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Me&&tu(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:ws(t,e),_n(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function Ea(t){t.flags|=4}function dd(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Q_(e,r):Q_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(i_())t.flags|=8192;else throw Gr=ou,wf}else t.flags&=-16777217}function Eg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!J_(e))if(i_())t.flags|=8192;else throw Gr=ou,wf}function Au(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Cr():536870912,t.lanes|=e,Os|=e)}function Ko(t,e){if(!Me)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function $e(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function CM(t,e,i){var r=e.pendingProps;switch(Mf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(e),null;case 1:return $e(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),xa(fn),E(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ys(e)?Ea(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ef())),$e(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(Ea(e),c!==null?($e(e),Eg(e,c)):($e(e),dd(e,l,null,r,i))):c?c!==t.memoizedState?(Ea(e),$e(e),Eg(e,c)):($e(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ea(e),$e(e),dd(e,l,t,r,i)),null;case 27:if(ht(e),i=ce.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ea(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return $e(e),e.subtreeFlags&=-33554433,null}t=ee.current,ys(e)?e0(e):(t=X_(l,r,i),e.stateNode=t,Ea(e))}return $e(e),e.subtreeFlags&=-33554433,null;case 5:if(ht(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ea(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return $e(e),e.subtreeFlags&=-33554433,null}if(c=ee.current,ys(e))e0(e);else{var _=ol(ce.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(l,{is:r.is}):_.createElement(l)}}c[it]=e,c[tt]=r;t:for(_=e.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break t;for(;_.sibling===null;){if(_.return===null||_.return===e)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}e.stateNode=c;t:switch(Nn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ea(e)}}return $e(e),e.subtreeFlags&=-33554433,dd(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&Ea(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=ce.current,ys(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[it]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||y_(t.nodeValue,i)),t||ka(e,!0)}else t=ol(t).createTextNode(r),t[it]=e,e.stateNode=t}return $e(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=ys(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[it]=e}else Or(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;$e(e),t=!1}else i=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ai(e),e):(ai(e),null);if((e.flags&128)!==0)throw Error(s(558))}return $e(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ys(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[it]=e}else Or(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;$e(e),l=!1}else l=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ai(e),e):(ai(e),null)}return ai(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),Au(e,e.updateQueue),$e(e),null);case 4:return E(),t===null&&Yd(e.stateNode.containerInfo),e.flags|=67108864,$e(e),null;case 10:return xa(e.type),$e(e),null;case 19:if(If(e),r=e.memoizedState,r===null)return $e(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Ko(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=fu(t),c!==null){for(e.flags|=128,Ko(r,!1),t=c.updateQueue,e.updateQueue=t,Au(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Km(i,t),i=i.sibling;return qo(e,wn.current&1|2),Me&&_a(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&q()>Fu&&(e.flags|=128,l=!0,Ko(r,!1),e.lanes=4194304)}else{if(!l)if(t=fu(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Au(e,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Me)return $e(e),null}else 2*q()-r.renderingStartTime>Fu&&i!==536870912&&(e.flags|=128,l=!0,Ko(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,c=wn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Me?qo(e,c):(i=c,F(Cn,e),F(wn,i),Pn===null&&(Pn=e)),Me&&_a(e,r.treeForkCount),t}return $e(e),null;case 22:case 23:return ai(e),Pf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&($e(e),e.subtreeFlags&6&&(e.flags|=8192)):$e(e),i=e.updateQueue,i!==null&&Au(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&ue(Br),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),xa(fn),$e(e),null;case 25:return null;case 30:return e.flags|=33554432,$e(e),null}throw Error(s(156,e.tag))}function wM(t,e){switch(Mf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return xa(fn),E(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ht(e),null;case 31:if(e.memoizedState!==null){if(ai(e),e.alternate===null)throw Error(s(340));Or()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ai(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));Or()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return If(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return E(),null;case 10:return xa(e.type),null;case 22:case 23:return ai(e),Pf(),t!==null&&ue(Br),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return xa(fn),null;case 25:return null;default:return null}}function Tg(t,e){switch(Mf(e),e.tag){case 3:xa(fn),E();break;case 26:case 27:case 5:ht(e);break;case 4:E();break;case 31:e.memoizedState!==null&&ai(e);break;case 13:ai(e);break;case 19:If(e);break;case 10:xa(e.type);break;case 22:case 23:ai(e),Pf(),t!==null&&ue(Br);break;case 24:xa(fn)}}function Qo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,_=i.inst;r=c(),_.destroy=r}i=i.next}while(i!==l)}}catch(T){Ve(e,e.return,T)}}function $a(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,l=e;var z=i,J=T;try{J()}catch(st){Ve(l,z,st)}}}r=r.next}while(r!==c)}}catch(st){Ve(e,e.return,st)}}function bg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{p0(e,i)}catch(r){Ve(t,t.return,r)}}}function Ag(t,e,i){i.props=kr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ve(t,e,r)}}function Wi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=pa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=L_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);m(t.child,!1,xy,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(T){Ve(t,e,T)}}function Dn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ve(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ve(t,e,l)}else i.current=null}function Ru(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)B_(t.stateNode,e[i])}function Rg(t){for(var e=t.return;e!==null&&(pd(e)&&B_(t.stateNode,e.stateNode),!hd(e));)e=e.return}function Jo(t){for(var e=t.return;e!==null&&(pd(e)&&Sy(t.stateNode,e.stateNode),!hd(e));)e=e.return}function hd(t){return t.tag===5||t.tag===3||t.tag===27}function pd(t){return t&&t.tag===7&&t.stateNode!==null}function md(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ve(t,t.return,l)}}function gd(t,e,i){try{var r=t.stateNode;ey(r,t.type,i,e),r[tt]=e}catch(l){Ve(t,t.return,l)}}function Cg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&sr(t.type)||t.tag===4}function _d(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Cg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&sr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=qi)),Ru(t,r),le=!0;else if(l!==4&&(l===27&&(Ru(t,r),r=null,sr(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(vd(t,e,i,r),t=t.sibling;t!==null;)vd(t,e,i,r),t=t.sibling}function Cu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),Ru(t,r),le=!0;else if(l!==4&&(l===27&&(Ru(t,r),r=null,sr(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(Cu(t,e,i,r),t=t.sibling;t!==null;)Cu(t,e,i,r),t=t.sibling}function wg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Nn(e,r,i),e[it]=t,e[tt]=i}catch(c){Ve(t,t.return,c)}}var wu=!1,ri=null;function Dg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(wu=!0)}var Zi=null;function Ng(){var t=Zi;return Zi=null,t}var Kn=0;function Ds(t,e,i,r,l){return Kn=0,Ug(t.child,e,i,r,l)}function Ug(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=eh(_);r.push(T),T.view&&(c=!0)}else c||eh(_).view&&(c=!0);wu=!0,N_(_,Kn===0?e:e+"_"+Kn,i),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Ug(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Ki(t,e){for(;t!==null;)t.tag===5?U_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Ki(t.child,e)),t=t.sibling}function Du(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Du(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ma(e.default,e.share),e!=="none"&&(Ds(t,i,e,null,!1)||Ki(t.child,!1))}t=t.sibling}}function xd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=pa(r,i),c=ma(r.default,i.paired?r.share:r.enter);c!=="none"?Ds(t,l,c,null,!1)?(Du(t),i.paired||e||Fs(t,r.onEnter)):Ki(t.child,!1):Du(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t,e),t=t.sibling;else Du(t)}function Sd(t){if(ri!==null&&ri.size!==0){var e=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ma(i.default,i.share);if(c!=="none"&&(Ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Fs(t,i.onShare)):Ki(t.child,!1)),e.delete(r),e.size===0)break}}}Sd(t)}t=t.sibling}}}function Md(t){if(t.tag===30){var e=t.memoizedProps,i=pa(e,t.stateNode),r=ri!==null?ri.get(i):void 0,l=ma(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(Ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ri.delete(i),Fs(t,e.onShare)):Fs(t,e.onExit):Ki(t.child,!1)),ri!==null&&Sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Md(t),t=t.sibling;else ri!==null&&Sd(t)}function Lg(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=pa(e,t.stateNode);e=ma(e.default,e.update),t.flags&=-5,e!=="none"&&Ds(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Lg(t);t=t.sibling}}function yd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Ki(t.child,!1))}yd(t)}t=t.sibling}}function Nu(t){if(t.tag===30)t.stateNode.paired=null,Ki(t.child,!1),yd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nu(t),t=t.sibling;else yd(t)}function Og(t){for(t=t.child;t!==null;)t.tag===30?Ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&Og(t),t=t.sibling}function Ed(t,e,i,r,l,c,_){for(var T=!1;e!==null;){if(e.tag===5){var z=e.stateNode;if(c!==null&&Kn<c.length){var J=c[Kn],st=eh(z);(J.view||st.view)&&(T=!0);var _t;if(_t=(t.flags&4)===0)if(st.clip)_t=!0;else{_t=J.rect;var Z=st.rect;_t=_t.y!==Z.y||_t.x!==Z.x||_t.height!==Z.height||_t.width!==Z.width}_t&&(t.flags|=4),st.abs?st=!J.abs:(J=J.rect,st=st.rect,st=J.height!==st.height||J.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&N_(z,Kn===0?i:i+"_"+Kn,l),T&&(t.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(z,Kn===0?r:r+"_"+Kn,e.memoizedProps)),Kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&_?t.flags|=e.flags&32:Ed(t,e.child,i,r,l,c,_)&&(T=!0));e=e.sibling}return T}function Pg(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=pa(i,r),c=ma(i.default,i.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Kn=0,l=Ed(r,T,l,l,c,_,!1),(t.flags&4)!==0&&l&&Fs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Pg(t);t=t.sibling}}var yn=!1,Fe=!1,Qi=!1,Td=!1,zg=typeof WeakSet=="function"?WeakSet:Set,En=null,Ji=!1,$o=!1,Uu=!1,bd=!1;function DM(t,e,i){if(t=t.containerInfo,Kd=Ws,t=Hm(t),ff(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,z=-1,J=-1,st=0,_t=0,Z=t,at=null;e:for(;;){for(var Ot;Z!==r||c!==0&&Z.nodeType!==3||(z=T+c),Z!==_||l!==0&&Z.nodeType!==3||(J=T+l),Z.nodeType===3&&(T+=Z.nodeValue.length),(Ot=Z.firstChild)!==null;)at=Z,Z=Ot;for(;;){if(Z===t)break e;if(at===r&&++st===c&&(z=T),at===_&&++_t===l&&(J=T),(Ot=Z.nextSibling)!==null)break;Z=at,at=Z.parentNode}Z=Ot}r=z===-1||J===-1?null:{start:z,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(Qd={focusedElem:t,selectionRange:r},Ws=!1,i=(i&335544064)===i,En=e,e=i?9270:1024;En!==null;){if(t=En,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Md(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Dg(t),Lu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Md(r),Lu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Dg(t),Lu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,En=r):(i&&Lg(t),Lu(i))}}ri=null}function Lu(t){for(;En!==null;){var e=En,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var _=kr(e.type,l);i=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(T){Ve(e,e.return,T)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)ah(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ah(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=pa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ma(l.default,l.update),l!=="none"&&Ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,En=r;break}En=e.return}}function Ig(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:$i(t,i),r&4&&Qo(5,i);break;case 1:if($i(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(_){Ve(i,i.return,_)}else{var l=kr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ve(i,i.return,_)}}r&64&&bg(i),r&512&&Wi(i,i.return);break;case 3:if($i(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{p0(t,e)}catch(_){Ve(i,i.return,_)}}break;case 27:e===null&&r&4&&wg(i);case 26:case 5:$i(t,i),e===null&&r&4&&md(i),r&512&&Wi(i,i.return);break;case 12:$i(t,i);break;case 31:$i(t,i),r&4&&Gg(t,i);break;case 13:$i(t,i),r&4&&Vg(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=VM.bind(null,i),Ey(t,i))));break;case 22:if(r=i.memoizedState!==null||yn,!r){var c=e!==null&&e.memoizedState!==null||Fe;e=yn,l=Fe,yn=r,(Fe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Pi(t,i,r)):$i(t,i),yn=e,Fe=l}break;case 30:$i(t,i),r&512&&Wi(i,i.return);break;case 7:r&512&&Wi(i,i.return);default:$i(t,i)}}function Ad(t,e){for(t=t.child;t!==null;)Fg(t,e),t=t.sibling}function Fg(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){Ve(t,t.return,z)}Rd(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,le=!0}catch(z){Ve(t,t.return,z)}break;case 18:try{var T=t.stateNode;e?D_(T,!0):D_(t.stateNode,!1)}catch(z){Ve(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Ad(t,e);break;default:Ad(t,e)}}function Rd(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:Fg(i,r);break t;case 22:i.memoizedState===null&&Rd(i,r);break t;default:Rd(i,r)}}t=t.sibling}}function Bg(t){var e=t.alternate;e!==null&&(t.alternate=null,Bg(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&me(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Qn=!1;function Li(t,e,i){for(i=i.child;i!==null;)Hg(t,e,i),i=i.sibling}function Hg(t,e,i){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(we,i)}catch{}switch(i.tag){case 26:Fe||Dn(i,e),Li(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Fe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Fe||Dn(i,e),Jo(i);var r=en,l=Qn;sr(i.type)&&(en=i.stateNode,Qn=!1),Li(t,e,i),k_(i.stateNode,i.type,i.memoizedProps),en=r,Qn=l;break;case 5:Fe||Dn(i,e),Jo(i);case 6:if(i.tag===6&&Jo(i),r=en,l=Qn,en=null,Li(t,e,i),en=r,Qn=l,en!==null)if(Qn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(i.stateNode),le=!0}catch(c){Ve(i,e,c)}else try{en.removeChild(i.stateNode),le=!0}catch(c){Ve(i,e,c)}break;case 18:en!==null&&(Qn?(t=en,w_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Zs(t)):w_(en,i.stateNode));break;case 4:r=en,l=Qn,en=i.stateNode.containerInfo,Qn=!0,Li(t,e,i),en=r,Qn=l;break;case 0:case 11:case 14:case 15:$a(2,i,e),Fe||$a(4,i,e),Li(t,e,i);break;case 1:Fe||(Dn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&Ag(i,e,r)),Li(t,e,i);break;case 21:Li(t,e,i);break;case 22:Fe=(r=Fe)||i.memoizedState!==null,Li(t,e,i),Fe=r;break;case 30:Dn(i,e),Li(t,e,i);break;case 7:Fe||Dn(i,e),Li(t,e,i);break;default:Li(t,e,i)}}function Gg(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Zs(t)}catch(i){Ve(e,e.return,i)}}}function Vg(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Zs(t)}catch(i){Ve(e,e.return,i)}}function NM(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new zg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new zg),e;default:throw Error(s(435,t.tag))}}function Ou(t,e){var i=NM(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=XM.bind(null,t,r);r.then(l,l)}})}function Xn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],_=t,T=e,z=T;t:for(;z!==null;){switch(z.tag){case 27:if(sr(z.type)){en=z.stateNode,Qn=!1;break t}break;case 5:en=z.stateNode,Qn=!1;break t;case 3:case 4:en=z.stateNode.containerInfo,Qn=!0;break t}z=z.return}if(en===null)throw Error(s(160));Hg(_,T,c),en=null,Qn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Xg(e,t,i),e=e.sibling}var Oi=null;function Xg(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}Xn(e,t,i),kn(t),l&4&&($a(3,t,t.return),Qo(3,t),$a(5,t,t.return));break;case 1:Xn(e,t,i),kn(t),l&512&&(Fe||r===null||Dn(r,r.return)),l&64&&yn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Oi,Xn(e,t,i),kn(t),l&512&&(Fe||r===null||Dn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(yn)t.stateNode=A_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[ne]||r[it]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Nn(r,e,i),r[it]=t,Vt(r),e=r;break t;case"link":if(c=K_("link","href",l).get(e+(i.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(_,1);break e}}r=l.createElement(e),Nn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=K_("meta","content",l).get(e+(i.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(_,1);break e}}r=l.createElement(e),Nn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[it]=t,Vt(r),e=r}t.stateNode=e}else yn||fh(c,t.type,t.stateNode);else t.stateNode=Z_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Fe||e.parentNode.removeChild(e)):l.count--,i===null?yn||fh(c,t.type,t.stateNode):Z_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&gd(t,t.memoizedProps,r.memoizedProps);break;case 27:Xn(e,t,i),kn(t),l&512&&(Fe||r===null||Dn(r,r.return)),r!==null&&l&4&&gd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Qi,Qi=!1,Xn(e,t,i),Qi=c,kn(t),l&512&&(Fe||r===null||Dn(r,r.return)),t.flags&32){e=t.stateNode;try{ds(e,""),le=!0}catch(st){Ve(t,t.return,st)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,gd(t,e,r!==null?r.memoizedProps:e)),l&1024&&(Td=!0);break;case 6:if(Xn(e,t,i),kn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,le=!0}catch(st){Ve(t,t.return,st)}}break;case 3:if(le=!1,Zu=null,c=Oi,Oi=ll(e.containerInfo),Xn(e,t,i),Oi=c,kn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Zs(e.containerInfo)}catch(st){Ve(t,t.return,st)}Td&&(Td=!1,kg(t)),le=!1;break;case 4:l=Qi,Qi=yn,r=An(),c=Oi,Oi=ll(t.stateNode.containerInfo),Xn(e,t,i),kn(t),Oi=c,le&&$o&&(Uu=!0),le=r,Qi=l;break;case 12:Xn(e,t,i),kn(t);break;case 31:Xn(e,t,i),kn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ou(t,e)));break;case 13:Xn(e,t,i),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Iu=q()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ou(t,e)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=yn,z=Fe,J=Qi;yn=T||c,Qi=J||c,Fe=z||_,Xn(e,t,i),Fe=z,Qi=J,yn=T,kn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||_||yn||Fe||(e=_||Fe,i=yn,r=Fe,yn=c||yn,Fe=e,tr(t,2),yn=i,Fe=r),!c&&Qi||Ad(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Ou(t,i))));break;case 19:Xn(e,t,i),kn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ou(t,e)));break;case 30:l&512&&(Fe||r===null||Dn(r,r.return)),l=An(),c=$o,_=(i&335544064)===i,T=t.memoizedProps,$o=_&&ma(T.default,T.update)!=="none",Xn(e,t,i),kn(t),_&&r!==null&&le&&(t.flags|=4),$o=c,le=l;break;case 21:break;case 7:l&512&&(Fe||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Xn(e,t,i),kn(t)}}function kn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(Cg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(pd(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(hd(l))break;l=l.return}var _=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var T=i.stateNode,z=_d(t);Cu(t,z,T,_);break;case 5:var J=i.stateNode;i.flags&32&&(ds(J,""),i.flags&=-33);var st=_d(t);Cu(t,st,J,_);break;case 3:case 4:var _t=i.stateNode.containerInfo,Z=_d(t);vd(t,Z,_t,_);break;default:throw Error(s(161))}}catch(at){Ve(t,t.return,at)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function kg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;kg(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ws=!0,e.reset(),Ws=!1),t=t.sibling}}function Ns(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)qg(e,t),e=e.sibling;else Pg(e)}function qg(t,e){var i=t.alternate;if(i===null)xd(t,!1);else switch(t.tag){case 3:if(bd=Ji=!1,Ng(),Ns(e,t),!Ji&&!Uu){if(t=Zi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];U_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}Zi=null;break;case 5:Ns(e,t);break;case 4:r=Ji,Ji=!1,Ns(e,t),Ji&&(Uu=!0),Ji=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?xd(t,!1):Ns(e,t));break;case 30:r=Ji,l=Ng(),Ji=!1,Ns(e,t),Ji&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;e=pa(c,_),_=pa(i.memoizedProps,_);var T=ma(c.default,c.update);T==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Kn=0,e=Ed(t,i,e,_,T,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Fs(t,t.memoizedProps.onUpdate),Zi=l):l!==null&&(l.push.apply(l,Zi),Zi=l),Ji=(t.flags&32)!==0?!0:r;break;default:Ns(e,t)}}function $i(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Ig(t,e.alternate,e),e=e.sibling}function tr(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:$a(4,i,i.return),tr(i,r);break;case 1:Dn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Ag(i,i.return,l),tr(i,r);break;case 27:(r&2)!==0&&k_(i.stateNode,i.type,i.memoizedProps);case 5:Dn(i,i.return),i.tag!==5&&i.tag!==27||Jo(i),tr(i,r);break;case 6:Jo(i);break;case 26:Dn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),tr(i,r);break;case 22:i.memoizedState===null&&tr(i,r);break;case 30:Dn(i,i.return),tr(i,r);break;case 7:Dn(i,i.return);default:tr(i,r)}t=t.sibling}}function Pi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,_=c.flags,T=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Pi(l,c,i),Qo(4,c);break;case 1:if(Pi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ve(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var z=r.stateNode;try{var J=l.shared.hiddenCallbacks;if(J!==null)for(l.shared.hiddenCallbacks=null,l=0;l<J.length;l++)h0(J[l],z)}catch(st){Ve(r,r.return,st)}}T&&_&64&&bg(c),Wi(c,c.return);break;case 27:(i&2)!==0&&wg(c);case 5:c.tag!==5&&c.tag!==27||Rg(c),Pi(l,c,i),T&&r===null&&_&4&&md(c),Wi(c,c.return);break;case 6:Rg(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||yn||fh(ll(z.ownerDocument),c.type,z),Pi(l,c,i),T&&r===null&&_&4&&md(c),Wi(c,c.return);break;case 12:Pi(l,c,i);break;case 31:Pi(l,c,i),T&&_&4&&Gg(l,c);break;case 13:Pi(l,c,i),T&&_&4&&Vg(l,c);break;case 22:c.memoizedState===null&&Pi(l,c,i),Wi(c,c.return);break;case 30:Pi(l,c,i),Wi(c,c.return);break;case 7:Wi(c,c.return);default:Pi(l,c,i)}e=e.sibling}}function Cd(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Fo(i))}function wd(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Fo(t))}function Ti(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)jg(t,e,i,r),e=e.sibling;else l&&Og(e)}function jg(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Nu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Ti(t,e,i,r),c&2048&&Qo(9,e);break;case 1:Ti(t,e,i,r);break;case 3:Ti(t,e,i,r),l&&bd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Fo(c)));break;case 12:if(c&2048){Ti(t,e,i,r),c=e.stateNode;try{var _=e.memoizedProps,T=_.id,z=_.onPostCommit;typeof z=="function"&&z(T,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(J){Ve(e,e.return,J)}}else Ti(t,e,i,r);break;case 31:Ti(t,e,i,r);break;case 13:Ti(t,e,i,r);break;case 23:break;case 22:_=e.stateNode,T=e.alternate,e.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&Nu(T),_._visibility&2?Ti(t,e,i,r):tl(t,e)):(l&&T!==null&&T.memoizedState!==null&&Nu(e),_._visibility&2?Ti(t,e,i,r):(_._visibility|=2,Us(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&Cd(T,e);break;case 24:Ti(t,e,i,r),c&2048&&wd(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Ki(c.child,!0),Ki(e.child,!0))),Ti(t,e,i,r);break;default:Ti(t,e,i,r)}}function Us(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,_=e,T=i,z=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:Us(c,_,T,z,l),Qo(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?Us(c,_,T,z,l):tl(c,_):(st._visibility|=2,Us(c,_,T,z,l)),l&&J&2048&&Cd(_.alternate,_);break;case 24:Us(c,_,T,z,l),l&&J&2048&&wd(_.alternate,_);break;default:Us(c,_,T,z,l)}e=e.sibling}}function tl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:tl(i,r),l&2048&&Cd(r.alternate,r);break;case 24:tl(i,r),l&2048&&wd(r.alternate,r);break;default:tl(i,r)}e=e.sibling}}var qr=8192;function jr(t,e,i){if(t.subtreeFlags&qr)for(t=t.child;t!==null;)Yg(t,e,i),t=t.sibling}function Yg(t,e,i){switch(t.tag){case 26:jr(t,e,i),t.flags&qr&&(t.memoizedState!==null?Iy(i,Oi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&tv(i,t)));break;case 5:jr(t,e,i),t.flags&qr&&(t=t.stateNode,(e&335544128)===e&&tv(i,t));break;case 3:case 4:var r=Oi;Oi=ll(t.stateNode.containerInfo),jr(t,e,i),Oi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=qr,qr=16777216,jr(t,e,i),qr=r):jr(t,e,i));break;case 30:if((t.flags&qr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ri===null&&(ri=new Map),ri.set(r,l)}jr(t,e,i);break;default:jr(t,e,i)}}function Wg(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function el(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];En=r,Kg(r,t)}Wg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Zg(t),t=t.sibling}function Zg(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&$a(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Pu(t)):el(t);break;default:el(t)}}function Pu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];En=r,Kg(r,t)}Wg(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:$a(8,e,e.return),Pu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Pu(e));break;default:Pu(e)}t=t.sibling}}function Kg(t,e){for(;En!==null;){var i=En;switch(i.tag){case 0:case 11:case 15:$a(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,En=r;else t:for(i=t;En!==null;){r=En;var l=r.sibling,c=r.return;if(Bg(r),r===i){En=null;break t}if(l!==null){l.return=c,En=l;break t}En=c}}}var UM={getCacheForType:function(t){var e=Rn(fn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Rn(fn).controller.signal}},LM=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,Te=null,Re=0,Ge=0,si=null,er=!1,Ls=!1,Dd=!1,Ta=0,on=0,nr=0,Yr=0,zu=0,oi=0,Os=0,nl=null,Jn=null,Nd=!1,Iu=0,Qg=0,Fu=1/0,Bu=null,ir=null,an=0,zi=null,Wr=null,ta=0,Ud=0,Ld=null,Jg=null,Ps=null,zs=null,Is=null,il=0,Hu=null;function li(){return(Ie&2)!==0&&Re!==0?Re&-Re:Et.T!==null?Xd():R()}function $g(){if(oi===0)if((Re&536870912)===0||Me){var t=br;br<<=1,(br&3932160)===0&&(br=262144),oi=t}else oi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),oi}function Fs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=L_(pa(t.memoizedProps,i))),zs===null&&(zs=[]),zs.push(e.bind(null,r))}}function $n(t,e,i){(t===Qe&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Bs(t,0),ar(t,Re,oi,!1)),Fa(t,i),((Ie&2)===0||t!==Qe)&&(t===Qe&&((Ie&2)===0&&(Yr|=i),on===4&&ar(t,Re,oi,!1)),ea(t))}function t_(t,e,i){if((Ie&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ia(t,e),l=r?zM(t,e):Pd(t,e,!0),c=r;do{if(l===0){Ls&&!r&&ar(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!OM(i)){l=Pd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){e=_;t:{var T=t;l=nl;var z=T.current.memoizedState.isDehydrated;if(z&&(Bs(T,_).flags|=256),_=Pd(T,_,!1),_!==2&&_!==6){if(Dd&&!z){T.errorRecoveryDisabledLanes|=c,Yr|=c,l=4;break t}c=Jn,Jn=l,c!==null&&(Jn===null?Jn=c:Jn.push.apply(Jn,c))}l=_}if(c=!1,l!==2)continue}}if(l===1){Bs(t,0),ar(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ar(r,e,oi,!er);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Iu+300-q(),10<l)){if(ar(r,e,oi,!er),Ar(r,0,!0)!==0)break t;ta=e,r.timeoutHandle=th(e_.bind(null,r,i,Jn,Bu,Nd,e,oi,Yr,Os,er,c,"Throttled",-0,0),l);break t}e_(r,i,Jn,Bu,Nd,e,oi,Yr,Os,er,c,null,-0,0)}}break}while(!0);ea(t)}function e_(t,e,i,r,l,c,_,T,z,J,st,_t,Z,at){t.timeoutHandle=-1;var Ot=e.subtreeFlags,Wt=(c&335544064)===c;if(_t=null,(Wt||Ot&8192||(Ot&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ri=null,Yg(e,c,_t),Wt&&(Ot=_t,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=fl.bind(Ot),Wt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Iu-q():(c&4194048)===c?Qg-q():0,Ot=Fy(_t,Ot),Ot!==null)){ta=c,t.cancelPendingCommit=Ot(u_.bind(null,t,e,c,i,r,l,_,T,z,J,st,_t,null,Z,at)),ar(t,c,_,!J);return}u_(t,e,c,i,r,l,_,T,z,J,st,_t)}function OM(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ar(t,e,i,r){e=Rr(t,e),e&=~zu,e&=~Yr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-Hn(l),_=1<<c;r[c]=-1,l&=~_}i!==0&&Fl(t,i,e)}function Gu(){return(Ie&6)===0?(al(0),!1):!0}function Od(){if(Te!==null){if(Ge===0)var t=Te.return;else t=Te,va=Pr=null,Vf(t),bs=null,Go=0,t=Te;for(;t!==null;)Tg(t.alternate,t),t=t.return;Te=null}}function Bs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,ay(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ta=0,Od(),Qe=t,Te=i=ga(t.current,null),Re=e,Ge=0,si=null,er=!1,Ls=Ia(t,e),Dd=!1,Os=oi=zu=Yr=nr=on=0,Jn=nl=null,Nd=!1,Ta=Rr(t,e),Zl(),i}function n_(t,e){ge=null,Et.H=Su,e===Ts||e===su?(e=u0(),Ge=3):e===wf?(e=u0(),Ge=4):Ge=e===id?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,si=e,Te===null&&(on=1,Mu(t,Si(e,t.current)))}function i_(){var t=Cn.current;return t===null?!0:(Re&4194048)===Re?Pn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Pn:!1}function a_(){var t=Et.H;return Et.H=Su,t===null?Su:t}function r_(){var t=Et.A;return Et.A=UM,t}function Vu(){on=4,er||(Re&4194048)!==Re&&Cn.current!==null||(Ls=!0),(nr&134217727)===0&&(Yr&134217727)===0||Qe===null||ar(Qe,Re,oi,!1)}function Pd(t,e,i){var r=Ie;Ie|=2;var l=a_(),c=r_();(Qe!==t||Re!==e)&&(Bu=null,Bs(t,e)),e=!1;var _=on;t:do try{if(Ge!==0&&Te!==null){var T=Te,z=si;switch(Ge){case 8:Od(),_=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(e=!0);var J=Ge;if(Ge=0,si=null,Hs(t,T,z,J),i&&Ls){_=0;break t}break;default:J=Ge,Ge=0,si=null,Hs(t,T,z,J)}}PM(),_=on;break}catch(st){n_(t,st)}while(!0);return e&&t.shellSuspendCounter++,va=Pr=null,Ie=r,Et.H=l,Et.A=c,Te===null&&(Qe=null,Re=0,Zl()),_}function PM(){for(;Te!==null;)s_(Te)}function zM(t,e){var i=Ie;Ie|=2;var r=a_(),l=r_();Qe!==t||Re!==e?(Bu=null,Fu=q()+500,Bs(t,e)):Ls=Ia(t,e);t:do try{if(Ge!==0&&Te!==null){e=Te;var c=si;e:switch(Ge){case 1:Ge=0,si=null,Hs(t,e,c,1);break;case 2:case 9:if(o0(c)){Ge=0,si=null,o_(e);break}e=function(){Ge!==2&&Ge!==9||Qe!==t||(Ge=7),ea(t)},c.then(e,e);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:o0(c)?(Ge=0,si=null,o_(e)):(Ge=0,si=null,Hs(t,e,c,7));break;case 5:var _=null;switch(Te.tag){case 26:_=Te.memoizedState;case 5:case 27:var T=Te;if(_?J_(_):T.stateNode.complete){Ge=0,si=null;var z=T.sibling;if(z!==null)Te=z;else{var J=T.return;J!==null?(Te=J,Xu(J)):Te=null}break e}}Ge=0,si=null,Hs(t,e,c,5);break;case 6:Ge=0,si=null,Hs(t,e,c,6);break;case 8:Od(),on=6;break t;default:throw Error(s(462))}}IM();break}catch(st){n_(t,st)}while(!0);return va=Pr=null,Et.H=r,Et.A=l,Ie=i,Te!==null?0:(Qe=null,Re=0,Zl(),on)}function IM(){for(;Te!==null&&!Lt();)s_(Te)}function s_(t){var e=yg(t.alternate,t,Ta);t.memoizedProps=t.pendingProps,e===null?Xu(t):Te=e}function o_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=mg(i,e,e.pendingProps,e.type,void 0,Re);break;case 11:e=mg(i,e,e.pendingProps,e.type.render,e.ref,Re);break;case 5:Vf(e);var r=e;r===Mn&&(Me?(eu(r),r.tag===5&&r.stateNode!=null&&(Je=r.stateNode)):(eu(r),Me=!0));default:Tg(i,e),e=Te=Km(e,Ta),e=yg(i,e,Ta)}t.memoizedProps=t.pendingProps,e===null?Xu(t):Te=e}function Hs(t,e,i,r){va=Pr=null,Vf(e),bs=null,Go=0;var l=e.return;try{if(TM(t,l,e,i,Re)){on=1,Mu(t,Si(i,t.current)),Te=null;return}}catch(c){if(l!==null)throw Te=l,c;on=1,Mu(t,Si(i,t.current)),Te=null;return}e.flags&32768?(Me||r===1?t=!0:Ls||(Re&536870912)!==0?t=!1:(er=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),l_(e,t)):Xu(e)}function Xu(t){var e=t;do{if((e.flags&32768)!==0){l_(e,er);return}t=e.return;var i=CM(e.alternate,e,Ta);if(i!==null){Te=i;return}if(e=e.sibling,e!==null){Te=e;return}Te=e=t}while(e!==null);on===0&&(on=5)}function l_(t,e){do{var i=wM(t.alternate,t);if(i!==null){i.flags&=32767,Te=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Te=t;return}Te=t=i}while(t!==null);on=6,Te=null}function u_(t,e,i,r,l,c,_,T,z,J,st,_t){t.cancelPendingCommit=null;do ku();while(an!==0);if((Ie&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Qe&&(Te=Qe=null,Re=0),Wr=e,zi=t,ta=i,Ld=l,Jg=r,FM(t,e,i,_,T,z,_t)}}function FM(t,e,i,r,l,c,_){var T=e.lanes|e.childLanes;if(Ud=T,T|=gf,jc(t,i,T,r,l,c),zs=null,(i&335544064)===i?(Is=dM(t),r=10262):(Is=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,kM(Tt,function(){return Bd(),null})):(t.callbackNode=null,t.callbackPriority=0),wu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=Ht.p,Ht.p=2,c=Ie,Ie|=4;try{DM(t,e,i)}finally{Ie=c,Ht.p=l,Et.T=r}}an=1,wu?Ps=cy(_,t.containerInfo,Is,zd,Id,HM,Fd,Bd,BM):(zd(),Id(),Fd())}function BM(t){if(an!==0){var e=zi.onRecoverableError;e(t,{componentStack:null})}}function HM(){an===3&&(an=0,qg(Wr,zi),an=4)}function zd(){if(an===1){an=0;var t=zi,e=Wr,i=ta,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=Ht.p;Ht.p=2;var c=Ie;Ie|=4;try{$o=Uu=!1,Xg(e,t,i),i=Qd;var _=Hm(t.containerInfo),T=i.focusedElem,z=i.selectionRange;if(_!==T&&T&&T.ownerDocument&&Bm(T.ownerDocument.documentElement,T)){if(z!==null&&ff(T)){var J=z.start,st=z.end;if(st===void 0&&(st=J),"selectionStart"in T)T.selectionStart=J,T.selectionEnd=Math.min(st,T.value.length);else{var _t=T.ownerDocument||document,Z=_t&&_t.defaultView||window;if(Z.getSelection){var at=Z.getSelection(),Ot=T.textContent.length,Wt=Math.min(z.start,Ot),_e=z.end===void 0?Wt:Math.min(z.end,Ot);!at.extend&&Wt>_e&&(_=_e,_e=Wt,Wt=_);var Q=Fm(T,Wt),k=Fm(T,_e);if(Q&&k&&(at.rangeCount!==1||at.anchorNode!==Q.node||at.anchorOffset!==Q.offset||at.focusNode!==k.node||at.focusOffset!==k.offset)){var et=_t.createRange();et.setStart(Q.node,Q.offset),at.removeAllRanges(),Wt>_e?(at.addRange(et),at.extend(k.node,k.offset)):(et.setEnd(k.node,k.offset),at.addRange(et))}}}}for(_t=[],at=T;at=at.parentNode;)at.nodeType===1&&_t.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<_t.length;T++){var gt=_t[T];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Ws=!!Kd,Qd=Kd=null}finally{Ie=c,Ht.p=l,Et.T=r}}t.current=e,an=2}}function Id(){if(an===2){an=0;var t=zi,e=Wr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=Ht.p;Ht.p=2;var l=Ie;Ie|=4;try{Ig(t,e.alternate,e)}finally{Ie=l,Ht.p=r,Et.T=i}}an=3}}function Fd(){if(an===4||an===3){an=0;var t=Ps;Ps=null,ve();var e=zi,i=Wr,r=ta,l=Jg,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?an=5:(an=0,Wr=zi=null,c_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ir=null),Ao(r),i=i.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(we,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,c=Ht.p,Ht.p=2,Et.T=null;try{for(var _=e.onRecoverableError,T=0;T<l.length;T++){var z=l[T];_(z.value,{componentStack:z.stack})}}finally{Et.T=i,Ht.p=c}}if(l=zs,_=Is,Is=null,l!==null&&(zs=null,_===null&&(_=[]),t!==null))for(z=0;z<l.length;z++)i=(0,l[z])(_),i!==void 0&&t.finished.finally(i);(ta&3)!==0&&ku(),ea(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Hu?il++:(il=0,Hu=e):(il=0,Hu=null),al(0)}}function c_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Fo(e)))}function ku(){return Ps!==null&&(Ps.skipTransition(),Ps=null),zd(),Id(),Fd(),Bd()}function Bd(){if(an!==5)return!1;var t=zi,e=Ud;Ud=0;var i=Ao(ta),r=Et.T,l=Ht.p;try{Ht.p=32>i?32:i,Et.T=null,i=Ld,Ld=null;var c=zi,_=ta;if(an=0,Wr=zi=null,ta=0,(Ie&6)!==0)throw Error(s(331));var T=Ie;if(Ie|=4,Zg(c.current),jg(c,c.current,_,i),Ie=T,al(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(we,c)}catch{}return!0}finally{Ht.p=l,Et.T=r,c_(t,e)}}function f_(t,e,i){e=Si(i,e),e=nd(t.stateNode,e,2),t=Za(t,e,2),t!==null&&(Fa(t,2),ea(t))}function Ve(t,e,i){if(t.tag===3)f_(t,t,i);else for(;e!==null;){if(e.tag===3){f_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ir===null||!ir.has(r))){t=Si(i,t),i=og(2),r=Za(e,i,2),r!==null&&(lg(i,r,e,t),Fa(r,2),ea(r));break}}e=e.return}}function Hd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new LM;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(Dd=!0,l.add(i),t=GM.bind(null,t,e,i),e.then(t,t))}function GM(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Qe===t&&(Re&i)===i&&((on===4||on===3&&(Re&62914560)===Re&&300>q()-Iu)&&(Ie&2)===0?Bs(t,0):zu|=i,Os===Re&&(Os=0)),ea(t)}function d_(t,e){e===0&&(e=Cr()),t=Ur(t,e),t!==null&&(Fa(t,e),ea(t))}function VM(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),d_(t,i)}function XM(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),d_(t,i)}function kM(t,e){return jt(t,e)}var Gs=null,Vs=null,Gd=!1,qu=!1,Vd=!1,rr=0;function ea(t){t!==Vs&&t.next===null&&(Vs===null?Gs=Vs=t:Vs=Vs.next=t),qu=!0,Gd||(Gd=!0,jM())}function al(t,e){if(!Vd&&qu){Vd=!0;do for(var i=!1,r=Gs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var _=r.suspendedLanes,T=r.pingedLanes;c=(1<<31-Hn(42|t)+1)-1,c&=l&~(_&~T),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,g_(r,c))}else c=Re,c=Ar(r,r===Qe?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ia(r,c)||(i=!0,g_(r,c));r=r.next}while(i);Vd=!1}}function qM(){h_()}function h_(){qu=Gd=!1;var t=0;rr!==0&&iy()&&(t=rr);for(var e=q(),i=null,r=Gs;r!==null;){var l=r.next,c=p_(r,e);c===0?(r.next=null,i===null?Gs=l:i.next=l,l===null&&(Vs=i)):(i=r,(t!==0||(c&3)!==0)&&(qu=!0)),r=l}an!==0&&an!==5||al(t),rr!==0&&(rr=0)}function p_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-Hn(c),T=1<<_,z=l[_];z===-1?((T&i)===0||(T&r)!==0)&&(l[_]=Il(T,e)):z<=e&&(t.expiredLanes|=T),c&=~T}if(e=Qe,i=Re,i=Ar(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ia(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Zt(r),Ao(i)){case 2:case 8:i=Gt;break;case 32:i=Tt;break;case 268435456:i=Nt;break;default:i=Tt}return r=m_.bind(null,t),i=jt(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function m_(t,e){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(ku()&&t.callbackNode!==i)return null;var r=Re;return r=Ar(t,t===Qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(t_(t,r,e),p_(t,q()),t.callbackNode!=null&&t.callbackNode===i?m_.bind(null,t):null)}function g_(t,e){if(ku())return null;t_(t,e,!0)}function jM(){ry(function(){(Ie&6)!==0?jt(Ct,qM):h_()})}function Xd(){if(rr===0){var t=Fr;t===0&&(t=Tr,Tr<<=1,(Tr&261888)===0&&(Tr=256)),rr=t}return rr}function __(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Gl(t)}function YM(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=__((l[tt]||null).action),_=r.submitter;_&&(e=(e=_[tt]||null)?__(e.formAction):_.getAttribute("formAction"),e!==null&&(c=e,_=null));var T=new ql("action","action",null,r,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(rr!==0){var z=new FormData(l,_);Qf(i,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(T.preventDefault(),z=new FormData(l,_),Qf(i,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var kd=0;kd<mf.length;kd++){var qd=mf[kd],WM=qd.toLowerCase(),ZM=qd[0].toUpperCase()+qd.slice(1);Ui(WM,"on"+ZM)}Ui(Xm,"onAnimationEnd"),Ui(km,"onAnimationIteration"),Ui(qm,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(aM,"onTransitionRun"),Ui(rM,"onTransitionStart"),Ui(sM,"onTransitionCancel"),Ui(jm,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Yn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Yn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Yn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Yn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Yn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Yn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),KM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function v_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var _=r.length-1;0<=_;_--){var T=r[_],z=T.instance,J=T.currentTarget;if(T=T.listener,z!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=J;try{c(l)}catch(st){Wl(st)}l.currentTarget=null,c=z}else for(_=0;_<r.length;_++){if(T=r[_],z=T.instance,J=T.currentTarget,T=T.listener,z!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=J;try{c(l)}catch(st){Wl(st)}l.currentTarget=null,c=z}}}}function be(t,e){var i=e[Xt];i===void 0&&(i=e[Xt]=new Set);var r=t+"__bubble";i.has(r)||(x_(e,t,2,!1),i.add(r))}function jd(t,e,i){var r=0;e&&(r|=4),x_(i,t,r,e)}var ju="_reactListening"+Math.random().toString(36).slice(2);function Yd(t){if(!t[ju]){t[ju]=!0,De.forEach(function(i){i!=="selectionchange"&&(KM.has(i)||jd(i,!1,t),jd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ju]||(e[ju]=!0,jd("selectionchange",!1,e))}}function x_(t,e,i,r){switch(lv(e)){case 2:var l=Vy;break;case 8:l=Xy;break;default:l=hh}i=l.bind(null,e,i,t),l=void 0,!tf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Wd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===l)break;if(_===4)for(_=r.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;T!==null;){if(_=Ae(T),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){r=c=_;continue t}T=T.parentNode}}r=r.return}xm(function(){var J=c,st=Jc(i),_t=[];t:{var Z=Ym.get(t);if(Z!==void 0){var at=ql,Ot=t;switch(t){case"keypress":if(Xl(i)===0)break t;case"keydown":case"keyup":at=OS;break;case"focusin":Ot="focus",at=rf;break;case"focusout":Ot="blur",at=rf;break;case"beforeblur":case"afterblur":at=rf;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=yS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=BS;break;case Xm:case km:case qm:at=bS;break;case jm:at=GS;break;case"scroll":case"scrollend":at=SS;break;case"wheel":at=XS;break;case"copy":case"cut":case"paste":at=RS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Tm;break;case"submit":at=IS;break;case"toggle":case"beforetoggle":at=qS}var Wt=(e&4)!==0,_e=!Wt&&(t==="scroll"||t==="scrollend"),Q=Wt?Z!==null?Z+"Capture":null:Z;Wt=[];for(var k=J,et;k!==null;){var gt=k;if(et=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||et===null||Q===null||(gt=Ro(k,Q),gt!=null&&Wt.push(sl(k,gt,et))),_e)break;k=k.return}0<Wt.length&&(Z=new at(Z,Ot,null,i,st),_t.push({event:Z,listeners:Wt}))}}if((e&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",at&&i!==Qc&&(Ot=i.relatedTarget||i.fromElement)&&(Ae(Ot)||Ot[Dt]))break t;(Z||at)&&(Ot=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,Z?(at=i.relatedTarget||i.toElement,Z=J,at=at?Ae(at):null,at!==null&&(_e=f(at),Wt=at.tag,at!==_e||Wt!==5&&Wt!==27&&Wt!==6)&&(at=null)):(Z=null,at=J),Z!==at&&(Wt=ym,gt="onMouseLeave",Q="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=Tm,gt="onPointerLeave",Q="onPointerEnter",k="pointer"),_e=Z==null?Ot:je(Z),et=at==null?Ot:je(at),Ot=new Wt(gt,k+"leave",Z,i,st),Ot.target=_e,Ot.relatedTarget=et,gt=null,Ae(st)===J&&(Wt=new Wt(Q,k+"enter",at,i,st),Wt.target=et,Wt.relatedTarget=_e,gt=Wt),_e=gt,Wt=Z&&at?B(Z,at,QM):null,Z!==null&&S_(_t,Ot,Z,Wt,!1),at!==null&&_e!==null&&S_(_t,_e,at,Wt,!0)))}t:{if(Z=J?je(J):window,at=Z.nodeName&&Z.nodeName.toLowerCase(),at==="select"||at==="input"&&Z.type==="file")var kt=Um;else if(Dm(Z))if(Lm)kt=eM;else{kt=$S;var Ce=JS}else at=Z.nodeName,!at||at.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?J&&Kc(J.elementType)&&(kt=Um):kt=tM;if(kt&&(kt=kt(t,J))){Nm(_t,kt,i,st);break t}Ce&&Ce(t,Z,J)}switch(Ce=J?je(J):window,t){case"focusin":(Dm(Ce)||Ce.contentEditable==="true")&&(gs=Ce,df=J,Po=null);break;case"focusout":Po=df=gs=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Gm(_t,i,st);break;case"selectionchange":if(iM)break;case"keydown":case"keyup":Gm(_t,i,st)}var te;if(of)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else ms?Cm(t,i)&&(re="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(re="onCompositionStart");re&&(bm&&i.locale!=="ko"&&(ms||re!=="onCompositionStart"?re==="onCompositionEnd"&&ms&&(te=Sm()):(Ha=st,ef="value"in Ha?Ha.value:Ha.textContent,ms=!0)),Ce=Yu(J,re),0<Ce.length&&(re=new Em(re,t,null,i,st),_t.push({event:re,listeners:Ce}),te?re.data=te:(te=wm(i),te!==null&&(re.data=te)))),(te=YS?WS(t,i):ZS(t,i))&&(re=Yu(J,"onBeforeInput"),0<re.length&&(Ce=new Em("onBeforeInput","beforeinput",null,i,st),_t.push({event:Ce,listeners:re}),Ce.data=te)),YM(_t,t,J,i,st)}v_(_t,e)})}function sl(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Yu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Ro(t,i),l!=null&&r.unshift(sl(t,l,c)),l=Ro(t,e),l!=null&&r.push(sl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function QM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function S_(t,e,i,r,l){for(var c=e._reactName,_=[];i!==null&&i!==r;){var T=i,z=T.alternate,J=T.stateNode;if(T=T.tag,z!==null&&z===r)break;T!==5&&T!==26&&T!==27||J===null||(z=J,l?(J=Ro(i,c),J!=null&&_.unshift(sl(i,J,z))):l||(J=Ro(i,c),J!=null&&_.push(sl(i,J,z)))),i=i.return}_.length!==0&&t.push({event:e,listeners:_})}var JM=/\r\n?/g,$M=/\u0000|\uFFFD/g;function M_(t){return(typeof t=="string"?t:""+t).replace(JM,`
`).replace($M,"")}function y_(t,e){return e=M_(e),M_(t)===e}function Xe(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||ds(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&ds(t,""+r);else return;break;case"className":_i(t,"class",r);break;case"tabIndex":_i(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":_i(t,i,r);break;case"style":_m(t,r,c);return;case"data":if(e!=="object"){_i(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Gl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Xe(t,e,"name",l.name,l,null),Xe(t,e,"formEncType",l.formEncType,l,null),Xe(t,e,"formMethod",l.formMethod,l,null),Xe(t,e,"formTarget",l.formTarget,l,null)):(Xe(t,e,"encType",l.encType,l,null),Xe(t,e,"method",l.method,l,null),Xe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Gl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=qi);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Gl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":be("beforetoggle",t),be("toggle",t),Ba(t,"popover",r);break;case"xlinkActuate":da(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":da(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":da(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":da(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":da(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":da(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":da(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":da(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":da(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ba(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=vS.get(i)||i,Ba(t,i,r);else return}le=!0}function Zd(t,e,i,r,l,c){switch(i){case"style":_m(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")ds(t,r);else if(typeof r=="number"||typeof r=="bigint")ds(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!On.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[tt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}le=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Ba(t,i,r)}return}le=!0}function Nn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var _=i[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Xe(t,e,c,_,i,null)}}l&&Xe(t,e,"srcSet",i.srcSet,i,null),r&&Xe(t,e,"src",i.src,i,null);return;case"input":be("invalid",t);var T=c=_=l=null,z=null,J=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":_=st;break;case"checked":z=st;break;case"defaultChecked":J=st;break;case"value":c=st;break;case"defaultValue":T=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,e));break;default:Xe(t,e,r,st,i,null)}}hm(t,c,T,z,J,_,l,!1);return;case"select":be("invalid",t),r=_=c=null;for(l in i)if(i.hasOwnProperty(l)&&(T=i[l],T!=null))switch(l){case"value":c=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Xe(t,e,l,T,i,null)}e=c,i=_,t.multiple=!!r,e!=null?fs(t,!!r,e,!1):i!=null&&fs(t,!!r,i,!0);return;case"textarea":be("invalid",t),c=l=r=null;for(_ in i)if(i.hasOwnProperty(_)&&(T=i[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":l=T;break;case"children":c=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Xe(t,e,_,T,i,null)}mm(t,r,l,c);return;case"option":for(z in i)i.hasOwnProperty(z)&&(r=i[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Xe(t,e,z,r,i,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<rl.length;r++)be(rl[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in i)if(i.hasOwnProperty(J)&&(r=i[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Xe(t,e,J,r,i,null)}return;default:if(Kc(e)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&Zd(t,e,st,r,i,void 0));return}}for(T in i)i.hasOwnProperty(T)&&(r=i[T],r!=null&&Xe(t,e,T,r,i,null))}var ty={};function ey(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,_=null,T=null,z=null,J=null,st=null;for(at in i){var _t=i[at];if(i.hasOwnProperty(at)&&_t!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":z=_t;default:r.hasOwnProperty(at)||Xe(t,e,at,null,r,_t)}}for(var Z in r){var at=r[Z];if(_t=i[Z],r.hasOwnProperty(Z)&&(at!=null||_t!=null))switch(Z){case"type":at!==_t&&(le=!0),c=at;break;case"name":at!==_t&&(le=!0),l=at;break;case"checked":at!==_t&&(le=!0),J=at;break;case"defaultChecked":at!==_t&&(le=!0),st=at;break;case"value":at!==_t&&(le=!0),_=at;break;case"defaultValue":at!==_t&&(le=!0),T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,e));break;default:at!==_t&&Xe(t,e,Z,at,r,_t)}}Wc(t,_,T,z,J,st,c,l);return;case"select":at=_=T=Z=null;for(c in i)if(z=i[c],i.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":at=z;default:r.hasOwnProperty(c)||Xe(t,e,c,null,r,z)}for(l in r)if(c=r[l],z=i[l],r.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(le=!0),Z=c;break;case"defaultValue":c!==z&&(le=!0),T=c;break;case"multiple":c!==z&&(le=!0),_=c;default:c!==z&&Xe(t,e,l,c,r,z)}e=T,i=_,r=at,Z!=null?fs(t,!!i,Z,!1):!!r!=!!i&&(e!=null?fs(t,!!i,e,!0):fs(t,!!i,i?[]:"",!1));return;case"textarea":at=Z=null;for(T in i)if(l=i[T],i.hasOwnProperty(T)&&l!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Xe(t,e,T,null,r,l)}for(_ in r)if(l=r[_],c=i[_],r.hasOwnProperty(_)&&(l!=null||c!=null))switch(_){case"value":l!==c&&(le=!0),Z=l;break;case"defaultValue":l!==c&&(le=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Xe(t,e,_,l,r,c)}pm(t,Z,at);return;case"option":for(var Ot in i)Z=i[Ot],i.hasOwnProperty(Ot)&&Z!=null&&!r.hasOwnProperty(Ot)&&(Ot==="selected"?t.selected=!1:Xe(t,e,Ot,null,r,Z));for(z in r)Z=r[z],at=i[z],r.hasOwnProperty(z)&&Z!==at&&(Z!=null||at!=null)&&(z==="selected"?(Z!==at&&(le=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Xe(t,e,z,Z,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in i)Z=i[Wt],i.hasOwnProperty(Wt)&&Z!=null&&!r.hasOwnProperty(Wt)&&Xe(t,e,Wt,null,r,Z);for(J in r)if(Z=r[J],at=i[J],r.hasOwnProperty(J)&&Z!==at&&(Z!=null||at!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,e));break;default:Xe(t,e,J,Z,r,at)}return;default:if(Kc(e)){for(var _e in i)Z=i[_e],i.hasOwnProperty(_e)&&Z!==void 0&&!r.hasOwnProperty(_e)&&Zd(t,e,_e,void 0,r,Z);for(st in r)Z=r[st],at=i[st],!r.hasOwnProperty(st)||Z===at||Z===void 0&&at===void 0||Zd(t,e,st,Z,r,at);return}}for(var Q in i)Z=i[Q],i.hasOwnProperty(Q)&&Z!=null&&!r.hasOwnProperty(Q)&&Xe(t,e,Q,null,r,Z);for(_t in r)Z=r[_t],at=i[_t],!r.hasOwnProperty(_t)||Z===at||Z==null&&at==null||Xe(t,e,_t,Z,r,at)}function E_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ny(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,_=l.initiatorType,T=l.duration;if(c&&T&&E_(_)){for(_=0,T=l.responseEnd,r+=1;r<i.length;r++){var z=i[r],J=z.startTime;if(J>T)break;var st=z.transferSize,_t=z.initiatorType;st&&E_(_t)&&(z=z.responseEnd,_+=st*(z<T?1:(T-J)/(z-J)))}if(--r,e+=8*(c+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Kd=null,Qd=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function T_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function b_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function A_(t,e,i,r){return i=ol(i).createElement(t),i[it]=r,i[tt]=e,Nn(i,t,e),Vt(i),i}function Jd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var $d=null;function iy(){var t=window.event;return t&&t.type==="popstate"?t===$d?!1:($d=t,!0):($d=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,ay=typeof clearTimeout=="function"?clearTimeout:void 0,R_=typeof Promise=="function"?Promise:void 0,C_=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,ry=typeof queueMicrotask=="function"?queueMicrotask:typeof R_<"u"?function(t){return R_.resolve(null).then(t).catch(sy)}:th;function sy(t){setTimeout(function(){throw t})}function sr(t){return t==="head"}function w_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Zs(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")lh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,lh(i);for(var c=i.firstChild;c;){var _=c.nextSibling,T=c.nodeName;c[ne]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=_}}else i==="body"&&lh(t.ownerDocument.body);i=l}while(i);Zs(e)}function D_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function N_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function U_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function oy(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function eh(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return oy(e,i,t)}function ly(t){return t.documentElement.clientHeight}function uy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function cy(t,e,i,r,l,c,_,T,z){var J=e.nodeType===9?e:e.ownerDocument;try{var st=J.startViewTransition({update:function(){var Z=J.defaultView,at=Z.navigation&&Z.navigation.transition,Ot=J.fonts.status;r();var Wt=[];if(Ot==="loaded"&&(ly(J),J.fonts.status==="loading"&&Wt.push(J.fonts.ready)),Ot=Wt.length,t!==null)for(var _e=t.suspenseyImages,Q=0,k=0;k<_e.length;k++){var et=_e[k];if(!et.complete){var gt=et.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Z.innerHeight&&gt.left<Z.innerWidth){if(Q+=$_(et),Q>Ku){Wt.length=Ot;break}et=new Promise(uy.bind(et)),Wt.push(et)}}}if(0<Wt.length)return Z=Promise.race([Promise.all(Wt),new Promise(function(kt){return setTimeout(kt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,Z]):Z).then(c,c);if(l(),at)return at.finished.then(c,c);c()},types:i});J.__reactViewTransition=st;var _t=[];return st.ready.then(function(){for(var Z=J.documentElement.getAnimations({subtree:!0}),at=0;at<Z.length;at++){var Ot=Z[at],Wt=Ot.effect,_e=Wt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){_t.push(Ot),Ot=Wt.getKeyframes();for(var Q=_e=void 0,k=!0,et=0;et<Ot.length;et++){var gt=Ot[et],kt=gt.width;if(_e===void 0)_e=kt;else if(_e!==kt){k=!1;break}if(kt=gt.height,Q===void 0)Q=kt;else if(Q!==kt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&_e!==void 0&&Q!==void 0&&(Wt.setKeyframes(Ot),k=getComputedStyle(Wt.target,Wt.pseudoElement),k.width!==_e||k.height!==Q)&&(k=Ot[0],k.width=_e,k.height=Q,k=Ot[Ot.length-1],k.width=_e,k.height=Q,Wt.setKeyframes(Ot))}}_()},function(Z){J.__reactViewTransition===st&&(J.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&z(Z)}finally{r(),l(),_()}}),st.finished.finally(function(){for(var Z=0;Z<_t.length;Z++)_t[Z].cancel();J.__reactViewTransition===st&&(J.__reactViewTransition=null),T()}),st}catch{return r(),l(),_(),null}}function Zr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Zr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:I({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Zr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function L_(t){return{name:t,group:new Zr("group",t),imagePair:new Zr("image-pair",t),old:new Zr("old",t),new:new Zr("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(P_(c,t,e,i)===-1){var _=this,T=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(T=function(z){_.removeEventListener(t,e,i),typeof e=="function"?e.call(this,z):e.handleEvent(z)}),r!==null&&(l=_.removeEventListener.bind(_,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Xs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:T,cleanup:l}),m(this._fragmentFiber.child,!1,fy,t,T,r)}this._eventListeners=c}};function fy(t,e,i,r){return M(t).addEventListener(e,i,r),!1}ui.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=P_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Xs(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,dy,t,i,l),r.splice(e,1),c!==null&&c()}};function dy(t,e,i,r){return M(t).removeEventListener(e,i,r),!1}function Xs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function O_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function P_(t,e,i,r){if(t.length===0)return-1;r=O_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&O_(c.optionsOrUseCapture)===r)return l}return-1}ui.prototype.dispatchEvent=function(t){var e=S(this._fragmentFiber);if(e===null)return!0;e=M(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Xs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Xs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,z_,t,void 0,void 0)};function z_(t,e){return t.tag===6?!1:(t=M(t),Ty(t,e))}ui.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,nh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!z_(e[i],t);i--);};function nh(t,e){return e.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=M(t),t=ol(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,hy,t,void 0,void 0))};function hy(t,e){return t.tag===6?!1:(t=M(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,py,t,void 0,void 0)};function py(t,e){return t.tag===6||(t=M(t),e.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,my,t,void 0,void 0);for(var i=e=0;i<Ii.length;i++){var r=Ii[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ii[e++]=r}Ii.length=e}};function my(t,e){return t.tag===6||(t=M(t),e.unobserve(t)),!1}var Ii=[],ih=!1;function gy(t,e,i){Ii.push({fragmentInstance:t,observer:e,instance:i}),ih||(ih=!0,by(function(){ih=!1;var r=Ii;Ii=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,_y,t,void 0,void 0),t};function _y(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=M(t),e.push.apply(e,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var e=S(this._fragmentFiber);return e===null?this:M(e).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var e=S(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,nh,i,void 0,void 0);var r=M(e);if(i.length===0){if(i=r,y(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=M(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=M(i[0]),l=M(i[i.length-1]);var c=y(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=e.compareDocumentPosition(t),T=l.compareDocumentPosition(t),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||z||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vy(t,e,i,r,l){var c=Ae(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=S(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,O),e===null?e=!1:(m(e,!0,L,c,i),c=x,x=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,O),e===null?e=!1:(m(e,!0,w,c,r),c=x,U=x=null,e=c!==null)),e):!1}function I_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,nh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),I_(t,i);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=M(l),I_(l,i)):M(l).scrollIntoView(t),r+=i?-1:1}};function xy(t,e){return t=M(t),F_(t,e),!1}function F_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function B_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Xs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var _=0,T=0;T<Ii.length;T++){var z=Ii[T];(z.fragmentInstance!==e||z.observer!==c||z.instance!==t)&&(Ii[_++]=z)}Ii.length=_,c.observe(t)}),F_(t,e))}function Sy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Xs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?gy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function ah(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":ah(i),me(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function My(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ne])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=bi(t.nextSibling),t===null)break}return null}function yy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=bi(t.nextSibling),t===null))return null;return t}function H_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=bi(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ey(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function bi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var oh=null;function G_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return bi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function V_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Ty(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function by(t){C_(function(){C_(function(e){return t(e)})})}function X_(t,e,i){switch(e=ol(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function k_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Xe(t,e,r,null,ty,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qi&&(t.onclick=null),me(t)}function lh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);me(t)}var Ai=new Map,q_=new Set;function ll(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ba=Ht.d;Ht.d={f:Ay,r:Ry,D:Cy,C:wy,L:Dy,m:Ny,X:Ly,S:Uy,M:Oy};function Ay(){var t=ba.f(),e=Gu();return t||e}function Ry(t){var e=Be(t);e!==null&&e.tag===5&&e.type==="form"?Y0(e):ba.r(t)}var ks=typeof document>"u"?null:document;function j_(t,e,i){var r=ks;if(r&&typeof e=="string"&&e){var l=vi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),q_.has(l)||(q_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Nn(e,"link",t),Vt(e),r.head.appendChild(e)))}}function Cy(t){ba.D(t),j_("dns-prefetch",t,null)}function wy(t,e){ba.C(t,e),j_("preconnect",t,e)}function Dy(t,e,i){ba.L(t,e,i);var r=ks;if(r&&t&&e){var l='link[rel="preload"][as="'+vi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+vi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+vi(i.imageSizes)+'"]')):l+='[href="'+vi(t)+'"]';var c=l;switch(e){case"style":c=qs(t);break;case"script":c=js(t)}if(!(Ai.has(c)||(t=I({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Ai.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(ul(c))||e==="script"&&r.querySelector(cl(c))))){var _=r.createElement("link");Nn(_,"link",t),e==="style"&&(_[$t]=!0,_.onload=_.onerror=function(){Pe(_)}),Vt(_),r.head.appendChild(_)}}}function Ny(t,e){ba.m(t,e);var i=ks;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+vi(r)+'"][href="'+vi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=js(t)}if(!Ai.has(c)&&(t=I({rel:"modulepreload",href:t},e),Ai.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(cl(c)))return}r=i.createElement("link"),Nn(r,"link",t),Vt(r),i.head.appendChild(r)}}}function Uy(t,e,i){ba.S(t,e,i);var r=ks;if(r&&t){var l=Ue(r).hoistableStyles,c=qs(t);e=e||"default";var _=l.get(c);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(ul(c)))T.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Ai.get(c))&&uh(t,i);var z=_=r.createElement("link");Vt(z),Nn(z,"link",t),z._p=new Promise(function(J,st){z.onload=J,z.onerror=st}),z.addEventListener("load",function(){T.loading|=1}),z.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Wu(_,e,r)}_={type:"stylesheet",instance:_,count:1,state:T},l.set(c,_)}}}function Ly(t,e){ba.X(t,e);var i=ks;if(i&&t){var r=Ue(i).hoistableScripts,l=js(t),c=r.get(l);c||(c=i.querySelector(cl(l)),c||(t=I({src:t,async:!0},e),(e=Ai.get(l))&&ch(t,e),c=i.createElement("script"),Vt(c),Nn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Oy(t,e){ba.M(t,e);var i=ks;if(i&&t){var r=Ue(i).hoistableScripts,l=js(t),c=r.get(l);c||(c=i.querySelector(cl(l)),c||(t=I({src:t,async:!0,type:"module"},e),(e=Ai.get(l))&&ch(t,e),c=i.createElement("script"),Vt(c),Nn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Y_(t,e,i,r){var l=(l=ce.current)?ll(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=qs(i.href),e=Ue(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=qs(i.href);var c=Ue(l).hoistableStyles,_=c.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=l.querySelector(ul(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Ai.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ai.set(t,c)),Py(l,t,c,_.state))),e&&r===null)throw Error(s(528,""));return _}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=js(i),e=Ue(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function qs(t){return'href="'+vi(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function W_(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function Py(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[$t]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[$t]=!0,e.onload=e.onerror=Pe.bind(null,e),Nn(e,"link",i),Vt(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function js(t){return'[src="'+vi(t)+'"]'}function cl(t){return"script[async]"+t}function Z_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+vi(i.href)+'"]');if(r)return e.instance=r,Vt(r),r;var l=I({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Vt(r),Nn(r,"style",l),Wu(r,i.precedence,t),e.instance=r;case"stylesheet":l=qs(i.href);var c=t.querySelector(ul(l));if(c)return e.state.loading|=4,e.instance=c,Vt(c),c;r=W_(i),(l=Ai.get(l))&&uh(r,l),c=(t.ownerDocument||t).createElement("link"),Vt(c);var _=c;return _._p=new Promise(function(T,z){_.onload=T,_.onerror=z}),Nn(c,"link",r),e.state.loading|=4,Wu(c,i.precedence,t),e.instance=c;case"script":return c=js(i.src),(l=t.querySelector(cl(c)))?(e.instance=l,Vt(l),l):(r=i,(l=Ai.get(c))&&(r=I({},i),ch(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Vt(l),Nn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Wu(r,i.precedence,t));return e.instance}function Wu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===e)c=T;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function uh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ch(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Zu=null;function K_(t,e,i){if(Zu===null){var r=new Map,l=Zu=new Map;l.set(i,r)}else l=Zu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[ne]||c[it]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(e)||"";_=t+_;var T=r.get(_);T?T.push(c):r.set(_,[c])}}return r}function fh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function zy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Q_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function J_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function $_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function tv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=$_(e),t.suspenseyImages.push(e)),t=By.bind(t),e.decode().then(t,t))}function Iy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=qs(r.href),c=e.querySelector(ul(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=fl.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Vt(c);return}c=e.ownerDocument||e,r=W_(r),(l=Ai.get(l))&&uh(r,l),c=c.createElement("link"),Vt(c);var _=c;_._p=new Promise(function(T,z){_.onload=T,_.onerror=z}),Nn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=fl.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Ku=0;function Fy(t,e){return t.stylesheets&&t.count===0&&Ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Ku===0&&(Ku=62500*ny());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ku?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function ev(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ju(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function fl(){this.count--,ev(this)}function By(){this.imgCount--,ev(this)}var Qu=null;function Ju(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qu=new Map,e.forEach(Hy,t),Qu=null,fl.call(t))}function Hy(t,e){if(!(e.state.loading&4)){var i=Qu.get(t);if(i)var r=i.get(null);else{i=new Map,Qu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var _=l[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(i.set(_.dataset.precedence,_),r=_)}r&&i.set(null,r)}l=e.instance,_=l.getAttribute("data-precedence"),c=i.get(_)||r,c===r&&i.set(null,l),i.set(_,l),this.count++,r=fl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ys={$$typeof:ct,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function Gy(t,e,i,r,l,c,_,T,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cs(0),this.hiddenUpdates=cs(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function nv(t,e,i,r,l,c,_,T,z,J,st,_t){return t=new Gy(t,e,i,_,z,J,st,_t,T),e=1,c===!0&&(e|=24),c=Zn(3,null,null,e),t.current=c,c.stateNode=t,e=Af(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},Df(c),t}function iv(t){return t?(t=xs,t):xs}function av(t,e,i,r,l,c){l=iv(l),r.context===null?r.context=l:r.pendingContext=l,r=Wa(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Za(t,r,e),i!==null&&($n(i,t,e),Vo(i,t,e))}function rv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function dh(t,e){rv(t,e),(t=t.alternate)&&rv(t,e)}function sv(t){if(t.tag===13||t.tag===31){var e=Ur(t,67108864);e!==null&&$n(e,t,67108864),dh(t,67108864)}}function ov(t){if(t.tag===13||t.tag===31){var e=li();e=bo(e);var i=Ur(t,e);i!==null&&$n(i,t,e),dh(t,e)}}var Ws=!0;function Vy(t,e,i,r){var l=Et.T;Et.T=null;var c=Ht.p;try{Ht.p=2,hh(t,e,i,r)}finally{Ht.p=c,Et.T=l}}function Xy(t,e,i,r){var l=Et.T;Et.T=null;var c=Ht.p;try{Ht.p=8,hh(t,e,i,r)}finally{Ht.p=c,Et.T=l}}function hh(t,e,i,r){if(Ws){var l=ph(r);if(l===null)Wd(t,e,r,$u,i),uv(t,r);else if(qy(l,t,e,i,r))r.stopPropagation();else if(uv(t,r),e&4&&-1<ky.indexOf(t)){for(;l!==null;){var c=Be(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Ni(c.pendingLanes);if(_!==0){var T=c;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var z=1<<31-Hn(_);T.entanglements[1]|=z,_&=~z}ea(c),(Ie&6)===0&&(Fu=q()+500,al(0))}}break;case 31:case 13:T=Ur(c,2),T!==null&&$n(T,c,2),Gu(),dh(c,2)}if(c=ph(r),c===null&&Wd(t,e,r,$u,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Wd(t,e,r,null,i)}}function ph(t){return t=Jc(t),mh(t)}var $u=null;function mh(t){if($u=null,t=Ae(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return $u=t,null}function lv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ft()){case Ct:return 2;case Gt:return 8;case Tt:case St:return 32;case Nt:return 268435456;default:return 32}default:return 32}}var gh=!1,or=null,lr=null,ur=null,dl=new Map,hl=new Map,cr=[],ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function uv(t,e){switch(t){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(e.pointerId)}}function pl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Be(e),e!==null&&sv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function qy(t,e,i,r,l){switch(e){case"focusin":return or=pl(or,t,e,i,r,l),!0;case"dragenter":return lr=pl(lr,t,e,i,r,l),!0;case"mouseover":return ur=pl(ur,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return dl.set(c,pl(dl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,hl.set(c,pl(hl.get(c)||null,t,e,i,r,l)),!0}return!1}function cv(t){var e=Ae(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,$(t.priority,function(){ov(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,$(t.priority,function(){ov(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=ph(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Qc=r,i.target.dispatchEvent(r),Qc=null}else return e=Be(i),e!==null&&sv(e),t.blockedOn=i,!1;e.shift()}return!0}function fv(t,e,i){tc(t)&&i.delete(e)}function jy(){gh=!1,or!==null&&tc(or)&&(or=null),lr!==null&&tc(lr)&&(lr=null),ur!==null&&tc(ur)&&(ur=null),dl.forEach(fv),hl.forEach(fv)}function ec(t,e){t.blockedOn===e&&(t.blockedOn=null,gh||(gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,jy)))}var nc=null;function dv(t){nc!==t&&(nc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nc===t&&(nc=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(mh(r||i)===null)continue;break}var c=Be(i);c!==null&&(t.splice(e,3),e-=3,Qf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Zs(t){function e(z){return ec(z,t)}or!==null&&ec(or,t),lr!==null&&ec(lr,t),ur!==null&&ec(ur,t),dl.forEach(e),hl.forEach(e);for(var i=0;i<cr.length;i++){var r=cr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<cr.length&&(i=cr[0],i.blockedOn===null);)cv(i),i.blockedOn===null&&cr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],_=l[tt]||null;if(typeof c=="function")_||dv(i);else if(_){var T=null;if(c&&c.hasAttribute("formAction")){if(l=c,_=c[tt]||null)T=_.formAction;else if(mh(l)!==null)continue}else T=_.action;typeof T=="function"?i[r+1]=T:(i.splice(r,3),r-=3),dv(i)}}}function hv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function _h(t){this._internalRoot=t}ic.prototype.render=_h.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=li();av(i,r,t,e,null,null)},ic.prototype.unmount=_h.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;av(t.current,2,null,t,null,null),Gu(),e[Dt]=null}};function ic(t){this._internalRoot=t}ic.prototype.unstable_scheduleHydration=function(t){if(t){var e=R();t={blockedOn:null,target:t,priority:e};for(var i=0;i<cr.length&&e!==0&&e<cr[i].priority;i++);cr.splice(i,0,t),i===0&&cv(t)}};var pv=n.version;if(pv!=="19.3.1")throw Error(s(527,pv,"19.3.1"));Ht.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Yy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ac.isDisabled&&ac.supportsFiber)try{we=ac.inject(Yy),tn=ac}catch{}}return gl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=ig,c=ag,_=rg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(_=e.onRecoverableError)),e=nv(t,1,!1,null,null,i,r,null,l,c,_,hv),t[Dt]=e.current,Yd(t),new _h(e)},gl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=ig,_=ag,T=rg,z=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(_=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),e=nv(t,1,!0,e,i??null,r,l,z,c,_,T,hv),e.context=iv(null),i=e.current,r=li(),r=bo(r),l=Wa(r),l.callback=null,Za(i,l,r),i=r,e.current.lanes=i,Fa(e,i),ea(e),t[Dt]=e.current,Yd(t),new ic(e)},gl.version="19.3.1",gl}var Tv;function iE(){if(Tv)return Sh.exports;Tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Sh.exports=nE(),Sh.exports}var aE=iE();const rE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sE=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,a,s)=>s?s.toUpperCase():a.toLowerCase()),bv=o=>{const n=sE(o);return n.charAt(0).toUpperCase()+n.slice(1)},Dx=(...o)=>o.filter((n,a,s)=>!!n&&n.trim()!==""&&s.indexOf(n)===a).join(" ").trim(),oE=o=>{for(const n in o)if(n.startsWith("aria-")||n==="role"||n==="title")return!0};var lE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const uE=ye.forwardRef(({color:o="currentColor",size:n=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:u="",children:f,iconNode:d,...h},g)=>ye.createElement("svg",{ref:g,...lE,width:n,height:n,stroke:o,strokeWidth:s?Number(a)*24/Number(n):a,className:Dx("lucide",u),...!f&&!oE(h)&&{"aria-hidden":"true"},...h},[...d.map(([p,v])=>ye.createElement(p,v)),...Array.isArray(f)?f:[f]]));const Ke=(o,n)=>{const a=ye.forwardRef(({className:s,...u},f)=>ye.createElement(uE,{ref:f,iconNode:n,className:Dx(`lucide-${rE(bv(o))}`,`lucide-${o}`,s),...u}));return a.displayName=bv(o),a};const cE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],dr=Ke("arrow-right",cE);const fE=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]],dE=Ke("at-sign",fE);const hE=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],pE=Ke("book-open",hE);const mE=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ep=Ke("check",mE);const gE=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],_E=Ke("chevron-down",gE);const vE=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],xE=Ke("chevron-left",vE);const SE=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],rc=Ke("chevron-right",SE);const ME=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],yE=Ke("chevron-up",ME);const EE=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],TE=Ke("clock-3",EE);const bE=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],AE=Ke("flame",bE);const RE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],CE=Ke("info",RE);const wE=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],DE=Ke("layers",wE);const NE=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],UE=Ke("mail",NE);const LE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Av=Ke("map-pin",LE);const OE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],PE=Ke("maximize-2",OE);const zE=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],IE=Ke("minimize-2",zE);const FE=[["path",{d:"M5 12h14",key:"1ays0h"}]],Rv=Ke("minus",FE);const BE=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Cv=Ke("pencil",BE);const HE=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],GE=Ke("phone",HE);const VE=[["path",{d:"m12 14-1 1",key:"11onhr"}],["path",{d:"m13.75 18.25-1.25 1.42",key:"1yisr3"}],["path",{d:"M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12",key:"1qtqk6"}],["path",{d:"M18.8 9.3a1 1 0 0 0 2.1 7.7",key:"fbbbr2"}],["path",{d:"M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z",key:"1hyfdd"}]],Nx=Ke("pizza",VE);const XE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],wv=Ke("plus",XE);const kE=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",key:"10n0gc"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",key:"1lxi77"}]],qE=Ke("rotate-3d",kE);const jE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],YE=Ke("rotate-ccw",jE);const WE=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]],ZE=Ke("scan",WE);const KE=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],Dv=Ke("shopping-bag",KE);const QE=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],JE=Ke("store",QE);const $E=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],t1=Ke("trash-2",$E);const e1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ux=Ke("x",e1),nn={nombre:"Pizza & Gatos",barrio:"Canillejas, Madrid",direccion:"Calle de Etruria, 11",tel:"+34 910 270 270",correo:"hola@pizzaygatos.com",instagram:"@pizzaygatos",masa:"Masa integral",reposo:"72 h de reposo",precio:900,limites:{extra:3,verdura:3},clave:"pizza-y-gatos:nodo:1"},Sr=o=>globalThis.pizzeriaAssets?.[o]||"./assets/"+o,Lx=o=>Sr("food/"+o+".webp"),qn=o=>(o/100).toFixed(2).replace(".",",")+" €",Ks=(o,n)=>({nombre:o,grupo:"salsa",precio:100,tono:n,cantidad:0,medida:0,relieve:0}),Nv=(o,n)=>({nombre:o,grupo:"queso",precio:n,cantidad:0,medida:0,relieve:0}),Ri=(o,n,a,s=.024)=>({nombre:o,cantidad:n,medida:a,relieve:s,grupo:"extra",precio:100}),ci=(o,n,a,s=100,u=.02)=>({nombre:o,cantidad:n,medida:a,relieve:u,grupo:"verdura",precio:s}),rn={tomate:Ks("Tomate","#bc3212"),bbq:Ks("Barbacoa","#732308"),carbonara:Ks("Carbonara","#fff1ce"),pesto:Ks("Pesto","#648226"),trufa:Ks("Tartufatta","#b09a7e"),bogavante:Ks("Bogavante","#fc9d55"),mozzarella:Nv("Mozzarella",100),vegana:Nv("Mozz. vegana",150),picante:Ri("Pepperoni picante",12,.279),dolce:Ri("Pepperoni dolce",11,.26),bacon:Ri("Bacon",14,.185),jamon:Ri("Jamón",9,.275,.047),pollo:Ri("Pollo",13,.19,.04),pulled:Ri("Pulled pork",11,.24,.048),carne:Ri("Carne picada",15,.199,.045),anchoa:Ri("Anchoas",7,.248),doble:Ri("Extra mozzarella",8,.275),azul:Ri("Queso azul",11,.16,.036),provolone:Ri("Provolone",7,.27),huevo:Ri("Huevo",1,.6,.046),hongos:ci("Champiñones",8,.225,80,.035),aceitunas:ci("Aceitunas",15,.118,100,.037),albahaca:ci("Albahaca",7,.21,100,.039),cebolla:ci("Cebolla",8,.254),cherry:ci("Tomate cherry",9,.165),jalapeno:ci("Jalapeños",10,.146),pimiento:ci("Pimiento",7,.262),maiz:ci("Maíz dulce",20,.113),espinaca:ci("Espinaca",8,.216,50),rucula:ci("Rúcula",13,.232,50),rodajas:ci("Tomate en rodajas",7,.292),aguacate:ci("Aguacate",7,.266),caramelizada:ci("Cebolla al Oporto",9,.206)},zc=o=>Lx(o==="doble"?"mozzarella":o),Uv=[{titulo:"Favoritos",items:"picante hongos aceitunas albahaca bacon cebolla pimiento cherry"},{titulo:"Carnes",items:"picante dolce jamon bacon carne pollo pulled"},{titulo:"Vegetales",items:"hongos albahaca aceitunas pimiento cherry jalapeno cebolla maiz espinaca rucula rodajas caramelizada aguacate"},{titulo:"Otros",items:"doble azul provolone huevo anchoa"},{titulo:"Base",items:"tomate bbq pesto carbonara trufa bogavante mozzarella vegana"}].map(o=>({...o,items:o.items.split(" ")})),fo=()=>({salsa:"tomate",queso:"mozzarella",extras:[]}),Lv=()=>({...fo(),extras:["picante","hongos","aceitunas","albahaca"]}),ls={inferno:{nombre:"Inferno",precio:1200,salsa:"tomate",extras:["picante"]},margherita:{nombre:"Margherita",precio:1100,salsa:"tomate",extras:["albahaca"]},carbonara:{nombre:"Carbonara",precio:1250,salsa:"carbonara",extras:["bacon","hongos","cebolla"]},"bbq-barbacoa":{nombre:"BBQ",precio:1300,salsa:"bbq",extras:["carne","cebolla","bacon"]},campera:{nombre:"Campera",precio:1400,salsa:"tomate",extras:["azul","pollo","caramelizada"]},"ainhoa-ava":{nombre:"Ainhoa & Ava",precio:1400,salsa:"tomate",extras:["picante","dolce","hongos","aceitunas","pimiento"]},napolitana:{nombre:"Napolitana",precio:1250,salsa:"tomate",extras:["aceitunas","anchoa"],nota:"Orégano"}};function Ov(o){const{salsa:n,extras:a}=ls[o];return{...fo(),salsa:n,extras:a,receta:o}}const _l=o=>o.receta?ls[o.receta].nombre:"A tu gusto",Ic=o=>[o.salsa,o.queso,...o.extras],sc=o=>Ic(o).map(n=>rn[n].nombre).concat(o.receta&&ls[o.receta].nota?[ls[o.receta].nota]:[]).join(", "),xr=o=>o.receta?ls[o.receta].precio:Ic(o).reduce((n,a)=>n+rn[a].precio,nn.precio),np=(o,n)=>o.extras.filter(a=>rn[a].grupo===n).length;function n1(o,n){const{salsa:a,queso:s,extras:u}=o,f=rn[n].grupo;return f==="salsa"||f==="queso"?o[f]===n?o:{salsa:a,queso:s,extras:u,[f]:n}:u.includes(n)?{salsa:a,queso:s,extras:u.filter(d=>d!==n)}:np(o,f)>=nn.limites[f]?"Ya tienes "+nn.limites[f]+(f==="verdura"?" vegetales":" extras de carnes y otros")+". Quita uno para cambiarlo.":{salsa:a,queso:s,extras:[...u,n]}}function i1(o,n,a){const s=o.slice();return a!==null?s[a]={...s[a],pizza:n}:s.push({pizza:n,cantidad:1}),s}const oc=o=>o.reduce((n,a)=>n+xr(a.pizza)*a.cantidad,0);function a1(){try{const o=JSON.parse(localStorage.getItem(nn.clave)??"[]");return Array.isArray(o)?o.filter(({pizza:n,cantidad:a})=>Number.isSafeInteger(a)&&a>0&&a<=99&&rn[n.salsa]?.grupo==="salsa"&&rn[n.queso]?.grupo==="queso"&&Array.isArray(n.extras)&&n.extras.every(s=>["extra","verdura"].includes(rn[s]?.grupo))&&(!n.receta||Object.hasOwn(ls,n.receta))):[]}catch{return[]}}function r1(o){let n=93;for(const a of o)n=31*n+a.charCodeAt(0)>>>0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Ox(o){const n=[];return o.extras.map(a=>{const{cantidad:s,medida:u}=rn[a],f=r1(a),d=[];for(let h=0;h<s;h++){const g=u*(.86+.25*f());let p=-1/0,v=0,m=0;for(let S=0;S<90;S++){const y=f()*Math.PI*2,b=a==="huevo"?0:Math.sqrt(f())*(.834-g*.5),C=b*Math.cos(y),M=b*Math.sin(y);let x=1.6,U=1.5;for(const w of d)x=Math.min(x,Math.hypot(C-w.x,M-w.y)/((g+w.size)*.5));for(const w of n)U=Math.min(U,Math.hypot(C-w.x,M-w.y)/((g+w.size)*.5));const L=x*.92+U*.94+f()*.16;L>p&&(p=L,v=C,m=M)}d.push({x:v,y:m,size:g,angle:f()*Math.PI*2})}return n.push(...d),{id:a,pieces:d}})}const Jp="182",s1=0,Pv=1,o1=2,wc=1,l1=2,bl=3,Er=0,ei=1,Vi=2,Ua=0,mo=1,zv=2,Iv=3,Fv=4,u1=5,as=100,c1=101,f1=102,d1=103,h1=104,p1=200,m1=201,g1=202,_1=203,ip=204,ap=205,v1=206,x1=207,S1=208,M1=209,y1=210,E1=211,T1=212,b1=213,A1=214,rp=0,sp=1,op=2,_o=3,lp=4,up=5,cp=6,fp=7,Px=0,R1=1,C1=2,sa=0,zx=1,Ix=2,Fx=3,Bx=4,Hx=5,Gx=6,Vx=7,Xx=300,us=301,vo=302,dp=303,hp=304,Gc=306,pp=1e3,Na=1001,mp=1002,Ln=1003,w1=1004,lc=1005,Fn=1006,Th=1007,ss=1008,wi=1009,kx=1010,qx=1011,Rl=1012,$p=1013,ua=1014,aa=1015,Oa=1016,tm=1017,em=1018,Cl=1020,jx=35902,Yx=35899,Wx=1021,Zx=1022,ki=1023,Pa=1026,os=1027,Kx=1028,nm=1029,xo=1030,im=1031,am=1033,Dc=33776,Nc=33777,Uc=33778,Lc=33779,gp=35840,_p=35841,vp=35842,xp=35843,Sp=36196,Mp=37492,yp=37496,Ep=37488,Tp=37489,bp=37490,Ap=37491,Rp=37808,Cp=37809,wp=37810,Dp=37811,Np=37812,Up=37813,Lp=37814,Op=37815,Pp=37816,zp=37817,Ip=37818,Fp=37819,Bp=37820,Hp=37821,Gp=36492,Vp=36494,Xp=36495,kp=36283,qp=36284,jp=36285,Yp=36286,D1=3200,N1=0,U1=1,Mr="",hi="srgb",So="srgb-linear",Fc="linear",ke="srgb",Qs=7680,Bv=519,L1=512,O1=513,P1=514,rm=515,z1=516,I1=517,sm=518,F1=519,Hv=35044,Gv="300 es",ra=2e3,Bc=2001;function Qx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Hc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function B1(){const o=Hc("canvas");return o.style.display="block",o}const Vv={};function Xv(...o){const n="THREE."+o.shift();console.log(n,...o)}function pe(...o){const n="THREE."+o.shift();console.warn(n,...o)}function ze(...o){const n="THREE."+o.shift();console.error(n,...o)}function wl(...o){const n=o.join(" ");n in Vv||(Vv[n]=!0,pe(...o))}function H1(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}class yo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=Math.PI/180,Wp=180/Math.PI;function Nl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[n&255]+zn[n>>8&255]+"-"+zn[n>>16&15|64]+zn[n>>24&255]+"-"+zn[a&63|128]+zn[a>>8&255]+"-"+zn[a>>16&255]+zn[a>>24&255]+zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]).toLowerCase()}function Ne(o,n,a){return Math.max(n,Math.min(a,o))}function G1(o,n){return(o%n+n)%n}function Ah(o,n,a){return(1-a)*o+a*n}function vl(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ze{constructor(n=0,a=0){Ze.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Ne(this.x,n.x,a.x),this.y=Ne(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Ne(this.x,n,a),this.y=Ne(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ne(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ul{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let g=s[u+0],p=s[u+1],v=s[u+2],m=s[u+3],S=f[d+0],y=f[d+1],b=f[d+2],C=f[d+3];if(h<=0){n[a+0]=g,n[a+1]=p,n[a+2]=v,n[a+3]=m;return}if(h>=1){n[a+0]=S,n[a+1]=y,n[a+2]=b,n[a+3]=C;return}if(m!==C||g!==S||p!==y||v!==b){let M=g*S+p*y+v*b+m*C;M<0&&(S=-S,y=-y,b=-b,C=-C,M=-M);let x=1-h;if(M<.9995){const U=Math.acos(M),L=Math.sin(U);x=Math.sin(x*U)/L,h=Math.sin(h*U)/L,g=g*x+S*h,p=p*x+y*h,v=v*x+b*h,m=m*x+C*h}else{g=g*x+S*h,p=p*x+y*h,v=v*x+b*h,m=m*x+C*h;const U=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=U,p*=U,v*=U,m*=U}}n[a]=g,n[a+1]=p,n[a+2]=v,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],g=s[u+1],p=s[u+2],v=s[u+3],m=f[d],S=f[d+1],y=f[d+2],b=f[d+3];return n[a]=h*b+v*m+g*y-p*S,n[a+1]=g*b+v*S+p*m-h*y,n[a+2]=p*b+v*y+h*S-g*m,n[a+3]=v*b-h*m-g*S-p*y,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,g=Math.sin,p=h(s/2),v=h(u/2),m=h(f/2),S=g(s/2),y=g(u/2),b=g(f/2);switch(d){case"XYZ":this._x=S*v*m+p*y*b,this._y=p*y*m-S*v*b,this._z=p*v*b+S*y*m,this._w=p*v*m-S*y*b;break;case"YXZ":this._x=S*v*m+p*y*b,this._y=p*y*m-S*v*b,this._z=p*v*b-S*y*m,this._w=p*v*m+S*y*b;break;case"ZXY":this._x=S*v*m-p*y*b,this._y=p*y*m+S*v*b,this._z=p*v*b+S*y*m,this._w=p*v*m-S*y*b;break;case"ZYX":this._x=S*v*m-p*y*b,this._y=p*y*m+S*v*b,this._z=p*v*b-S*y*m,this._w=p*v*m+S*y*b;break;case"YZX":this._x=S*v*m+p*y*b,this._y=p*y*m+S*v*b,this._z=p*v*b-S*y*m,this._w=p*v*m-S*y*b;break;case"XZY":this._x=S*v*m-p*y*b,this._y=p*y*m-S*v*b,this._z=p*v*b+S*y*m,this._w=p*v*m+S*y*b;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],g=a[9],p=a[2],v=a[6],m=a[10],S=s+h+m;if(S>0){const y=.5/Math.sqrt(S+1);this._w=.25/y,this._x=(v-g)*y,this._y=(f-p)*y,this._z=(d-u)*y}else if(s>h&&s>m){const y=2*Math.sqrt(1+s-h-m);this._w=(v-g)/y,this._x=.25*y,this._y=(u+d)/y,this._z=(f+p)/y}else if(h>m){const y=2*Math.sqrt(1+h-s-m);this._w=(f-p)/y,this._x=(u+d)/y,this._y=.25*y,this._z=(g+v)/y}else{const y=2*Math.sqrt(1+m-s-h);this._w=(d-u)/y,this._x=(f+p)/y,this._y=(g+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Ne(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,g=a._y,p=a._z,v=a._w;return this._x=s*v+d*h+u*p-f*g,this._y=u*v+d*g+f*h-s*p,this._z=f*v+d*p+s*g-u*h,this._w=d*v-s*h-u*g-f*p,this._onChangeCallback(),this}slerp(n,a){if(a<=0)return this;if(a>=1)return this.copy(n);let s=n._x,u=n._y,f=n._z,d=n._w,h=this.dot(n);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let g=1-a;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);g=Math.sin(g*p)/v,a=Math.sin(a*p)/v,this._x=this._x*g+s*a,this._y=this._y*g+u*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this._onChangeCallback()}else this._x=this._x*g+s*a,this._y=this._y*g+u*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this.normalize();return this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(kv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(kv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,g=n.w,p=2*(d*u-h*s),v=2*(h*a-f*u),m=2*(f*s-d*a);return this.x=a+g*p+d*m-h*v,this.y=s+g*v+h*p-f*m,this.z=u+g*m+f*v-d*p,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Ne(this.x,n.x,a.x),this.y=Ne(this.y,n.y,a.y),this.z=Ne(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Ne(this.x,n,a),this.y=Ne(this.y,n,a),this.z=Ne(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,g=a.z;return this.x=u*g-f*h,this.y=f*d-s*g,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return Rh.copy(this).projectOnVector(n),this.sub(Rh)}reflect(n){return this.sub(Rh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ne(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rh=new ut,kv=new Ul;class xe{constructor(n,a,s,u,f,d,h,g,p){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,g,p)}set(n,a,s,u,f,d,h,g,p){const v=this.elements;return v[0]=n,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=g,v[6]=s,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],g=s[6],p=s[1],v=s[4],m=s[7],S=s[2],y=s[5],b=s[8],C=u[0],M=u[3],x=u[6],U=u[1],L=u[4],w=u[7],O=u[2],B=u[5],I=u[8];return f[0]=d*C+h*U+g*O,f[3]=d*M+h*L+g*B,f[6]=d*x+h*w+g*I,f[1]=p*C+v*U+m*O,f[4]=p*M+v*L+m*B,f[7]=p*x+v*w+m*I,f[2]=S*C+y*U+b*O,f[5]=S*M+y*L+b*B,f[8]=S*x+y*w+b*I,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],p=n[7],v=n[8];return a*d*v-a*h*p-s*f*v+s*h*g+u*f*p-u*d*g}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],p=n[7],v=n[8],m=v*d-h*p,S=h*g-v*f,y=p*f-d*g,b=a*m+s*S+u*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return n[0]=m*C,n[1]=(u*p-v*s)*C,n[2]=(h*s-u*d)*C,n[3]=S*C,n[4]=(v*a-u*g)*C,n[5]=(u*f-h*a)*C,n[6]=y*C,n[7]=(s*g-p*a)*C,n[8]=(d*a-s*f)*C,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const g=Math.cos(f),p=Math.sin(f);return this.set(s*g,s*p,-s*(g*d+p*h)+d+n,-u*p,u*g,-u*(-p*d+g*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(Ch.makeScale(n,a)),this}rotate(n){return this.premultiply(Ch.makeRotation(-n)),this}translate(n,a){return this.premultiply(Ch.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const Ch=new xe,qv=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jv=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V1(){const o={enabled:!0,workingColorSpace:So,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===ke&&(u.r=La(u.r),u.g=La(u.g),u.b=La(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===ke&&(u.r=go(u.r),u.g=go(u.g),u.b=go(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Mr?Fc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return wl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return wl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[So]:{primaries:n,whitePoint:s,transfer:Fc,toXYZ:qv,fromXYZ:jv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:n,whitePoint:s,transfer:ke,toXYZ:qv,fromXYZ:jv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const Oe=V1();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function go(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Js;class X1{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Js===void 0&&(Js=Hc("canvas")),Js.width=n.width,Js.height=n.height;const u=Js.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Js}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Hc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=La(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(La(a[s]/255)*255):a[s]=La(a[s]);return{data:a,width:n.width,height:n.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let k1=0;class om{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Nl(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(wh(u[d].image)):f.push(wh(u[d]))}else f=wh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function wh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?X1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let q1=0;const Dh=new ut;class Bn extends yo{constructor(n=Bn.DEFAULT_IMAGE,a=Bn.DEFAULT_MAPPING,s=Na,u=Na,f=Fn,d=ss,h=ki,g=wi,p=Bn.DEFAULT_ANISOTROPY,v=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Nl(),this.name="",this.source=new om(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){pe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){pe(`Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==Xx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case pp:n.x=n.x-Math.floor(n.x);break;case Na:n.x=n.x<0?0:1;break;case mp:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case pp:n.y=n.y-Math.floor(n.y);break;case Na:n.y=n.y<0?0:1;break;case mp:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Xx;Bn.DEFAULT_ANISOTROPY=1;class un{constructor(n=0,a=0,s=0,u=1){un.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const g=n.elements,p=g[0],v=g[4],m=g[8],S=g[1],y=g[5],b=g[9],C=g[2],M=g[6],x=g[10];if(Math.abs(v-S)<.01&&Math.abs(m-C)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+C)<.1&&Math.abs(b+M)<.1&&Math.abs(p+y+x-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(p+1)/2,w=(y+1)/2,O=(x+1)/2,B=(v+S)/4,I=(m+C)/4,K=(b+M)/4;return L>w&&L>O?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=B/s,f=I/s):w>O?w<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(w),s=B/u,f=K/u):O<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(O),s=I/f,u=K/f),this.set(s,u,f,a),this}let U=Math.sqrt((M-b)*(M-b)+(m-C)*(m-C)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(m-C)/U,this.z=(S-v)/U,this.w=Math.acos((p+y+x-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Ne(this.x,n.x,a.x),this.y=Ne(this.y,n.y,a.y),this.z=Ne(this.z,n.z,a.z),this.w=Ne(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Ne(this.x,n,a),this.y=Ne(this.y,n,a),this.z=Ne(this.z,n,a),this.w=Ne(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j1 extends yo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new un(0,0,n,a),this.scissorTest=!1,this.viewport=new un(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Bn(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new om(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oa extends j1{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Jx extends Bn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y1 extends Bn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ll{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Fi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Fi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Fi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Fi):Fi.fromBufferAttribute(f,d),Fi.applyMatrix4(n.matrixWorld),this.expandByPoint(Fi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),uc.copy(s.boundingBox)),uc.applyMatrix4(n.matrixWorld),this.union(uc)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Fi),Fi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(xl),cc.subVectors(this.max,xl),$s.subVectors(n.a,xl),to.subVectors(n.b,xl),eo.subVectors(n.c,xl),hr.subVectors(to,$s),pr.subVectors(eo,to),Kr.subVectors($s,eo);let a=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-Kr.z,Kr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,Kr.z,0,-Kr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-Kr.y,Kr.x,0];return!Nh(a,$s,to,eo,cc)||(a=[1,0,0,0,1,0,0,0,1],!Nh(a,$s,to,eo,cc))?!1:(fc.crossVectors(hr,pr),a=[fc.x,fc.y,fc.z],Nh(a,$s,to,eo,cc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Fi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Fi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(Aa),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const Aa=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Fi=new ut,uc=new Ll,$s=new ut,to=new ut,eo=new ut,hr=new ut,pr=new ut,Kr=new ut,xl=new ut,cc=new ut,fc=new ut,Qr=new ut;function Nh(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Qr.fromArray(o,f);const h=u.x*Math.abs(Qr.x)+u.y*Math.abs(Qr.y)+u.z*Math.abs(Qr.z),g=n.dot(Qr),p=a.dot(Qr),v=s.dot(Qr);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>h)return!1}return!0}const W1=new Ll,Sl=new ut,Uh=new ut;class lm{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):W1.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;Sl.subVectors(n,this.center);const a=Sl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(Sl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(Uh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(Sl.copy(n.center).add(Uh)),this.expandByPoint(Sl.copy(n.center).sub(Uh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const Ra=new ut,Lh=new ut,dc=new ut,mr=new ut,Oh=new ut,hc=new ut,Ph=new ut;class Z1{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Ra)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=Ra.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(Ra.copy(this.origin).addScaledVector(this.direction,a),Ra.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){Lh.copy(n).add(a).multiplyScalar(.5),dc.copy(a).sub(n).normalize(),mr.copy(this.origin).sub(Lh);const f=n.distanceTo(a)*.5,d=-this.direction.dot(dc),h=mr.dot(this.direction),g=-mr.dot(dc),p=mr.lengthSq(),v=Math.abs(1-d*d);let m,S,y,b;if(v>0)if(m=d*g-h,S=d*h-g,b=f*v,m>=0)if(S>=-b)if(S<=b){const C=1/v;m*=C,S*=C,y=m*(m+d*S+2*h)+S*(d*m+S+2*g)+p}else S=f,m=Math.max(0,-(d*S+h)),y=-m*m+S*(S+2*g)+p;else S=-f,m=Math.max(0,-(d*S+h)),y=-m*m+S*(S+2*g)+p;else S<=-b?(m=Math.max(0,-(-d*f+h)),S=m>0?-f:Math.min(Math.max(-f,-g),f),y=-m*m+S*(S+2*g)+p):S<=b?(m=0,S=Math.min(Math.max(-f,-g),f),y=S*(S+2*g)+p):(m=Math.max(0,-(d*f+h)),S=m>0?f:Math.min(Math.max(-f,-g),f),y=-m*m+S*(S+2*g)+p);else S=d>0?-f:f,m=Math.max(0,-(d*S+h)),y=-m*m+S*(S+2*g)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(Lh).addScaledVector(dc,S),y}intersectSphere(n,a){Ra.subVectors(n.center,this.origin);const s=Ra.dot(this.direction),u=Ra.dot(Ra)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(s=(n.min.x-S.x)*p,u=(n.max.x-S.x)*p):(s=(n.max.x-S.x)*p,u=(n.min.x-S.x)*p),v>=0?(f=(n.min.y-S.y)*v,d=(n.max.y-S.y)*v):(f=(n.max.y-S.y)*v,d=(n.min.y-S.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),m>=0?(h=(n.min.z-S.z)*m,g=(n.max.z-S.z)*m):(h=(n.max.z-S.z)*m,g=(n.min.z-S.z)*m),s>g||h>u)||((h>s||s!==s)&&(s=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,Ra)!==null}intersectTriangle(n,a,s,u,f){Oh.subVectors(a,n),hc.subVectors(s,n),Ph.crossVectors(Oh,hc);let d=this.direction.dot(Ph),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;mr.subVectors(this.origin,n);const g=h*this.direction.dot(hc.crossVectors(mr,hc));if(g<0)return null;const p=h*this.direction.dot(Oh.cross(mr));if(p<0||g+p>d)return null;const v=-h*mr.dot(Ph);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gn{constructor(n,a,s,u,f,d,h,g,p,v,m,S,y,b,C,M){gn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,g,p,v,m,S,y,b,C,M)}set(n,a,s,u,f,d,h,g,p,v,m,S,y,b,C,M){const x=this.elements;return x[0]=n,x[4]=a,x[8]=s,x[12]=u,x[1]=f,x[5]=d,x[9]=h,x[13]=g,x[2]=p,x[6]=v,x[10]=m,x[14]=S,x[3]=y,x[7]=b,x[11]=C,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return this.determinant()===0?(n.set(1,0,0),a.set(0,1,0),s.set(0,0,1),this):(n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){if(n.determinant()===0)return this.identity();const a=this.elements,s=n.elements,u=1/no.setFromMatrixColumn(n,0).length(),f=1/no.setFromMatrixColumn(n,1).length(),d=1/no.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(u),p=Math.sin(u),v=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const S=d*v,y=d*m,b=h*v,C=h*m;a[0]=g*v,a[4]=-g*m,a[8]=p,a[1]=y+b*p,a[5]=S-C*p,a[9]=-h*g,a[2]=C-S*p,a[6]=b+y*p,a[10]=d*g}else if(n.order==="YXZ"){const S=g*v,y=g*m,b=p*v,C=p*m;a[0]=S+C*h,a[4]=b*h-y,a[8]=d*p,a[1]=d*m,a[5]=d*v,a[9]=-h,a[2]=y*h-b,a[6]=C+S*h,a[10]=d*g}else if(n.order==="ZXY"){const S=g*v,y=g*m,b=p*v,C=p*m;a[0]=S-C*h,a[4]=-d*m,a[8]=b+y*h,a[1]=y+b*h,a[5]=d*v,a[9]=C-S*h,a[2]=-d*p,a[6]=h,a[10]=d*g}else if(n.order==="ZYX"){const S=d*v,y=d*m,b=h*v,C=h*m;a[0]=g*v,a[4]=b*p-y,a[8]=S*p+C,a[1]=g*m,a[5]=C*p+S,a[9]=y*p-b,a[2]=-p,a[6]=h*g,a[10]=d*g}else if(n.order==="YZX"){const S=d*g,y=d*p,b=h*g,C=h*p;a[0]=g*v,a[4]=C-S*m,a[8]=b*m+y,a[1]=m,a[5]=d*v,a[9]=-h*v,a[2]=-p*v,a[6]=y*m+b,a[10]=S-C*m}else if(n.order==="XZY"){const S=d*g,y=d*p,b=h*g,C=h*p;a[0]=g*v,a[4]=-m,a[8]=p*v,a[1]=S*m+C,a[5]=d*v,a[9]=y*m-b,a[2]=b*m-y,a[6]=h*v,a[10]=C*m+S}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(K1,n,Q1)}lookAt(n,a,s){const u=this.elements;return fi.subVectors(n,a),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),gr.crossVectors(s,fi),gr.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),gr.crossVectors(s,fi)),gr.normalize(),pc.crossVectors(fi,gr),u[0]=gr.x,u[4]=pc.x,u[8]=fi.x,u[1]=gr.y,u[5]=pc.y,u[9]=fi.y,u[2]=gr.z,u[6]=pc.z,u[10]=fi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],g=s[8],p=s[12],v=s[1],m=s[5],S=s[9],y=s[13],b=s[2],C=s[6],M=s[10],x=s[14],U=s[3],L=s[7],w=s[11],O=s[15],B=u[0],I=u[4],K=u[8],A=u[12],D=u[1],X=u[5],ot=u[9],rt=u[13],dt=u[2],ct=u[6],j=u[10],Y=u[14],nt=u[3],Mt=u[7],xt=u[11],At=u[15];return f[0]=d*B+h*D+g*dt+p*nt,f[4]=d*I+h*X+g*ct+p*Mt,f[8]=d*K+h*ot+g*j+p*xt,f[12]=d*A+h*rt+g*Y+p*At,f[1]=v*B+m*D+S*dt+y*nt,f[5]=v*I+m*X+S*ct+y*Mt,f[9]=v*K+m*ot+S*j+y*xt,f[13]=v*A+m*rt+S*Y+y*At,f[2]=b*B+C*D+M*dt+x*nt,f[6]=b*I+C*X+M*ct+x*Mt,f[10]=b*K+C*ot+M*j+x*xt,f[14]=b*A+C*rt+M*Y+x*At,f[3]=U*B+L*D+w*dt+O*nt,f[7]=U*I+L*X+w*ct+O*Mt,f[11]=U*K+L*ot+w*j+O*xt,f[15]=U*A+L*rt+w*Y+O*At,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],g=n[9],p=n[13],v=n[2],m=n[6],S=n[10],y=n[14],b=n[3],C=n[7],M=n[11],x=n[15],U=g*y-p*S,L=h*y-p*m,w=h*S-g*m,O=d*y-p*v,B=d*S-g*v,I=d*m-h*v;return a*(C*U-M*L+x*w)-s*(b*U-M*O+x*B)+u*(b*L-C*O+x*I)-f*(b*w-C*B+M*I)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],p=n[7],v=n[8],m=n[9],S=n[10],y=n[11],b=n[12],C=n[13],M=n[14],x=n[15],U=m*M*p-C*S*p+C*g*y-h*M*y-m*g*x+h*S*x,L=b*S*p-v*M*p-b*g*y+d*M*y+v*g*x-d*S*x,w=v*C*p-b*m*p+b*h*y-d*C*y-v*h*x+d*m*x,O=b*m*g-v*C*g-b*h*S+d*C*S+v*h*M-d*m*M,B=a*U+s*L+u*w+f*O;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/B;return n[0]=U*I,n[1]=(C*S*f-m*M*f-C*u*y+s*M*y+m*u*x-s*S*x)*I,n[2]=(h*M*f-C*g*f+C*u*p-s*M*p-h*u*x+s*g*x)*I,n[3]=(m*g*f-h*S*f-m*u*p+s*S*p+h*u*y-s*g*y)*I,n[4]=L*I,n[5]=(v*M*f-b*S*f+b*u*y-a*M*y-v*u*x+a*S*x)*I,n[6]=(b*g*f-d*M*f-b*u*p+a*M*p+d*u*x-a*g*x)*I,n[7]=(d*S*f-v*g*f+v*u*p-a*S*p-d*u*y+a*g*y)*I,n[8]=w*I,n[9]=(b*m*f-v*C*f-b*s*y+a*C*y+v*s*x-a*m*x)*I,n[10]=(d*C*f-b*h*f+b*s*p-a*C*p-d*s*x+a*h*x)*I,n[11]=(v*h*f-d*m*f-v*s*p+a*m*p+d*s*y-a*h*y)*I,n[12]=O*I,n[13]=(v*C*u-b*m*u+b*s*S-a*C*S-v*s*M+a*m*M)*I,n[14]=(b*h*u-d*C*u-b*s*g+a*C*g+d*s*M-a*h*M)*I,n[15]=(d*m*u-v*h*u+v*s*g-a*m*g-d*s*S+a*h*S)*I,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,g=n.z,p=f*d,v=f*h;return this.set(p*d+s,p*h-u*g,p*g+u*h,0,p*h+u*g,v*h+s,v*g-u*d,0,p*g-u*h,v*g+u*d,f*g*g+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,g=a._w,p=f+f,v=d+d,m=h+h,S=f*p,y=f*v,b=f*m,C=d*v,M=d*m,x=h*m,U=g*p,L=g*v,w=g*m,O=s.x,B=s.y,I=s.z;return u[0]=(1-(C+x))*O,u[1]=(y+w)*O,u[2]=(b-L)*O,u[3]=0,u[4]=(y-w)*B,u[5]=(1-(S+x))*B,u[6]=(M+U)*B,u[7]=0,u[8]=(b+L)*I,u[9]=(M-U)*I,u[10]=(1-(S+C))*I,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;if(n.x=u[12],n.y=u[13],n.z=u[14],this.determinant()===0)return s.set(1,1,1),a.identity(),this;let f=no.set(u[0],u[1],u[2]).length();const d=no.set(u[4],u[5],u[6]).length(),h=no.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),Bi.copy(this);const p=1/f,v=1/d,m=1/h;return Bi.elements[0]*=p,Bi.elements[1]*=p,Bi.elements[2]*=p,Bi.elements[4]*=v,Bi.elements[5]*=v,Bi.elements[6]*=v,Bi.elements[8]*=m,Bi.elements[9]*=m,Bi.elements[10]*=m,a.setFromRotationMatrix(Bi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=ra,g=!1){const p=this.elements,v=2*f/(a-n),m=2*f/(s-u),S=(a+n)/(a-n),y=(s+u)/(s-u);let b,C;if(g)b=f/(d-f),C=d*f/(d-f);else if(h===ra)b=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===Bc)b=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=ra,g=!1){const p=this.elements,v=2/(a-n),m=2/(s-u),S=-(a+n)/(a-n),y=-(s+u)/(s-u);let b,C;if(g)b=1/(d-f),C=d/(d-f);else if(h===ra)b=-2/(d-f),C=-(d+f)/(d-f);else if(h===Bc)b=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=b,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const no=new ut,Bi=new gn,K1=new ut(0,0,0),Q1=new ut(1,1,1),gr=new ut,pc=new ut,fi=new ut,Yv=new gn,Wv=new Ul;class za{constructor(n=0,a=0,s=0,u=za.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],g=u[1],p=u[5],v=u[9],m=u[2],S=u[6],y=u[10];switch(a){case"XYZ":this._y=Math.asin(Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ne(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,y),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Ne(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,y),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return Yv.makeRotationFromQuaternion(n),this.setFromRotationMatrix(Yv,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return Wv.setFromEuler(this),this.setFromQuaternion(Wv,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}za.DEFAULT_ORDER="XYZ";class $x{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let J1=0;const Zv=new ut,io=new Ul,Ca=new gn,mc=new ut,Ml=new ut,$1=new ut,tT=new Ul,Kv=new ut(1,0,0),Qv=new ut(0,1,0),Jv=new ut(0,0,1),$v={type:"added"},eT={type:"removed"},ao={type:"childadded",child:null},zh={type:"childremoved",child:null};class mi extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Nl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mi.DEFAULT_UP.clone();const n=new ut,a=new za,s=new Ul,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new gn},normalMatrix:{value:new xe}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=mi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $x,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return io.setFromAxisAngle(n,a),this.quaternion.multiply(io),this}rotateOnWorldAxis(n,a){return io.setFromAxisAngle(n,a),this.quaternion.premultiply(io),this}rotateX(n){return this.rotateOnAxis(Kv,n)}rotateY(n){return this.rotateOnAxis(Qv,n)}rotateZ(n){return this.rotateOnAxis(Jv,n)}translateOnAxis(n,a){return Zv.copy(n).applyQuaternion(this.quaternion),this.position.add(Zv.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(Kv,n)}translateY(n){return this.translateOnAxis(Qv,n)}translateZ(n){return this.translateOnAxis(Jv,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?mc.copy(n):mc.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),Ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Ml,mc,this.up):Ca.lookAt(mc,Ml,this.up),this.quaternion.setFromRotationMatrix(Ca),u&&(Ca.extractRotation(u.matrixWorld),io.setFromRotationMatrix(Ca),this.quaternion.premultiply(io.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(ze("Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent($v),ao.child=n,this.dispatchEvent(ao),ao.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(eT),zh.child=n,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),Ca.multiply(n.parent.matrixWorld)),n.applyMatrix4(Ca),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent($v),ao.child=n,this.dispatchEvent(ao),ao.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,n,$1),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,tT,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(n)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];f(n.shapes,m)}else f(n.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,p=this.material.length;g<p;g++)h.push(f(n.materials,this.material[g]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(n.animations,g))}}if(a){const h=d(n.geometries),g=d(n.materials),p=d(n.textures),v=d(n.images),m=d(n.shapes),S=d(n.skeletons),y=d(n.animations),b=d(n.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),S.length>0&&(s.skeletons=S),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=u,s;function d(h){const g=[];for(const p in h){const v=h[p];delete v.metadata,g.push(v)}return g}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}mi.DEFAULT_UP=new ut(0,1,0);mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new ut,wa=new ut,Ih=new ut,Da=new ut,ro=new ut,so=new ut,tx=new ut,Fh=new ut,Bh=new ut,Hh=new ut,Gh=new un,Vh=new un,Xh=new un;class Xi{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Hi.subVectors(n,a),u.cross(Hi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Hi.subVectors(u,a),wa.subVectors(s,a),Ih.subVectors(n,a);const d=Hi.dot(Hi),h=Hi.dot(wa),g=Hi.dot(Ih),p=wa.dot(wa),v=wa.dot(Ih),m=d*p-h*h;if(m===0)return f.set(0,0,0),null;const S=1/m,y=(p*g-h*v)*S,b=(d*v-h*g)*S;return f.set(1-y-b,b,y)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(n,a,s,u,f,d,h,g){return this.getBarycoord(n,a,s,u,Da)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Da.x),g.addScaledVector(d,Da.y),g.addScaledVector(h,Da.z),g)}static getInterpolatedAttribute(n,a,s,u,f,d){return Gh.setScalar(0),Vh.setScalar(0),Xh.setScalar(0),Gh.fromBufferAttribute(n,a),Vh.fromBufferAttribute(n,s),Xh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(Xh,f.z),d}static isFrontFacing(n,a,s,u){return Hi.subVectors(s,a),wa.subVectors(n,a),Hi.cross(wa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Hi.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Hi.cross(wa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Xi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Xi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Xi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Xi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Xi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;ro.subVectors(u,s),so.subVectors(f,s),Fh.subVectors(n,s);const g=ro.dot(Fh),p=so.dot(Fh);if(g<=0&&p<=0)return a.copy(s);Bh.subVectors(n,u);const v=ro.dot(Bh),m=so.dot(Bh);if(v>=0&&m<=v)return a.copy(u);const S=g*m-v*p;if(S<=0&&g>=0&&v<=0)return d=g/(g-v),a.copy(s).addScaledVector(ro,d);Hh.subVectors(n,f);const y=ro.dot(Hh),b=so.dot(Hh);if(b>=0&&y<=b)return a.copy(f);const C=y*p-g*b;if(C<=0&&p>=0&&b<=0)return h=p/(p-b),a.copy(s).addScaledVector(so,h);const M=v*b-y*m;if(M<=0&&m-v>=0&&y-b>=0)return tx.subVectors(f,u),h=(m-v)/(m-v+(y-b)),a.copy(u).addScaledVector(tx,h);const x=1/(M+C+S);return d=C*x,h=S*x,a.copy(s).addScaledVector(ro,d).addScaledVector(so,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const tS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},gc={h:0,s:0,l:0};function kh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class We{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=hi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Oe.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Oe.workingColorSpace){return this.r=n,this.g=a,this.b=s,Oe.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Oe.workingColorSpace){if(n=G1(n,1),a=Ne(a,0,1),s=Ne(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=kh(d,f,n+1/3),this.g=kh(d,f,n),this.b=kh(d,f,n-1/3)}return Oe.colorSpaceToWorking(this,u),this}setStyle(n,a=hi){function s(f){f!==void 0&&parseFloat(f)<1&&pe("Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:pe("Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);pe("Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=hi){const s=tS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):pe("Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=La(n.r),this.g=La(n.g),this.b=La(n.b),this}copyLinearToSRGB(n){return this.r=go(n.r),this.g=go(n.g),this.b=go(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=hi){return Oe.workingToColorSpace(In.copy(this),n),Math.round(Ne(In.r*255,0,255))*65536+Math.round(Ne(In.g*255,0,255))*256+Math.round(Ne(In.b*255,0,255))}getHexString(n=hi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Oe.workingColorSpace){Oe.workingToColorSpace(In.copy(this),a);const s=In.r,u=In.g,f=In.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let g,p;const v=(h+d)/2;if(h===d)g=0,p=0;else{const m=d-h;switch(p=v<=.5?m/(d+h):m/(2-d-h),d){case s:g=(u-f)/m+(u<f?6:0);break;case u:g=(f-s)/m+2;break;case f:g=(s-u)/m+4;break}g/=6}return n.h=g,n.s=p,n.l=v,n}getRGB(n,a=Oe.workingColorSpace){return Oe.workingToColorSpace(In.copy(this),a),n.r=In.r,n.g=In.g,n.b=In.b,n}getStyle(n=hi){Oe.workingToColorSpace(In.copy(this),n);const a=In.r,s=In.g,u=In.b;return n!==hi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(_r),this.setHSL(_r.h+n,_r.s+a,_r.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(_r),n.getHSL(gc);const s=Ah(_r.h,gc.h,a),u=Ah(_r.s,gc.s,a),f=Ah(_r.l,gc.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new We;We.NAMES=tS;let nT=0;class Vc extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Nl(),this.name="",this.type="Material",this.blending=mo,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ip,this.blendDst=ap,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){pe(`Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){pe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(s.blending=this.blending),this.side!==Er&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ip&&(s.blendSrc=this.blendSrc),this.blendDst!==ap&&(s.blendDst=this.blendDst),this.blendEquation!==as&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.allowOverride=n.allowOverride,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class ho extends Vc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new za,this.combine=Px,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const mn=new ut,_c=new Ze;let iT=0;class la{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iT++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=Hv,this.updateRanges=[],this.gpuType=aa,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)_c.fromBufferAttribute(this,a),_c.applyMatrix3(n),this.setXY(a,_c.x,_c.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.applyMatrix3(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.applyMatrix4(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.applyNormalMatrix(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.transformDirection(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=vl(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=ti(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=vl(a,this.array)),a}setX(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=vl(a,this.array)),a}setY(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=vl(a,this.array)),a}setZ(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=vl(a,this.array)),a}setW(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array),u=ti(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array),u=ti(u,this.array),f=ti(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==Hv&&(n.usage=this.usage),n}}class eS extends la{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class nS extends la{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Di extends la{constructor(n,a,s){super(new Float32Array(n),a,s)}}let aT=0;const Ci=new gn,qh=new mi,oo=new ut,di=new Ll,yl=new Ll,Tn=new ut;class fa extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=Nl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(Qx(n)?nS:eS)(n,1):this.index=n,this}setIndirect(n,a=0){return this.indirect=n,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new xe().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Ci.makeRotationFromQuaternion(n),this.applyMatrix4(Ci),this}rotateX(n){return Ci.makeRotationX(n),this.applyMatrix4(Ci),this}rotateY(n){return Ci.makeRotationY(n),this.applyMatrix4(Ci),this}rotateZ(n){return Ci.makeRotationZ(n),this.applyMatrix4(Ci),this}translate(n,a,s){return Ci.makeTranslation(n,a,s),this.applyMatrix4(Ci),this}scale(n,a,s){return Ci.makeScale(n,a,s),this.applyMatrix4(Ci),this}lookAt(n){return qh.lookAt(n),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Di(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ll);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];di.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lm);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];yl.setFromBufferAttribute(h),this.morphTargetsRelative?(Tn.addVectors(di.min,yl.min),di.expandByPoint(Tn),Tn.addVectors(di.max,yl.max),di.expandByPoint(Tn)):(di.expandByPoint(yl.min),di.expandByPoint(yl.max))}di.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)Tn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Tn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],g=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Tn.fromBufferAttribute(h,p),g&&(oo.fromBufferAttribute(n,p),Tn.add(oo)),u=Math.max(u,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new la(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let K=0;K<s.count;K++)h[K]=new ut,g[K]=new ut;const p=new ut,v=new ut,m=new ut,S=new Ze,y=new Ze,b=new Ze,C=new ut,M=new ut;function x(K,A,D){p.fromBufferAttribute(s,K),v.fromBufferAttribute(s,A),m.fromBufferAttribute(s,D),S.fromBufferAttribute(f,K),y.fromBufferAttribute(f,A),b.fromBufferAttribute(f,D),v.sub(p),m.sub(p),y.sub(S),b.sub(S);const X=1/(y.x*b.y-b.x*y.y);isFinite(X)&&(C.copy(v).multiplyScalar(b.y).addScaledVector(m,-y.y).multiplyScalar(X),M.copy(m).multiplyScalar(y.x).addScaledVector(v,-b.x).multiplyScalar(X),h[K].add(C),h[A].add(C),h[D].add(C),g[K].add(M),g[A].add(M),g[D].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:n.count}]);for(let K=0,A=U.length;K<A;++K){const D=U[K],X=D.start,ot=D.count;for(let rt=X,dt=X+ot;rt<dt;rt+=3)x(n.getX(rt+0),n.getX(rt+1),n.getX(rt+2))}const L=new ut,w=new ut,O=new ut,B=new ut;function I(K){O.fromBufferAttribute(u,K),B.copy(O);const A=h[K];L.copy(A),L.sub(O.multiplyScalar(O.dot(A))).normalize(),w.crossVectors(B,A);const X=w.dot(g[K])<0?-1:1;d.setXYZW(K,L.x,L.y,L.z,X)}for(let K=0,A=U.length;K<A;++K){const D=U[K],X=D.start,ot=D.count;for(let rt=X,dt=X+ot;rt<dt;rt+=3)I(n.getX(rt+0)),I(n.getX(rt+1)),I(n.getX(rt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new la(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let S=0,y=s.count;S<y;S++)s.setXYZ(S,0,0,0);const u=new ut,f=new ut,d=new ut,h=new ut,g=new ut,p=new ut,v=new ut,m=new ut;if(n)for(let S=0,y=n.count;S<y;S+=3){const b=n.getX(S+0),C=n.getX(S+1),M=n.getX(S+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,M),v.subVectors(d,f),m.subVectors(u,f),v.cross(m),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,C),p.fromBufferAttribute(s,M),h.add(v),g.add(v),p.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(C,g.x,g.y,g.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let S=0,y=a.count;S<y;S+=3)u.fromBufferAttribute(a,S+0),f.fromBufferAttribute(a,S+1),d.fromBufferAttribute(a,S+2),v.subVectors(d,f),m.subVectors(u,f),v.cross(m),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Tn.fromBufferAttribute(n,a),Tn.normalize(),n.setXYZ(a,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function n(h,g){const p=h.array,v=h.itemSize,m=h.normalized,S=new p.constructor(g.length*v);let y=0,b=0;for(let C=0,M=g.length;C<M;C++){h.isInterleavedBufferAttribute?y=g[C]*h.data.stride+h.offset:y=g[C]*v;for(let x=0;x<v;x++)S[b++]=p[y++]}return new la(S,v,m)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new fa,s=this.index.array,u=this.attributes;for(const h in u){const g=u[h],p=n(g,s);a.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const g=[],p=f[h];for(let v=0,m=p.length;v<m;v++){const S=p[v],y=n(S,s);g.push(y)}a.morphAttributes[h]=g}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const p=d[h];a.addGroup(p.start,p.count,p.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(n[p]=g[p]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const p=s[g];n.data.attributes[g]=p.toJSON(n.data)}const u={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,S=p.length;m<S;m++){const y=p[m];v.push(y.toJSON(n.data))}v.length>0&&(u[g]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const p in u){const v=u[p];this.setAttribute(p,v.clone(a))}const f=n.morphAttributes;for(const p in f){const v=[],m=f[p];for(let S=0,y=m.length;S<y;S++)v.push(m[S].clone(a));this.morphAttributes[p]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let p=0,v=d.length;p<v;p++){const m=d[p];this.addGroup(m.start,m.count,m.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=n.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ex=new gn,Jr=new Z1,vc=new lm,nx=new ut,xc=new ut,Sc=new ut,Mc=new ut,jh=new ut,yc=new ut,ix=new ut,Ec=new ut;class pi extends mi{constructor(n=new fa,a=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){yc.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const v=h[g],m=f[g];v!==0&&(jh.fromBufferAttribute(m,n),d?yc.addScaledVector(jh,v):yc.addScaledVector(jh.sub(a),v))}a.add(yc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(f),Jr.copy(n.ray).recast(n.near),!(vc.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(vc,nx)===null||Jr.origin.distanceToSquared(nx)>(n.far-n.near)**2))&&(ex.copy(f).invert(),Jr.copy(n.ray).applyMatrix4(ex),!(s.boundingBox!==null&&Jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Jr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,y=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,C=S.length;b<C;b++){const M=S[b],x=d[M.materialIndex],U=Math.max(M.start,y.start),L=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let w=U,O=L;w<O;w+=3){const B=h.getX(w),I=h.getX(w+1),K=h.getX(w+2);u=Tc(this,x,n,s,p,v,m,B,I,K),u&&(u.faceIndex=Math.floor(w/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const b=Math.max(0,y.start),C=Math.min(h.count,y.start+y.count);for(let M=b,x=C;M<x;M+=3){const U=h.getX(M),L=h.getX(M+1),w=h.getX(M+2);u=Tc(this,d,n,s,p,v,m,U,L,w),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let b=0,C=S.length;b<C;b++){const M=S[b],x=d[M.materialIndex],U=Math.max(M.start,y.start),L=Math.min(g.count,Math.min(M.start+M.count,y.start+y.count));for(let w=U,O=L;w<O;w+=3){const B=w,I=w+1,K=w+2;u=Tc(this,x,n,s,p,v,m,B,I,K),u&&(u.faceIndex=Math.floor(w/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const b=Math.max(0,y.start),C=Math.min(g.count,y.start+y.count);for(let M=b,x=C;M<x;M+=3){const U=M,L=M+1,w=M+2;u=Tc(this,d,n,s,p,v,m,U,L,w),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}}}function rT(o,n,a,s,u,f,d,h){let g;if(n.side===ei?g=s.intersectTriangle(d,f,u,!0,h):g=s.intersectTriangle(u,f,d,n.side===Er,h),g===null)return null;Ec.copy(h),Ec.applyMatrix4(o.matrixWorld);const p=a.ray.origin.distanceTo(Ec);return p<a.near||p>a.far?null:{distance:p,point:Ec.clone(),object:o}}function Tc(o,n,a,s,u,f,d,h,g,p){o.getVertexPosition(h,xc),o.getVertexPosition(g,Sc),o.getVertexPosition(p,Mc);const v=rT(o,n,a,s,xc,Sc,Mc,ix);if(v){const m=new ut;Xi.getBarycoord(ix,xc,Sc,Mc,m),u&&(v.uv=Xi.getInterpolatedAttribute(u,h,g,p,m,new Ze)),f&&(v.uv1=Xi.getInterpolatedAttribute(f,h,g,p,m,new Ze)),d&&(v.normal=Xi.getInterpolatedAttribute(d,h,g,p,m,new ut),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:h,b:g,c:p,normal:new ut,materialIndex:0};Xi.getNormal(xc,Sc,Mc,S.normal),v.face=S,v.barycoord=m}return v}class Ol extends fa{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],p=[],v=[],m=[];let S=0,y=0;b("z","y","x",-1,-1,s,a,n,d,f,0),b("z","y","x",1,-1,s,a,-n,d,f,1),b("x","z","y",1,1,n,s,a,u,d,2),b("x","z","y",1,-1,n,s,-a,u,d,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new Di(p,3)),this.setAttribute("normal",new Di(v,3)),this.setAttribute("uv",new Di(m,2));function b(C,M,x,U,L,w,O,B,I,K,A){const D=w/I,X=O/K,ot=w/2,rt=O/2,dt=B/2,ct=I+1,j=K+1;let Y=0,nt=0;const Mt=new ut;for(let xt=0;xt<j;xt++){const At=xt*X-rt;for(let Qt=0;Qt<ct;Qt++){const ie=Qt*D-ot;Mt[C]=ie*U,Mt[M]=At*L,Mt[x]=dt,p.push(Mt.x,Mt.y,Mt.z),Mt[C]=0,Mt[M]=0,Mt[x]=B>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),m.push(Qt/I),m.push(1-xt/K),Y+=1}}for(let xt=0;xt<K;xt++)for(let At=0;At<I;At++){const Qt=S+At+ct*xt,ie=S+At+ct*(xt+1),G=S+(At+1)+ct*(xt+1),mt=S+(At+1)+ct*xt;g.push(Qt,ie,mt),g.push(ie,G,mt),nt+=6}h.addGroup(y,nt,A),y+=nt,S+=Y}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ol(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function Mo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function jn(o){const n={};for(let a=0;a<o.length;a++){const s=Mo(o[a]);for(const u in s)n[u]=s[u]}return n}function sT(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function iS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Oe.workingColorSpace}const oT={clone:Mo,merge:jn};var lT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ca extends Vc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lT,this.fragmentShader=uT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=Mo(n.uniforms),this.uniformsGroups=sT(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this.defaultAttributeValues=Object.assign({},n.defaultAttributeValues),this.index0AttributeName=n.index0AttributeName,this.uniformsNeedUpdate=n.uniformsNeedUpdate,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class aS extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vr=new ut,ax=new Ze,rx=new Ze;class Gi extends aS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Wp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Wp*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(vr.x,vr.y).multiplyScalar(-n/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(vr.x,vr.y).multiplyScalar(-n/vr.z)}getViewSize(n,a){return this.getViewBounds(n,ax,rx),a.subVectors(rx,ax)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(bh*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,p=d.fullHeight;f+=d.offsetX*u/g,a-=d.offsetY*s/p,u*=d.width/g,s*=d.height/p}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const lo=-90,uo=1;class cT extends mi{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Gi(lo,uo,n,a);u.layers=this.layers,this.add(u);const f=new Gi(lo,uo,n,a);f.layers=this.layers,this.add(f);const d=new Gi(lo,uo,n,a);d.layers=this.layers,this.add(d);const h=new Gi(lo,uo,n,a);h.layers=this.layers,this.add(h);const g=new Gi(lo,uo,n,a);g.layers=this.layers,this.add(g);const p=new Gi(lo,uo,n,a);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,g]=a;for(const p of a)this.remove(p);if(n===ra)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(n===Bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const p of a)this.add(p),p.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,p,v]=this.children,m=n.getRenderTarget(),S=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,g),n.setRenderTarget(s,4,u),n.render(a,p),s.texture.generateMipmaps=C,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(m,S,y),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class rS extends Bn{constructor(n=[],a=us,s,u,f,d,h,g,p,v){super(n,a,s,u,f,d,h,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class sS extends oa{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new rS(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ol(5,5,5),f=new ca({name:"CubemapFromEquirect",uniforms:Mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:Ua});f.uniforms.tEquirect.value=a;const d=new pi(u,f),h=a.minFilter;return a.minFilter===ss&&(a.minFilter=Fn),new cT(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class po extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class Yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new po,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new po,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new po,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,p=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(p&&n.hand){d=!0;for(const C of n.hand.values()){const M=a.getJointPose(C,s),x=this._getHandJoint(p,C);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=v.position.distanceTo(m.position),y=.02,b=.005;p.inputState.pinching&&S>y+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!p.inputState.pinching&&S<=y-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else g!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new po;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class dT extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new za,this.environmentIntensity=1,this.environmentRotation=new za,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class hT extends Bn{constructor(n=null,a=1,s=1,u,f,d,h,g,p=Ln,v=Ln,m,S){super(null,d,h,g,p,v,u,f,m,S),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wh=new ut,pT=new ut,mT=new xe;class is{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Wh.subVectors(s,a).cross(pT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Wh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||mT.getNormalMatrix(n),u=this.coplanarPoint(Wh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new lm,gT=new Ze(.5,.5),bc=new ut;class oS{constructor(n=new is,a=new is,s=new is,u=new is,f=new is,d=new is){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=ra,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],g=f[2],p=f[3],v=f[4],m=f[5],S=f[6],y=f[7],b=f[8],C=f[9],M=f[10],x=f[11],U=f[12],L=f[13],w=f[14],O=f[15];if(u[0].setComponents(p-d,y-v,x-b,O-U).normalize(),u[1].setComponents(p+d,y+v,x+b,O+U).normalize(),u[2].setComponents(p+h,y+m,x+C,O+L).normalize(),u[3].setComponents(p-h,y-m,x-C,O-L).normalize(),s)u[4].setComponents(g,S,M,w).normalize(),u[5].setComponents(p-g,y-S,x-M,O-w).normalize();else if(u[4].setComponents(p-g,y-S,x-M,O-w).normalize(),a===ra)u[5].setComponents(p+g,y+S,x+M,O+w).normalize();else if(a===Bc)u[5].setComponents(g,S,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),$r.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(n){$r.center.set(0,0,0);const a=gT.distanceTo(n.center);return $r.radius=.7071067811865476+a,$r.applyMatrix4(n.matrixWorld),this.intersectsSphere($r)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(bc.x=u.normal.x>0?n.max.x:n.min.x,bc.y=u.normal.y>0?n.max.y:n.min.y,bc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(bc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dl extends Bn{constructor(n,a,s=ua,u,f,d,h=Ln,g=Ln,p,v=Pa,m=1){if(v!==Pa&&v!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:n,height:a,depth:m};super(S,u,f,d,h,g,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new om(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class _T extends Dl{constructor(n,a=ua,s=us,u,f,d=Ln,h=Ln,g,p=Pa){const v={width:n,height:n,depth:1},m=[v,v,v,v,v,v];super(n,n,a,s,u,f,d,h,g,p),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(n){this.image=n}}class lS extends Bn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Pl extends fa{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),g=Math.floor(u),p=h+1,v=g+1,m=n/h,S=a/g,y=[],b=[],C=[],M=[];for(let x=0;x<v;x++){const U=x*S-d;for(let L=0;L<p;L++){const w=L*m-f;b.push(w,-U,0),C.push(0,0,1),M.push(L/h),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let U=0;U<h;U++){const L=U+p*x,w=U+p*(x+1),O=U+1+p*(x+1),B=U+1+p*x;y.push(L,w,B),y.push(w,O,B)}this.setIndex(y),this.setAttribute("position",new Di(b,3)),this.setAttribute("normal",new Di(C,3)),this.setAttribute("uv",new Di(M,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Pl(n.width,n.height,n.widthSegments,n.heightSegments)}}class vT extends ca{constructor(n){super(n),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xT extends Vc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class ST extends Vc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class um extends aS{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,g=u-a;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class MT extends Gi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function sx(o,n,a,s){const u=yT(s);switch(a){case Wx:return o*n;case Kx:return o*n/u.components*u.byteLength;case nm:return o*n/u.components*u.byteLength;case xo:return o*n*2/u.components*u.byteLength;case im:return o*n*2/u.components*u.byteLength;case Zx:return o*n*3/u.components*u.byteLength;case ki:return o*n*4/u.components*u.byteLength;case am:return o*n*4/u.components*u.byteLength;case Dc:case Nc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case _p:case xp:return Math.max(o,16)*Math.max(n,8)/4;case gp:case vp:return Math.max(o,8)*Math.max(n,8)/2;case Sp:case Mp:case Ep:case Tp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case yp:case bp:case Ap:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Rp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Cp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case wp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case Dp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case Np:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case Lp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case Op:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case zp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Fp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Hp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case Gp:case Vp:case Xp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case kp:case qp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case jp:case Yp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function yT(o){switch(o){case wi:case kx:return{byteLength:1,components:1};case Rl:case qx:case Oa:return{byteLength:2,components:1};case tm:case em:return{byteLength:2,components:4};case ua:case $p:case aa:return{byteLength:4,components:1};case jx:case Yx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jp}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jp);function uS(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function ET(o){const n=new WeakMap;function a(h,g){const p=h.array,v=h.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(g,S),o.bufferData(g,p,v),h.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,h),m.length===0)o.bufferSubData(p,0,v);else{m.sort((y,b)=>y.start-b.start);let S=0;for(let y=1;y<m.length;y++){const b=m[S],C=m[y];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++S,m[S]=C)}m.length=S+1;for(let y=0,b=m.length;y<b;y++){const C=m[y];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=n.get(h);g&&(o.deleteBuffer(g.buffer),n.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=n.get(h);(!v||v.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=n.get(h);if(p===void 0)n.set(h,a(h,g));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,g),p.version=h.version}}return{get:u,remove:f,update:d}}var TT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bT=`#ifdef USE_ALPHAHASH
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
#endif`,AT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,RT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DT=`#ifdef USE_AOMAP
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
#endif`,NT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UT=`#ifdef USE_BATCHING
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
#endif`,LT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IT=`#ifdef USE_IRIDESCENCE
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
#endif`,FT=`#ifdef USE_BUMPMAP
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
#endif`,BT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,HT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,YT=`#define PI 3.141592653589793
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
} // validated`,WT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ZT=`vec3 transformedNormal = objectNormal;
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
#endif`,KT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$T=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fb=`#ifdef USE_GRADIENTMAP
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
}`,db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mb=`uniform bool receiveShadow;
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
#endif`,gb=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,_b=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,yb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Eb=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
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
#endif`,bb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lb=`#if defined( USE_POINTS_UV )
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
#endif`,Ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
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
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jb=`#ifdef USE_NORMALMAP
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
#endif`,Yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lA=`float getShadowMask() {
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
}`,uA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,fA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dA=`#ifdef USE_SKINNING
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
#endif`,hA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_A=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vA=`#ifdef USE_TRANSMISSION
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
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TA=`uniform sampler2D t2D;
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
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`#include <common>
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
}`,DA=`#if DEPTH_PACKING == 3200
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
}`,NA=`#define DISTANCE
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
}`,UA=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PA=`uniform float scale;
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
}`,zA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,FA=`uniform vec3 diffuse;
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
}`,BA=`#define LAMBERT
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
}`,HA=`#define LAMBERT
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
}`,GA=`#define MATCAP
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
}`,VA=`#define MATCAP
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
}`,XA=`#define NORMAL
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
}`,kA=`#define NORMAL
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
}`,qA=`#define PHONG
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
}`,jA=`#define PHONG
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
}`,YA=`#define STANDARD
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
}`,WA=`#define STANDARD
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
}`,ZA=`#define TOON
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
}`,KA=`#define TOON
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
}`,QA=`uniform float size;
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
}`,JA=`uniform vec3 diffuse;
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
}`,$A=`#include <common>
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
}`,t3=`uniform vec3 color;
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
}`,e3=`uniform float rotation;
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
}`,n3=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:TT,alphahash_pars_fragment:bT,alphamap_fragment:AT,alphamap_pars_fragment:RT,alphatest_fragment:CT,alphatest_pars_fragment:wT,aomap_fragment:DT,aomap_pars_fragment:NT,batching_pars_vertex:UT,batching_vertex:LT,begin_vertex:OT,beginnormal_vertex:PT,bsdfs:zT,iridescence_fragment:IT,bumpmap_pars_fragment:FT,clipping_planes_fragment:BT,clipping_planes_pars_fragment:HT,clipping_planes_pars_vertex:GT,clipping_planes_vertex:VT,color_fragment:XT,color_pars_fragment:kT,color_pars_vertex:qT,color_vertex:jT,common:YT,cube_uv_reflection_fragment:WT,defaultnormal_vertex:ZT,displacementmap_pars_vertex:KT,displacementmap_vertex:QT,emissivemap_fragment:JT,emissivemap_pars_fragment:$T,colorspace_fragment:tb,colorspace_pars_fragment:eb,envmap_fragment:nb,envmap_common_pars_fragment:ib,envmap_pars_fragment:ab,envmap_pars_vertex:rb,envmap_physical_pars_fragment:gb,envmap_vertex:sb,fog_vertex:ob,fog_pars_vertex:lb,fog_fragment:ub,fog_pars_fragment:cb,gradientmap_pars_fragment:fb,lightmap_pars_fragment:db,lights_lambert_fragment:hb,lights_lambert_pars_fragment:pb,lights_pars_begin:mb,lights_toon_fragment:_b,lights_toon_pars_fragment:vb,lights_phong_fragment:xb,lights_phong_pars_fragment:Sb,lights_physical_fragment:Mb,lights_physical_pars_fragment:yb,lights_fragment_begin:Eb,lights_fragment_maps:Tb,lights_fragment_end:bb,logdepthbuf_fragment:Ab,logdepthbuf_pars_fragment:Rb,logdepthbuf_pars_vertex:Cb,logdepthbuf_vertex:wb,map_fragment:Db,map_pars_fragment:Nb,map_particle_fragment:Ub,map_particle_pars_fragment:Lb,metalnessmap_fragment:Ob,metalnessmap_pars_fragment:Pb,morphinstance_vertex:zb,morphcolor_vertex:Ib,morphnormal_vertex:Fb,morphtarget_pars_vertex:Bb,morphtarget_vertex:Hb,normal_fragment_begin:Gb,normal_fragment_maps:Vb,normal_pars_fragment:Xb,normal_pars_vertex:kb,normal_vertex:qb,normalmap_pars_fragment:jb,clearcoat_normal_fragment_begin:Yb,clearcoat_normal_fragment_maps:Wb,clearcoat_pars_fragment:Zb,iridescence_pars_fragment:Kb,opaque_fragment:Qb,packing:Jb,premultiplied_alpha_fragment:$b,project_vertex:tA,dithering_fragment:eA,dithering_pars_fragment:nA,roughnessmap_fragment:iA,roughnessmap_pars_fragment:aA,shadowmap_pars_fragment:rA,shadowmap_pars_vertex:sA,shadowmap_vertex:oA,shadowmask_pars_fragment:lA,skinbase_vertex:uA,skinning_pars_vertex:cA,skinning_vertex:fA,skinnormal_vertex:dA,specularmap_fragment:hA,specularmap_pars_fragment:pA,tonemapping_fragment:mA,tonemapping_pars_fragment:gA,transmission_fragment:_A,transmission_pars_fragment:vA,uv_pars_fragment:xA,uv_pars_vertex:SA,uv_vertex:MA,worldpos_vertex:yA,background_vert:EA,background_frag:TA,backgroundCube_vert:bA,backgroundCube_frag:AA,cube_vert:RA,cube_frag:CA,depth_vert:wA,depth_frag:DA,distance_vert:NA,distance_frag:UA,equirect_vert:LA,equirect_frag:OA,linedashed_vert:PA,linedashed_frag:zA,meshbasic_vert:IA,meshbasic_frag:FA,meshlambert_vert:BA,meshlambert_frag:HA,meshmatcap_vert:GA,meshmatcap_frag:VA,meshnormal_vert:XA,meshnormal_frag:kA,meshphong_vert:qA,meshphong_frag:jA,meshphysical_vert:YA,meshphysical_frag:WA,meshtoon_vert:ZA,meshtoon_frag:KA,points_vert:QA,points_frag:JA,shadow_vert:$A,shadow_frag:t3,sprite_vert:e3,sprite_frag:n3},It={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ia={basic:{uniforms:jn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:jn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new We(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:jn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:jn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:jn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new We(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:jn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:jn([It.points,It.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:jn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:jn([It.common,It.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:jn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:jn([It.sprite,It.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:jn([It.common,It.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:jn([It.lights,It.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ia.physical={uniforms:jn([ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Ac={r:0,b:0,g:0},ts=new za,i3=new gn;function a3(o,n,a,s,u,f,d){const h=new We(0);let g=f===!0?0:1,p,v,m=null,S=0,y=null;function b(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?a:n).get(w)),w}function C(L){let w=!1;const O=b(L);O===null?x(h,g):O&&O.isColor&&(x(O,1),w=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,w){const O=b(w);O&&(O.isCubeTexture||O.mapping===Gc)?(v===void 0&&(v=new pi(new Ol(1,1,1),new ca({name:"BackgroundCubeMaterial",uniforms:Mo(ia.backgroundCube.uniforms),vertexShader:ia.backgroundCube.vertexShader,fragmentShader:ia.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,I,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),ts.copy(w.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),v.material.uniforms.envMap.value=O,v.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(i3.makeRotationFromEuler(ts)),v.material.toneMapped=Oe.getTransfer(O.colorSpace)!==ke,(m!==O||S!==O.version||y!==o.toneMapping)&&(v.material.needsUpdate=!0,m=O,S=O.version,y=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):O&&O.isTexture&&(p===void 0&&(p=new pi(new Pl(2,2),new ca({name:"BackgroundMaterial",uniforms:Mo(ia.background.uniforms),vertexShader:ia.background.vertexShader,fragmentShader:ia.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(p)),p.material.uniforms.t2D.value=O,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(O.colorSpace)!==ke,O.matrixAutoUpdate===!0&&O.updateMatrix(),p.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||S!==O.version||y!==o.toneMapping)&&(p.material.needsUpdate=!0,m=O,S=O.version,y=o.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function x(L,w){L.getRGB(Ac,iS(o)),s.buffers.color.setClear(Ac.r,Ac.g,Ac.b,w,d)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,w=1){h.set(L),g=w,x(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,x(h,g)},render:C,addToRenderList:M,dispose:U}}function r3(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=S(null);let f=u,d=!1;function h(D,X,ot,rt,dt){let ct=!1;const j=m(rt,ot,X);f!==j&&(f=j,p(f.object)),ct=y(D,rt,ot,dt),ct&&b(D,rt,ot,dt),dt!==null&&n.update(dt,o.ELEMENT_ARRAY_BUFFER),(ct||d)&&(d=!1,w(D,X,ot,rt),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(dt).buffer))}function g(){return o.createVertexArray()}function p(D){return o.bindVertexArray(D)}function v(D){return o.deleteVertexArray(D)}function m(D,X,ot){const rt=ot.wireframe===!0;let dt=s[D.id];dt===void 0&&(dt={},s[D.id]=dt);let ct=dt[X.id];ct===void 0&&(ct={},dt[X.id]=ct);let j=ct[rt];return j===void 0&&(j=S(g()),ct[rt]=j),j}function S(D){const X=[],ot=[],rt=[];for(let dt=0;dt<a;dt++)X[dt]=0,ot[dt]=0,rt[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:ot,attributeDivisors:rt,object:D,attributes:{},index:null}}function y(D,X,ot,rt){const dt=f.attributes,ct=X.attributes;let j=0;const Y=ot.getAttributes();for(const nt in Y)if(Y[nt].location>=0){const xt=dt[nt];let At=ct[nt];if(At===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),xt===void 0||xt.attribute!==At||At&&xt.data!==At.data)return!0;j++}return f.attributesNum!==j||f.index!==rt}function b(D,X,ot,rt){const dt={},ct=X.attributes;let j=0;const Y=ot.getAttributes();for(const nt in Y)if(Y[nt].location>=0){let xt=ct[nt];xt===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor));const At={};At.attribute=xt,xt&&xt.data&&(At.data=xt.data),dt[nt]=At,j++}f.attributes=dt,f.attributesNum=j,f.index=rt}function C(){const D=f.newAttributes;for(let X=0,ot=D.length;X<ot;X++)D[X]=0}function M(D){x(D,0)}function x(D,X){const ot=f.newAttributes,rt=f.enabledAttributes,dt=f.attributeDivisors;ot[D]=1,rt[D]===0&&(o.enableVertexAttribArray(D),rt[D]=1),dt[D]!==X&&(o.vertexAttribDivisor(D,X),dt[D]=X)}function U(){const D=f.newAttributes,X=f.enabledAttributes;for(let ot=0,rt=X.length;ot<rt;ot++)X[ot]!==D[ot]&&(o.disableVertexAttribArray(ot),X[ot]=0)}function L(D,X,ot,rt,dt,ct,j){j===!0?o.vertexAttribIPointer(D,X,ot,dt,ct):o.vertexAttribPointer(D,X,ot,rt,dt,ct)}function w(D,X,ot,rt){C();const dt=rt.attributes,ct=ot.getAttributes(),j=X.defaultAttributeValues;for(const Y in ct){const nt=ct[Y];if(nt.location>=0){let Mt=dt[Y];if(Mt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),Mt!==void 0){const xt=Mt.normalized,At=Mt.itemSize,Qt=n.get(Mt);if(Qt===void 0)continue;const ie=Qt.buffer,G=Qt.type,mt=Qt.bytesPerElement,P=G===o.INT||G===o.UNSIGNED_INT||Mt.gpuType===$p;if(Mt.isInterleavedBufferAttribute){const V=Mt.data,pt=V.stride,Rt=Mt.offset;if(V.isInstancedInterleavedBuffer){for(let yt=0;yt<nt.locationSize;yt++)x(nt.location+yt,V.meshPerAttribute);D.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let yt=0;yt<nt.locationSize;yt++)M(nt.location+yt);o.bindBuffer(o.ARRAY_BUFFER,ie);for(let yt=0;yt<nt.locationSize;yt++)L(nt.location+yt,At/nt.locationSize,G,xt,pt*mt,(Rt+At/nt.locationSize*yt)*mt,P)}else{if(Mt.isInstancedBufferAttribute){for(let V=0;V<nt.locationSize;V++)x(nt.location+V,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let V=0;V<nt.locationSize;V++)M(nt.location+V);o.bindBuffer(o.ARRAY_BUFFER,ie);for(let V=0;V<nt.locationSize;V++)L(nt.location+V,At/nt.locationSize,G,xt,At*mt,At/nt.locationSize*V*mt,P)}}else if(j!==void 0){const xt=j[Y];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(nt.location,xt);break;case 3:o.vertexAttrib3fv(nt.location,xt);break;case 4:o.vertexAttrib4fv(nt.location,xt);break;default:o.vertexAttrib1fv(nt.location,xt)}}}}U()}function O(){K();for(const D in s){const X=s[D];for(const ot in X){const rt=X[ot];for(const dt in rt)v(rt[dt].object),delete rt[dt];delete X[ot]}delete s[D]}}function B(D){if(s[D.id]===void 0)return;const X=s[D.id];for(const ot in X){const rt=X[ot];for(const dt in rt)v(rt[dt].object),delete rt[dt];delete X[ot]}delete s[D.id]}function I(D){for(const X in s){const ot=s[X];if(ot[D.id]===void 0)continue;const rt=ot[D.id];for(const dt in rt)v(rt[dt].object),delete rt[dt];delete ot[D.id]}}function K(){A(),d=!0,f!==u&&(f=u,p(f.object))}function A(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:K,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:B,releaseStatesOfProgram:I,initAttributes:C,enableAttribute:M,disableUnusedAttributes:U}}function s3(o,n,a){let s;function u(p){s=p}function f(p,v){o.drawArrays(s,p,v),a.update(v,s,1)}function d(p,v,m){m!==0&&(o.drawArraysInstanced(s,p,v,m),a.update(v,s,m))}function h(p,v,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,m);let y=0;for(let b=0;b<m;b++)y+=v[b];a.update(y,s,1)}function g(p,v,m,S){if(m===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let b=0;b<p.length;b++)d(p[b],v[b],S[b]);else{y.multiDrawArraysInstancedWEBGL(s,p,0,v,0,S,0,m);let b=0;for(let C=0;C<m;C++)b+=v[C]*S[C];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function o3(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const I=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(I){return!(I!==ki&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const K=I===Oa&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(I!==wi&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==aa&&!K)}function g(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=a.precision!==void 0?a.precision:"highp";const v=g(p);v!==p&&(pe("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=a.logarithmicDepthBuffer===!0,S=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),B=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:y,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:w,maxSamples:O,samples:B}}function l3(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new is,h=new xe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const y=m.length!==0||S||s!==0||u;return u=S,s=m.length,y},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){a=v(m,S,0)},this.setState=function(m,S,y){const b=m.clippingPlanes,C=m.clipIntersection,M=m.clipShadows,x=o.get(m);if(!u||b===null||b.length===0||f&&!M)f?v(null):p();else{const U=f?0:s,L=U*4;let w=x.clippingState||null;g.value=w,w=v(b,S,L,y);for(let O=0;O!==L;++O)w[O]=a[O];x.clippingState=w,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function p(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(m,S,y,b){const C=m!==null?m.length:0;let M=null;if(C!==0){if(M=g.value,b!==!0||M===null){const x=y+C*4,U=S.matrixWorldInverse;h.getNormalMatrix(U),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,w=y;L!==C;++L,w+=4)d.copy(m[L]).applyMatrix4(U,h),d.normal.toArray(M,w),M[w+3]=d.constant}g.value=M,g.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,M}}function u3(o){let n=new WeakMap;function a(d,h){return h===dp?d.mapping=us:h===hp&&(d.mapping=vo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===dp||h===hp)if(n.has(d)){const g=n.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const p=new sS(g.height);return p.fromEquirectangularTexture(o,d),n.set(d,p),d.addEventListener("dispose",u),a(p.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const yr=4,ox=[.125,.215,.35,.446,.526,.582],rs=20,c3=256,El=new um,lx=new We;let Zh=null,Kh=0,Qh=0,Jh=!1;const f3=new ut;class ux{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=f3}=f;Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,s,u,g,h),a>0&&this._blur(g,0,0,a),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Zh,Kh,Qh),this._renderer.xr.enabled=Jh,n.scissorTest=!1,co(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===us||n.mapping===vo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Oa,format:ki,colorSpace:So,depthBuffer:!1},u=cx(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cx(n,a,s);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=d3(f)),this._blurMaterial=p3(f,n,a),this._ggxMaterial=h3(f,n,a)}return u}_compileMaterial(n){const a=new pi(new fa,n);this._renderer.compile(a,El)}_sceneToCubeUV(n,a,s,u,f){const g=new Gi(90,1,a,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,y=m.toneMapping;m.getClearColor(lx),m.toneMapping=sa,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(u),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pi(new Ol,new ho({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,M=C.material;let x=!1;const U=n.background;U?U.isColor&&(M.color.copy(U),n.background=null,x=!0):(M.color.copy(lx),x=!0);for(let L=0;L<6;L++){const w=L%3;w===0?(g.up.set(0,p[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[L],f.y,f.z)):w===1?(g.up.set(0,0,p[L]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[L],f.z)):(g.up.set(0,p[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[L]));const O=this._cubeSize;co(u,w*O,L>2?O:0,O,O),m.setRenderTarget(u),x&&m.render(C,g),m.render(n,g)}m.toneMapping=y,m.autoClear=S,n.background=U}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===us||n.mapping===vo;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=dx()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fx());const f=u?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=n;const g=this._cubeSize;co(a,0,0,3*g,2*g),s.setRenderTarget(a),s.render(d,El)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodMeshes.length;for(let f=1;f<u;f++)this._applyGGXFilter(n,f-1,f);a.autoClear=s}_applyGGXFilter(n,a,s){const u=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[s];h.material=d;const g=d.uniforms,p=s/(this._lodMeshes.length-1),v=a/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),S=0+p*1.25,y=m*S,{_lodMax:b}=this,C=this._sizeLods[s],M=3*C*(s>b-yr?s-b+yr:0),x=4*(this._cubeSize-C);g.envMap.value=n.texture,g.roughness.value=y,g.mipInt.value=b-a,co(f,M,x,3*C,2*C),u.setRenderTarget(f),u.render(h,El),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=b-s,co(n,M,x,3*C,2*C),u.setRenderTarget(n),u.render(h,El)}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const g=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&ze("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[u];m.material=p;const S=p.uniforms,y=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*y):2*Math.PI/(2*rs-1),C=f/b,M=isFinite(f)?1+Math.floor(v*C):rs;M>rs&&pe(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${rs}`);const x=[];let U=0;for(let I=0;I<rs;++I){const K=I/C,A=Math.exp(-K*K/2);x.push(A),I===0?U+=A:I<M&&(U+=2*A)}for(let I=0;I<x.length;I++)x[I]=x[I]/U;S.envMap.value=n.texture,S.samples.value=M,S.weights.value=x,S.latitudinal.value=d==="latitudinal",h&&(S.poleAxis.value=h);const{_lodMax:L}=this;S.dTheta.value=b,S.mipInt.value=L-s;const w=this._sizeLods[u],O=3*w*(u>L-yr?u-L+yr:0),B=4*(this._cubeSize-w);co(a,O,B,3*w,2*w),g.setRenderTarget(a),g.render(m,El)}}function d3(o){const n=[],a=[],s=[];let u=o;const f=o-yr+1+ox.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);n.push(h);let g=1/h;d>o-yr?g=ox[d-o+yr-1]:d===0&&(g=0),a.push(g);const p=1/(h-2),v=-p,m=1+p,S=[v,v,m,v,m,m,v,v,m,m,v,m],y=6,b=6,C=3,M=2,x=1,U=new Float32Array(C*b*y),L=new Float32Array(M*b*y),w=new Float32Array(x*b*y);for(let B=0;B<y;B++){const I=B%3*2/3-1,K=B>2?0:-1,A=[I,K,0,I+2/3,K,0,I+2/3,K+1,0,I,K,0,I+2/3,K+1,0,I,K+1,0];U.set(A,C*b*B),L.set(S,M*b*B);const D=[B,B,B,B,B,B];w.set(D,x*b*B)}const O=new fa;O.setAttribute("position",new la(U,C)),O.setAttribute("uv",new la(L,M)),O.setAttribute("faceIndex",new la(w,x)),s.push(new pi(O,null)),u>yr&&u--}return{lodMeshes:s,sizeLods:n,sigmas:a}}function cx(o,n,a){const s=new oa(o,n,a);return s.texture.mapping=Gc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function co(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function h3(o,n,a){return new ca({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:c3,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function p3(o,n,a){const s=new Float32Array(rs),u=new ut(0,1,0);return new ca({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function fx(){return new ca({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function dx(){return new ca({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function m3(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const g=h.mapping,p=g===dp||g===hp,v=g===us||g===vo;if(p||v){let m=n.get(h);const S=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==S)return a===null&&(a=new ux(o)),m=p?a.fromEquirectangular(h,m):a.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return p&&y&&y.height>0||v&&y&&u(y)?(a===null&&(a=new ux(o)),m=p?a.fromEquirectangular(h):a.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function u(h){let g=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&g++;return g===p}function f(h){const g=h.target;g.removeEventListener("dispose",f);const p=n.get(g);p!==void 0&&(n.delete(g),p.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function g3(o){const n={};function a(s){if(n[s]!==void 0)return n[s];const u=o.getExtension(s);return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&wl("WebGLRenderer: "+s+" extension not supported."),u}}}function _3(o,n,a,s){const u={},f=new WeakMap;function d(m){const S=m.target;S.index!==null&&n.remove(S.index);for(const b in S.attributes)n.remove(S.attributes[b]);S.removeEventListener("dispose",d),delete u[S.id];const y=f.get(S);y&&(n.remove(y),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,a.memory.geometries--}function h(m,S){return u[S.id]===!0||(S.addEventListener("dispose",d),u[S.id]=!0,a.memory.geometries++),S}function g(m){const S=m.attributes;for(const y in S)n.update(S[y],o.ARRAY_BUFFER)}function p(m){const S=[],y=m.index,b=m.attributes.position;let C=0;if(y!==null){const U=y.array;C=y.version;for(let L=0,w=U.length;L<w;L+=3){const O=U[L+0],B=U[L+1],I=U[L+2];S.push(O,B,B,I,I,O)}}else if(b!==void 0){const U=b.array;C=b.version;for(let L=0,w=U.length/3-1;L<w;L+=3){const O=L+0,B=L+1,I=L+2;S.push(O,B,B,I,I,O)}}else return;const M=new(Qx(S)?nS:eS)(S,1);M.version=C;const x=f.get(m);x&&n.remove(x),f.set(m,M)}function v(m){const S=f.get(m);if(S){const y=m.index;y!==null&&S.version<y.version&&p(m)}else p(m);return f.get(m)}return{get:h,update:g,getWireframeAttribute:v}}function v3(o,n,a){let s;function u(S){s=S}let f,d;function h(S){f=S.type,d=S.bytesPerElement}function g(S,y){o.drawElements(s,y,f,S*d),a.update(y,s,1)}function p(S,y,b){b!==0&&(o.drawElementsInstanced(s,y,f,S*d,b),a.update(y,s,b))}function v(S,y,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,f,S,0,b);let M=0;for(let x=0;x<b;x++)M+=y[x];a.update(M,s,1)}function m(S,y,b,C){if(b===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<S.length;x++)p(S[x]/d,y[x],C[x]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,f,S,0,C,0,b);let x=0;for(let U=0;U<b;U++)x+=y[U]*C[U];a.update(x,s,1)}}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function x3(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:ze("WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function S3(o,n,a){const s=new WeakMap,u=new un;function f(d,h,g){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=v!==void 0?v.length:0;let S=s.get(h);if(S===void 0||S.count!==m){let D=function(){K.dispose(),s.delete(h),h.removeEventListener("dispose",D)};var y=D;S!==void 0&&S.texture.dispose();const b=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let w=0;b===!0&&(w=1),C===!0&&(w=2),M===!0&&(w=3);let O=h.attributes.position.count*w,B=1;O>n.maxTextureSize&&(B=Math.ceil(O/n.maxTextureSize),O=n.maxTextureSize);const I=new Float32Array(O*B*4*m),K=new Jx(I,O,B,m);K.type=aa,K.needsUpdate=!0;const A=w*4;for(let X=0;X<m;X++){const ot=x[X],rt=U[X],dt=L[X],ct=O*B*4*X;for(let j=0;j<ot.count;j++){const Y=j*A;b===!0&&(u.fromBufferAttribute(ot,j),I[ct+Y+0]=u.x,I[ct+Y+1]=u.y,I[ct+Y+2]=u.z,I[ct+Y+3]=0),C===!0&&(u.fromBufferAttribute(rt,j),I[ct+Y+4]=u.x,I[ct+Y+5]=u.y,I[ct+Y+6]=u.z,I[ct+Y+7]=0),M===!0&&(u.fromBufferAttribute(dt,j),I[ct+Y+8]=u.x,I[ct+Y+9]=u.y,I[ct+Y+10]=u.z,I[ct+Y+11]=dt.itemSize===4?u.w:1)}}S={count:m,texture:K,size:new Ze(O,B)},s.set(h,S),h.addEventListener("dispose",D)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const C=h.morphTargetsRelative?1:1-b;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",S.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function M3(o,n,a,s){let u=new WeakMap;function f(g){const p=s.render.frame,v=g.geometry,m=n.get(g,v);if(u.get(m)!==p&&(n.update(m),u.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),u.get(g)!==p&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,p))),g.isSkinnedMesh){const S=g.skeleton;u.get(S)!==p&&(S.update(),u.set(S,p))}return m}function d(){u=new WeakMap}function h(g){const p=g.target;p.removeEventListener("dispose",h),a.remove(p.instanceMatrix),p.instanceColor!==null&&a.remove(p.instanceColor)}return{update:f,dispose:d}}const y3={[zx]:"LINEAR_TONE_MAPPING",[Ix]:"REINHARD_TONE_MAPPING",[Fx]:"CINEON_TONE_MAPPING",[Bx]:"ACES_FILMIC_TONE_MAPPING",[Gx]:"AGX_TONE_MAPPING",[Vx]:"NEUTRAL_TONE_MAPPING",[Hx]:"CUSTOM_TONE_MAPPING"};function E3(o,n,a,s,u){const f=new oa(n,a,{type:o,depthBuffer:s,stencilBuffer:u}),d=new oa(n,a,{type:Oa,depthBuffer:!1,stencilBuffer:!1}),h=new fa;h.setAttribute("position",new Di([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Di([0,2,0,0,2,0],2));const g=new vT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pi(h,g),v=new um(-1,1,1,-1,0,1);let m=null,S=null,y=!1,b,C=null,M=[],x=!1;this.setSize=function(U,L){f.setSize(U,L),d.setSize(U,L);for(let w=0;w<M.length;w++){const O=M[w];O.setSize&&O.setSize(U,L)}},this.setEffects=function(U){M=U,x=M.length>0&&M[0].isRenderPass===!0;const L=f.width,w=f.height;for(let O=0;O<M.length;O++){const B=M[O];B.setSize&&B.setSize(L,w)}},this.begin=function(U,L){if(y||U.toneMapping===sa&&M.length===0)return!1;if(C=L,L!==null){const w=L.width,O=L.height;(f.width!==w||f.height!==O)&&this.setSize(w,O)}return x===!1&&U.setRenderTarget(f),b=U.toneMapping,U.toneMapping=sa,!0},this.hasRenderPass=function(){return x},this.end=function(U,L){U.toneMapping=b,y=!0;let w=f,O=d;for(let B=0;B<M.length;B++){const I=M[B];if(I.enabled!==!1&&(I.render(U,O,w,L),I.needsSwap!==!1)){const K=w;w=O,O=K}}if(m!==U.outputColorSpace||S!==U.toneMapping){m=U.outputColorSpace,S=U.toneMapping,g.defines={},Oe.getTransfer(m)===ke&&(g.defines.SRGB_TRANSFER="");const B=y3[S];B&&(g.defines[B]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=w.texture,U.setRenderTarget(C),U.render(p,v),C=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){f.dispose(),d.dispose(),h.dispose(),g.dispose()}}const cS=new Bn,Zp=new Dl(1,1),fS=new Jx,dS=new Y1,hS=new rS,hx=[],px=[],mx=new Float32Array(16),gx=new Float32Array(9),_x=new Float32Array(4);function Eo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=hx[u];if(f===void 0&&(f=new Float32Array(u),hx[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function vn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function xn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function kc(o,n){let a=px[n];a===void 0&&(a=new Int32Array(n),px[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function T3(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function b3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2fv(this.addr,n),xn(a,n)}}function A3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(vn(a,n))return;o.uniform3fv(this.addr,n),xn(a,n)}}function R3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4fv(this.addr,n),xn(a,n)}}function C3(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),xn(a,n)}else{if(vn(a,s))return;_x.set(s),o.uniformMatrix2fv(this.addr,!1,_x),xn(a,s)}}function w3(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),xn(a,n)}else{if(vn(a,s))return;gx.set(s),o.uniformMatrix3fv(this.addr,!1,gx),xn(a,s)}}function D3(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),xn(a,n)}else{if(vn(a,s))return;mx.set(s),o.uniformMatrix4fv(this.addr,!1,mx),xn(a,s)}}function N3(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function U3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2iv(this.addr,n),xn(a,n)}}function L3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3iv(this.addr,n),xn(a,n)}}function O3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4iv(this.addr,n),xn(a,n)}}function P3(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function z3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2uiv(this.addr,n),xn(a,n)}}function I3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3uiv(this.addr,n),xn(a,n)}}function F3(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4uiv(this.addr,n),xn(a,n)}}function B3(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(Zp.compareFunction=a.isReversedDepthBuffer()?sm:rm,f=Zp):f=cS,a.setTexture2D(n||f,u)}function H3(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||dS,u)}function G3(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||hS,u)}function V3(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||fS,u)}function X3(o){switch(o){case 5126:return T3;case 35664:return b3;case 35665:return A3;case 35666:return R3;case 35674:return C3;case 35675:return w3;case 35676:return D3;case 5124:case 35670:return N3;case 35667:case 35671:return U3;case 35668:case 35672:return L3;case 35669:case 35673:return O3;case 5125:return P3;case 36294:return z3;case 36295:return I3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return B3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return G3;case 36289:case 36303:case 36311:case 36292:return V3}}function k3(o,n){o.uniform1fv(this.addr,n)}function q3(o,n){const a=Eo(n,this.size,2);o.uniform2fv(this.addr,a)}function j3(o,n){const a=Eo(n,this.size,3);o.uniform3fv(this.addr,a)}function Y3(o,n){const a=Eo(n,this.size,4);o.uniform4fv(this.addr,a)}function W3(o,n){const a=Eo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function Z3(o,n){const a=Eo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function K3(o,n){const a=Eo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function Q3(o,n){o.uniform1iv(this.addr,n)}function J3(o,n){o.uniform2iv(this.addr,n)}function $3(o,n){o.uniform3iv(this.addr,n)}function t2(o,n){o.uniform4iv(this.addr,n)}function e2(o,n){o.uniform1uiv(this.addr,n)}function n2(o,n){o.uniform2uiv(this.addr,n)}function i2(o,n){o.uniform3uiv(this.addr,n)}function a2(o,n){o.uniform4uiv(this.addr,n)}function r2(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Zp:d=cS;for(let h=0;h!==u;++h)a.setTexture2D(n[h]||d,f[h])}function s2(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||dS,f[d])}function o2(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||hS,f[d])}function l2(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||fS,f[d])}function u2(o){switch(o){case 5126:return k3;case 35664:return q3;case 35665:return j3;case 35666:return Y3;case 35674:return W3;case 35675:return Z3;case 35676:return K3;case 5124:case 35670:return Q3;case 35667:case 35671:return J3;case 35668:case 35672:return $3;case 35669:case 35673:return t2;case 5125:return e2;case 36294:return n2;case 36295:return i2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return l2}}class c2{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=X3(a.type)}}class f2{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=u2(a.type)}}class d2{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function vx(o,n){o.seq.push(n),o.map[n.id]=n}function h2(o,n,a){const s=o.name,u=s.length;for($h.lastIndex=0;;){const f=$h.exec(s),d=$h.lastIndex;let h=f[1];const g=f[2]==="]",p=f[3];if(g&&(h=h|0),p===void 0||p==="["&&d+2===u){vx(a,p===void 0?new c2(h,o,n):new f2(h,o,n));break}else{let m=a.map[h];m===void 0&&(m=new d2(h),vx(a,m)),a=m}}}class Oc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=n.getActiveUniform(a,d),g=n.getUniformLocation(a,h.name);h2(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(n,g.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function xx(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const p2=37297;let m2=0;function g2(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const Sx=new xe;function _2(o){Oe._getMatrix(Sx,Oe.workingColorSpace,o);const n=`mat3( ${Sx.elements.map(a=>a.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Fc:return[n,"LinearTransferOETF"];case ke:return[n,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Mx(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+g2(o.getShaderSource(n),h)}else return f}function v2(o,n){const a=_2(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}const x2={[zx]:"Linear",[Ix]:"Reinhard",[Fx]:"Cineon",[Bx]:"ACESFilmic",[Gx]:"AgX",[Vx]:"Neutral",[Hx]:"Custom"};function S2(o,n){const a=x2[n];return a===void 0?(pe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const Rc=new ut;function M2(){Oe.getLuminanceCoefficients(Rc);const o=Rc.x.toFixed(4),n=Rc.y.toFixed(4),a=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function E2(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function T2(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function Al(o){return o!==""}function yx(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ex(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const b2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kp(o){return o.replace(b2,R2)}const A2=new Map;function R2(o,n){let a=Se[n];if(a===void 0){const s=A2.get(n);if(s!==void 0)a=Se[s],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Kp(a)}const C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tx(o){return o.replace(C2,w2)}function w2(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function bx(o){let n=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const D2={[wc]:"SHADOWMAP_TYPE_PCF",[bl]:"SHADOWMAP_TYPE_VSM"};function N2(o){return D2[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U2={[us]:"ENVMAP_TYPE_CUBE",[vo]:"ENVMAP_TYPE_CUBE",[Gc]:"ENVMAP_TYPE_CUBE_UV"};function L2(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":U2[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const O2={[vo]:"ENVMAP_MODE_REFRACTION"};function P2(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":O2[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const z2={[Px]:"ENVMAP_BLENDING_MULTIPLY",[R1]:"ENVMAP_BLENDING_MIX",[C1]:"ENVMAP_BLENDING_ADD"};function I2(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":z2[o.combine]||"ENVMAP_BLENDING_NONE"}function F2(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function B2(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const g=N2(a),p=L2(a),v=P2(a),m=I2(a),S=F2(a),y=y2(a),b=E2(f),C=u.createProgram();let M,x,U=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(M=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(Al).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(Al).join(`
`),x.length>0&&(x+=`
`)):(M=[bx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),x=[bx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+p:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==sa?"#define TONE_MAPPING":"",a.toneMapping!==sa?Se.tonemapping_pars_fragment:"",a.toneMapping!==sa?S2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,v2("linearToOutputTexel",a.outputColorSpace),M2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Al).join(`
`)),d=Kp(d),d=yx(d,a),d=Ex(d,a),h=Kp(h),h=yx(h,a),h=Ex(h,a),d=Tx(d),h=Tx(h),a.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",a.glslVersion===Gv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Gv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=U+M+d,w=U+x+h,O=xx(u,u.VERTEX_SHADER,L),B=xx(u,u.FRAGMENT_SHADER,w);u.attachShader(C,O),u.attachShader(C,B),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function I(X){if(o.debug.checkShaderErrors){const ot=u.getProgramInfoLog(C)||"",rt=u.getShaderInfoLog(O)||"",dt=u.getShaderInfoLog(B)||"",ct=ot.trim(),j=rt.trim(),Y=dt.trim();let nt=!0,Mt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(nt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,O,B);else{const xt=Mx(u,O,"vertex"),At=Mx(u,B,"fragment");ze("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+ct+`
`+xt+`
`+At)}else ct!==""?pe("WebGLProgram: Program Info Log:",ct):(j===""||Y==="")&&(Mt=!1);Mt&&(X.diagnostics={runnable:nt,programLog:ct,vertexShader:{log:j,prefix:M},fragmentShader:{log:Y,prefix:x}})}u.deleteShader(O),u.deleteShader(B),K=new Oc(u,C),A=T2(u,C)}let K;this.getUniforms=function(){return K===void 0&&I(this),K};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let D=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=u.getProgramParameter(C,p2)),D},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=m2++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=O,this.fragmentShader=B,this}let H2=0;class G2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new V2(n),a.set(n,s)),s}}class V2{constructor(n){this.id=H2++,this.code=n,this.usedTimes=0}}function X2(o,n,a,s,u,f,d){const h=new $x,g=new G2,p=new Set,v=[],m=new Map,S=u.logarithmicDepthBuffer;let y=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(A){return p.add(A),A===0?"uv":`uv${A}`}function M(A,D,X,ot,rt){const dt=ot.fog,ct=rt.geometry,j=A.isMeshStandardMaterial?ot.environment:null,Y=(A.isMeshStandardMaterial?a:n).get(A.envMap||j),nt=Y&&Y.mapping===Gc?Y.image.height:null,Mt=b[A.type];A.precision!==null&&(y=u.getMaxPrecision(A.precision),y!==A.precision&&pe("WebGLProgram.getParameters:",A.precision,"not supported, using",y,"instead."));const xt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,At=xt!==void 0?xt.length:0;let Qt=0;ct.morphAttributes.position!==void 0&&(Qt=1),ct.morphAttributes.normal!==void 0&&(Qt=2),ct.morphAttributes.color!==void 0&&(Qt=3);let ie,G,mt,P;if(Mt){const we=ia[Mt];ie=we.vertexShader,G=we.fragmentShader}else ie=A.vertexShader,G=A.fragmentShader,g.update(A),mt=g.getVertexShaderID(A),P=g.getFragmentShaderID(A);const V=o.getRenderTarget(),pt=o.state.buffers.depth.getReversed(),Rt=rt.isInstancedMesh===!0,yt=rt.isBatchedMesh===!0,Et=!!A.map,Ht=!!A.matcap,se=!!Y,Ee=!!A.aoMap,ae=!!A.lightMap,Jt=!!A.bumpMap,ue=!!A.normalMap,F=!!A.displacementMap,ee=!!A.emissiveMap,he=!!A.metalnessMap,ce=!!A.roughnessMap,Pt=A.anisotropy>0,N=A.clearcoat>0,E=A.dispersion>0,W=A.iridescence>0,ht=A.sheen>0,vt=A.transmission>0,ft=Pt&&!!A.anisotropyMap,Bt=N&&!!A.clearcoatMap,wt=N&&!!A.clearcoatNormalMap,qt=N&&!!A.clearcoatRoughnessMap,oe=W&&!!A.iridescenceMap,bt=W&&!!A.iridescenceThicknessMap,Ut=ht&&!!A.sheenColorMap,jt=ht&&!!A.sheenRoughnessMap,Zt=!!A.specularMap,Lt=!!A.specularColorMap,ve=!!A.specularIntensityMap,q=vt&&!!A.transmissionMap,Ft=vt&&!!A.thicknessMap,Ct=!!A.gradientMap,Gt=!!A.alphaMap,Tt=A.alphaTest>0,St=!!A.alphaHash,Nt=!!A.extensions;let fe=sa;A.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(fe=o.toneMapping);const qe={shaderID:Mt,shaderType:A.type,shaderName:A.name,vertexShader:ie,fragmentShader:G,defines:A.defines,customVertexShaderID:mt,customFragmentShaderID:P,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:y,batching:yt,batchingColor:yt&&rt._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&rt.instanceColor!==null,instancingMorph:Rt&&rt.morphTexture!==null,outputColorSpace:V===null?o.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:So,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:Ht,envMap:se,envMapMode:se&&Y.mapping,envMapCubeUVHeight:nt,aoMap:Ee,lightMap:ae,bumpMap:Jt,normalMap:ue,displacementMap:F,emissiveMap:ee,normalMapObjectSpace:ue&&A.normalMapType===U1,normalMapTangentSpace:ue&&A.normalMapType===N1,metalnessMap:he,roughnessMap:ce,anisotropy:Pt,anisotropyMap:ft,clearcoat:N,clearcoatMap:Bt,clearcoatNormalMap:wt,clearcoatRoughnessMap:qt,dispersion:E,iridescence:W,iridescenceMap:oe,iridescenceThicknessMap:bt,sheen:ht,sheenColorMap:Ut,sheenRoughnessMap:jt,specularMap:Zt,specularColorMap:Lt,specularIntensityMap:ve,transmission:vt,transmissionMap:q,thicknessMap:Ft,gradientMap:Ct,opaque:A.transparent===!1&&A.blending===mo&&A.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Tt,alphaHash:St,combine:A.combine,mapUv:Et&&C(A.map.channel),aoMapUv:Ee&&C(A.aoMap.channel),lightMapUv:ae&&C(A.lightMap.channel),bumpMapUv:Jt&&C(A.bumpMap.channel),normalMapUv:ue&&C(A.normalMap.channel),displacementMapUv:F&&C(A.displacementMap.channel),emissiveMapUv:ee&&C(A.emissiveMap.channel),metalnessMapUv:he&&C(A.metalnessMap.channel),roughnessMapUv:ce&&C(A.roughnessMap.channel),anisotropyMapUv:ft&&C(A.anisotropyMap.channel),clearcoatMapUv:Bt&&C(A.clearcoatMap.channel),clearcoatNormalMapUv:wt&&C(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&C(A.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&C(A.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&C(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&C(A.sheenColorMap.channel),sheenRoughnessMapUv:jt&&C(A.sheenRoughnessMap.channel),specularMapUv:Zt&&C(A.specularMap.channel),specularColorMapUv:Lt&&C(A.specularColorMap.channel),specularIntensityMapUv:ve&&C(A.specularIntensityMap.channel),transmissionMapUv:q&&C(A.transmissionMap.channel),thicknessMapUv:Ft&&C(A.thicknessMap.channel),alphaMapUv:Gt&&C(A.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(ue||Pt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!ct.attributes.uv&&(Et||Gt),fog:!!dt,useFog:A.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:pt,skinning:rt.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Qt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&X.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&Oe.getTransfer(A.map.colorSpace)===ke,decodeVideoTextureEmissive:ee&&A.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(A.emissiveMap.colorSpace)===ke,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Vi,flipSided:A.side===ei,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Nt&&A.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&A.extensions.multiDraw===!0||yt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return qe.vertexUv1s=p.has(1),qe.vertexUv2s=p.has(2),qe.vertexUv3s=p.has(3),p.clear(),qe}function x(A){const D=[];if(A.shaderID?D.push(A.shaderID):(D.push(A.customVertexShaderID),D.push(A.customFragmentShaderID)),A.defines!==void 0)for(const X in A.defines)D.push(X),D.push(A.defines[X]);return A.isRawShaderMaterial===!1&&(U(D,A),L(D,A),D.push(o.outputColorSpace)),D.push(A.customProgramCacheKey),D.join()}function U(A,D){A.push(D.precision),A.push(D.outputColorSpace),A.push(D.envMapMode),A.push(D.envMapCubeUVHeight),A.push(D.mapUv),A.push(D.alphaMapUv),A.push(D.lightMapUv),A.push(D.aoMapUv),A.push(D.bumpMapUv),A.push(D.normalMapUv),A.push(D.displacementMapUv),A.push(D.emissiveMapUv),A.push(D.metalnessMapUv),A.push(D.roughnessMapUv),A.push(D.anisotropyMapUv),A.push(D.clearcoatMapUv),A.push(D.clearcoatNormalMapUv),A.push(D.clearcoatRoughnessMapUv),A.push(D.iridescenceMapUv),A.push(D.iridescenceThicknessMapUv),A.push(D.sheenColorMapUv),A.push(D.sheenRoughnessMapUv),A.push(D.specularMapUv),A.push(D.specularColorMapUv),A.push(D.specularIntensityMapUv),A.push(D.transmissionMapUv),A.push(D.thicknessMapUv),A.push(D.combine),A.push(D.fogExp2),A.push(D.sizeAttenuation),A.push(D.morphTargetsCount),A.push(D.morphAttributeCount),A.push(D.numDirLights),A.push(D.numPointLights),A.push(D.numSpotLights),A.push(D.numSpotLightMaps),A.push(D.numHemiLights),A.push(D.numRectAreaLights),A.push(D.numDirLightShadows),A.push(D.numPointLightShadows),A.push(D.numSpotLightShadows),A.push(D.numSpotLightShadowsWithMaps),A.push(D.numLightProbes),A.push(D.shadowMapType),A.push(D.toneMapping),A.push(D.numClippingPlanes),A.push(D.numClipIntersection),A.push(D.depthPacking)}function L(A,D){h.disableAll(),D.instancing&&h.enable(0),D.instancingColor&&h.enable(1),D.instancingMorph&&h.enable(2),D.matcap&&h.enable(3),D.envMap&&h.enable(4),D.normalMapObjectSpace&&h.enable(5),D.normalMapTangentSpace&&h.enable(6),D.clearcoat&&h.enable(7),D.iridescence&&h.enable(8),D.alphaTest&&h.enable(9),D.vertexColors&&h.enable(10),D.vertexAlphas&&h.enable(11),D.vertexUv1s&&h.enable(12),D.vertexUv2s&&h.enable(13),D.vertexUv3s&&h.enable(14),D.vertexTangents&&h.enable(15),D.anisotropy&&h.enable(16),D.alphaHash&&h.enable(17),D.batching&&h.enable(18),D.dispersion&&h.enable(19),D.batchingColor&&h.enable(20),D.gradientMap&&h.enable(21),A.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),A.push(h.mask)}function w(A){const D=b[A.type];let X;if(D){const ot=ia[D];X=oT.clone(ot.uniforms)}else X=A.uniforms;return X}function O(A,D){let X=m.get(D);return X!==void 0?++X.usedTimes:(X=new B2(o,D,A,f),v.push(X),m.set(D,X)),X}function B(A){if(--A.usedTimes===0){const D=v.indexOf(A);v[D]=v[v.length-1],v.pop(),m.delete(A.cacheKey),A.destroy()}}function I(A){g.remove(A)}function K(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:w,acquireProgram:O,releaseProgram:B,releaseShaderCache:I,programs:v,dispose:K}}function k2(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function q2(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function Ax(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function Rx(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(m,S,y,b,C,M){let x=o[n];return x===void 0?(x={id:m.id,object:m,geometry:S,material:y,groupOrder:b,renderOrder:m.renderOrder,z:C,group:M},o[n]=x):(x.id=m.id,x.object=m,x.geometry=S,x.material=y,x.groupOrder=b,x.renderOrder=m.renderOrder,x.z=C,x.group=M),n++,x}function h(m,S,y,b,C,M){const x=d(m,S,y,b,C,M);y.transmission>0?s.push(x):y.transparent===!0?u.push(x):a.push(x)}function g(m,S,y,b,C,M){const x=d(m,S,y,b,C,M);y.transmission>0?s.unshift(x):y.transparent===!0?u.unshift(x):a.unshift(x)}function p(m,S){a.length>1&&a.sort(m||q2),s.length>1&&s.sort(S||Ax),u.length>1&&u.sort(S||Ax)}function v(){for(let m=n,S=o.length;m<S;m++){const y=o[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:g,finish:v,sort:p}}function j2(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new Rx,o.set(s,[d])):u>=f.length?(d=new Rx,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function Y2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new We};break;case"SpotLight":a={position:new ut,direction:new ut,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new We,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new We,groundColor:new We};break;case"RectAreaLight":a={color:new We,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function W2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let Z2=0;function K2(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function Q2(o){const n=new Y2,a=W2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new ut);const u=new ut,f=new gn,d=new gn;function h(p){let v=0,m=0,S=0;for(let A=0;A<9;A++)s.probe[A].set(0,0,0);let y=0,b=0,C=0,M=0,x=0,U=0,L=0,w=0,O=0,B=0,I=0;p.sort(K2);for(let A=0,D=p.length;A<D;A++){const X=p[A],ot=X.color,rt=X.intensity,dt=X.distance;let ct=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===xo?ct=X.shadow.map.texture:ct=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)v+=ot.r*rt,m+=ot.g*rt,S+=ot.b*rt;else if(X.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(X.sh.coefficients[j],rt);I++}else if(X.isDirectionalLight){const j=n.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const Y=X.shadow,nt=a.get(X);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,s.directionalShadow[y]=nt,s.directionalShadowMap[y]=ct,s.directionalShadowMatrix[y]=X.shadow.matrix,U++}s.directional[y]=j,y++}else if(X.isSpotLight){const j=n.get(X);j.position.setFromMatrixPosition(X.matrixWorld),j.color.copy(ot).multiplyScalar(rt),j.distance=dt,j.coneCos=Math.cos(X.angle),j.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),j.decay=X.decay,s.spot[C]=j;const Y=X.shadow;if(X.map&&(s.spotLightMap[O]=X.map,O++,Y.updateMatrices(X),X.castShadow&&B++),s.spotLightMatrix[C]=Y.matrix,X.castShadow){const nt=a.get(X);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,s.spotShadow[C]=nt,s.spotShadowMap[C]=ct,w++}C++}else if(X.isRectAreaLight){const j=n.get(X);j.color.copy(ot).multiplyScalar(rt),j.halfWidth.set(X.width*.5,0,0),j.halfHeight.set(0,X.height*.5,0),s.rectArea[M]=j,M++}else if(X.isPointLight){const j=n.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),j.distance=X.distance,j.decay=X.decay,X.castShadow){const Y=X.shadow,nt=a.get(X);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,s.pointShadow[b]=nt,s.pointShadowMap[b]=ct,s.pointShadowMatrix[b]=X.shadow.matrix,L++}s.point[b]=j,b++}else if(X.isHemisphereLight){const j=n.get(X);j.skyColor.copy(X.color).multiplyScalar(rt),j.groundColor.copy(X.groundColor).multiplyScalar(rt),s.hemi[x]=j,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=S;const K=s.hash;(K.directionalLength!==y||K.pointLength!==b||K.spotLength!==C||K.rectAreaLength!==M||K.hemiLength!==x||K.numDirectionalShadows!==U||K.numPointShadows!==L||K.numSpotShadows!==w||K.numSpotMaps!==O||K.numLightProbes!==I)&&(s.directional.length=y,s.spot.length=C,s.rectArea.length=M,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+O-B,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=I,K.directionalLength=y,K.pointLength=b,K.spotLength=C,K.rectAreaLength=M,K.hemiLength=x,K.numDirectionalShadows=U,K.numPointShadows=L,K.numSpotShadows=w,K.numSpotMaps=O,K.numLightProbes=I,s.version=Z2++)}function g(p,v){let m=0,S=0,y=0,b=0,C=0;const M=v.matrixWorldInverse;for(let x=0,U=p.length;x<U;x++){const L=p[x];if(L.isDirectionalLight){const w=s.directional[m];w.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(u),w.direction.transformDirection(M),m++}else if(L.isSpotLight){const w=s.spot[y];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(u),w.direction.transformDirection(M),y++}else if(L.isRectAreaLight){const w=s.rectArea[b];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){const w=s.point[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),S++}else if(L.isHemisphereLight){const w=s.hemi[C];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(M),C++}}}return{setup:h,setupView:g,state:s}}function Cx(o){const n=new Q2(o),a=[],s=[];function u(v){p.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){n.setup(a)}function g(v){n.setupView(a,v)}const p={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:p,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function J2(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new Cx(o),n.set(u,[h])):f>=d.length?(h=new Cx(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tR=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eR=[new ut(1,0,0),new ut(-1,0,0),new ut(0,1,0),new ut(0,-1,0),new ut(0,0,1),new ut(0,0,-1)],nR=[new ut(0,-1,0),new ut(0,-1,0),new ut(0,0,1),new ut(0,0,-1),new ut(0,-1,0),new ut(0,-1,0)],wx=new gn,Tl=new ut,tp=new ut;function iR(o,n,a){let s=new oS;const u=new Ze,f=new Ze,d=new un,h=new xT,g=new ST,p={},v=a.maxTextureSize,m={[Er]:ei,[ei]:Er,[Vi]:Vi},S=new ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:$2,fragmentShader:tR}),y=S.clone();y.defines.HORIZONTAL_PASS=1;const b=new fa;b.setAttribute("position",new la(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new pi(b,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let x=this.type;this.render=function(B,I,K){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;B.type===l1&&(pe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),B.type=wc);const A=o.getRenderTarget(),D=o.getActiveCubeFace(),X=o.getActiveMipmapLevel(),ot=o.state;ot.setBlending(Ua),ot.buffers.depth.getReversed()===!0?ot.buffers.color.setClear(0,0,0,0):ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const rt=x!==this.type;rt&&I.traverse(function(dt){dt.material&&(Array.isArray(dt.material)?dt.material.forEach(ct=>ct.needsUpdate=!0):dt.material.needsUpdate=!0)});for(let dt=0,ct=B.length;dt<ct;dt++){const j=B[dt],Y=j.shadow;if(Y===void 0){pe("WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;u.copy(Y.mapSize);const nt=Y.getFrameExtents();if(u.multiply(nt),f.copy(Y.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/nt.x),u.x=f.x*nt.x,Y.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/nt.y),u.y=f.y*nt.y,Y.mapSize.y=f.y)),Y.map===null||rt===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===bl){if(j.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new oa(u.x,u.y,{format:xo,type:Oa,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),Y.map.texture.name=j.name+".shadowMap",Y.map.depthTexture=new Dl(u.x,u.y,aa),Y.map.depthTexture.name=j.name+".shadowMapDepth",Y.map.depthTexture.format=Pa,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ln,Y.map.depthTexture.magFilter=Ln}else{j.isPointLight?(Y.map=new sS(u.x),Y.map.depthTexture=new _T(u.x,ua)):(Y.map=new oa(u.x,u.y),Y.map.depthTexture=new Dl(u.x,u.y,ua)),Y.map.depthTexture.name=j.name+".shadowMap",Y.map.depthTexture.format=Pa;const xt=o.state.buffers.depth.getReversed();this.type===wc?(Y.map.depthTexture.compareFunction=xt?sm:rm,Y.map.depthTexture.minFilter=Fn,Y.map.depthTexture.magFilter=Fn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ln,Y.map.depthTexture.magFilter=Ln)}Y.camera.updateProjectionMatrix()}const Mt=Y.map.isWebGLCubeRenderTarget?6:1;for(let xt=0;xt<Mt;xt++){if(Y.map.isWebGLCubeRenderTarget)o.setRenderTarget(Y.map,xt),o.clear();else{xt===0&&(o.setRenderTarget(Y.map),o.clear());const At=Y.getViewport(xt);d.set(f.x*At.x,f.y*At.y,f.x*At.z,f.y*At.w),ot.viewport(d)}if(j.isPointLight){const At=Y.camera,Qt=Y.matrix,ie=j.distance||At.far;ie!==At.far&&(At.far=ie,At.updateProjectionMatrix()),Tl.setFromMatrixPosition(j.matrixWorld),At.position.copy(Tl),tp.copy(At.position),tp.add(eR[xt]),At.up.copy(nR[xt]),At.lookAt(tp),At.updateMatrixWorld(),Qt.makeTranslation(-Tl.x,-Tl.y,-Tl.z),wx.multiplyMatrices(At.projectionMatrix,At.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(wx,At.coordinateSystem,At.reversedDepth)}else Y.updateMatrices(j);s=Y.getFrustum(),w(I,K,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===bl&&U(Y,K),Y.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(A,D,X)};function U(B,I){const K=n.update(C);S.defines.VSM_SAMPLES!==B.blurSamples&&(S.defines.VSM_SAMPLES=B.blurSamples,y.defines.VSM_SAMPLES=B.blurSamples,S.needsUpdate=!0,y.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new oa(u.x,u.y,{format:xo,type:Oa})),S.uniforms.shadow_pass.value=B.map.depthTexture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(I,null,K,S,C,null),y.uniforms.shadow_pass.value=B.mapPass.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(I,null,K,y,C,null)}function L(B,I,K,A){let D=null;const X=K.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(X!==void 0)D=X;else if(D=K.isPointLight===!0?g:h,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const ot=D.uuid,rt=I.uuid;let dt=p[ot];dt===void 0&&(dt={},p[ot]=dt);let ct=dt[rt];ct===void 0&&(ct=D.clone(),dt[rt]=ct,I.addEventListener("dispose",O)),D=ct}if(D.visible=I.visible,D.wireframe=I.wireframe,A===bl?D.side=I.shadowSide!==null?I.shadowSide:I.side:D.side=I.shadowSide!==null?I.shadowSide:m[I.side],D.alphaMap=I.alphaMap,D.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,D.map=I.map,D.clipShadows=I.clipShadows,D.clippingPlanes=I.clippingPlanes,D.clipIntersection=I.clipIntersection,D.displacementMap=I.displacementMap,D.displacementScale=I.displacementScale,D.displacementBias=I.displacementBias,D.wireframeLinewidth=I.wireframeLinewidth,D.linewidth=I.linewidth,K.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const ot=o.properties.get(D);ot.light=K}return D}function w(B,I,K,A,D){if(B.visible===!1)return;if(B.layers.test(I.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&D===bl)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,B.matrixWorld);const rt=n.update(B),dt=B.material;if(Array.isArray(dt)){const ct=rt.groups;for(let j=0,Y=ct.length;j<Y;j++){const nt=ct[j],Mt=dt[nt.materialIndex];if(Mt&&Mt.visible){const xt=L(B,Mt,A,D);B.onBeforeShadow(o,B,I,K,rt,xt,nt),o.renderBufferDirect(K,null,rt,xt,B,nt),B.onAfterShadow(o,B,I,K,rt,xt,nt)}}}else if(dt.visible){const ct=L(B,dt,A,D);B.onBeforeShadow(o,B,I,K,rt,ct,null),o.renderBufferDirect(K,null,rt,ct,B,null),B.onAfterShadow(o,B,I,K,rt,ct,null)}}const ot=B.children;for(let rt=0,dt=ot.length;rt<dt;rt++)w(ot[rt],I,K,A,D)}function O(B){B.target.removeEventListener("dispose",O);for(const K in p){const A=p[K],D=B.target.uuid;D in A&&(A[D].dispose(),delete A[D])}}}const aR={[rp]:sp,[op]:cp,[lp]:fp,[_o]:up,[sp]:rp,[cp]:op,[fp]:lp,[up]:_o};function rR(o,n){function a(){let q=!1;const Ft=new un;let Ct=null;const Gt=new un(0,0,0,0);return{setMask:function(Tt){Ct!==Tt&&!q&&(o.colorMask(Tt,Tt,Tt,Tt),Ct=Tt)},setLocked:function(Tt){q=Tt},setClear:function(Tt,St,Nt,fe,qe){qe===!0&&(Tt*=fe,St*=fe,Nt*=fe),Ft.set(Tt,St,Nt,fe),Gt.equals(Ft)===!1&&(o.clearColor(Tt,St,Nt,fe),Gt.copy(Ft))},reset:function(){q=!1,Ct=null,Gt.set(-1,0,0,0)}}}function s(){let q=!1,Ft=!1,Ct=null,Gt=null,Tt=null;return{setReversed:function(St){if(Ft!==St){const Nt=n.get("EXT_clip_control");St?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Ft=St;const fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return Ft},setTest:function(St){St?V(o.DEPTH_TEST):pt(o.DEPTH_TEST)},setMask:function(St){Ct!==St&&!q&&(o.depthMask(St),Ct=St)},setFunc:function(St){if(Ft&&(St=aR[St]),Gt!==St){switch(St){case rp:o.depthFunc(o.NEVER);break;case sp:o.depthFunc(o.ALWAYS);break;case op:o.depthFunc(o.LESS);break;case _o:o.depthFunc(o.LEQUAL);break;case lp:o.depthFunc(o.EQUAL);break;case up:o.depthFunc(o.GEQUAL);break;case cp:o.depthFunc(o.GREATER);break;case fp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Gt=St}},setLocked:function(St){q=St},setClear:function(St){Tt!==St&&(Ft&&(St=1-St),o.clearDepth(St),Tt=St)},reset:function(){q=!1,Ct=null,Gt=null,Tt=null,Ft=!1}}}function u(){let q=!1,Ft=null,Ct=null,Gt=null,Tt=null,St=null,Nt=null,fe=null,qe=null;return{setTest:function(we){q||(we?V(o.STENCIL_TEST):pt(o.STENCIL_TEST))},setMask:function(we){Ft!==we&&!q&&(o.stencilMask(we),Ft=we)},setFunc:function(we,tn,Sn){(Ct!==we||Gt!==tn||Tt!==Sn)&&(o.stencilFunc(we,tn,Sn),Ct=we,Gt=tn,Tt=Sn)},setOp:function(we,tn,Sn){(St!==we||Nt!==tn||fe!==Sn)&&(o.stencilOp(we,tn,Sn),St=we,Nt=tn,fe=Sn)},setLocked:function(we){q=we},setClear:function(we){qe!==we&&(o.clearStencil(we),qe=we)},reset:function(){q=!1,Ft=null,Ct=null,Gt=null,Tt=null,St=null,Nt=null,fe=null,qe=null}}}const f=new a,d=new s,h=new u,g=new WeakMap,p=new WeakMap;let v={},m={},S=new WeakMap,y=[],b=null,C=!1,M=null,x=null,U=null,L=null,w=null,O=null,B=null,I=new We(0,0,0),K=0,A=!1,D=null,X=null,ot=null,rt=null,dt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Y=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(nt)[1]),j=Y>=1):nt.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),j=Y>=2);let Mt=null,xt={};const At=o.getParameter(o.SCISSOR_BOX),Qt=o.getParameter(o.VIEWPORT),ie=new un().fromArray(At),G=new un().fromArray(Qt);function mt(q,Ft,Ct,Gt){const Tt=new Uint8Array(4),St=o.createTexture();o.bindTexture(q,St),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Nt=0;Nt<Ct;Nt++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Ft,0,o.RGBA,1,1,Gt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(Ft+Nt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return St}const P={};P[o.TEXTURE_2D]=mt(o.TEXTURE_2D,o.TEXTURE_2D,1),P[o.TEXTURE_CUBE_MAP]=mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[o.TEXTURE_2D_ARRAY]=mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),P[o.TEXTURE_3D]=mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),V(o.DEPTH_TEST),d.setFunc(_o),Jt(!1),ue(Pv),V(o.CULL_FACE),Ee(Ua);function V(q){v[q]!==!0&&(o.enable(q),v[q]=!0)}function pt(q){v[q]!==!1&&(o.disable(q),v[q]=!1)}function Rt(q,Ft){return m[q]!==Ft?(o.bindFramebuffer(q,Ft),m[q]=Ft,q===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ft),q===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ft),!0):!1}function yt(q,Ft){let Ct=y,Gt=!1;if(q){Ct=S.get(Ft),Ct===void 0&&(Ct=[],S.set(Ft,Ct));const Tt=q.textures;if(Ct.length!==Tt.length||Ct[0]!==o.COLOR_ATTACHMENT0){for(let St=0,Nt=Tt.length;St<Nt;St++)Ct[St]=o.COLOR_ATTACHMENT0+St;Ct.length=Tt.length,Gt=!0}}else Ct[0]!==o.BACK&&(Ct[0]=o.BACK,Gt=!0);Gt&&o.drawBuffers(Ct)}function Et(q){return b!==q?(o.useProgram(q),b=q,!0):!1}const Ht={[as]:o.FUNC_ADD,[c1]:o.FUNC_SUBTRACT,[f1]:o.FUNC_REVERSE_SUBTRACT};Ht[d1]=o.MIN,Ht[h1]=o.MAX;const se={[p1]:o.ZERO,[m1]:o.ONE,[g1]:o.SRC_COLOR,[ip]:o.SRC_ALPHA,[y1]:o.SRC_ALPHA_SATURATE,[S1]:o.DST_COLOR,[v1]:o.DST_ALPHA,[_1]:o.ONE_MINUS_SRC_COLOR,[ap]:o.ONE_MINUS_SRC_ALPHA,[M1]:o.ONE_MINUS_DST_COLOR,[x1]:o.ONE_MINUS_DST_ALPHA,[E1]:o.CONSTANT_COLOR,[T1]:o.ONE_MINUS_CONSTANT_COLOR,[b1]:o.CONSTANT_ALPHA,[A1]:o.ONE_MINUS_CONSTANT_ALPHA};function Ee(q,Ft,Ct,Gt,Tt,St,Nt,fe,qe,we){if(q===Ua){C===!0&&(pt(o.BLEND),C=!1);return}if(C===!1&&(V(o.BLEND),C=!0),q!==u1){if(q!==M||we!==A){if((x!==as||w!==as)&&(o.blendEquation(o.FUNC_ADD),x=as,w=as),we)switch(q){case mo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case zv:o.blendFunc(o.ONE,o.ONE);break;case Iv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Fv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ze("WebGLState: Invalid blending: ",q);break}else switch(q){case mo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case zv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Iv:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fv:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",q);break}U=null,L=null,O=null,B=null,I.set(0,0,0),K=0,M=q,A=we}return}Tt=Tt||Ft,St=St||Ct,Nt=Nt||Gt,(Ft!==x||Tt!==w)&&(o.blendEquationSeparate(Ht[Ft],Ht[Tt]),x=Ft,w=Tt),(Ct!==U||Gt!==L||St!==O||Nt!==B)&&(o.blendFuncSeparate(se[Ct],se[Gt],se[St],se[Nt]),U=Ct,L=Gt,O=St,B=Nt),(fe.equals(I)===!1||qe!==K)&&(o.blendColor(fe.r,fe.g,fe.b,qe),I.copy(fe),K=qe),M=q,A=!1}function ae(q,Ft){q.side===Vi?pt(o.CULL_FACE):V(o.CULL_FACE);let Ct=q.side===ei;Ft&&(Ct=!Ct),Jt(Ct),q.blending===mo&&q.transparent===!1?Ee(Ua):Ee(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),f.setMask(q.colorWrite);const Gt=q.stencilWrite;h.setTest(Gt),Gt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ee(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?V(o.SAMPLE_ALPHA_TO_COVERAGE):pt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(q){D!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),D=q)}function ue(q){q!==s1?(V(o.CULL_FACE),q!==X&&(q===Pv?o.cullFace(o.BACK):q===o1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):pt(o.CULL_FACE),X=q}function F(q){q!==ot&&(j&&o.lineWidth(q),ot=q)}function ee(q,Ft,Ct){q?(V(o.POLYGON_OFFSET_FILL),(rt!==Ft||dt!==Ct)&&(o.polygonOffset(Ft,Ct),rt=Ft,dt=Ct)):pt(o.POLYGON_OFFSET_FILL)}function he(q){q?V(o.SCISSOR_TEST):pt(o.SCISSOR_TEST)}function ce(q){q===void 0&&(q=o.TEXTURE0+ct-1),Mt!==q&&(o.activeTexture(q),Mt=q)}function Pt(q,Ft,Ct){Ct===void 0&&(Mt===null?Ct=o.TEXTURE0+ct-1:Ct=Mt);let Gt=xt[Ct];Gt===void 0&&(Gt={type:void 0,texture:void 0},xt[Ct]=Gt),(Gt.type!==q||Gt.texture!==Ft)&&(Mt!==Ct&&(o.activeTexture(Ct),Mt=Ct),o.bindTexture(q,Ft||P[q]),Gt.type=q,Gt.texture=Ft)}function N(){const q=xt[Mt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function W(){try{o.compressedTexImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function ht(){try{o.texSubImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function vt(){try{o.texSubImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function Bt(){try{o.compressedTexSubImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function wt(){try{o.texStorage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function qt(){try{o.texStorage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function oe(){try{o.texImage2D(...arguments)}catch(q){ze("WebGLState:",q)}}function bt(){try{o.texImage3D(...arguments)}catch(q){ze("WebGLState:",q)}}function Ut(q){ie.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),ie.copy(q))}function jt(q){G.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function Zt(q,Ft){let Ct=p.get(Ft);Ct===void 0&&(Ct=new WeakMap,p.set(Ft,Ct));let Gt=Ct.get(q);Gt===void 0&&(Gt=o.getUniformBlockIndex(Ft,q.name),Ct.set(q,Gt))}function Lt(q,Ft){const Gt=p.get(Ft).get(q);g.get(Ft)!==Gt&&(o.uniformBlockBinding(Ft,Gt,q.__bindingPointIndex),g.set(Ft,Gt))}function ve(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,xt={},m={},S=new WeakMap,y=[],b=null,C=!1,M=null,x=null,U=null,L=null,w=null,O=null,B=null,I=new We(0,0,0),K=0,A=!1,D=null,X=null,ot=null,rt=null,dt=null,ie.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:V,disable:pt,bindFramebuffer:Rt,drawBuffers:yt,useProgram:Et,setBlending:Ee,setMaterial:ae,setFlipSided:Jt,setCullFace:ue,setLineWidth:F,setPolygonOffset:ee,setScissorTest:he,activeTexture:ce,bindTexture:Pt,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:oe,texImage3D:bt,updateUBOMapping:Zt,uniformBlockBinding:Lt,texStorage2D:wt,texStorage3D:qt,texSubImage2D:ht,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Bt,scissor:Ut,viewport:jt,reset:ve}}function sR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ze,v=new WeakMap;let m;const S=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,E){return y?new OffscreenCanvas(N,E):Hc("canvas")}function C(N,E,W){let ht=1;const vt=Pt(N);if((vt.width>W||vt.height>W)&&(ht=W/Math.max(vt.width,vt.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ft=Math.floor(ht*vt.width),Bt=Math.floor(ht*vt.height);m===void 0&&(m=b(ft,Bt));const wt=E?b(ft,Bt):m;return wt.width=ft,wt.height=Bt,wt.getContext("2d").drawImage(N,0,0,ft,Bt),pe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ft+"x"+Bt+")."),wt}else return"data"in N&&pe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),N;return N}function M(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,E,W,ht,vt=!1){if(N!==null){if(o[N]!==void 0)return o[N];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft=E;if(E===o.RED&&(W===o.FLOAT&&(ft=o.R32F),W===o.HALF_FLOAT&&(ft=o.R16F),W===o.UNSIGNED_BYTE&&(ft=o.R8)),E===o.RED_INTEGER&&(W===o.UNSIGNED_BYTE&&(ft=o.R8UI),W===o.UNSIGNED_SHORT&&(ft=o.R16UI),W===o.UNSIGNED_INT&&(ft=o.R32UI),W===o.BYTE&&(ft=o.R8I),W===o.SHORT&&(ft=o.R16I),W===o.INT&&(ft=o.R32I)),E===o.RG&&(W===o.FLOAT&&(ft=o.RG32F),W===o.HALF_FLOAT&&(ft=o.RG16F),W===o.UNSIGNED_BYTE&&(ft=o.RG8)),E===o.RG_INTEGER&&(W===o.UNSIGNED_BYTE&&(ft=o.RG8UI),W===o.UNSIGNED_SHORT&&(ft=o.RG16UI),W===o.UNSIGNED_INT&&(ft=o.RG32UI),W===o.BYTE&&(ft=o.RG8I),W===o.SHORT&&(ft=o.RG16I),W===o.INT&&(ft=o.RG32I)),E===o.RGB_INTEGER&&(W===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),W===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),W===o.UNSIGNED_INT&&(ft=o.RGB32UI),W===o.BYTE&&(ft=o.RGB8I),W===o.SHORT&&(ft=o.RGB16I),W===o.INT&&(ft=o.RGB32I)),E===o.RGBA_INTEGER&&(W===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),W===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),W===o.UNSIGNED_INT&&(ft=o.RGBA32UI),W===o.BYTE&&(ft=o.RGBA8I),W===o.SHORT&&(ft=o.RGBA16I),W===o.INT&&(ft=o.RGBA32I)),E===o.RGB&&(W===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),W===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),E===o.RGBA){const Bt=vt?Fc:Oe.getTransfer(ht);W===o.FLOAT&&(ft=o.RGBA32F),W===o.HALF_FLOAT&&(ft=o.RGBA16F),W===o.UNSIGNED_BYTE&&(ft=Bt===ke?o.SRGB8_ALPHA8:o.RGBA8),W===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),W===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ft}function w(N,E){let W;return N?E===null||E===ua||E===Cl?W=o.DEPTH24_STENCIL8:E===aa?W=o.DEPTH32F_STENCIL8:E===Rl&&(W=o.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ua||E===Cl?W=o.DEPTH_COMPONENT24:E===aa?W=o.DEPTH_COMPONENT32F:E===Rl&&(W=o.DEPTH_COMPONENT16),W}function O(N,E){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ln&&N.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function B(N){const E=N.target;E.removeEventListener("dispose",B),K(E),E.isVideoTexture&&v.delete(E)}function I(N){const E=N.target;E.removeEventListener("dispose",I),D(E)}function K(N){const E=s.get(N);if(E.__webglInit===void 0)return;const W=N.source,ht=S.get(W);if(ht){const vt=ht[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&A(N),Object.keys(ht).length===0&&S.delete(W)}s.remove(N)}function A(N){const E=s.get(N);o.deleteTexture(E.__webglTexture);const W=N.source,ht=S.get(W);delete ht[E.__cacheKey],d.memory.textures--}function D(N){const E=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let vt=0;vt<E.__webglFramebuffer[ht].length;vt++)o.deleteFramebuffer(E.__webglFramebuffer[ht][vt]);else o.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)o.deleteFramebuffer(E.__webglFramebuffer[ht]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=N.textures;for(let ht=0,vt=W.length;ht<vt;ht++){const ft=s.get(W[ht]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),d.memory.textures--),s.remove(W[ht])}s.remove(N)}let X=0;function ot(){X=0}function rt(){const N=X;return N>=u.maxTextures&&pe("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),X+=1,N}function dt(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function ct(N,E){const W=s.get(N);if(N.isVideoTexture&&he(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){const ht=N.image;if(ht===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{P(W,N,E);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,W.__webglTexture,o.TEXTURE0+E)}function j(N,E){const W=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){P(W,N,E);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D_ARRAY,W.__webglTexture,o.TEXTURE0+E)}function Y(N,E){const W=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){P(W,N,E);return}a.bindTexture(o.TEXTURE_3D,W.__webglTexture,o.TEXTURE0+E)}function nt(N,E){const W=s.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&W.__version!==N.version){V(W,N,E);return}a.bindTexture(o.TEXTURE_CUBE_MAP,W.__webglTexture,o.TEXTURE0+E)}const Mt={[pp]:o.REPEAT,[Na]:o.CLAMP_TO_EDGE,[mp]:o.MIRRORED_REPEAT},xt={[Ln]:o.NEAREST,[w1]:o.NEAREST_MIPMAP_NEAREST,[lc]:o.NEAREST_MIPMAP_LINEAR,[Fn]:o.LINEAR,[Th]:o.LINEAR_MIPMAP_NEAREST,[ss]:o.LINEAR_MIPMAP_LINEAR},At={[L1]:o.NEVER,[F1]:o.ALWAYS,[O1]:o.LESS,[rm]:o.LEQUAL,[P1]:o.EQUAL,[sm]:o.GEQUAL,[z1]:o.GREATER,[I1]:o.NOTEQUAL};function Qt(N,E){if(E.type===aa&&n.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===Th||E.magFilter===lc||E.magFilter===ss||E.minFilter===Fn||E.minFilter===Th||E.minFilter===lc||E.minFilter===ss)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,Mt[E.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,Mt[E.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,Mt[E.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,xt[E.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,xt[E.minFilter]),E.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,At[E.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ln||E.minFilter!==lc&&E.minFilter!==ss||E.type===aa&&n.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const W=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function ie(N,E){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",B));const ht=E.source;let vt=S.get(ht);vt===void 0&&(vt={},S.set(ht,vt));const ft=dt(E);if(ft!==N.__cacheKey){vt[ft]===void 0&&(vt[ft]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,W=!0),vt[ft].usedTimes++;const Bt=vt[N.__cacheKey];Bt!==void 0&&(vt[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&A(E)),N.__cacheKey=ft,N.__webglTexture=vt[ft].texture}return W}function G(N,E,W){return Math.floor(Math.floor(N/W)/E)}function mt(N,E,W,ht){const ft=N.updateRanges;if(ft.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,W,ht,E.data);else{ft.sort((bt,Ut)=>bt.start-Ut.start);let Bt=0;for(let bt=1;bt<ft.length;bt++){const Ut=ft[Bt],jt=ft[bt],Zt=Ut.start+Ut.count,Lt=G(jt.start,E.width,4),ve=G(Ut.start,E.width,4);jt.start<=Zt+1&&Lt===ve&&G(jt.start+jt.count-1,E.width,4)===Lt?Ut.count=Math.max(Ut.count,jt.start+jt.count-Ut.start):(++Bt,ft[Bt]=jt)}ft.length=Bt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),qt=o.getParameter(o.UNPACK_SKIP_PIXELS),oe=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let bt=0,Ut=ft.length;bt<Ut;bt++){const jt=ft[bt],Zt=Math.floor(jt.start/4),Lt=Math.ceil(jt.count/4),ve=Zt%E.width,q=Math.floor(Zt/E.width),Ft=Lt,Ct=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ve),o.pixelStorei(o.UNPACK_SKIP_ROWS,q),a.texSubImage2D(o.TEXTURE_2D,0,ve,q,Ft,Ct,W,ht,E.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,oe)}}function P(N,E,W){let ht=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=o.TEXTURE_3D);const vt=ie(N,E),ft=E.source;a.bindTexture(ht,N.__webglTexture,o.TEXTURE0+W);const Bt=s.get(ft);if(ft.version!==Bt.__version||vt===!0){a.activeTexture(o.TEXTURE0+W);const wt=Oe.getPrimaries(Oe.workingColorSpace),qt=E.colorSpace===Mr?null:Oe.getPrimaries(E.colorSpace),oe=E.colorSpace===Mr||wt===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let bt=C(E.image,!1,u.maxTextureSize);bt=ce(E,bt);const Ut=f.convert(E.format,E.colorSpace),jt=f.convert(E.type);let Zt=L(E.internalFormat,Ut,jt,E.colorSpace,E.isVideoTexture);Qt(ht,E);let Lt;const ve=E.mipmaps,q=E.isVideoTexture!==!0,Ft=Bt.__version===void 0||vt===!0,Ct=ft.dataReady,Gt=O(E,bt);if(E.isDepthTexture)Zt=w(E.format===os,E.type),Ft&&(q?a.texStorage2D(o.TEXTURE_2D,1,Zt,bt.width,bt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Ut,jt,null));else if(E.isDataTexture)if(ve.length>0){q&&Ft&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,ve[0].width,ve[0].height);for(let Tt=0,St=ve.length;Tt<St;Tt++)Lt=ve[Tt],q?Ct&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Lt.width,Lt.height,Ut,jt,Lt.data):a.texImage2D(o.TEXTURE_2D,Tt,Zt,Lt.width,Lt.height,0,Ut,jt,Lt.data);E.generateMipmaps=!1}else q?(Ft&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,bt.width,bt.height),Ct&&mt(E,bt,Ut,jt)):a.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Ut,jt,bt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){q&&Ft&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,ve[0].width,ve[0].height,bt.depth);for(let Tt=0,St=ve.length;Tt<St;Tt++)if(Lt=ve[Tt],E.format!==ki)if(Ut!==null)if(q){if(Ct)if(E.layerUpdates.size>0){const Nt=sx(Lt.width,Lt.height,E.format,E.type);for(const fe of E.layerUpdates){const qe=Lt.data.subarray(fe*Nt/Lt.data.BYTES_PER_ELEMENT,(fe+1)*Nt/Lt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,fe,Lt.width,Lt.height,1,Ut,qe)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Lt.width,Lt.height,bt.depth,Ut,Lt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,Zt,Lt.width,Lt.height,bt.depth,0,Lt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ct&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Lt.width,Lt.height,bt.depth,Ut,jt,Lt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Tt,Zt,Lt.width,Lt.height,bt.depth,0,Ut,jt,Lt.data)}else{q&&Ft&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,ve[0].width,ve[0].height);for(let Tt=0,St=ve.length;Tt<St;Tt++)Lt=ve[Tt],E.format!==ki?Ut!==null?q?Ct&&a.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Lt.width,Lt.height,Ut,Lt.data):a.compressedTexImage2D(o.TEXTURE_2D,Tt,Zt,Lt.width,Lt.height,0,Lt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ct&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Lt.width,Lt.height,Ut,jt,Lt.data):a.texImage2D(o.TEXTURE_2D,Tt,Zt,Lt.width,Lt.height,0,Ut,jt,Lt.data)}else if(E.isDataArrayTexture)if(q){if(Ft&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,bt.width,bt.height,bt.depth),Ct)if(E.layerUpdates.size>0){const Tt=sx(bt.width,bt.height,E.format,E.type);for(const St of E.layerUpdates){const Nt=bt.data.subarray(St*Tt/bt.data.BYTES_PER_ELEMENT,(St+1)*Tt/bt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,bt.width,bt.height,1,Ut,jt,Nt)}E.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Ut,jt,bt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,Ut,jt,bt.data);else if(E.isData3DTexture)q?(Ft&&a.texStorage3D(o.TEXTURE_3D,Gt,Zt,bt.width,bt.height,bt.depth),Ct&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Ut,jt,bt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,Ut,jt,bt.data);else if(E.isFramebufferTexture){if(Ft)if(q)a.texStorage2D(o.TEXTURE_2D,Gt,Zt,bt.width,bt.height);else{let Tt=bt.width,St=bt.height;for(let Nt=0;Nt<Gt;Nt++)a.texImage2D(o.TEXTURE_2D,Nt,Zt,Tt,St,0,Ut,jt,null),Tt>>=1,St>>=1}}else if(ve.length>0){if(q&&Ft){const Tt=Pt(ve[0]);a.texStorage2D(o.TEXTURE_2D,Gt,Zt,Tt.width,Tt.height)}for(let Tt=0,St=ve.length;Tt<St;Tt++)Lt=ve[Tt],q?Ct&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Ut,jt,Lt):a.texImage2D(o.TEXTURE_2D,Tt,Zt,Ut,jt,Lt);E.generateMipmaps=!1}else if(q){if(Ft){const Tt=Pt(bt);a.texStorage2D(o.TEXTURE_2D,Gt,Zt,Tt.width,Tt.height)}Ct&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ut,jt,bt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,Ut,jt,bt);M(E)&&x(ht),Bt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function V(N,E,W){if(E.image.length!==6)return;const ht=ie(N,E),vt=E.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+W);const ft=s.get(vt);if(vt.version!==ft.__version||ht===!0){a.activeTexture(o.TEXTURE0+W);const Bt=Oe.getPrimaries(Oe.workingColorSpace),wt=E.colorSpace===Mr?null:Oe.getPrimaries(E.colorSpace),qt=E.colorSpace===Mr||Bt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,bt=E.image[0]&&E.image[0].isDataTexture,Ut=[];for(let St=0;St<6;St++)!oe&&!bt?Ut[St]=C(E.image[St],!0,u.maxCubemapSize):Ut[St]=bt?E.image[St].image:E.image[St],Ut[St]=ce(E,Ut[St]);const jt=Ut[0],Zt=f.convert(E.format,E.colorSpace),Lt=f.convert(E.type),ve=L(E.internalFormat,Zt,Lt,E.colorSpace),q=E.isVideoTexture!==!0,Ft=ft.__version===void 0||ht===!0,Ct=vt.dataReady;let Gt=O(E,jt);Qt(o.TEXTURE_CUBE_MAP,E);let Tt;if(oe){q&&Ft&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ve,jt.width,jt.height);for(let St=0;St<6;St++){Tt=Ut[St].mipmaps;for(let Nt=0;Nt<Tt.length;Nt++){const fe=Tt[Nt];E.format!==ki?Zt!==null?q?Ct&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt,0,0,fe.width,fe.height,Zt,fe.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt,ve,fe.width,fe.height,0,fe.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt,0,0,fe.width,fe.height,Zt,Lt,fe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt,ve,fe.width,fe.height,0,Zt,Lt,fe.data)}}}else{if(Tt=E.mipmaps,q&&Ft){Tt.length>0&&Gt++;const St=Pt(Ut[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ve,St.width,St.height)}for(let St=0;St<6;St++)if(bt){q?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ut[St].width,Ut[St].height,Zt,Lt,Ut[St].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ve,Ut[St].width,Ut[St].height,0,Zt,Lt,Ut[St].data);for(let Nt=0;Nt<Tt.length;Nt++){const qe=Tt[Nt].image[St].image;q?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt+1,0,0,qe.width,qe.height,Zt,Lt,qe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt+1,ve,qe.width,qe.height,0,Zt,Lt,qe.data)}}else{q?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Zt,Lt,Ut[St]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ve,Zt,Lt,Ut[St]);for(let Nt=0;Nt<Tt.length;Nt++){const fe=Tt[Nt];q?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt+1,0,0,Zt,Lt,fe.image[St]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt+1,ve,Zt,Lt,fe.image[St])}}}M(E)&&x(o.TEXTURE_CUBE_MAP),ft.__version=vt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function pt(N,E,W,ht,vt,ft){const Bt=f.convert(W.format,W.colorSpace),wt=f.convert(W.type),qt=L(W.internalFormat,Bt,wt,W.colorSpace),oe=s.get(E),bt=s.get(W);if(bt.__renderTarget=E,!oe.__hasExternalTextures){const Ut=Math.max(1,E.width>>ft),jt=Math.max(1,E.height>>ft);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,ft,qt,Ut,jt,E.depth,0,Bt,wt,null):a.texImage2D(vt,ft,qt,Ut,jt,0,Bt,wt,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),ee(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,vt,bt.__webglTexture,0,F(E)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,vt,bt.__webglTexture,ft),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Rt(N,E,W){if(o.bindRenderbuffer(o.RENDERBUFFER,N),E.depthBuffer){const ht=E.depthTexture,vt=ht&&ht.isDepthTexture?ht.type:null,ft=w(E.stencilBuffer,vt),Bt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ee(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,F(E),ft,E.width,E.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,F(E),ft,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ft,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,N)}else{const ht=E.textures;for(let vt=0;vt<ht.length;vt++){const ft=ht[vt],Bt=f.convert(ft.format,ft.colorSpace),wt=f.convert(ft.type),qt=L(ft.internalFormat,Bt,wt,ft.colorSpace);ee(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,F(E),qt,E.width,E.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,F(E),qt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,qt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function yt(N,E,W){const ht=E.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(E.depthTexture);if(vt.__renderTarget=E,(!vt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ht){if(vt.__webglInit===void 0&&(vt.__webglInit=!0,E.depthTexture.addEventListener("dispose",B)),vt.__webglTexture===void 0){vt.__webglTexture=o.createTexture(),a.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),Qt(o.TEXTURE_CUBE_MAP,E.depthTexture);const oe=f.convert(E.depthTexture.format),bt=f.convert(E.depthTexture.type);let Ut;E.depthTexture.format===Pa?Ut=o.DEPTH_COMPONENT24:E.depthTexture.format===os&&(Ut=o.DEPTH24_STENCIL8);for(let jt=0;jt<6;jt++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Ut,E.width,E.height,0,oe,bt,null)}}else ct(E.depthTexture,0);const ft=vt.__webglTexture,Bt=F(E),wt=ht?o.TEXTURE_CUBE_MAP_POSITIVE_X+W:o.TEXTURE_2D,qt=E.depthTexture.format===os?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pa)ee(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,qt,wt,ft,0,Bt):o.framebufferTexture2D(o.FRAMEBUFFER,qt,wt,ft,0);else if(E.depthTexture.format===os)ee(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,qt,wt,ft,0,Bt):o.framebufferTexture2D(o.FRAMEBUFFER,qt,wt,ft,0);else throw new Error("Unknown depthTexture format")}function Et(N){const E=s.get(N),W=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const ht=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){const vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",vt)};ht.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=ht}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)yt(E.__webglFramebuffer[ht],N,ht);else{const ht=N.texture.mipmaps;ht&&ht.length>0?yt(E.__webglFramebuffer[0],N,0):yt(E.__webglFramebuffer,N,0)}else if(W){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=o.createRenderbuffer(),Rt(E.__webglDepthbuffer[ht],N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ft)}}else{const ht=N.texture.mipmaps;if(ht&&ht.length>0?a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Rt(E.__webglDepthbuffer,N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ft)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(N,E,W){const ht=s.get(N);E!==void 0&&pt(ht.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),W!==void 0&&Et(N)}function se(N){const E=N.texture,W=s.get(N),ht=s.get(E);N.addEventListener("dispose",I);const vt=N.textures,ft=N.isWebGLCubeRenderTarget===!0,Bt=vt.length>1;if(Bt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=E.version,d.memory.textures++),ft){W.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[wt]=[];for(let qt=0;qt<E.mipmaps.length;qt++)W.__webglFramebuffer[wt][qt]=o.createFramebuffer()}else W.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let wt=0;wt<E.mipmaps.length;wt++)W.__webglFramebuffer[wt]=o.createFramebuffer()}else W.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let wt=0,qt=vt.length;wt<qt;wt++){const oe=s.get(vt[wt]);oe.__webglTexture===void 0&&(oe.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&ee(N)===!1){W.__webglMultisampledFramebuffer=o.createFramebuffer(),W.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){const qt=vt[wt];W.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,W.__webglColorRenderbuffer[wt]);const oe=f.convert(qt.format,qt.colorSpace),bt=f.convert(qt.type),Ut=L(qt.internalFormat,oe,bt,qt.colorSpace,N.isXRRenderTarget===!0),jt=F(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,jt,Ut,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,W.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=o.createRenderbuffer(),Rt(W.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){a.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),Qt(o.TEXTURE_CUBE_MAP,E);for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)pt(W.__webglFramebuffer[wt][qt],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt);else pt(W.__webglFramebuffer[wt],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);M(E)&&x(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Bt){for(let wt=0,qt=vt.length;wt<qt;wt++){const oe=vt[wt],bt=s.get(oe);let Ut=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ut,bt.__webglTexture),Qt(Ut,oe),pt(W.__webglFramebuffer,N,oe,o.COLOR_ATTACHMENT0+wt,Ut,0),M(oe)&&x(Ut)}a.unbindTexture()}else{let wt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(wt,ht.__webglTexture),Qt(wt,E),E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)pt(W.__webglFramebuffer[qt],N,E,o.COLOR_ATTACHMENT0,wt,qt);else pt(W.__webglFramebuffer,N,E,o.COLOR_ATTACHMENT0,wt,0);M(E)&&x(wt),a.unbindTexture()}N.depthBuffer&&Et(N)}function Ee(N){const E=N.textures;for(let W=0,ht=E.length;W<ht;W++){const vt=E[W];if(M(vt)){const ft=U(N),Bt=s.get(vt).__webglTexture;a.bindTexture(ft,Bt),x(ft),a.unbindTexture()}}}const ae=[],Jt=[];function ue(N){if(N.samples>0){if(ee(N)===!1){const E=N.textures,W=N.width,ht=N.height;let vt=o.COLOR_BUFFER_BIT;const ft=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=s.get(N),wt=E.length>1;if(wt)for(let oe=0;oe<E.length;oe++)a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const qt=N.texture.mipmaps;qt&&qt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[oe]);const bt=s.get(E[oe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,W,ht,0,0,W,ht,vt,o.NEAREST),g===!0&&(ae.length=0,Jt.length=0,ae.push(o.COLOR_ATTACHMENT0+oe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ae.push(ft),Jt.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Jt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let oe=0;oe<E.length;oe++){a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[oe]);const bt=s.get(E[oe]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.TEXTURE_2D,bt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&g){const E=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function F(N){return Math.min(u.maxSamples,N.samples)}function ee(N){const E=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function he(N){const E=d.render.frame;v.get(N)!==E&&(v.set(N,E),N.update())}function ce(N,E){const W=N.colorSpace,ht=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==So&&W!==Mr&&(Oe.getTransfer(W)===ke?(ht!==ki||vt!==wi)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",W)),E}function Pt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(p.width=N.naturalWidth||N.width,p.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(p.width=N.displayWidth,p.height=N.displayHeight):(p.width=N.width,p.height=N.height),p}this.allocateTextureUnit=rt,this.resetTextureUnits=ot,this.setTexture2D=ct,this.setTexture2DArray=j,this.setTexture3D=Y,this.setTextureCube=nt,this.rebindTextures=Ht,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ee,this.isReversedDepthBuffer=function(){return a.buffers.depth.getReversed()}}function oR(o,n){function a(s,u=Mr){let f;const d=Oe.getTransfer(u);if(s===wi)return o.UNSIGNED_BYTE;if(s===tm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===em)return o.UNSIGNED_SHORT_5_5_5_1;if(s===jx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Yx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===kx)return o.BYTE;if(s===qx)return o.SHORT;if(s===Rl)return o.UNSIGNED_SHORT;if(s===$p)return o.INT;if(s===ua)return o.UNSIGNED_INT;if(s===aa)return o.FLOAT;if(s===Oa)return o.HALF_FLOAT;if(s===Wx)return o.ALPHA;if(s===Zx)return o.RGB;if(s===ki)return o.RGBA;if(s===Pa)return o.DEPTH_COMPONENT;if(s===os)return o.DEPTH_STENCIL;if(s===Kx)return o.RED;if(s===nm)return o.RED_INTEGER;if(s===xo)return o.RG;if(s===im)return o.RG_INTEGER;if(s===am)return o.RGBA_INTEGER;if(s===Dc||s===Nc||s===Uc||s===Lc)if(d===ke)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===gp||s===_p||s===vp||s===xp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===gp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===_p)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===vp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===xp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Sp||s===Mp||s===yp||s===Ep||s===Tp||s===bp||s===Ap)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Sp||s===Mp)return d===ke?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===yp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===Ep)return f.COMPRESSED_R11_EAC;if(s===Tp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===bp)return f.COMPRESSED_RG11_EAC;if(s===Ap)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===zp||s===Ip||s===Fp||s===Bp||s===Hp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Rp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Cp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===wp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Dp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Np)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Up)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Lp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Op)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Pp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===zp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ip)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Fp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Bp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Hp)return d===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Gp||s===Vp||s===Xp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===Gp)return d===ke?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Vp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Xp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===kp||s===qp||s===jp||s===Yp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===kp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===qp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===jp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Yp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Cl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const lR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uR=`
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

}`;class cR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new lS(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new ca({vertexShader:lR,fragmentShader:uR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new pi(new Pl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fR extends yo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",g=1,p=null,v=null,m=null,S=null,y=null,b=null;const C=typeof XRWebGLBinding<"u",M=new cR,x={},U=a.getContextAttributes();let L=null,w=null;const O=[],B=[],I=new Ze;let K=null;const A=new Gi;A.viewport=new un;const D=new Gi;D.viewport=new un;const X=[A,D],ot=new MT;let rt=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let V=O[P];return V===void 0&&(V=new Yh,O[P]=V),V.getTargetRaySpace()},this.getControllerGrip=function(P){let V=O[P];return V===void 0&&(V=new Yh,O[P]=V),V.getGripSpace()},this.getHand=function(P){let V=O[P];return V===void 0&&(V=new Yh,O[P]=V),V.getHandSpace()};function ct(P){const V=B.indexOf(P.inputSource);if(V===-1)return;const pt=O[V];pt!==void 0&&(pt.update(P.inputSource,P.frame,p||d),pt.dispatchEvent({type:P.type,data:P.inputSource}))}function j(){u.removeEventListener("select",ct),u.removeEventListener("selectstart",ct),u.removeEventListener("selectend",ct),u.removeEventListener("squeeze",ct),u.removeEventListener("squeezestart",ct),u.removeEventListener("squeezeend",ct),u.removeEventListener("end",j),u.removeEventListener("inputsourceschange",Y);for(let P=0;P<O.length;P++){const V=B[P];V!==null&&(B[P]=null,O[P].disconnect(V))}rt=null,dt=null,M.reset();for(const P in x)delete x[P];n.setRenderTarget(L),y=null,S=null,m=null,u=null,w=null,mt.stop(),s.isPresenting=!1,n.setPixelRatio(K),n.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){f=P,s.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){h=P,s.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(P){p=P},this.getBaseLayer=function(){return S!==null?S:y},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(u,a)),m},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(P){if(u=P,u!==null){if(L=n.getRenderTarget(),u.addEventListener("select",ct),u.addEventListener("selectstart",ct),u.addEventListener("selectend",ct),u.addEventListener("squeeze",ct),u.addEventListener("squeezestart",ct),u.addEventListener("squeezeend",ct),u.addEventListener("end",j),u.addEventListener("inputsourceschange",Y),U.xrCompatible!==!0&&await a.makeXRCompatible(),K=n.getPixelRatio(),n.getSize(I),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Rt=null,yt=null;U.depth&&(yt=U.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,pt=U.stencil?os:Pa,Rt=U.stencil?Cl:ua);const Et={colorFormat:a.RGBA8,depthFormat:yt,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(Et),u.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),w=new oa(S.textureWidth,S.textureHeight,{format:ki,type:wi,depthTexture:new Dl(S.textureWidth,S.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:U.stencil,colorSpace:n.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const pt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};y=new XRWebGLLayer(u,a,pt),u.updateRenderState({baseLayer:y}),n.setPixelRatio(1),n.setSize(y.framebufferWidth,y.framebufferHeight,!1),w=new oa(y.framebufferWidth,y.framebufferHeight,{format:ki,type:wi,colorSpace:n.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(g),p=null,d=await u.requestReferenceSpace(h),mt.setContext(u),mt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Y(P){for(let V=0;V<P.removed.length;V++){const pt=P.removed[V],Rt=B.indexOf(pt);Rt>=0&&(B[Rt]=null,O[Rt].disconnect(pt))}for(let V=0;V<P.added.length;V++){const pt=P.added[V];let Rt=B.indexOf(pt);if(Rt===-1){for(let Et=0;Et<O.length;Et++)if(Et>=B.length){B.push(pt),Rt=Et;break}else if(B[Et]===null){B[Et]=pt,Rt=Et;break}if(Rt===-1)break}const yt=O[Rt];yt&&yt.connect(pt)}}const nt=new ut,Mt=new ut;function xt(P,V,pt){nt.setFromMatrixPosition(V.matrixWorld),Mt.setFromMatrixPosition(pt.matrixWorld);const Rt=nt.distanceTo(Mt),yt=V.projectionMatrix.elements,Et=pt.projectionMatrix.elements,Ht=yt[14]/(yt[10]-1),se=yt[14]/(yt[10]+1),Ee=(yt[9]+1)/yt[5],ae=(yt[9]-1)/yt[5],Jt=(yt[8]-1)/yt[0],ue=(Et[8]+1)/Et[0],F=Ht*Jt,ee=Ht*ue,he=Rt/(-Jt+ue),ce=he*-Jt;if(V.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ce),P.translateZ(he),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),yt[10]===-1)P.projectionMatrix.copy(V.projectionMatrix),P.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const Pt=Ht+he,N=se+he,E=F-ce,W=ee+(Rt-ce),ht=Ee*se/N*Pt,vt=ae*se/N*Pt;P.projectionMatrix.makePerspective(E,W,ht,vt,Pt,N),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function At(P,V){V===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(V.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(u===null)return;let V=P.near,pt=P.far;M.texture!==null&&(M.depthNear>0&&(V=M.depthNear),M.depthFar>0&&(pt=M.depthFar)),ot.near=D.near=A.near=V,ot.far=D.far=A.far=pt,(rt!==ot.near||dt!==ot.far)&&(u.updateRenderState({depthNear:ot.near,depthFar:ot.far}),rt=ot.near,dt=ot.far),ot.layers.mask=P.layers.mask|6,A.layers.mask=ot.layers.mask&3,D.layers.mask=ot.layers.mask&5;const Rt=P.parent,yt=ot.cameras;At(ot,Rt);for(let Et=0;Et<yt.length;Et++)At(yt[Et],Rt);yt.length===2?xt(ot,A,D):ot.projectionMatrix.copy(A.projectionMatrix),Qt(P,ot,Rt)};function Qt(P,V,pt){pt===null?P.matrix.copy(V.matrixWorld):(P.matrix.copy(pt.matrixWorld),P.matrix.invert(),P.matrix.multiply(V.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(V.projectionMatrix),P.projectionMatrixInverse.copy(V.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Wp*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return ot},this.getFoveation=function(){if(!(S===null&&y===null))return g},this.setFoveation=function(P){g=P,S!==null&&(S.fixedFoveation=P),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=P)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(ot)},this.getCameraTexture=function(P){return x[P]};let ie=null;function G(P,V){if(v=V.getViewerPose(p||d),b=V,v!==null){const pt=v.views;y!==null&&(n.setRenderTargetFramebuffer(w,y.framebuffer),n.setRenderTarget(w));let Rt=!1;pt.length!==ot.cameras.length&&(ot.cameras.length=0,Rt=!0);for(let se=0;se<pt.length;se++){const Ee=pt[se];let ae=null;if(y!==null)ae=y.getViewport(Ee);else{const ue=m.getViewSubImage(S,Ee);ae=ue.viewport,se===0&&(n.setRenderTargetTextures(w,ue.colorTexture,ue.depthStencilTexture),n.setRenderTarget(w))}let Jt=X[se];Jt===void 0&&(Jt=new Gi,Jt.layers.enable(se),Jt.viewport=new un,X[se]=Jt),Jt.matrix.fromArray(Ee.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Ee.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ae.x,ae.y,ae.width,ae.height),se===0&&(ot.matrix.copy(Jt.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale)),Rt===!0&&ot.cameras.push(Jt)}const yt=u.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){m=s.getBinding();const se=m.getDepthInformation(pt[0]);se&&se.isValid&&se.texture&&M.init(se,u.renderState)}if(yt&&yt.includes("camera-access")&&C){n.state.unbindTexture(),m=s.getBinding();for(let se=0;se<pt.length;se++){const Ee=pt[se].camera;if(Ee){let ae=x[Ee];ae||(ae=new lS,x[Ee]=ae);const Jt=m.getCameraImage(Ee);ae.sourceTexture=Jt}}}}for(let pt=0;pt<O.length;pt++){const Rt=B[pt],yt=O[pt];Rt!==null&&yt!==void 0&&yt.update(Rt,V,p||d)}ie&&ie(P,V),V.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:V}),b=null}const mt=new uS;mt.setAnimationLoop(G),this.setAnimationLoop=function(P){ie=P},this.dispose=function(){}}}const es=new za,dR=new gn;function hR(o,n){function a(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,iS(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function u(M,x,U,L,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(M,x):x.isMeshToonMaterial?(f(M,x),m(M,x)):x.isMeshPhongMaterial?(f(M,x),v(M,x)):x.isMeshStandardMaterial?(f(M,x),S(M,x),x.isMeshPhysicalMaterial&&y(M,x,w)):x.isMeshMatcapMaterial?(f(M,x),b(M,x)):x.isMeshDepthMaterial?f(M,x):x.isMeshDistanceMaterial?(f(M,x),C(M,x)):x.isMeshNormalMaterial?f(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?g(M,x,U,L):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,a(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,a(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,a(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ei&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,a(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ei&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,a(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,a(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,a(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const U=n.get(x),L=U.envMap,w=U.envMapRotation;L&&(M.envMap.value=L,es.copy(w),es.x*=-1,es.y*=-1,es.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),M.envMapRotation.value.setFromMatrix4(dR.makeRotationFromEuler(es)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,a(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,a(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,a(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,U,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*U,M.scale.value=L*.5,x.map&&(M.map.value=x.map,a(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,a(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,a(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,a(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function m(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function S(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,a(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,a(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function y(M,x,U){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,a(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,a(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,a(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,a(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,a(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ei&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,a(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,a(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,a(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,a(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,a(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,a(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,a(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function C(M,x){const U=n.get(x).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function pR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(U,L){const w=L.program;s.uniformBlockBinding(U,w)}function p(U,L){let w=u[U.id];w===void 0&&(b(U),w=v(U),u[U.id]=w,U.addEventListener("dispose",M));const O=L.program;s.updateUBOMapping(U,O);const B=n.render.frame;f[U.id]!==B&&(S(U),f[U.id]=B)}function v(U){const L=m();U.__bindingPointIndex=L;const w=o.createBuffer(),O=U.__size,B=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,O,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function m(){for(let U=0;U<h;U++)if(d.indexOf(U)===-1)return d.push(U),U;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(U){const L=u[U.id],w=U.uniforms,O=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let B=0,I=w.length;B<I;B++){const K=Array.isArray(w[B])?w[B]:[w[B]];for(let A=0,D=K.length;A<D;A++){const X=K[A];if(y(X,B,A,O)===!0){const ot=X.__offset,rt=Array.isArray(X.value)?X.value:[X.value];let dt=0;for(let ct=0;ct<rt.length;ct++){const j=rt[ct],Y=C(j);typeof j=="number"||typeof j=="boolean"?(X.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,ot+dt,X.__data)):j.isMatrix3?(X.__data[0]=j.elements[0],X.__data[1]=j.elements[1],X.__data[2]=j.elements[2],X.__data[3]=0,X.__data[4]=j.elements[3],X.__data[5]=j.elements[4],X.__data[6]=j.elements[5],X.__data[7]=0,X.__data[8]=j.elements[6],X.__data[9]=j.elements[7],X.__data[10]=j.elements[8],X.__data[11]=0):(j.toArray(X.__data,dt),dt+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ot,X.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(U,L,w,O){const B=U.value,I=L+"_"+w;if(O[I]===void 0)return typeof B=="number"||typeof B=="boolean"?O[I]=B:O[I]=B.clone(),!0;{const K=O[I];if(typeof B=="number"||typeof B=="boolean"){if(K!==B)return O[I]=B,!0}else if(K.equals(B)===!1)return K.copy(B),!0}return!1}function b(U){const L=U.uniforms;let w=0;const O=16;for(let I=0,K=L.length;I<K;I++){const A=Array.isArray(L[I])?L[I]:[L[I]];for(let D=0,X=A.length;D<X;D++){const ot=A[D],rt=Array.isArray(ot.value)?ot.value:[ot.value];for(let dt=0,ct=rt.length;dt<ct;dt++){const j=rt[dt],Y=C(j),nt=w%O,Mt=nt%Y.boundary,xt=nt+Mt;w+=Mt,xt!==0&&O-xt<Y.storage&&(w+=O-xt),ot.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=w,w+=Y.storage}}}const B=w%O;return B>0&&(w+=O-B),U.__size=w,U.__cache={},this}function C(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pe("WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const w=d.indexOf(L.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function x(){for(const U in u)o.deleteBuffer(u[U]);d=[],u={},f={}}return{bind:g,update:p,dispose:x}}const mR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let na=null;function gR(){return na===null&&(na=new hT(mR,16,16,xo,Oa),na.name="DFG_LUT",na.minFilter=Fn,na.magFilter=Fn,na.wrapS=Na,na.wrapT=Na,na.generateMipmaps=!1,na.needsUpdate=!0),na}class _R{constructor(n={}){const{canvas:a=B1(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1,outputBufferType:y=wi}=n;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const C=y,M=new Set([am,im,nm]),x=new Set([wi,ua,Rl,Cl,tm,em]),U=new Uint32Array(4),L=new Int32Array(4);let w=null,O=null;const B=[],I=[];let K=null;this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1;this._outputColorSpace=hi;let X=0,ot=0,rt=null,dt=-1,ct=null;const j=new un,Y=new un;let nt=null;const Mt=new We(0);let xt=0,At=a.width,Qt=a.height,ie=1,G=null,mt=null;const P=new un(0,0,At,Qt),V=new un(0,0,At,Qt);let pt=!1;const Rt=new oS;let yt=!1,Et=!1;const Ht=new gn,se=new ut,Ee=new un,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function ue(){return rt===null?ie:1}let F=s;function ee(R,$){return a.getContext(R,$)}try{const R={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Jp}`),a.addEventListener("webglcontextlost",fe,!1),a.addEventListener("webglcontextrestored",qe,!1),a.addEventListener("webglcontextcreationerror",we,!1),F===null){const $="webgl2";if(F=ee($,R),F===null)throw ee($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw ze("WebGLRenderer: "+R.message),R}let he,ce,Pt,N,E,W,ht,vt,ft,Bt,wt,qt,oe,bt,Ut,jt,Zt,Lt,ve,q,Ft,Ct,Gt,Tt;function St(){he=new g3(F),he.init(),Ct=new oR(F,he),ce=new o3(F,he,n,Ct),Pt=new rR(F,he),ce.reversedDepthBuffer&&S&&Pt.buffers.depth.setReversed(!0),N=new x3(F),E=new k2,W=new sR(F,he,Pt,E,ce,Ct,N),ht=new u3(A),vt=new m3(A),ft=new ET(F),Gt=new r3(F,ft),Bt=new _3(F,ft,N,Gt),wt=new M3(F,Bt,ft,N),ve=new S3(F,ce,W),jt=new l3(E),qt=new X2(A,ht,vt,he,ce,Gt,jt),oe=new hR(A,E),bt=new j2,Ut=new J2(he),Lt=new a3(A,ht,vt,Pt,wt,b,g),Zt=new iR(A,wt,ce),Tt=new pR(F,N,ce,Pt),q=new s3(F,he,N),Ft=new v3(F,he,N),N.programs=qt.programs,A.capabilities=ce,A.extensions=he,A.properties=E,A.renderLists=bt,A.shadowMap=Zt,A.state=Pt,A.info=N}St(),C!==wi&&(K=new E3(C,a.width,a.height,u,f));const Nt=new fR(A,F);this.xr=Nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(R){R!==void 0&&(ie=R,this.setSize(At,Qt,!1))},this.getSize=function(R){return R.set(At,Qt)},this.setSize=function(R,$,lt=!0){if(Nt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Qt=$,a.width=Math.floor(R*ie),a.height=Math.floor($*ie),lt===!0&&(a.style.width=R+"px",a.style.height=$+"px"),K!==null&&K.setSize(a.width,a.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(At*ie,Qt*ie).floor()},this.setDrawingBufferSize=function(R,$,lt){At=R,Qt=$,ie=lt,a.width=Math.floor(R*lt),a.height=Math.floor($*lt),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(C===wi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(P)},this.setViewport=function(R,$,lt,it){R.isVector4?P.set(R.x,R.y,R.z,R.w):P.set(R,$,lt,it),Pt.viewport(j.copy(P).multiplyScalar(ie).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,$,lt,it){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,$,lt,it),Pt.scissor(Y.copy(V).multiplyScalar(ie).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(R){Pt.setScissorTest(pt=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,lt=!0){let it=0;if(R){let tt=!1;if(rt!==null){const Dt=rt.texture.format;tt=M.has(Dt)}if(tt){const Dt=rt.texture.type,Xt=x.has(Dt),zt=Lt.getClearColor(),Yt=Lt.getClearAlpha(),Kt=zt.r,ne=zt.g,$t=zt.b;Xt?(U[0]=Kt,U[1]=ne,U[2]=$t,U[3]=Yt,F.clearBufferuiv(F.COLOR,0,U)):(L[0]=Kt,L[1]=ne,L[2]=$t,L[3]=Yt,F.clearBufferiv(F.COLOR,0,L))}else it|=F.COLOR_BUFFER_BIT}$&&(it|=F.DEPTH_BUFFER_BIT),lt&&(it|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",fe,!1),a.removeEventListener("webglcontextrestored",qe,!1),a.removeEventListener("webglcontextcreationerror",we,!1),Lt.dispose(),bt.dispose(),Ut.dispose(),E.dispose(),ht.dispose(),vt.dispose(),wt.dispose(),Gt.dispose(),Tt.dispose(),qt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Tr),Nt.removeEventListener("sessionend",br),gi.stop()};function fe(R){R.preventDefault(),Xv("WebGLRenderer: Context Lost."),D=!0}function qe(){Xv("WebGLRenderer: Context Restored."),D=!1;const R=N.autoReset,$=Zt.enabled,lt=Zt.autoUpdate,it=Zt.needsUpdate,tt=Zt.type;St(),N.autoReset=R,Zt.enabled=$,Zt.autoUpdate=lt,Zt.needsUpdate=it,Zt.type=tt}function we(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tn(R){const $=R.target;$.removeEventListener("dispose",tn),Sn($)}function Sn(R){Hn(R),E.remove(R)}function Hn(R){const $=E.get(R).programs;$!==void 0&&($.forEach(function(lt){qt.releaseProgram(lt)}),R.isShaderMaterial&&qt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,lt,it,tt,Dt){$===null&&($=ae);const Xt=tt.isMesh&&tt.matrixWorld.determinant()<0,zt=jc(R,$,lt,it,tt);Pt.setMaterial(it,Xt);let Yt=lt.index,Kt=1;if(it.wireframe===!0){if(Yt=Bt.getWireframeAttribute(lt),Yt===void 0)return;Kt=2}const ne=lt.drawRange,$t=lt.attributes.position;let me=ne.start*Kt,Ae=(ne.start+ne.count)*Kt;Dt!==null&&(me=Math.max(me,Dt.start*Kt),Ae=Math.min(Ae,(Dt.start+Dt.count)*Kt)),Yt!==null?(me=Math.max(me,0),Ae=Math.min(Ae,Yt.count)):$t!=null&&(me=Math.max(me,0),Ae=Math.min(Ae,$t.count));const Be=Ae-me;if(Be<0||Be===1/0)return;Gt.setup(tt,it,zt,lt,Yt);let je,Ue=q;if(Yt!==null&&(je=ft.get(Yt),Ue=Ft,Ue.setIndex(je)),tt.isMesh)it.wireframe===!0?(Pt.setLineWidth(it.wireframeLinewidth*ue()),Ue.setMode(F.LINES)):Ue.setMode(F.TRIANGLES);else if(tt.isLine){let Vt=it.linewidth;Vt===void 0&&(Vt=1),Pt.setLineWidth(Vt*ue()),tt.isLineSegments?Ue.setMode(F.LINES):tt.isLineLoop?Ue.setMode(F.LINE_LOOP):Ue.setMode(F.LINE_STRIP)}else tt.isPoints?Ue.setMode(F.POINTS):tt.isSprite&&Ue.setMode(F.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)wl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Vt=tt._multiDrawStarts,Pe=tt._multiDrawCounts,De=tt._multiDrawCount,On=Yt?ft.get(Yt).bytesPerElement:1,Yn=E.get(it).currentProgram.getUniforms();for(let cn=0;cn<De;cn++)Yn.setValue(F,"_gl_DrawID",cn),Ue.render(Vt[cn]/On,Pe[cn])}else if(tt.isInstancedMesh)Ue.renderInstances(me,Be,tt.count);else if(lt.isInstancedBufferGeometry){const Vt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Pe=Math.min(lt.instanceCount,Vt);Ue.renderInstances(me,Be,Pe)}else Ue.render(me,Be)};function zl(R,$,lt){R.transparent===!0&&R.side===Vi&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,Cr(R,$,lt),R.side=Er,R.needsUpdate=!0,Cr(R,$,lt),R.side=Vi):Cr(R,$,lt)}this.compile=function(R,$,lt=null){lt===null&&(lt=R),O=Ut.get(lt),O.init($),I.push(O),lt.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(O.pushLight(tt),tt.castShadow&&O.pushShadow(tt))}),R!==lt&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(O.pushLight(tt),tt.castShadow&&O.pushShadow(tt))}),O.setupLights();const it=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Dt=tt.material;if(Dt)if(Array.isArray(Dt))for(let Xt=0;Xt<Dt.length;Xt++){const zt=Dt[Xt];zl(zt,lt,tt),it.add(zt)}else zl(Dt,lt,tt),it.add(Dt)}),O=I.pop(),it},this.compileAsync=function(R,$,lt=null){const it=this.compile(R,$,lt);return new Promise(tt=>{function Dt(){if(it.forEach(function(Xt){E.get(Xt).currentProgram.isReady()&&it.delete(Xt)}),it.size===0){tt(R);return}setTimeout(Dt,10)}he.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let To=null;function qc(R){To&&To(R)}function Tr(){gi.stop()}function br(){gi.start()}const gi=new uS;gi.setAnimationLoop(qc),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){To=R,Nt.setAnimationLoop(R),R===null?gi.stop():gi.start()},Nt.addEventListener("sessionstart",Tr),Nt.addEventListener("sessionend",br),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;const lt=Nt.enabled===!0&&Nt.isPresenting===!0,it=K!==null&&(rt===null||lt)&&K.begin(A,rt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera($),$=Nt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,$,rt),O=Ut.get(R,I.length),O.init($),I.push(O),Ht.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Rt.setFromProjectionMatrix(Ht,ra,$.reversedDepth),Et=this.localClippingEnabled,yt=jt.init(this.clippingPlanes,Et),w=bt.get(R,B.length),w.init(),B.push(w),Nt.enabled===!0&&Nt.isPresenting===!0){const Xt=A.xr.getDepthSensingMesh();Xt!==null&&Ni(Xt,$,-1/0,A.sortObjects)}Ni(R,$,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(G,mt),Jt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Jt&&Lt.addToRenderList(w,R),this.info.render.frame++,yt===!0&&jt.beginShadows();const tt=O.state.shadowsArray;if(Zt.render(tt,R,$),yt===!0&&jt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(it&&K.hasRenderPass())===!1){const Xt=w.opaque,zt=w.transmissive;if(O.setupLights(),$.isArrayCamera){const Yt=$.cameras;if(zt.length>0)for(let Kt=0,ne=Yt.length;Kt<ne;Kt++){const $t=Yt[Kt];Ia(Xt,zt,R,$t)}Jt&&Lt.render(R);for(let Kt=0,ne=Yt.length;Kt<ne;Kt++){const $t=Yt[Kt];Ar(w,R,$t,$t.viewport)}}else zt.length>0&&Ia(Xt,zt,R,$),Jt&&Lt.render(R),Ar(w,R,$)}rt!==null&&ot===0&&(W.updateMultisampleRenderTarget(rt),W.updateRenderTargetMipmap(rt)),it&&K.end(A),R.isScene===!0&&R.onAfterRender(A,R,$),Gt.resetDefaultState(),dt=-1,ct=null,I.pop(),I.length>0?(O=I[I.length-1],yt===!0&&jt.setGlobalState(A.clippingPlanes,O.state.camera)):O=null,B.pop(),B.length>0?w=B[B.length-1]:w=null};function Ni(R,$,lt,it){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Rt.intersectsSprite(R)){it&&Ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const Xt=wt.update(R),zt=R.material;zt.visible&&w.push(R,Xt,zt,lt,Ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Rt.intersectsObject(R))){const Xt=wt.update(R),zt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ee.copy(R.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Ee.copy(Xt.boundingSphere.center)),Ee.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(zt)){const Yt=Xt.groups;for(let Kt=0,ne=Yt.length;Kt<ne;Kt++){const $t=Yt[Kt],me=zt[$t.materialIndex];me&&me.visible&&w.push(R,Xt,me,lt,Ee.z,$t)}}else zt.visible&&w.push(R,Xt,zt,lt,Ee.z,null)}}const Dt=R.children;for(let Xt=0,zt=Dt.length;Xt<zt;Xt++)Ni(Dt[Xt],$,lt,it)}function Ar(R,$,lt,it){const{opaque:tt,transmissive:Dt,transparent:Xt}=R;O.setupLightsView(lt),yt===!0&&jt.setGlobalState(A.clippingPlanes,lt),it&&Pt.viewport(j.copy(it)),tt.length>0&&Rr(tt,$,lt),Dt.length>0&&Rr(Dt,$,lt),Xt.length>0&&Rr(Xt,$,lt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ia(R,$,lt,it){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[it.id]===void 0){const me=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[it.id]=new oa(1,1,{generateMipmaps:!0,type:me?Oa:wi,minFilter:ss,samples:ce.samples,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}const Dt=O.state.transmissionRenderTarget[it.id],Xt=it.viewport||j;Dt.setSize(Xt.z*A.transmissionResolutionScale,Xt.w*A.transmissionResolutionScale);const zt=A.getRenderTarget(),Yt=A.getActiveCubeFace(),Kt=A.getActiveMipmapLevel();A.setRenderTarget(Dt),A.getClearColor(Mt),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Jt&&Lt.render(lt);const ne=A.toneMapping;A.toneMapping=sa;const $t=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),O.setupLightsView(it),yt===!0&&jt.setGlobalState(A.clippingPlanes,it),Rr(R,lt,it),W.updateMultisampleRenderTarget(Dt),W.updateRenderTargetMipmap(Dt),he.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Ae=0,Be=$.length;Ae<Be;Ae++){const je=$[Ae],{object:Ue,geometry:Vt,material:Pe,group:De}=je;if(Pe.side===Vi&&Ue.layers.test(it.layers)){const On=Pe.side;Pe.side=ei,Pe.needsUpdate=!0,Il(Ue,lt,it,Vt,Pe,De),Pe.side=On,Pe.needsUpdate=!0,me=!0}}me===!0&&(W.updateMultisampleRenderTarget(Dt),W.updateRenderTargetMipmap(Dt))}A.setRenderTarget(zt,Yt,Kt),A.setClearColor(Mt,xt),$t!==void 0&&(it.viewport=$t),A.toneMapping=ne}function Rr(R,$,lt){const it=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Dt=R.length;tt<Dt;tt++){const Xt=R[tt],{object:zt,geometry:Yt,group:Kt}=Xt;let ne=Xt.material;ne.allowOverride===!0&&it!==null&&(ne=it),zt.layers.test(lt.layers)&&Il(zt,$,lt,Yt,ne,Kt)}}function Il(R,$,lt,it,tt,Dt){R.onBeforeRender(A,$,lt,it,tt,Dt),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(A,$,lt,it,R,Dt),tt.transparent===!0&&tt.side===Vi&&tt.forceSinglePass===!1?(tt.side=ei,tt.needsUpdate=!0,A.renderBufferDirect(lt,$,it,tt,R,Dt),tt.side=Er,tt.needsUpdate=!0,A.renderBufferDirect(lt,$,it,tt,R,Dt),tt.side=Vi):A.renderBufferDirect(lt,$,it,tt,R,Dt),R.onAfterRender(A,$,lt,it,tt,Dt)}function Cr(R,$,lt){$.isScene!==!0&&($=ae);const it=E.get(R),tt=O.state.lights,Dt=O.state.shadowsArray,Xt=tt.state.version,zt=qt.getParameters(R,tt.state,Dt,$,lt),Yt=qt.getProgramCacheKey(zt);let Kt=it.programs;it.environment=R.isMeshStandardMaterial?$.environment:null,it.fog=$.fog,it.envMap=(R.isMeshStandardMaterial?vt:ht).get(R.envMap||it.environment),it.envMapRotation=it.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",tn),Kt=new Map,it.programs=Kt);let ne=Kt.get(Yt);if(ne!==void 0){if(it.currentProgram===ne&&it.lightsStateVersion===Xt)return Fa(R,zt),ne}else zt.uniforms=qt.getUniforms(R),R.onBeforeCompile(zt,A),ne=qt.acquireProgram(zt,Yt),Kt.set(Yt,ne),it.uniforms=zt.uniforms;const $t=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=jt.uniform),Fa(R,zt),it.needsLights=Bl(R),it.lightsStateVersion=Xt,it.needsLights&&($t.ambientLightColor.value=tt.state.ambient,$t.lightProbe.value=tt.state.probe,$t.directionalLights.value=tt.state.directional,$t.directionalLightShadows.value=tt.state.directionalShadow,$t.spotLights.value=tt.state.spot,$t.spotLightShadows.value=tt.state.spotShadow,$t.rectAreaLights.value=tt.state.rectArea,$t.ltc_1.value=tt.state.rectAreaLTC1,$t.ltc_2.value=tt.state.rectAreaLTC2,$t.pointLights.value=tt.state.point,$t.pointLightShadows.value=tt.state.pointShadow,$t.hemisphereLights.value=tt.state.hemi,$t.directionalShadowMap.value=tt.state.directionalShadowMap,$t.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,$t.spotShadowMap.value=tt.state.spotShadowMap,$t.spotLightMatrix.value=tt.state.spotLightMatrix,$t.spotLightMap.value=tt.state.spotLightMap,$t.pointShadowMap.value=tt.state.pointShadowMap,$t.pointShadowMatrix.value=tt.state.pointShadowMatrix),it.currentProgram=ne,it.uniformsList=null,ne}function cs(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=Oc.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Fa(R,$){const lt=E.get(R);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function jc(R,$,lt,it,tt){$.isScene!==!0&&($=ae),W.resetTextureUnits();const Dt=$.fog,Xt=it.isMeshStandardMaterial?$.environment:null,zt=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:So,Yt=(it.isMeshStandardMaterial?vt:ht).get(it.envMap||Xt),Kt=it.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),$t=!!lt.morphAttributes.position,me=!!lt.morphAttributes.normal,Ae=!!lt.morphAttributes.color;let Be=sa;it.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Be=A.toneMapping);const je=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ue=je!==void 0?je.length:0,Vt=E.get(it),Pe=O.state.lights;if(yt===!0&&(Et===!0||R!==ct)){const le=R===ct&&it.id===dt;jt.setState(it,R,le)}let De=!1;it.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Pe.state.version||Vt.outputColorSpace!==zt||tt.isBatchedMesh&&Vt.batching===!1||!tt.isBatchedMesh&&Vt.batching===!0||tt.isBatchedMesh&&Vt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Vt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Vt.instancing===!1||!tt.isInstancedMesh&&Vt.instancing===!0||tt.isSkinnedMesh&&Vt.skinning===!1||!tt.isSkinnedMesh&&Vt.skinning===!0||tt.isInstancedMesh&&Vt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Vt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Vt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Vt.instancingMorph===!1&&tt.morphTexture!==null||Vt.envMap!==Yt||it.fog===!0&&Vt.fog!==Dt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==jt.numPlanes||Vt.numIntersection!==jt.numIntersection)||Vt.vertexAlphas!==Kt||Vt.vertexTangents!==ne||Vt.morphTargets!==$t||Vt.morphNormals!==me||Vt.morphColors!==Ae||Vt.toneMapping!==Be||Vt.morphTargetsCount!==Ue)&&(De=!0):(De=!0,Vt.__version=it.version);let On=Vt.currentProgram;De===!0&&(On=Cr(it,$,tt));let Yn=!1,cn=!1,wr=!1;const He=On.getUniforms(),bn=Vt.uniforms;if(Pt.useProgram(On.program)&&(Yn=!0,cn=!0,wr=!0),it.id!==dt&&(dt=it.id,cn=!0),Yn||ct!==R){Pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),He.setValue(F,"projectionMatrix",R.projectionMatrix),He.setValue(F,"viewMatrix",R.matrixWorldInverse);const An=He.map.cameraPosition;An!==void 0&&An.setValue(F,se.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&He.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&He.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),ct!==R&&(ct=R,cn=!0,wr=!0)}if(Vt.needsLights&&(Pe.state.directionalShadowMap.length>0&&He.setValue(F,"directionalShadowMap",Pe.state.directionalShadowMap,W),Pe.state.spotShadowMap.length>0&&He.setValue(F,"spotShadowMap",Pe.state.spotShadowMap,W),Pe.state.pointShadowMap.length>0&&He.setValue(F,"pointShadowMap",Pe.state.pointShadowMap,W)),tt.isSkinnedMesh){He.setOptional(F,tt,"bindMatrix"),He.setOptional(F,tt,"bindMatrixInverse");const le=tt.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),He.setValue(F,"boneTexture",le.boneTexture,W))}tt.isBatchedMesh&&(He.setOptional(F,tt,"batchingTexture"),He.setValue(F,"batchingTexture",tt._matricesTexture,W),He.setOptional(F,tt,"batchingIdTexture"),He.setValue(F,"batchingIdTexture",tt._indirectTexture,W),He.setOptional(F,tt,"batchingColorTexture"),tt._colorsTexture!==null&&He.setValue(F,"batchingColorTexture",tt._colorsTexture,W));const Wn=lt.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ve.update(tt,lt,On),(cn||Vt.receiveShadow!==tt.receiveShadow)&&(Vt.receiveShadow=tt.receiveShadow,He.setValue(F,"receiveShadow",tt.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(bn.envMap.value=Yt,bn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&$.environment!==null&&(bn.envMapIntensity.value=$.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=gR()),cn&&(He.setValue(F,"toneMappingExposure",A.toneMappingExposure),Vt.needsLights&&Fl(bn,wr),Dt&&it.fog===!0&&oe.refreshFogUniforms(bn,Dt),oe.refreshMaterialUniforms(bn,it,ie,Qt,O.state.transmissionRenderTarget[R.id]),Oc.upload(F,cs(Vt),bn,W)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Oc.upload(F,cs(Vt),bn,W),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&He.setValue(F,"center",tt.center),He.setValue(F,"modelViewMatrix",tt.modelViewMatrix),He.setValue(F,"normalMatrix",tt.normalMatrix),He.setValue(F,"modelMatrix",tt.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const le=it.uniformsGroups;for(let An=0,Ba=le.length;An<Ba;An++){const _i=le[An];Tt.update(_i,On),Tt.bind(_i,On)}}return On}function Fl(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Bl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(R,$,lt){const it=E.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),E.get(R.texture).__webglTexture=$,E.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:lt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const lt=E.get(R);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0};const Hl=F.createFramebuffer();this.setRenderTarget=function(R,$=0,lt=0){rt=R,X=$,ot=lt;let it=null,tt=!1,Dt=!1;if(R){const zt=E.get(R);if(zt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(F.FRAMEBUFFER,zt.__webglFramebuffer),j.copy(R.viewport),Y.copy(R.scissor),nt=R.scissorTest,Pt.viewport(j),Pt.scissor(Y),Pt.setScissorTest(nt),dt=-1;return}else if(zt.__webglFramebuffer===void 0)W.setupRenderTarget(R);else if(zt.__hasExternalTextures)W.rebindTextures(R,E.get(R.texture).__webglTexture,E.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ne=R.depthTexture;if(zt.__boundDepthTexture!==ne){if(ne!==null&&E.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(R)}}const Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Dt=!0);const Kt=E.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[$])?it=Kt[$][lt]:it=Kt[$],tt=!0):R.samples>0&&W.useMultisampledRTT(R)===!1?it=E.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?it=Kt[lt]:it=Kt,j.copy(R.viewport),Y.copy(R.scissor),nt=R.scissorTest}else j.copy(P).multiplyScalar(ie).floor(),Y.copy(V).multiplyScalar(ie).floor(),nt=pt;if(lt!==0&&(it=Hl),Pt.bindFramebuffer(F.FRAMEBUFFER,it)&&Pt.drawBuffers(R,it),Pt.viewport(j),Pt.scissor(Y),Pt.setScissorTest(nt),tt){const zt=E.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,zt.__webglTexture,lt)}else if(Dt){const zt=$;for(let Yt=0;Yt<R.textures.length;Yt++){const Kt=E.get(R.textures[Yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Yt,Kt.__webglTexture,lt,zt)}}else if(R!==null&&lt!==0){const zt=E.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,lt)}dt=-1},this.readRenderTargetPixels=function(R,$,lt,it,tt,Dt,Xt,zt=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Yt=Yt[Xt]),Yt){Pt.bindFramebuffer(F.FRAMEBUFFER,Yt);try{const Kt=R.textures[zt],ne=Kt.format,$t=Kt.type;if(!ce.textureFormatReadable(ne)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable($t)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-it&&lt>=0&&lt<=R.height-tt&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+zt),F.readPixels($,lt,it,tt,Ct.convert(ne),Ct.convert($t),Dt))}finally{const Kt=rt!==null?E.get(rt).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,$,lt,it,tt,Dt,Xt,zt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Yt=Yt[Xt]),Yt)if($>=0&&$<=R.width-it&&lt>=0&&lt<=R.height-tt){Pt.bindFramebuffer(F.FRAMEBUFFER,Yt);const Kt=R.textures[zt],ne=Kt.format,$t=Kt.type;if(!ce.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,me),F.bufferData(F.PIXEL_PACK_BUFFER,Dt.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+zt),F.readPixels($,lt,it,tt,Ct.convert(ne),Ct.convert($t),0);const Ae=rt!==null?E.get(rt).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,Ae);const Be=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await H1(F,Be,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Dt),F.deleteBuffer(me),F.deleteSync(Be),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,lt=0){const it=Math.pow(2,-lt),tt=Math.floor(R.image.width*it),Dt=Math.floor(R.image.height*it),Xt=$!==null?$.x:0,zt=$!==null?$.y:0;W.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,lt,0,0,Xt,zt,tt,Dt),Pt.unbindTexture()};const bo=F.createFramebuffer(),Ao=F.createFramebuffer();this.copyTextureToTexture=function(R,$,lt=null,it=null,tt=0,Dt=null){Dt===null&&(tt!==0?(wl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=tt,tt=0):Dt=0);let Xt,zt,Yt,Kt,ne,$t,me,Ae,Be;const je=R.isCompressedTexture?R.mipmaps[Dt]:R.image;if(lt!==null)Xt=lt.max.x-lt.min.x,zt=lt.max.y-lt.min.y,Yt=lt.isBox3?lt.max.z-lt.min.z:1,Kt=lt.min.x,ne=lt.min.y,$t=lt.isBox3?lt.min.z:0;else{const Wn=Math.pow(2,-tt);Xt=Math.floor(je.width*Wn),zt=Math.floor(je.height*Wn),R.isDataArrayTexture?Yt=je.depth:R.isData3DTexture?Yt=Math.floor(je.depth*Wn):Yt=1,Kt=0,ne=0,$t=0}it!==null?(me=it.x,Ae=it.y,Be=it.z):(me=0,Ae=0,Be=0);const Ue=Ct.convert($.format),Vt=Ct.convert($.type);let Pe;$.isData3DTexture?(W.setTexture3D($,0),Pe=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(W.setTexture2DArray($,0),Pe=F.TEXTURE_2D_ARRAY):(W.setTexture2D($,0),Pe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);const De=F.getParameter(F.UNPACK_ROW_LENGTH),On=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Yn=F.getParameter(F.UNPACK_SKIP_PIXELS),cn=F.getParameter(F.UNPACK_SKIP_ROWS),wr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,je.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,je.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ne),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$t);const He=R.isDataArrayTexture||R.isData3DTexture,bn=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const Wn=E.get(R),le=E.get($),An=E.get(Wn.__renderTarget),Ba=E.get(le.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let _i=0;_i<Yt;_i++)He&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,E.get(R).__webglTexture,tt,$t+_i),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,E.get($).__webglTexture,Dt,Be+_i)),F.blitFramebuffer(Kt,ne,Xt,zt,me,Ae,Xt,zt,F.DEPTH_BUFFER_BIT,F.NEAREST);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||E.has(R)){const Wn=E.get(R),le=E.get($);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,bo),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ao);for(let An=0;An<Yt;An++)He?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wn.__webglTexture,tt,$t+An):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Wn.__webglTexture,tt),bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,le.__webglTexture,Dt,Be+An):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,le.__webglTexture,Dt),tt!==0?F.blitFramebuffer(Kt,ne,Xt,zt,me,Ae,Xt,zt,F.COLOR_BUFFER_BIT,F.NEAREST):bn?F.copyTexSubImage3D(Pe,Dt,me,Ae,Be+An,Kt,ne,Xt,zt):F.copyTexSubImage2D(Pe,Dt,me,Ae,Kt,ne,Xt,zt);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Pe,Dt,me,Ae,Be,Xt,zt,Yt,Ue,Vt,je.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,Dt,me,Ae,Be,Xt,zt,Yt,Ue,je.data):F.texSubImage3D(Pe,Dt,me,Ae,Be,Xt,zt,Yt,Ue,Vt,je):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Dt,me,Ae,Xt,zt,Ue,Vt,je.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Dt,me,Ae,je.width,je.height,Ue,je.data):F.texSubImage2D(F.TEXTURE_2D,Dt,me,Ae,Xt,zt,Ue,Vt,je);F.pixelStorei(F.UNPACK_ROW_LENGTH,De),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,On),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yn),F.pixelStorei(F.UNPACK_SKIP_ROWS,cn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,wr),Dt===0&&$.generateMipmaps&&F.generateMipmap(Pe),Pt.unbindTexture()},this.initRenderTarget=function(R){E.get(R).__webglFramebuffer===void 0&&W.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?W.setTextureCube(R,0):R.isData3DTexture?W.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?W.setTexture2DArray(R,0):W.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){X=0,ot=0,rt=null,Pt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(n),a.unpackColorSpace=Oe._getUnpackColorSpace()}}function cm(o,n=o.naturalWidth,a=o.naturalHeight){const s=document.createElement("canvas");s.width=n,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});return u.drawImage(o,0,0,n,a),u}function vR(o){const s=cm(o,1024,1024).getImageData(0,0,1024,1024).data;function u(m,S){const y=b=>Math.max(0,Math.min(1023,Math.floor((1+b)*512)));return(y(-S)*1024+y(m))*4}const f=[],d=[],h=[],g=[],p=Array.from({length:256},(m,S)=>{const y=2*Math.PI*S/256;let b=.998;for(;b>.84&&s[u(b*Math.cos(y),b*Math.sin(y))+3]<205;)b-=.002;return b}),v=[];for(let m=0;m<45;m++)v.push([m*.018,.06,m*.018,1]);return v.push([.81,.064,.81,1],[.832,.073,.832,.94],[.85,.089,.852,.93],[.865,.116,.866,1],[.889,.143,.892,1],[.915,.153,.912,1],[.935,.15,.93,1],[.957,.142,.95,1],[.976,.128,.967,1],[.991,.107,.98,.98],[1,.082,.991,.86],[1,.06,.979,.72],[.991,.034,.966,.64],[.975,.014,.952,.54],[.95,.002,.934,.37],[.9,0,.91,.32],[.8,0,.88,.26],[0,0,0,.2]),v.forEach(([m,S,y,b],C)=>{for(let M=0;M<256;M++){const x=M/256*Math.PI*2,U=Math.cos(x),L=Math.sin(x),w=.5*p[M]+.25*(p[(M+1)%256]+p[(M+256-1)%256]),O=U*m*w,B=L*m*w,I=s[u(y*U*w,y*L*w)+1]/255-.62,K=(Math.sin(O*64+B*45)+Math.cos(B*38-O*20)+Math.sin(x*20)*m)*.002,A=S>.08?.012*Math.sin(13*x)+.007*Math.cos(21*x)+.006*Math.sin(7*x):0,D=S+(S>.03?K+Math.max(0,I)*.012+A:0);if(f.push(O,B,D),d.push(.5+.5*y*U*w,.5+.5*y*L*w),h.push(b,b,b),C>0){const X=M+C*256,ot=(M+1)%256+C*256;g.push(X-256,X,ot,ot,ot-256,X-256)}}}),pS(f,d,h,g)}function pS(o,n,a,s){const u=new fa;return u.setAttribute("position",new Di(o,3)),u.setAttribute("uv",new Di(n,2)),u.setAttribute("color",new Di(a,3)),u.setIndex(s),u.computeVertexNormals(),u}function xR(o,n){const s=cm(o,30,30).getImageData(0,0,30,30).data,u=[],f=[],d=[],h=[],{relieve:g,medida:p}=rn[n],v=g/p,m=o.naturalHeight/o.naturalWidth,S=(M,x)=>M>=0&&x>=0&&M<30&&x<30&&s[(M+(30-x-1)*30)*4+3]>95;for(let M=0;M<=1;M++)for(let x=0;x<=30;x++)for(let U=0;U<=30;U++){const L=U/30,w=x/30,O=L-.5,B=w-.5,I=Math.min(1,Math.hypot(O,B)*2),K=4*Math.min(L,1-L,w,1-w),A=n==="picante"||n==="dolce"?.45+.56*I**4:n==="albahaca"||n==="rucula"?.52+.25*Math.sin(O*5+B*6)+.45*(O-B)**2:.34+.65*Math.min(1,K)+.09*Math.sin(O*16)*Math.cos(B*15),D=M?.34:1,X=M?.87:1;u.push(X*O,X*B*m,M?0:v*A),f.push(M?.04+.92*L:.008+.984*L,M?.04+.92*w:.008+.984*w),d.push(D,D,D)}const y=31,b=y*y;function C(M,x){h.push(M,x+b,x,M,M+b,x+b)}for(let M=0;M<30;M++)for(let x=0;x<30;x++){if(!S(x,M))continue;const U=x+M*y,L=U+1,w=L+y,O=U+y;h.push(U,L,w,w,O,U),S(x,M-1)||C(U,L),S(x+1,M)||C(L,w),S(x,M+1)||C(w,O),S(x-1,M)||C(O,U)}return pS(u,f,d,h)}function SR(o,n,a){if(n==="tomate"&&a==="mozzarella")return o;const s=cm(o),{width:u,height:f}=s.canvas,d=s.getImageData(0,0,u,f),h=d.data,g=rn[n].tono.slice(1).match(/../g).map(p=>parseInt(p,16));for(let p=0;p<f;p++)for(let v=0;v<u;v++){const m=4*(v+p*u),S=h[m],y=h[m+1];h[m+2];const b=3.08-4*((2*v/u-1)**2+(2*p/f-1)**2),C=Math.max(0,Math.min(1,b*3));if(!C)continue;const M=Math.max(0,Math.min(1,(S-y-52)/75));if(n!=="tomate")for(let x=0;x<3;x++)h[m+x]+=C*M*(g[x]*(.53+S/460+y/650)-h[m+x]);a==="vegana"&&(h[m+2]+=C*(1-M)*52)}return s.putImageData(d,0,0),s.canvas}function Cc(o){const n=new Bn(o);return n.colorSpace=hi,n.needsUpdate=!0,n.anisotropy=4,n}const ns=(o,n,a)=>Math.max(n,Math.min(a,o)),MR=o=>1-(1-o)**3,yR=o=>new Promise((n,a)=>{const s=new Image;s.onload=()=>n(s),s.onerror=a,s.src=o});function ER(o,n,a){const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,u=o.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0});if(!u)throw Error("WebGL 2");const f=new _R({canvas:o,context:u,alpha:!0,antialias:!0}),d=new dT,h=new um(-1,1,1,-1,.01,24);h.position.z=8;const g=new po,p=new po;d.add(g),g.add(p);let v=0,m=0,S=0,y=!1,b=!1,C=-.125,M=-.125,x=.335,U=.335,L=0,w=!1,O=0,B=1,I=0,K=0,A=0;const D=new Pl(1,1),X=new Map,ot=new Map,rt=new Map;let dt,ct="";const j=document.createElement("canvas");j.width=j.height=256;const Y=j.getContext("2d"),nt=Y.createRadialGradient(128,128,0,128,128,128);nt.addColorStop(0,"rgba(0,0,0,.98)"),nt.addColorStop(.72,"rgba(0,0,0,.93)"),nt.addColorStop(.84,"rgba(0,0,0,.56)"),nt.addColorStop(1,"rgba(0,0,0,0)"),Y.fillStyle=nt,Y.fillRect(0,0,256,256);const Mt=new pi(D,new ho({map:Cc(j),transparent:!0,depthWrite:!1}));Mt.scale.set(2.42,2.4,1),Mt.position.set(.007,-.048,-.037),Mt.renderOrder=-2,g.add(Mt);function xt(P){if(v=0,!b||y)return;const V=ns(P-m,5,50);m=P;const pt=s?1:1-Math.exp(-V/84);L+=((w?1:0)-L)*pt,C+=(M-C)*pt,x+=(U-x)*pt;const Rt=x+(1.03-x)*L,yt=O?Math.min(.46,1.56/O)*L:0,Et=yt*O,Ht=s?1:MR(ns((P-K)/600,0,1));p.rotation.z=C-.32*(1-Ht),p.position.z=-.064-Et*.5,Mt.position.z=p.position.z-.026,g.rotation.x=-Rt;const se=1/(1+.066*L+(1-Ht)*.17);g.scale.setScalar(se);const Ee=1.114,ae=o.width/o.height,Jt=Math.max(Ee,(Math.cos(Rt)+.5*(Et+.16)*Math.sin(Rt)+.079)*ae*se);h.left=-Jt,h.right=Jt,h.top=Jt/ae,h.bottom=-Jt/ae,h.updateProjectionMatrix();let ue=Ht<1||Math.abs(C-M)+Math.abs(x-U)+Math.abs(L-Number(w))>7e-4;for(const[F,ee]of rt){const he=ee.dying!==void 0?s?0:1-ns((P-ee.dying)/235,0,1):1;if(!he){p.remove(ee.object,ee.shadow),rt.delete(F);continue}const ce=s?1:ns((P-ee.birth)/455,0,1);(he<1||ce<1)&&(ue=!0);const Pt=1-ce,N=ce<.81?1-(ce/.81)**2:.048*Math.sin(Math.PI*(ce-.81)/.19),E=.068+ee.layer*yt+ee.z,W=Pt*Pt*.3,ht=Pt*Pt*1.72+(1-he)*.24,vt=ee.x+W*Math.sin(ee.angle),ft=ee.y+ht;ee.object.position.set(vt,ft,E+.7*N+.4*(1-he)),ee.object.scale.setScalar(ee.size*ns(ce*4,0,1)*he),ee.object.rotation.set(Pt*.82,Pt*.5,ee.angle+Pt*1.5),ee.shadow.position.set(ee.x+.009,ee.y-.016,.067+ee.z*.7);const Bt=ee.size*1.32*he*(1-N)*(1-L);ee.shadow.scale.set(Bt,Bt,1),ee.shadow.visible=L<.95&&ce>.08}f.render(d,h),ue&&At()}function At(){!y&&!v&&(v=requestAnimationFrame(xt))}function Qt(){const{clientWidth:P,clientHeight:V}=o;!P||!V||(B=P,f.setPixelRatio(Math.min(2.5,devicePixelRatio||1,1550/Math.max(P,V))),f.setSize(P,V,!1),At())}const ie=new ResizeObserver(Qt);ie.observe(o),Qt();function G(P,V){const pt=document.createElement("canvas");pt.width=pt.height=112;const Rt=pt.getContext("2d");Rt.filter="blur(4px)",Rt.drawImage(V,13,13,86,86);const yt={shape:xR(V,P),material:new ho({map:Cc(V),vertexColors:!0,side:Vi,alphaTest:.16}),shadow:new ho({map:Cc(pt),transparent:!0,depthWrite:!1,color:2557696,opacity:.49})};return X.set(P,yt),yt}async function mt(P){const V=++S,pt=["masa",...P.extras];try{const[Rt,...yt]=await Promise.all(pt.map(ae=>(ot.has(ae)||ot.set(ae,yR(zc(ae))),ot.get(ae))));if(y||S!==V)return;const Et=performance.now(),Ht=P.salsa+":"+P.queso;if(Ht!==ct){const ae=Cc(SR(Rt,P.salsa,P.queso));dt?(dt.material.map?.dispose(),dt.material.map=ae):(dt=new pi(vR(Rt),new ho({map:ae,vertexColors:!0,side:Vi})),p.add(dt),K=Et),ct=Ht}const se=new Set;O=P.extras.length,O||(w=!1);let Ee=0;Ox(P).forEach(({id:ae,pieces:Jt},ue)=>{const{shape:F,material:ee,shadow:he}=X.get(ae)||G(ae,yt[ue]);Jt.forEach(({x:ce,y:Pt,angle:N,size:E},W)=>{const ht=ae+"-"+W;se.add(ht);const vt=rt.get(ht),ft=.005*ue+1e-4*W;if(vt){Object.assign(vt,{x:ce,y:Pt,angle:N,size:E,z:ft,layer:ue+1,dying:void 0});return}const Bt=new pi(F,ee),wt=new pi(D,he),qt=Et+(b?Math.min(680,18*Ee++):100+ue*90+W*11);p.add(Bt,wt),rt.set(ht,{object:Bt,shadow:wt,x:ce,y:Pt,angle:N,size:E,z:ft,birth:qt,layer:ue+1})})});for(const[ae,Jt]of rt)se.has(ae)||(Jt.dying??=Et);b||(b=!0,n()),At()}catch{y||a()}}return o.addEventListener("webglcontextlost",a),{update:mt,explode(P){w=P,At()},move(P,V){const pt=P/B*4.6;M+=pt,w||(U=ns(U+V/B*2.7,.015,1.318)),I=pt,A=performance.now(),At()},end(){performance.now()-A<70&&!s&&(M+=ns(I*2,-.55,.55)),At()},reset(){M=Math.round(C/(2*Math.PI))*Math.PI*2-.125,U=.335,At()},dispose(){y=!0,cancelAnimationFrame(v),ie.disconnect(),o.removeEventListener("webglcontextlost",a);for(const P of X.values()){P.shape.dispose();for(const V of[P.material,P.shadow])V.map?.dispose(),V.dispose()}dt&&(dt.material.map?.dispose(),dt.material.dispose(),dt.geometry.dispose()),Mt.material.map?.dispose(),Mt.material.dispose(),D.dispose(),f.dispose()}}}function Pc({pizza:o,split:n=!1}){return H.jsxs("div",{className:"mini"+(n?" separated":""),"aria-hidden":"true",children:[H.jsx("img",{alt:"",className:"crust",src:Lx("masa")}),o.salsa!=="tomate"&&H.jsx("div",{className:"sauce",style:{background:rn[o.salsa].tono}}),Ox(o).map(({id:a,pieces:s},u)=>s.map(({x:f,y:d,angle:h,size:g},p)=>H.jsx("img",{alt:"",src:zc(a),style:{width:g*50+"%",left:(f+1)*50+"%",top:(1-d)*50+"%",transform:"translate(-50%,-50%) translateZ(calc("+(u+1)+" * "+(n?"var(--space,22px)":"2px")+")) rotate("+-h+"rad)"}},a+p)))]})}function TR({pizza:o,expanded:n,zoom:a,split:s,explode:u,reset:f,baking:d}){const[h,g]=ye.useState(!1),[p,v]=ye.useState(!1),[m,S]=ye.useState({x:17,z:0}),y=ye.useRef(null),b=ye.useRef(null),C=ye.useRef(null),[M,x]=ye.useState(!1);ye.useEffect(()=>{try{b.current=ER(y.current,()=>v(!0),()=>g(!0))}catch{g(!0)}return()=>b.current?.dispose()},[]),ye.useEffect(()=>{b.current?.update(o)},[o]),ye.useEffect(()=>{b.current?.explode(s)},[s]);function U(){S({x:17,z:0}),b.current?.reset(),x(!1),u(!1)}ye.useEffect(U,[f]),ye.useEffect(()=>{const w=O=>{O.key==="Escape"&&n&&a(!1)};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[n,a]);function L(w,O){b.current?.move(w,O),h&&S(B=>({z:B.z-w*.54,x:Math.max(0,Math.min(73,B.x+O*.4))})),x(!0)}return H.jsxs("section",{className:"stage"+(n?" expanded":"")+(d?" baking":""),"aria-label":"Tu pizza en 3D",style:{backgroundImage:'url("'+Sr("mesa.webp")+'")'},children:[H.jsxs("div",{className:"three-tools",children:[M&&H.jsx("button",{"aria-label":"Centrar la pizza",title:"Centrar",onClick:U,children:H.jsx(ZE,{})}),H.jsx("button",{"aria-label":n?"Salir de pantalla completa":"Ampliar la pizza",onClick:()=>a(!n),children:n?H.jsx(IE,{}):H.jsx(PE,{})})]}),H.jsxs("div",{className:"viewport",role:"group","aria-label":"Gira la pizza con el dedo o las flechas del teclado. Arrastra en vertical para inclinar.",tabIndex:0,onKeyDown:w=>{w.key.startsWith("Arrow")&&(w.preventDefault(),L(w.key==="ArrowRight"?48:w.key==="ArrowLeft"?-48:0,w.key==="ArrowDown"?42:w.key==="ArrowUp"?-42:0))},onPointerDown:w=>{C.current={id:w.pointerId,x:w.clientX,y:w.clientY},w.currentTarget.setPointerCapture(w.pointerId)},onPointerMove:w=>{const O=C.current;!O||O.id!==w.pointerId||(L(w.clientX-O.x,w.clientY-O.y),O.x=w.clientX,O.y=w.clientY)},onLostPointerCapture:()=>{C.current=null,b.current?.end()},children:[H.jsx("canvas",{"aria-hidden":"true",ref:y,style:{opacity:p&&!h?1:0}}),(!p||h)&&H.jsx("div",{className:"alternative",style:{"--rx":(s?55:m.x)+"deg","--rz":m.z+"deg"},children:H.jsx(Pc,{pizza:o,split:s})})]}),H.jsxs("div",{className:"view-buttons",children:[H.jsxs("span",{children:[H.jsx(qE,{}),"Gira e inclina"]}),H.jsxs("button",{"aria-pressed":s,disabled:!o.extras.length,onClick:()=>u(!s),children:[s?H.jsx(_E,{}):H.jsx(DE,{}),s?"Juntar capas":"Ver capas"]})]})]})}function bR({title:o,close:n,children:a}){const s=ye.useRef(null);return ye.useEffect(()=>{const u=s.current;return u.showModal(),()=>u.close()},[]),ye.useEffect(()=>{s.current.scrollTop=0},[o]),H.jsx("dialog",{"aria-label":o,ref:s,onCancel:n,onClick:u=>{u.target===s.current&&n()},children:H.jsxs("div",{className:"paper",children:[H.jsxs("div",{className:"sheet-top",children:[H.jsx("h2",{children:o}),H.jsx("button",{"aria-label":"Cerrar",className:"round",onClick:n,children:H.jsx(Ux,{})})]}),a]})})}function AR({amount:o}){const[n,a]=ye.useState(0);return ye.useEffect(()=>{const s=window.setTimeout(()=>a(1),3100),u=window.setTimeout(()=>a(2),6500);return()=>{clearTimeout(s),clearTimeout(u)}},[]),H.jsxs("div",{className:"tracking",children:[H.jsx("img",{alt:"",src:Sr("gato.webp")}),H.jsx("h3",{"aria-live":"polite",children:["¡Manos a la masa!","Ya está en el horno","¡A recoger, humano!"][n]}),H.jsx("div",{className:"track",children:[Nx,AE,ep].map((s,u)=>H.jsxs("div",{className:n>=u?"done":"",children:[H.jsx(s,{}),["Preparación","Horno","Lista"][u]]},u))}),H.jsxs("p",{children:[nn.direccion," · ",qn(o)]}),H.jsx("p",{className:"notice",children:"Seguimiento simulado. El local no recibe pedidos ni pagos desde la demo."})]})}function RR(){const[o,n]=ye.useState(Lv),[a,s]=ye.useState(0),[u,f]=ye.useState(0),[d,h]=ye.useState(a1),[g,p]=ye.useState(null),[v,m]=ye.useState(null),[S,y]=ye.useState(0),[b,C]=ye.useState(!1),[M,x]=ye.useState(!1),[U,L]=ye.useState(0),[w,O]=ye.useState(""),[B,I]=ye.useState(!1),[K,A]=ye.useState(""),D=ye.useRef(0),[X,ot]=ye.useState(!1),rt=Uv[a],dt=Math.ceil(rt.items.length/8),ct=d.reduce((P,V)=>P+V.cantidad,0);ye.useEffect(()=>{try{localStorage.setItem(nn.clave,JSON.stringify(d))}catch{}},[d]);function j(P){A(P),window.clearTimeout(D.current),D.current=window.setTimeout(()=>A(""),3150)}function Y(P){s(P),f(0)}function nt(P,V=null){m(V),n(P),Y(0),L(pt=>pt+1),p(null),A(""),C(!1)}function Mt(P){const V=n1(o,P);if(typeof V=="string"){O(P),A(""),p("cambio");return}V!==o&&(o.receta?j("Ahora es una pizza a tu gusto. Precio recalculado por ingrediente."):A(""),V.extras.length||C(!1),n(V))}function xt(){B||(C(!1),I(!0),A(""),ot(v!==null),window.setTimeout(()=>{h(i1(d,o,v)),m(null),p("listo"),I(!1)},matchMedia("(prefers-reduced-motion: reduce)").matches?0:680))}function At(P,V){V===0?(h(d.filter((pt,Rt)=>P!==Rt)),v===P?m(null):v!==null&&P<v&&m(v-1)):V<=99&&h(d.map((pt,Rt)=>Rt===P?{...pt,cantidad:V}:pt))}function Qt(){g==="estado"?nt(fo()):p(null)}const ie=rn[o.salsa].nombre+" + "+rn[o.queso].nombre.toLowerCase(),G=o.receta?_l(o):ie,mt={cambio:"Cambiar ingrediente",carta:"La carta",bolsa:"Mi pedido",detalle:"Tu pizza",listo:X?"Cambios guardados":"¡Pizza añadida!",pago:"Recogida en el local",estado:"Pedido de prueba",info:nn.nombre};return H.jsxs(H.Fragment,{children:[H.jsxs("div",{className:"app",inert:B,children:[H.jsxs("header",{inert:M,children:[H.jsx("button",{className:"brand",onClick:()=>p("info"),children:H.jsx("img",{alt:nn.nombre,src:Sr("logo.webp")})}),H.jsxs("button",{className:"location",onClick:()=>p("info"),children:[H.jsx(Av,{}),nn.barrio]}),H.jsxs("nav",{children:[H.jsxs("button",{className:"book",onClick:()=>p("carta"),children:[H.jsx(pE,{}),"La carta"]}),H.jsxs("button",{className:"cart",onClick:()=>p("bolsa"),"aria-label":"Mi pedido, "+ct,children:[H.jsx(Dv,{}),H.jsx("span",{children:"Mi pedido"}),H.jsx("b",{children:ct},ct)]})]})]}),H.jsxs("main",{children:[H.jsx(TR,{pizza:o,expanded:M,zoom:x,split:b,explode:C,reset:U,baking:B}),H.jsx("section",{className:"controls",inert:M,"aria-label":"Personalizar pizza",children:H.jsxs("div",{className:"config",children:[H.jsxs("div",{className:"title",children:[H.jsxs("div",{children:[H.jsxs("h1",{children:[v===null?"Arma":"Edita"," tu"," ",H.jsxs("em",{children:["pizza",H.jsx("svg",{viewBox:"0 0 170 14",preserveAspectRatio:"none","aria-hidden":"true",children:H.jsx("path",{d:"M1 10Q75 -7 169 6Q97 5 36 14L43 10 2 14Z"})})]})]}),H.jsxs("p",{children:[nn.masa," ",H.jsx("span",{children:"·"})," ",nn.reposo]})]}),H.jsx("img",{src:Sr("gato.webp"),alt:""})]}),H.jsxs("div",{className:"adjust",children:[H.jsxs("button",{onClick:()=>Y(4),children:[H.jsx(Nx,{}),ie,H.jsx(rc,{})]}),H.jsxs("button",{onClick:()=>nt(fo(),v),children:[H.jsx(YE,{}),"Reiniciar"]})]}),H.jsx("div",{className:"tabs","aria-label":"Categorías",children:Uv.map(({titulo:P},V)=>H.jsx("button",{"aria-pressed":a===V,onClick:()=>Y(V),children:P},V))}),H.jsxs("div",{className:"choices",children:[rt.items.slice(u*8,(u+1)*8).map(P=>{const V=rn[P],pt=Ic(o).includes(P),Rt=V.grupo==="salsa"||V.grupo==="queso",yt=pt?Rt?ep:Rv:wv;return H.jsxs("button",{className:"ingredient","aria-pressed":pt,onClick:()=>Mt(P),"aria-label":(Rt?"Elegir ":pt?"Quitar ":"Añadir ")+V.nombre+", "+qn(V.precio),children:[H.jsx("span",{className:"sign",children:H.jsx(yt,{})}),H.jsx("img",{src:zc(P),alt:""}),H.jsx("strong",{children:V.nombre}),H.jsxs("span",{className:"cost",children:["+",qn(V.precio)]})]},P)}),dt>1&&u===1&&H.jsxs("button",{className:"prev",onClick:()=>f(0),children:[H.jsx(xE,{})," Anterior"]})]},a+"-"+u),H.jsxs("div",{className:"limits",children:[a===4?H.jsx("span",{children:"Elige una salsa y un queso para la base."}):H.jsxs(H.Fragment,{children:[H.jsxs("span",{children:["Carnes y otros"," ",H.jsxs("b",{children:[np(o,"extra"),"/",nn.limites.extra]})]}),H.jsx("i",{}),H.jsxs("span",{children:["Vegetales"," ",H.jsxs("b",{children:[np(o,"verdura"),"/",nn.limites.verdura]})]})]}),dt>1&&H.jsxs("button",{onClick:()=>f(u?0:1),children:[u?"Volver":"Ver más",H.jsx(rc,{})]})]}),H.jsxs("div",{className:"checkout",children:[H.jsxs("button",{className:"receipt",onClick:()=>p("detalle"),children:[H.jsxs("span",{children:[o.receta?G:"Mi pizza",!o.receta&&H.jsxs("small",{children:[" ","· ",o.extras.length," extra",o.extras.length===1?"":"s"]})]}),H.jsxs("span",{children:["Ver detalle ",H.jsx(yE,{})]})]}),H.jsxs("button",{className:"primary",onClick:xt,children:[H.jsx(Dv,{}),v!==null?"Guardar cambios":"Añadir al pedido",H.jsx("b",{"aria-live":"polite",children:qn(xr(o))},xr(o)),H.jsx(dr,{})]}),v!==null?H.jsx("button",{className:"subtle",onClick:()=>{nt(Lv()),p("bolsa")},children:"Cancelar edición"}):H.jsxs("button",{className:"subtle",onClick:()=>p("info"),children:[H.jsx(CE,{})," Demo de Nodo Studio · Sin pedidos reales"]})]})]})})]})]}),H.jsx("div",{role:"status",className:"toast"+(K?" visible":""),children:K}),g&&H.jsxs(bR,{title:mt[g],close:Qt,children:[g==="cambio"&&H.jsxs(H.Fragment,{children:[H.jsxs("p",{children:["Ya tienes tres ",rn[w].grupo==="extra"?"extras de carnes y otros":"vegetales",". ¿Cuál cambiamos por ",rn[w].nombre.toLowerCase(),"?"]}),H.jsx("div",{className:"recipes",children:o.extras.filter(P=>rn[P].grupo===rn[w].grupo).map(P=>{const V={salsa:o.salsa,queso:o.queso,extras:[...o.extras.filter(pt=>pt!==P),w]};return H.jsxs("button",{onClick:()=>{n(V),Qt(),o.receta&&j("Precio recalculado por ingrediente.")},children:[H.jsx("img",{className:"swap",src:zc(P),alt:""}),H.jsxs("div",{children:[H.jsx("h3",{children:rn[P].nombre}),H.jsxs("span",{children:["Nuevo total de ",qn(xr(V))]})]}),H.jsx(rc,{})]},P)})}),o.receta&&H.jsx("p",{children:"Al modificar una receta de la casa, el precio pasa a calcularse por ingrediente."}),H.jsx("button",{className:"secondary",onClick:Qt,children:"Mantener mi pizza"})]}),g==="carta"&&H.jsxs(H.Fragment,{children:[H.jsx("p",{children:"Elige una de las favoritas del gato para verla en 3D. Si cambias la receta, se calcula el precio por ingrediente."}),H.jsx("div",{className:"recipes",children:Object.entries(ls).map(([P,V])=>H.jsxs("button",{onClick:()=>nt(Ov(P),v),children:[H.jsx("img",{src:Sr("carta/"+P+".webp"),alt:""}),H.jsxs("div",{children:[H.jsxs("h3",{children:[V.nombre," ",H.jsx("b",{children:qn(V.precio)})]}),H.jsx("span",{children:sc(Ov(P))})]}),H.jsx(rc,{})]},P))})]}),g==="detalle"&&H.jsxs(H.Fragment,{children:[H.jsxs("div",{className:"preview",children:[H.jsx(Pc,{pizza:o}),H.jsxs("div",{children:[H.jsx("h3",{children:_l(o)}),H.jsxs("p",{children:[nn.masa," · ",nn.reposo]})]})]}),o.receta?H.jsxs("p",{children:[sc(o),". Precio de carta."]}):H.jsxs(H.Fragment,{children:[H.jsxs("div",{className:"row",children:["Masa de 280 g",H.jsx("b",{children:qn(nn.precio)})]}),Ic(o).map((P,V)=>H.jsxs("div",{className:"row",children:[rn[P].nombre,H.jsx("b",{children:qn(rn[P].precio)}),H.jsx("button",{"aria-label":V<2?"Cambiar "+rn[P].nombre:"Eliminar "+rn[P].nombre,onClick:()=>{V<2?(Y(4),Qt()):Mt(P)},children:V<2?H.jsx(Cv,{}):H.jsx(Ux,{})})]},P))]}),H.jsxs("div",{className:"total",children:["Total ",H.jsx("b",{children:qn(xr(o))})]}),H.jsxs("button",{className:"primary",onClick:Qt,children:["Seguir personalizando ",H.jsx(dr,{})]})]}),g==="listo"&&H.jsxs(H.Fragment,{children:[H.jsxs("div",{className:"finished",style:{backgroundImage:'url("'+Sr("mesa.webp")+'")'},children:[H.jsx(Pc,{pizza:o}),H.jsx("span",{children:H.jsx(ep,{})})]}),H.jsxs("div",{className:"total",children:[_l(o)," ",H.jsx("b",{children:qn(xr(o))})]}),H.jsx("p",{children:sc(o)}),H.jsxs("button",{className:"primary",onClick:()=>p("bolsa"),children:["Ver pedido ",H.jsx("b",{children:qn(oc(d))}),H.jsx(dr,{})]}),H.jsx("button",{className:"secondary",onClick:()=>nt(fo()),children:"Crear otra pizza"})]}),g==="bolsa"&&(d.length===0?H.jsxs("div",{className:"empty",children:[H.jsx("img",{src:Sr("gato.webp"),alt:""}),H.jsx("h3",{children:"Tu bolsa está vacía, humano."}),H.jsxs("button",{className:"primary",onClick:Qt,children:["Armar mi pizza ",H.jsx(dr,{})]})]}):H.jsxs(H.Fragment,{children:[d.map(({pizza:P,cantidad:V},pt)=>H.jsxs("div",{className:"line",children:[H.jsx(Pc,{pizza:P}),H.jsxs("div",{children:[H.jsxs("h3",{children:[_l(P)," ",H.jsx("b",{children:qn(xr(P)*V)})]}),H.jsx("p",{children:sc(P)}),H.jsxs("div",{className:"actions",children:[H.jsx("button",{"aria-label":"Restar una",onClick:()=>At(pt,V-1),children:V===1?H.jsx(t1,{}):H.jsx(Rv,{})}),V,H.jsx("button",{"aria-label":"Sumar una",disabled:V>=99,onClick:()=>At(pt,V+1),children:H.jsx(wv,{})}),H.jsxs("button",{onClick:()=>nt(P,pt),children:[H.jsx(Cv,{}),"Editar"]})]})]})]},pt)),H.jsxs("div",{className:"total",children:["Total ",H.jsx("b",{children:qn(oc(d))})]}),H.jsxs("button",{className:"primary",onClick:()=>p("pago"),children:["Continuar ",H.jsx(dr,{})]}),H.jsx("button",{className:"secondary",onClick:()=>nt(fo()),children:"Crear otra pizza"})]})),g==="pago"&&H.jsxs(H.Fragment,{children:[H.jsxs("div",{className:"pickup",children:[H.jsx(JE,{}),H.jsxs("div",{children:[H.jsx("h3",{children:nn.nombre}),H.jsxs("p",{children:[nn.direccion,H.jsx("br",{}),nn.barrio]})]})]}),d.map((P,V)=>H.jsxs("div",{className:"row",children:[P.cantidad," × ",_l(P.pizza),H.jsx("b",{children:qn(P.cantidad*xr(P.pizza))})]},V)),H.jsxs("div",{className:"total",children:["Total ",H.jsx("b",{children:qn(oc(d))})]}),H.jsx("p",{className:"notice",children:"Esta prueba no envía datos al local ni realiza ningún cobro."}),H.jsxs("button",{className:"primary",onClick:()=>{y(oc(d)),h([]),m(null),p("estado")},children:["Simular pedido ",H.jsx(dr,{})]}),H.jsx("button",{className:"secondary",onClick:()=>p("bolsa"),children:"Volver al pedido"})]}),g==="estado"&&H.jsxs(H.Fragment,{children:[H.jsx(AR,{amount:S}),H.jsxs("button",{className:"primary",onClick:Qt,children:["Volver a empezar ",H.jsx(dr,{})]})]}),g==="info"&&H.jsxs(H.Fragment,{children:[H.jsx("div",{className:"stamp",children:"¡Atención, humanos!"}),H.jsx("p",{children:"Masa integral con harina italiana y 72 horas de reposo. Amasada a pata y hecha con garras en Canillejas."}),H.jsxs("div",{className:"contacts",children:[H.jsxs("p",{children:[H.jsx(Av,{}),nn.direccion," · ",nn.barrio]}),H.jsxs("p",{children:[H.jsx(TE,{}),H.jsxs("span",{children:["Lunes a jueves de 18:30 a 23:30",H.jsx("br",{}),"Viernes a domingo de 13:00 a 16:30 y de 19:30 a 00:30"]})]}),H.jsxs("p",{children:[H.jsx(GE,{}),nn.tel]}),H.jsxs("p",{children:[H.jsx(UE,{}),nn.correo]}),H.jsxs("p",{children:[H.jsx(dE,{}),nn.instagram]})]}),H.jsx("p",{className:"notice",children:"Demo de Nodo Studio. La escena 3D es ilustrativa. Consulta precios, disponibilidad y alérgenos con la pizzería. La simulación no envía pedidos ni procesa pagos."}),H.jsxs("button",{className:"primary",onClick:()=>p("carta"),children:["Explorar la carta ",H.jsx(dr,{})]})]})]})]})}aE.createRoot(document.getElementById("root")).render(H.jsx(RR,{}));
