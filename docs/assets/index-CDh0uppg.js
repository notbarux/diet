(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function $c(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Qe={},Rr=[],Gn=()=>{},xp=()=>!1,Ol=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Ll=t=>t.startsWith("onUpdate:"),wt=Object.assign,qc=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},vy=Object.prototype.hasOwnProperty,Ue=(t,e)=>vy.call(t,e),fe=Array.isArray,zs=t=>Ho(t)==="[object Map]",Is=t=>Ho(t)==="[object Set]",ud=t=>Ho(t)==="[object Date]",Ae=t=>typeof t=="function",rt=t=>typeof t=="string",es=t=>typeof t=="symbol",ze=t=>t!==null&&typeof t=="object",Mp=t=>(ze(t)||Ae(t))&&Ae(t.then)&&Ae(t.catch),Op=Object.prototype.toString,Ho=t=>Op.call(t),wy=t=>Ho(t).slice(8,-1),Lp=t=>Ho(t)==="[object Object]",jc=t=>rt(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,uo=$c(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Fl=t=>{const e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},Ey=/-\w/g,kn=Fl(t=>t.replace(Ey,e=>e.slice(1).toUpperCase())),Iy=/\B([A-Z])/g,or=Fl(t=>t.replace(Iy,"-$1").toLowerCase()),Fp=Fl(t=>t.charAt(0).toUpperCase()+t.slice(1)),Au=Fl(t=>t?`on${Fp(t)}`:""),Wn=(t,e)=>!Object.is(t,e),Qa=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},Up=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Wo=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let cd;const Ul=()=>cd||(cd=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function qn(t){if(fe(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],r=rt(s)?Sy(s):qn(s);if(r)for(const i in r)e[i]=r[i]}return e}else if(rt(t)||ze(t))return t}const Ty=/;(?![^(]*\))/g,by=/:([^]+)/,Ay=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Sy(t){const e={};return t.replace(Ay,n=>n.startsWith("/*")?"":n).split(Ty).forEach(n=>{if(n){const s=n.split(by);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function Oe(t){let e="";if(rt(t))e=t;else if(fe(t))for(let n=0;n<t.length;n++){const s=Oe(t[n]);s&&(e+=s+" ")}else if(ze(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Cy="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",ky=$c(Cy);function $p(t){return!!t||t===""}function Ry(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let r=0;s&&r<t.length;r++)s=Ts(t[r],e[r],n);return s}function hd(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),r=new Uint8Array(s.length);for(const i of t){let o=-1;for(let l=0;l<s.length;l++)if(!r[l]&&Ts(i,s[l],n)){o=l;break}if(o<0)return!1;r[o]=1}return!0}function Py(t,e,n){let s=zs(t),r=zs(e);if(s||r||(s=Is(t),r=Is(e),s||r))return s&&r?hd(t,e,n):!1;const i=Object.keys(t).length,o=Object.keys(e).length;if(i!==o)return!1;for(const l in t){const u=t.hasOwnProperty(l),h=e.hasOwnProperty(l);if(u&&!h||!u&&h||!Ts(t[l],e[l],n))return!1}return String(t)===String(e)}function dd(t,e,n,s){n||(n=[new Map,new Map]);const[r,i]=n;if(r.has(t)||i.has(e))return r.get(t)===e&&i.get(e)===t;r.set(t,e),i.set(e,t);const o=s(t,e,n);return r.delete(t),i.delete(e),o}function Ts(t,e,n){if(t===e)return!0;let s=ud(t),r=ud(e);return s||r?s&&r?t.getTime()===e.getTime():!1:(s=es(t),r=es(e),s||r?t===e:(s=fe(t),r=fe(e),s||r?s&&r?dd(t,e,n,Ry):!1:(s=ze(t),r=ze(e),s||r?!s||!r?!1:dd(t,e,n,Py):String(t)===String(e))))}function Bc(t,e){return t.findIndex(n=>Ts(n,e))}const qp=t=>!!(t&&t.__v_isRef===!0),M=t=>rt(t)?t:t==null?"":fe(t)||ze(t)&&(t.toString===Op||!Ae(t.toString))?qp(t)?M(t.value):JSON.stringify(t,jp,2):String(t),jp=(t,e)=>qp(e)?jp(t,e.value):zs(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,r],i)=>(n[Su(s,i)+" =>"]=r,n),{})}:Is(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>Su(n))}:es(e)?Su(e):ze(e)&&!fe(e)&&!Lp(e)?String(e):e,Su=(t,e="")=>{var n;return es(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pt;class Bp{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Pt&&(Pt.active?(this.parent=Pt,this.index=(Pt.scopes||(Pt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const r=this.scopes.slice();for(e=0,n=r.length;e<n;e++)r[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Pt;try{return Pt=this,e()}finally{Pt=n}}}on(){++this._on===1&&(this.prevScope=Pt,Pt=this)}off(){if(this._on>0&&--this._on===0){if(Pt===this)Pt=this.prevScope;else{let e=Pt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(n=0,s=r.length;n<s;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function Dy(t){return new Bp(t)}function Vy(){return Pt}let Je;const Cu=new WeakSet;class zp{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pt&&(Pt.active?Pt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Cu.has(this)&&(Cu.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Wp(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,fd(this),Kp(this);const e=Je,n=Rn;Je=this,Rn=!0;try{return this.fn()}finally{Gp(this),Je=e,Rn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Wc(e);this.deps=this.depsTail=void 0,fd(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Cu.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Zu(this)&&this.run()}get dirty(){return Zu(this)}}let Hp=0,co,ho;function Wp(t,e=!1){if(t.flags|=8,e){t.next=ho,ho=t;return}t.next=co,co=t}function zc(){Hp++}function Hc(){if(--Hp>0)return;if(ho){let e=ho;for(ho=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;co;){let e=co;for(co=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function Kp(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Gp(t){let e,n=t.depsTail,s=n;for(;s;){const r=s.prevDep;s.version===-1?(s===n&&(n=r),Wc(s),Ny(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r}t.deps=e,t.depsTail=n}function Zu(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Qp(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Qp(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===So)||(t.globalVersion=So,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Zu(t))))return;t.flags|=2;const e=t.dep,n=Je,s=Rn;Je=t,Rn=!0;try{Kp(t);const r=t.fn(t._value);(e.version===0||Wn(r,t._value))&&(t.flags|=128,t._value=r,e.version++)}catch(r){throw e.version++,r}finally{Je=n,Rn=s,Gp(t),t.flags&=-3}}function Wc(t,e=!1){const{dep:n,prevSub:s,nextSub:r}=t;if(s&&(s.nextSub=r,t.prevSub=void 0),r&&(r.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Wc(i,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Ny(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Rn=!0;const Jp=[];function ts(){Jp.push(Rn),Rn=!1}function ns(){const t=Jp.pop();Rn=t===void 0?!0:t}function fd(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Je;Je=void 0;try{e()}finally{Je=n}}}let So=0;class xy{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Kc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Je||!Rn||Je===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Je)n=this.activeLink=new xy(Je,this),Je.deps?(n.prevDep=Je.depsTail,Je.depsTail.nextDep=n,Je.depsTail=n):Je.deps=Je.depsTail=n,Xp(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Je.depsTail,n.nextDep=void 0,Je.depsTail.nextDep=n,Je.depsTail=n,Je.deps===n&&(Je.deps=s)}return n}trigger(e){this.version++,So++,this.notify(e)}notify(e){zc();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Hc()}}}function Xp(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)Xp(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const ec=new WeakMap,Vr=Symbol(""),tc=Symbol(""),Co=Symbol("");function jt(t,e,n){if(Rn&&Je){let s=ec.get(t);s||ec.set(t,s=new Map);let r=s.get(n);r||(s.set(n,r=new Kc),r.map=s,r.key=n),r.track()}}function _s(t,e,n,s,r,i){const o=ec.get(t);if(!o){So++;return}const l=u=>{u&&u.trigger()};if(zc(),e==="clear")o.forEach(l);else{const u=fe(t),h=u&&jc(n);if(u&&n==="length"){const p=Number(s);o.forEach((g,w)=>{(w==="length"||w===Co||!es(w)&&w>=p)&&l(g)})}else switch((n!==void 0||o.has(void 0))&&l(o.get(n)),h&&l(o.get(Co)),e){case"add":u?h&&l(o.get("length")):(l(o.get(Vr)),zs(t)&&l(o.get(tc)));break;case"delete":u||(l(o.get(Vr)),zs(t)&&l(o.get(tc)));break;case"set":zs(t)&&l(o.get(Vr));break}}Hc()}function li(t){const e=$e(t);return e===t||(jt(e,"iterate",Co),mn(t))?e:ss(t)?Hs(t)?e.map(n=>Ys(gn(n))):e.map(Ys):e.map(gn)}function $l(t){return jt(t=$e(t),"iterate",Co),t}function Bn(t,e){return ss(t)?Ys(Hs(t)?gn(e):e):gn(e)}const My={__proto__:null,[Symbol.iterator](){return ku(this,Symbol.iterator,t=>Bn(this,t))},concat(...t){return li(this).concat(...t.map(e=>fe(e)?li(e):e))},entries(){return ku(this,"entries",t=>(t[1]=Bn(this,t[1]),t))},every(t,e){return fs(this,"every",t,e,void 0,arguments)},filter(t,e){return fs(this,"filter",t,e,n=>n.map(s=>Bn(this,s)),arguments)},find(t,e){return fs(this,"find",t,e,n=>Bn(this,n),arguments)},findIndex(t,e){return fs(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return fs(this,"findLast",t,e,n=>Bn(this,n),arguments)},findLastIndex(t,e){return fs(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return fs(this,"forEach",t,e,void 0,arguments)},includes(...t){return Ru(this,"includes",t)},indexOf(...t){return Ru(this,"indexOf",t)},join(t){return li(this).join(t)},lastIndexOf(...t){return Ru(this,"lastIndexOf",t)},map(t,e){return fs(this,"map",t,e,void 0,arguments)},pop(){return Xi(this,"pop")},push(...t){return Xi(this,"push",t)},reduce(t,...e){return md(this,"reduce",t,e)},reduceRight(t,...e){return md(this,"reduceRight",t,e)},shift(){return Xi(this,"shift")},some(t,e){return fs(this,"some",t,e,void 0,arguments)},splice(...t){return Xi(this,"splice",t)},toReversed(){return li(this).toReversed()},toSorted(t){return li(this).toSorted(t)},toSpliced(...t){return li(this).toSpliced(...t)},unshift(...t){return Xi(this,"unshift",t)},values(){return ku(this,"values",t=>Bn(this,t))}};function ku(t,e,n){const s=$l(t),r=s[e],i=r.call(s);if(s!==t&&!mn(t)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>pd(i.next(),n),r!==Yp[e]&&Object.defineProperties(o,{return:{get(){const l=i.return;return typeof l=="function"?l.bind(i):l}},throw:{get(){const l=i.throw;return typeof l=="function"?l.bind(i):l}}}),o}i._next=i.next,i.next=()=>pd(i._next(),n)}return i}function pd(t,e){return t.done||(t.value=e(t.value)),t}const Yp=Array.prototype;function fs(t,e,n,s,r,i){const o=$l(t),l=o!==t&&!mn(t),u=o[e];if(u!==Yp[e]){const g=u.apply(t,i);return l?gn(g):g}let h=n;o!==t&&(l?h=function(g,w){return n.call(this,Bn(t,g),w,t)}:n.length>2&&(h=function(g,w){return n.call(this,g,w,t)}));const p=u.call(o,h,s);return l&&r?r(p):p}function md(t,e,n,s){const r=$l(t),i=r!==t&&!mn(t);let o=n,l=!1;r!==t&&(i?(l=s.length===0,o=function(h,p,g){return l&&(l=!1,h=Bn(t,h)),n.call(this,h,Bn(t,p),g,t)}):n.length>3&&(o=function(h,p,g){return n.call(this,h,p,g,t)}));const u=r[e](o,...s);return l?Bn(t,u):u}function Ru(t,e,n){const s=$e(t);jt(s,"iterate",Co);const r=s[e](...n);return(r===-1||r===!1)&&Xc(n[0])?(n[0]=$e(n[0]),s[e](...n)):r}function Xi(t,e,n=[]){ts(),zc();const s=$e(t)[e].apply(t,n);return Hc(),ns(),s}const Oy=$c("__proto__,__v_isRef,__isVue"),Zp=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(es));function Ly(t){es(t)||(t=String(t));const e=$e(this);return jt(e,"has",t),e.hasOwnProperty(t)}class em{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const r=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(r?i?Ky:rm:i?sm:nm).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=fe(e);if(!r){let u;if(o&&(u=My[n]))return u;if(n==="hasOwnProperty")return Ly}const l=Reflect.get(e,n,zt(e)?e:s);if((es(n)?Zp.has(n):Oy(n))||(r||jt(e,"get",n),i))return l;if(zt(l)){const u=o&&jc(n)?l:l.value;return r&&ze(u)?sc(u):u}return ze(l)?r?sc(l):Qc(l):l}}class tm extends em{constructor(e=!1){super(!1,e)}set(e,n,s,r){let i=e[n];const o=fe(e)&&jc(n);if(!this._isShallow){const h=ss(i);if(!mn(s)&&!ss(s)&&(i=$e(i),s=$e(s)),!o&&zt(i)&&!zt(s))return h||(i.value=s),!0}const l=o?Number(n)<e.length:Ue(e,n),u=Reflect.set(e,n,s,zt(e)?e:r);return e===$e(r)&&u&&(l?Wn(s,i)&&_s(e,"set",n,s):_s(e,"add",n,s)),u}deleteProperty(e,n){const s=Ue(e,n);e[n];const r=Reflect.deleteProperty(e,n);return r&&s&&_s(e,"delete",n,void 0),r}has(e,n){const s=Reflect.has(e,n);return(!es(n)||!Zp.has(n))&&jt(e,"has",n),s}ownKeys(e){return jt(e,"iterate",fe(e)?"length":Vr),Reflect.ownKeys(e)}}class Fy extends em{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Uy=new tm,$y=new Fy,qy=new tm(!0);const nc=t=>t,Va=t=>Reflect.getPrototypeOf(t);function jy(t,e,n){return function(...s){const r=this.__v_raw,i=$e(r),o=zs(i),l=t==="entries"||t===Symbol.iterator&&o,u=t==="keys"&&o,h=r[t](...s),p=n?nc:e?Ys:gn;return!e&&jt(i,"iterate",u?tc:Vr),wt(Object.create(h),{next(){const{value:g,done:w}=h.next();return w?{value:g,done:w}:{value:l?[p(g[0]),p(g[1])]:p(g),done:w}}})}}function Na(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function By(t,e){const n={get(r){const i=this.__v_raw,o=$e(i),l=$e(r);t||(Wn(r,l)&&jt(o,"get",r),jt(o,"get",l));const{has:u}=Va(o),h=e?nc:t?Ys:gn;if(u.call(o,r))return h(i.get(r));if(u.call(o,l))return h(i.get(l));i!==o&&i.get(r)},get size(){const r=this.__v_raw;return!t&&jt($e(r),"iterate",Vr),r.size},has(r){const i=this.__v_raw,o=$e(i),l=$e(r);return t||(Wn(r,l)&&jt(o,"has",r),jt(o,"has",l)),r===l?i.has(r):i.has(r)||i.has(l)},forEach(r,i){const o=this,l=o.__v_raw,u=$e(l),h=e?nc:t?Ys:gn;return!t&&jt(u,"iterate",Vr),l.forEach((p,g)=>r.call(i,h(p),h(g),o))}};return wt(n,t?{add:Na("add"),set:Na("set"),delete:Na("delete"),clear:Na("clear")}:{add(r){const i=$e(this),o=Va(i),l=$e(r),u=!e&&!mn(r)&&!ss(r)?l:r;return o.has.call(i,u)||Wn(r,u)&&o.has.call(i,r)||Wn(l,u)&&o.has.call(i,l)||(i.add(u),_s(i,"add",u,u)),this},set(r,i){!e&&!mn(i)&&!ss(i)&&(i=$e(i));const o=$e(this),{has:l,get:u}=Va(o);let h=l.call(o,r);h||(r=$e(r),h=l.call(o,r));const p=u.call(o,r);return o.set(r,i),h?Wn(i,p)&&_s(o,"set",r,i):_s(o,"add",r,i),this},delete(r){const i=$e(this),{has:o,get:l}=Va(i);let u=o.call(i,r);u||(r=$e(r),u=o.call(i,r)),l&&l.call(i,r);const h=i.delete(r);return u&&_s(i,"delete",r,void 0),h},clear(){const r=$e(this),i=r.size!==0,o=r.clear();return i&&_s(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=jy(r,t,e)}),n}function Gc(t,e){const n=By(t,e);return(s,r,i)=>r==="__v_isReactive"?!t:r==="__v_isReadonly"?t:r==="__v_isShallow"?e:r==="__v_raw"?s:Reflect.get(Ue(n,r)&&r in s?n:s,r,i)}const zy={get:Gc(!1,!1)},Hy={get:Gc(!1,!0)},Wy={get:Gc(!0,!1)};const nm=new WeakMap,sm=new WeakMap,rm=new WeakMap,Ky=new WeakMap;function Gy(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Qc(t){return ss(t)?t:Jc(t,!1,Uy,zy,nm)}function Qy(t){return Jc(t,!1,qy,Hy,sm)}function sc(t){return Jc(t,!0,$y,Wy,rm)}function Jc(t,e,n,s,r){if(!ze(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const i=r.get(t);if(i)return i;const o=Gy(wy(t));if(o===0)return t;const l=new Proxy(t,o===2?s:n);return r.set(t,l),l}function Hs(t){return ss(t)?Hs(t.__v_raw):!!(t&&t.__v_isReactive)}function ss(t){return!!(t&&t.__v_isReadonly)}function mn(t){return!!(t&&t.__v_isShallow)}function Xc(t){return t?!!t.__v_raw:!1}function $e(t){const e=t&&t.__v_raw;return e?$e(e):t}function im(t){return!Ue(t,"__v_skip")&&Object.isExtensible(t)&&Up(t,"__v_skip",!0),t}const gn=t=>ze(t)?Qc(t):t,Ys=t=>ze(t)?sc(t):t;function zt(t){return t?t.__v_isRef===!0:!1}function ke(t){return Jy(t,!1)}function Jy(t,e){return zt(t)?t:new Xy(t,e)}class Xy{constructor(e,n){this.dep=new Kc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:$e(e),this._value=n?e:gn(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||mn(e)||ss(e);e=s?e:$e(e),Wn(e,n)&&(this._rawValue=e,this._value=s?e:gn(e),this.dep.trigger())}}function ue(t){return zt(t)?t.value:t}const Yy={get:(t,e,n)=>e==="__v_raw"?t:ue(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const r=t[e];return zt(r)&&!zt(n)?(r.value=n,!0):Reflect.set(t,e,n,s)}};function om(t){return Hs(t)?t:new Proxy(t,Yy)}class Zy{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Kc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=So-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Je!==this)return Wp(this,!0),!0}get value(){const e=this.dep.track();return Qp(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function ev(t,e,n=!1){let s,r;return Ae(t)?s=t:(s=t.get,r=t.set),new Zy(s,r,n)}const xa={},ll=new WeakMap;let Sr;function tv(t,e=!1,n=Sr){if(n){let s=ll.get(n);s||ll.set(n,s=[]),s.push(t)}}function nv(t,e,n=Qe){const{immediate:s,deep:r,once:i,scheduler:o,augmentJob:l,call:u}=n,h=Z=>r?Z:mn(Z)||r===!1||r===0?ys(Z,1):ys(Z);let p,g,w,P,N=!1,F=!1;if(zt(t)?(g=()=>t.value,N=mn(t)):Hs(t)?(g=()=>h(t),N=!0):fe(t)?(F=!0,N=t.some(Z=>Hs(Z)||mn(Z)),g=()=>t.map(Z=>{if(zt(Z))return Z.value;if(Hs(Z))return h(Z);if(Ae(Z))return u?u(Z,2):Z()})):Ae(t)?e?g=u?()=>u(t,2):t:g=()=>{if(w){ts();try{w()}finally{ns()}}const Z=Sr;Sr=p;try{return u?u(t,3,[P]):t(P)}finally{Sr=Z}}:g=Gn,e&&r){const Z=g,Ie=r===!0?1/0:r;g=()=>ys(Z(),Ie)}const $=Vy(),ne=()=>{p.stop(),$&&$.active&&qc($.effects,p)};if(i&&e){const Z=e;e=(...Ie)=>{try{return Z(...Ie)}finally{ne()}}}let Q=F?new Array(t.length).fill(xa):xa;const se=Z=>{if(!(!(p.flags&1)||!p.dirty&&!Z))if(e){const Ie=p.run();if(Z||r||N||(F?Ie.some((Ne,k)=>Wn(Ne,Q[k])):Wn(Ie,Q))){const Ne=Sr;ts();try{w&&w(),Sr=p;const k=[Ie,Q===xa?void 0:F&&Q[0]===xa?[]:Q,P];Q=Ie,u?u(e,3,k):e(...k)}finally{Sr=Ne,ns()}}}else p.run()};return l&&l(se),p=new zp(g),p.scheduler=o?()=>o(se,!1):se,P=Z=>tv(Z,!1,p),w=p.onStop=()=>{const Z=ll.get(p);if(Z){if(u)u(Z,4);else for(const Ie of Z)Ie();ll.delete(p)}},e?s?se(!0):Q=p.run():o?o(se.bind(null,!0),!0):p.run(),ne.pause=p.pause.bind(p),ne.resume=p.resume.bind(p),ne.stop=ne,ne}function ys(t,e=1/0,n){if(e<=0||!ze(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,zt(t))ys(t.value,e,n);else if(fe(t))for(let s=0;s<t.length;s++)ys(t[s],e,n);else if(Is(t)||zs(t))t.forEach(s=>{ys(s,e,n)});else if(Lp(t)){for(const s in t)ys(t[s],e,n);for(const s of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,s)&&ys(t[s],e,n)}return t}/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ko(t,e,n,s){try{return s?t(...s):t()}catch(r){ql(r,e,n)}}function Nn(t,e,n,s){if(Ae(t)){const r=Ko(t,e,n,s);return r&&Mp(r)&&r.catch(i=>{ql(i,e,n,void 0,!0)}),r}if(fe(t)){const r=[];for(let i=0;i<t.length;i++)r.push(Nn(t[i],e,n,s));return r}}function ql(t,e,n,s=!0,r=!1){const i=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:l}=e&&e.appContext.config||Qe;if(e){let u=e.parent;const h=e.proxy,p=`https://vuejs.org/error-reference/#runtime-${n}`;for(;u;){const g=u.ec;if(g&&!u.isUnmounted&&(!r||u.scope.active)){for(let w=0;w<g.length;w++)if(g[w](t,h,p)===!1)return}u=u.parent}if(o){ts(),Ko(o,null,10,[t,h,p]),ns();return}}sv(t,n,i,s,l)}function sv(t,e,n,s=!0,r=!1){if(r)throw t;console.error(t)}const Jt=[];let An=-1;const zn=[];let Fs=null,di=0;const am=Promise.resolve();let ul=null;function cl(t){const e=ul||am;return t?e.then(this?t.bind(this):t):e}function rv(t){let e=An+1,n=Jt.length;for(;e<n;){const s=e+n>>>1,r=Jt[s],i=ko(r);i<t||i===t&&r.flags&2?e=s+1:n=s}return e}function Yc(t){if(!(t.flags&1)){const e=ko(t),n=Jt[Jt.length-1];!n||!(t.flags&2)&&e>=ko(n)?Jt.push(t):Jt.splice(rv(e),0,t),t.flags|=1,lm()}}function lm(){ul||(ul=am.then(hm))}function iv(t){if(!fe(t))Fs&&t.id===-1?Fs.splice(di+1,0,t):t.flags&1||(zn.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)zn.push(t[e]);lm()}function um(t,e,n,s=An+1){for(;s<Jt.length;s++){const r=Jt[s];if(r&&r.flags&2){if(t&&r.id!==t.uid||e!==void 0&&!(r.id>=e))continue;Jt.splice(s,1),s=t?s-1:An,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function cm(t,e,n=0){if(zn.length){let s=zn,r=0;if(e){s=[];for(let o=0;o<zn.length;o++){const l=zn[o];(l.i!==void 0?!l.i||l.i.uid<n:e.has(l))?zn[r++]=l:s.push(l)}}const i=[...new Set(s)].sort((o,l)=>ko(o)-ko(l));if(zn.length=r,Fs){for(let o=0;o<i.length;o++)Fs.push(i[o]);return}for(Fs=i,di=0;di<Fs.length;di++){const o=Fs[di];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Fs=null,di=0}}let Pu=!1;function ov(t,e){if(Pu){t();return}const n=e===void 0?void 0:new Set(zn);t(),Pu=!0;try{um(void 0,e),cm(void 0,n,e)}finally{Pu=!1}}const ko=t=>t.id==null?t.flags&2?-1:1/0:t.id;function hm(t){try{for(An=0;An<Jt.length;An++){const e=Jt[An];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Ko(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;An<Jt.length;An++){const e=Jt[An];e&&(e.flags&=-2)}An=-1,Jt.length=0,cm(),ul=null,(Jt.length||zn.length)&&hm()}}let pn=null,dm=null;function hl(t){const e=pn;return pn=t,dm=t&&t.type.__scopeId||null,e}function av(t,e=pn,n){if(!e||t._n)return t;const s=(...r)=>{s._d&&pl(-1);const i=hl(e),o=Nr.length;let l;try{l=t(...r)}finally{for(let u=Nr.length;u>o;u--)Lm();hl(i),s._d&&pl(1)}return l};return s._n=!0,s._c=!0,s._d=!0,s}function Gt(t,e){if(pn===null)return t;const n=Hl(pn),s=t.dirs||(t.dirs=[]);for(let r=0;r<e.length;r++){let[i,o,l,u=Qe]=e[r];i&&(Ae(i)&&(i={mounted:i,updated:i}),i.deep&&ys(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:l,modifiers:u}))}return t}function wr(t,e,n,s){let r=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const l=e&&e._mount;l&&(l._latest=t,t._mount=l)}else if(s==="mounted"){const l=t._latest;t._mount=t._latest=void 0,l&&(r=l,l._mount=void 0)}const i=r.dirs,o=e&&e.dirs;for(let l=0;l<i.length;l++){let u=i[l];o?u.oldValue=o[l].value:s==="mounted"&&u.oldValue!==void 0&&(u=wt({},u,{oldValue:void 0}));let h=u.dir[s];h&&(ts(),Nn(h,n,8,[t.el,u,r,e]),ns())}}function lv(t,e){if(Xt){let n=Xt.provides;const s=Xt.parent&&Xt.parent.provides;s===n&&(n=Xt.provides=Object.create(s)),n[t]=e}}function fo(t,e,n=!1){const s=lw();if(s||_i){let r=_i?_i._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(r&&t in r)return r[t];if(arguments.length>1)return n&&Ae(e)?e.call(s&&s.proxy):e}}const uv=Symbol.for("v-scx"),cv=()=>fo(uv);function po(t,e,n){return fm(t,e,n)}function fm(t,e,n=Qe){const{immediate:s,deep:r,flush:i,once:o}=n,l=wt({},n),u=e&&s||!e&&i!=="post";let h;if(No){if(i==="sync"){const P=cv();h=P.__watcherHandles||(P.__watcherHandles=[])}else if(!u){const P=()=>{};return P.stop=Gn,P.resume=Gn,P.pause=Gn,P}}const p=Xt;l.call=(P,N,F)=>Nn(P,p,N,F);let g=!1;i==="post"?l.scheduler=P=>{P.i=p,$t(P,p&&p.suspense)}:i!=="sync"&&(g=!0,l.scheduler=(P,N)=>{N?P():Yc(P)}),l.augmentJob=P=>{e&&(P.flags|=4),g&&(P.flags|=2,p&&(P.id=p.uid,P.i=p))};const w=nv(t,e,l);return No&&(h?h.push(w):u&&w()),w}function hv(t,e,n){const s=this.proxy,r=rt(t)?t.includes(".")?pm(s,t):()=>s[t]:t.bind(s,s);let i;Ae(e)?i=e:(i=e.handler,n=e);const o=Go(this),l=fm(r,i.bind(s),n);return o(),l}function pm(t,e){const n=e.split(".");return()=>{let s=t;for(let r=0;r<n.length&&s;r++)s=s[n[r]];return s}}const Ls=new WeakMap,mm=Symbol("_vte"),jl=t=>t.__isTeleport,kr=t=>t&&(t.disabled||t.disabled===""),dv=t=>t&&(t.defer||t.defer===""),gd=t=>typeof SVGElement<"u"&&t instanceof SVGElement,_d=t=>typeof MathMLElement=="function"&&t instanceof MathMLElement,rc=(t,e)=>{const n=t&&t.to;return rt(n)?e?e(n):null:n},fv={name:"Teleport",__isTeleport:!0,process(t,e,n,s,r,i,o,l,u,h){const{mc:p,pc:g,pbc:w,o:{insert:P,querySelector:N,createText:F,createComment:$,parentNode:ne}}=h,Q=kr(e.props);let{dynamicChildren:se}=e;const Z=(k,E,T)=>{k.shapeFlag&16&&p(k.children,E,T,r,i,o,l,u)},Ie=(k=e)=>{const E=kr(k.props),T=k.target=rc(k.props,N),R=ic(T,k,F,P);T&&(o!=="svg"&&gd(T)?o="svg":o!=="mathml"&&_d(T)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(T),E||(Z(k,T,R),no(k,!1)))},Ne=k=>{const E=()=>{if(Ls.get(k)===E){if(Ls.delete(k),kr(k.props)){const T=ne(k.el)||n;Z(k,T,k.anchor),no(k,!0)}Ie(k)}};Ls.set(k,E),$t(E,i)};if(t==null){const k=e.el=F(""),E=e.anchor=F("");if(P(k,n,s),P(E,n,s),dv(e.props)||i&&i.pendingBranch){Ne(e);return}Q&&(Z(e,n,E),no(e,!0)),Ie()}else{e.el=t.el;const k=e.anchor=t.anchor,E=Ls.get(t);if(E){E.flags|=8,Ls.delete(t),Ne(e);return}e.targetStart=t.targetStart;const T=e.target=t.target,R=e.targetAnchor=t.targetAnchor,D=kr(t.props),V=D?n:T,b=D?k:R;if(o==="svg"||gd(T)?o="svg":(o==="mathml"||_d(T))&&(o="mathml"),se?(w(t.dynamicChildren,se,V,r,i,o,l),nh(t,e,!0)):u||g(t,e,V,b,r,i,o,l,!1),Q)D?e.props&&t.props&&e.props.to!==t.props.to&&(e.props.to=t.props.to):Ma(e,n,k,h,1);else if((e.props&&e.props.to)!==(t.props&&t.props.to)){const ct=rc(e.props,N);ct&&(e.target=ct,Ma(e,ct,null,h,0))}else D&&Ma(e,T,R,h,1);no(e,Q)}},remove(t,e,n,{um:s,o:{remove:r}},i){const{shapeFlag:o,children:l,anchor:u,targetStart:h,targetAnchor:p,target:g,props:w}=t,P=kr(w),N=i||!P,F=Ls.get(t);if(F&&(F.flags|=8,Ls.delete(t)),g&&(r(h),r(p)),i&&r(u),!F&&(P||g)&&o&16)for(let $=0;$<l.length;$++){const ne=l[$];s(ne,e,n,N,!!ne.dynamicChildren)}},move:Ma,hydrate:pv};function Ma(t,e,n,{o:{insert:s},m:r},i=2){i===0&&(t.targetStart&&s(t.targetStart,e,n),s(t.targetAnchor,e,n),n=t.targetAnchor);const{el:o,anchor:l,shapeFlag:u,children:h,props:p}=t,g=i===2;if(g&&s(o,e,n),!Ls.has(t)&&(!g||kr(p))&&u&16)for(let w=0;w<h.length;w++)r(h[w],e,n,2);g&&s(l,e,n)}function pv(t,e,n,s,r,i,{o:{nextSibling:o,parentNode:l,querySelector:u,insert:h,createText:p}},g){function w($,ne){let Q=ne;for(;Q;){if(Q&&Q.nodeType===8){if(Q.data==="teleport start anchor")e.targetStart=Q;else if(Q.data==="teleport anchor"){e.targetAnchor=Q,$._lpa=e.targetAnchor&&o(e.targetAnchor);break}}Q=o(Q)}}function P($,ne){ne.anchor=g(o($),ne,l($),n,s,r,i)}const N=e.target=rc(e.props,u),F=kr(e.props);if(N){const $=N._lpa||N.firstChild;e.shapeFlag&16&&(F?(P(t,e),w(N,$),e.targetAnchor||ic(N,e,p,h,l(t)===N?t:null)):(e.anchor=o(t),w(N,$),e.targetAnchor||ic(N,e,p,h),g($&&o($),e,N,n,s,r,i))),no(e,F)}else F&&e.shapeFlag&16&&(P(t,e),e.targetStart=t,e.targetAnchor=o(t));return e.anchor&&o(e.anchor)}const Yi=fv;function no(t,e){const n=t.ctx;if(n&&n.ut){let s,r;for(e?(s=t.el,r=t.anchor):(s=t.targetStart,r=t.targetAnchor);s&&s!==r;)s.nodeType===1&&s.setAttribute("data-v-owner",n.uid),s=s.nextSibling;n.ut()}}function ic(t,e,n,s,r=null){const i=e.targetStart=n(""),o=e.targetAnchor=n("");return i[mm]=o,t&&(s(i,t,r),s(o,t,r)),o}const Du=Symbol("_leaveCb");function mv(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==xn){e=n;break}}return e}function gm(t){if(!Zc(t))return jl(t.type)&&t.children?mv(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&Ae(n.default))return n.default()}}function mo(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;mo(jl(n.type)&&gm(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&mo(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===Ve&&fe(t.children)){const n=Am(t.children,!1);n&&mo(n,e)}}function oc(t){if(t.component)return oc(t.component.subTree);if(t.type===Ve){const e=fe(t.children)&&Am(t.children,!1);return e?oc(e):void 0}if(t.type!==xn)return t}function gv(t,e){return Ae(t)?wt({name:t.name},e,{setup:t}):t}function _m(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function yd(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const dl=new WeakMap;function go(t,e,n,s,r=!1){if(fe(t)){t.forEach((F,$)=>go(F,e&&(fe(e)?e[$]:e),n,s,r));return}if(_o(s)&&!r){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&go(t,e,n,s.component.subTree);return}const i=s.shapeFlag&4?Hl(s.component):s.el,o=r?null:i,{i:l,r:u}=t,h=e&&e.r,p=l.refs===Qe?l.refs={}:l.refs,g=l.setupState,w=$e(g),P=g===Qe?xp:F=>yd(p,F)?!1:Ue(w,F),N=(F,$)=>!($&&yd(p,$));if(h!=null&&h!==u){if(vd(e),rt(h))p[h]=null,P(h)&&(g[h]=null);else if(zt(h)){const F=e;N(h,F.k)&&(h.value=null),F.k&&(p[F.k]=null)}}if(Ae(u))Ko(u,l,12,[o,p]);else{const F=rt(u),$=zt(u);if(F||$){const ne=()=>{if(t.f){const Q=F?P(u)?g[u]:p[u]:N()||!t.k?u.value:p[t.k];if(r)fe(Q)&&qc(Q,i);else if(fe(Q))Q.includes(i)||Q.push(i);else if(F)p[u]=[i],P(u)&&(g[u]=p[u]);else{const se=[i];N(u,t.k)&&(u.value=se),t.k&&(p[t.k]=se)}}else F?(p[u]=o,P(u)&&(g[u]=o)):$&&(N(u,t.k)&&(u.value=o),t.k&&(p[t.k]=o))};if(o){const Q=()=>{ne(),dl.delete(t)};Q.id=-1,dl.set(t,Q),$t(Q,n)}else vd(t),ne()}}}function vd(t){const e=dl.get(t);e&&(e.flags|=8,dl.delete(t))}Ul().requestIdleCallback;Ul().cancelIdleCallback;const _o=t=>!!t.type.__asyncLoader,Zc=t=>t.type.__isKeepAlive;function _v(t,e){ym(t,"a",e)}function yv(t,e){ym(t,"da",e)}function ym(t,e,n=Xt){const s=t.__wdc||(t.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return t()});if(Ro(e,s,n),n){let r=n.parent;for(;r&&r.parent;)Zc(r.parent.vnode)&&vv(s,e,n,r),r=r.parent}}function vv(t,e,n,s){const r=Ro(e,t,s,!0),i=Ro("um",()=>qc(s[e],r),n);i.flags=16}function Ro(t,e,n=Xt,s=!1){if(n){const r=n[t]||(n[t]=[]),i=e.__weh||(e.__weh=(...o)=>{ts();const l=Go(n),u=Nn(e,n,t,o);return l(),ns(),u});return s?r.unshift(i):r.push(i),i}}const ks=t=>(e,n=Xt)=>{(!No||t==="sp")&&Ro(t,(...s)=>e(...s),n)},wv=ks("bm"),vm=ks("m"),Ev=ks("bu"),Iv=ks("u"),Tv=ks("bum"),wm=ks("um"),bv=ks("sp"),Av=ks("rtg"),Sv=ks("rtc");function Cv(t,e=Xt){Ro("ec",t,e)}const kv=Symbol.for("v-ndc");function tt(t,e,n,s){let r;const i=n,o=fe(t);if(o||rt(t)){const l=o&&Hs(t);let u=!1,h=!1;l&&(u=!mn(t),h=ss(t),t=$l(t)),r=new Array(t.length);for(let p=0,g=t.length;p<g;p++)r[p]=e(u?h?Ys(gn(t[p])):gn(t[p]):t[p],p,void 0,i)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)r=[];else{r=new Array(t);for(let l=0;l<t;l++)r[l]=e(l+1,l,void 0,i)}else if(ze(t))if(t[Symbol.iterator])r=Array.from(t,(l,u)=>e(l,u,void 0,i));else{const l=Object.keys(t);r=new Array(l.length);for(let u=0,h=l.length;u<h;u++){const p=l[u];r[u]=e(t[p],p,u,i)}}else r=[];return r}const ac=t=>t?qm(t)?Hl(t):ac(t.parent):null,yo=wt(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>ac(t.parent),$root:t=>ac(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Im(t),$forceUpdate:t=>t.f||(t.f=()=>{Yc(t.update)}),$nextTick:t=>t.n||(t.n=cl.bind(t.proxy)),$watch:t=>hv.bind(t)}),Vu=(t,e)=>t!==Qe&&!t.__isScriptSetup&&Ue(t,e),Rv={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:r,props:i,accessCache:o,type:l,appContext:u}=t;if(e[0]!=="$"){const w=o[e];if(w!==void 0)switch(w){case 1:return s[e];case 2:return r[e];case 4:return n[e];case 3:return i[e]}else{if(Vu(s,e))return o[e]=1,s[e];if(r!==Qe&&Ue(r,e))return o[e]=2,r[e];if(Ue(i,e))return o[e]=3,i[e];if(n!==Qe&&Ue(n,e))return o[e]=4,n[e];lc&&(o[e]=0)}}const h=yo[e];let p,g;if(h)return e==="$attrs"&&jt(t.attrs,"get",""),h(t);if((p=l.__cssModules)&&(p=p[e]))return p;if(n!==Qe&&Ue(n,e))return o[e]=4,n[e];if(g=u.config.globalProperties,Ue(g,e))return g[e]},set({_:t},e,n){const{data:s,setupState:r,ctx:i}=t;return Vu(r,e)?(r[e]=n,!0):s!==Qe&&Ue(s,e)?(s[e]=n,!0):Ue(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(i[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:r,props:i,type:o}},l){let u;return!!(n[l]||t!==Qe&&l[0]!=="$"&&Ue(t,l)||Vu(e,l)||Ue(i,l)||Ue(s,l)||Ue(yo,l)||Ue(r.config.globalProperties,l)||(u=o.__cssModules)&&u[l])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:Ue(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function wd(t){return fe(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let lc=!0;function Pv(t){const e=Im(t),n=t.proxy,s=t.ctx;lc=!1,e.beforeCreate&&Ed(e.beforeCreate,t,"bc");const{data:r,computed:i,methods:o,watch:l,provide:u,inject:h,created:p,beforeMount:g,mounted:w,beforeUpdate:P,updated:N,activated:F,deactivated:$,beforeDestroy:ne,beforeUnmount:Q,destroyed:se,unmounted:Z,render:Ie,renderTracked:Ne,renderTriggered:k,errorCaptured:E,serverPrefetch:T,expose:R,inheritAttrs:D,components:V,directives:b,filters:ct}=e;if(h&&Dv(h,s,null),o)for(const be in o){const Re=o[be];Ae(Re)&&(s[be]=Re.bind(n))}if(r){const be=r.call(n,n);ze(be)&&(t.data=Qc(be))}if(lc=!0,i)for(const be in i){const Re=i[be],Et=Ae(Re)?Re.bind(n,n):Ae(Re.get)?Re.get.bind(n,n):Gn,en=!Ae(Re)&&Ae(Re.set)?Re.set.bind(n):Gn,Ct=dt({get:Et,set:en});Object.defineProperty(s,be,{enumerable:!0,configurable:!0,get:()=>Ct.value,set:We=>Ct.value=We})}if(l)for(const be in l)Em(l[be],s,n,be);if(u){const be=Ae(u)?u.call(n):u;Reflect.ownKeys(be).forEach(Re=>{lv(Re,be[Re])})}p&&Ed(p,t,"c");function Se(be,Re){fe(Re)?Re.forEach(Et=>be(Et.bind(n))):Re&&be(Re.bind(n))}if(Se(wv,g),Se(vm,w),Se(Ev,P),Se(Iv,N),Se(_v,F),Se(yv,$),Se(Cv,E),Se(Sv,Ne),Se(Av,k),Se(Tv,Q),Se(wm,Z),Se(bv,T),fe(R))if(R.length){const be=t.exposed||(t.exposed={});R.forEach(Re=>{Object.defineProperty(be,Re,{get:()=>n[Re],set:Et=>n[Re]=Et,enumerable:!0})})}else t.exposed||(t.exposed={});Ie&&t.render===Gn&&(t.render=Ie),D!=null&&(t.inheritAttrs=D),V&&(t.components=V),b&&(t.directives=b),T&&_m(t)}function Dv(t,e,n=Gn){fe(t)&&(t=uc(t));for(const s in t){const r=t[s];let i;ze(r)?"default"in r?i=fo(r.from||s,r.default,!0):i=fo(r.from||s):i=fo(r),zt(i)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):e[s]=i}}function Ed(t,e,n){Nn(fe(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Em(t,e,n,s){let r=s.includes(".")?pm(n,s):()=>n[s];if(rt(t)){const i=e[t];Ae(i)&&po(r,i)}else if(Ae(t))po(r,t.bind(n));else if(ze(t))if(fe(t))t.forEach(i=>Em(i,e,n,s));else{const i=Ae(t.handler)?t.handler.bind(n):e[t.handler];Ae(i)&&po(r,i,t)}}function Im(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:r,optionsCache:i,config:{optionMergeStrategies:o}}=t.appContext,l=i.get(e);let u;return l?u=l:!r.length&&!n&&!s?u=e:(u={},r.length&&r.forEach(h=>fl(u,h,o,!0)),fl(u,e,o)),ze(e)&&i.set(e,u),u}function fl(t,e,n,s=!1){const{mixins:r,extends:i}=e;i&&fl(t,i,n,!0),r&&r.forEach(o=>fl(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const l=Vv[o]||n&&n[o];t[o]=l?l(t[o],e[o]):e[o]}return t}const Vv={data:Id,props:Td,emits:Td,methods:so,computed:so,beforeCreate:Qt,created:Qt,beforeMount:Qt,mounted:Qt,beforeUpdate:Qt,updated:Qt,beforeDestroy:Qt,beforeUnmount:Qt,destroyed:Qt,unmounted:Qt,activated:Qt,deactivated:Qt,errorCaptured:Qt,serverPrefetch:Qt,components:so,directives:so,watch:xv,provide:Id,inject:Nv};function Id(t,e){return e?t?function(){return wt(Ae(t)?t.call(this,this):t,Ae(e)?e.call(this,this):e)}:e:t}function Nv(t,e){return so(uc(t),uc(e))}function uc(t){if(fe(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function Qt(t,e){return t?[...new Set([].concat(t,e))]:e}function so(t,e){return t?wt(Object.create(null),t,e):e}function Td(t,e){return t?fe(t)&&fe(e)?[...new Set([...t,...e])]:wt(Object.create(null),wd(t),wd(e??{})):e}function xv(t,e){if(!t)return e;if(!e)return t;const n=wt(Object.create(null),t);for(const s in e)n[s]=Qt(t[s],e[s]);return n}function Tm(){return{app:null,config:{isNativeTag:xp,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Mv=0;function Ov(t,e){return function(s,r=null){Ae(s)||(s=wt({},s)),r!=null&&!ze(r)&&(r=null);const i=Tm(),o=new WeakSet,l=[];let u=!1;const h=i.app={_uid:Mv++,_component:s,_props:r,_container:null,_context:i,_instance:null,version:pw,get config(){return i.config},set config(p){},use(p,...g){return o.has(p)||(p&&Ae(p.install)?(o.add(p),p.install(h,...g)):Ae(p)&&(o.add(p),p(h,...g))),h},mixin(p){return i.mixins.includes(p)||i.mixins.push(p),h},component(p,g){return g?(i.components[p]=g,h):i.components[p]},directive(p,g){return g?(i.directives[p]=g,h):i.directives[p]},mount(p,g,w){if(!u){const P=h._ceVNode||ce(s,r);return P.appContext=i,w===!0?w="svg":w===!1&&(w=void 0),t(P,p,w),u=!0,h._container=p,p.__vue_app__=h,Hl(P.component)}},onUnmount(p){l.push(p)},unmount(){u&&(Nn(l,h._instance,16),t(null,h._container),delete h._container.__vue_app__)},provide(p,g){return i.provides[p]=g,h},runWithContext(p){const g=_i;_i=h;try{return p()}finally{_i=g}}};return h}}let _i=null;const Lv=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${kn(e)}Modifiers`]||t[`${or(e)}Modifiers`];function Fv(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Qe;let r=n;const i=e.startsWith("update:"),o=i&&Lv(s,e.slice(7));o&&(o.trim&&(r=n.map(p=>rt(p)?p.trim():p)),o.number&&(r=r.map(Wo)));let l,u=s[l=Au(e)]||s[l=Au(kn(e))];!u&&i&&(u=s[l=Au(or(e))]),u&&Nn(u,t,6,r);const h=s[l+"Once"];if(h){if(!t.emitted)t.emitted={};else if(t.emitted[l])return;t.emitted[l]=!0,Nn(h,t,6,r)}}const Uv=new WeakMap;function bm(t,e,n=!1){const s=n?Uv:e.emitsCache,r=s.get(t);if(r!==void 0)return r;const i=t.emits;let o={},l=!1;if(!Ae(t)){const u=h=>{const p=bm(h,e,!0);p&&(l=!0,wt(o,p))};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}return!i&&!l?(ze(t)&&s.set(t,null),null):(fe(i)?i.forEach(u=>o[u]=null):wt(o,i),ze(t)&&s.set(t,o),o)}function Bl(t,e){return!t||!Ol(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),Ue(t,e[0].toLowerCase()+e.slice(1))||Ue(t,or(e))||Ue(t,e))}function bd(t){const{type:e,vnode:n,proxy:s,withProxy:r,propsOptions:[i],slots:o,attrs:l,emit:u,render:h,renderCache:p,props:g,data:w,setupState:P,ctx:N,inheritAttrs:F}=t,$=hl(t);let ne,Q;try{if(n.shapeFlag&4){const Z=r||s,Ie=Z;ne=Hn(h.call(Ie,Z,p,g,P,w,N)),Q=l}else{const Z=e;ne=Hn(Z.length>1?Z(g,{attrs:l,slots:o,emit:u}):Z(g,null)),Q=e.props?l:$v(l)}}catch(Z){Nr.length=0,ql(Z,t,1),ne=ce(xn)}let se=ne;if(Q&&F!==!1){const Z=Object.keys(Q),{shapeFlag:Ie}=se;Z.length&&Ie&7&&(i&&Z.some(Ll)&&(Q=qv(Q,i)),se=Ti(se,Q,!1,!0))}if(n.dirs&&(se=Ti(se,null,!1,!0),se.dirs=se.dirs?se.dirs.concat(n.dirs):n.dirs),n.transition){const Z=jl(se.type)&&gm(se)||se;mo(Z,n.transition)}return ne=se,hl($),ne}function Am(t,e=!0){let n;for(let s=0;s<t.length;s++){const r=t[s];if(Do(r)){if(r.type!==xn||r.children==="v-if"){if(n)return;n=r}}else return}return n}const $v=t=>{let e;for(const n in t)(n==="class"||n==="style"||Ol(n))&&((e||(e={}))[n]=t[n]);return e},qv=(t,e)=>{const n={};for(const s in t)(!Ll(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function jv(t,e,n){const{props:s,children:r,component:i}=t,{props:o,children:l,patchFlag:u}=e,h=i.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&u>=0){if(u&1024)return!0;if(u&16)return s?Ad(s,o,h):!!o;if(u&8){const p=e.dynamicProps;for(let g=0;g<p.length;g++){const w=p[g];if(Sm(o,s,w)&&!Bl(h,w))return!0}}}else return(r||l)&&(!l||!l.$stable)?!0:s===o?!1:s?o?Ad(s,o,h):!0:!!o;return!1}function Ad(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let r=0;r<s.length;r++){const i=s[r];if(!Ue(t,i)||Sm(e,t,i)&&!Bl(n,i))return!0}return!1}function Sm(t,e,n){const s=t[n],r=e[n];return n==="style"&&ze(s)&&ze(r)?!Ts(s,r):s!==r}function Bv({vnode:t,parent:e,suspense:n},s){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===t&&(r.suspense.vnode.el=r.el=s,t=r),r===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const Cm={},km=()=>Object.create(Cm),Rm=t=>Object.getPrototypeOf(t)===Cm;function zv(t,e,n,s=!1){const r={},i=km();t.propsDefaults=Object.create(null),Pm(t,e,r,i);for(const o in t.propsOptions[0])o in r||(r[o]=void 0);n?t.props=s?r:Qy(r):t.type.props?t.props=r:t.props=i,t.attrs=i}function Hv(t,e,n,s){const{props:r,attrs:i,vnode:{patchFlag:o}}=t,l=$e(r),[u]=t.propsOptions;let h=!1;if((s||o>0)&&!(o&16)){if(o&8){const p=t.vnode.dynamicProps;for(let g=0;g<p.length;g++){let w=p[g];if(Bl(t.emitsOptions,w))continue;const P=e[w];if(u)if(Ue(i,w))P!==i[w]&&(i[w]=P,h=!0);else{const N=kn(w);r[N]=cc(u,l,N,P,t,!1)}else P!==i[w]&&(i[w]=P,h=!0)}}}else{Pm(t,e,r,i)&&(h=!0);let p;for(const g in l)(!e||!Ue(e,g)&&((p=or(g))===g||!Ue(e,p)))&&(u?n&&(n[g]!==void 0||n[p]!==void 0)&&(r[g]=cc(u,l,g,void 0,t,!0)):delete r[g]);if(i!==l)for(const g in i)(!e||!Ue(e,g))&&(delete i[g],h=!0)}h&&_s(t.attrs,"set","")}function Pm(t,e,n,s){const[r,i]=t.propsOptions;let o=!1,l;if(e)for(let u in e){if(uo(u))continue;const h=e[u];let p;r&&Ue(r,p=kn(u))?!i||!i.includes(p)?n[p]=h:(l||(l={}))[p]=h:Bl(t.emitsOptions,u)||(!(u in s)||h!==s[u])&&(s[u]=h,o=!0)}if(i){const u=$e(n),h=l||Qe;for(let p=0;p<i.length;p++){const g=i[p];n[g]=cc(r,u,g,h[g],t,!Ue(h,g))}}return o}function cc(t,e,n,s,r,i){const o=t[n];if(o!=null){const l=Ue(o,"default");if(l&&s===void 0){const u=o.default;if(o.type!==Function&&!o.skipFactory&&Ae(u)){const{propsDefaults:h}=r;if(n in h)s=h[n];else{const p=Go(r);s=h[n]=u.call(null,e),p()}}else s=u;r.ce&&r.ce._setProp(n,s)}o[0]&&(i&&!l?s=!1:o[1]&&(s===""||s===or(n))&&(s=!0))}return s}const Wv=new WeakMap;function Dm(t,e,n=!1){const s=n?Wv:e.propsCache,r=s.get(t);if(r)return r;const i=t.props,o={},l=[];let u=!1;if(!Ae(t)){const p=g=>{u=!0;const[w,P]=Dm(g,e,!0);wt(o,w),P&&l.push(...P)};!n&&e.mixins.length&&e.mixins.forEach(p),t.extends&&p(t.extends),t.mixins&&t.mixins.forEach(p)}if(!i&&!u)return ze(t)&&s.set(t,Rr),Rr;if(fe(i))for(let p=0;p<i.length;p++){const g=kn(i[p]);Sd(g)&&(o[g]=Qe)}else if(i)for(const p in i){const g=kn(p);if(Sd(g)){const w=i[p],P=o[g]=fe(w)||Ae(w)?{type:w}:wt({},w),N=P.type;let F=!1,$=!0;if(fe(N))for(let ne=0;ne<N.length;++ne){const Q=N[ne],se=Ae(Q)&&Q.name;if(se==="Boolean"){F=!0;break}else se==="String"&&($=!1)}else F=Ae(N)&&N.name==="Boolean";P[0]=F,P[1]=$,(F||Ue(P,"default"))&&l.push(g)}}const h=[o,l];return ze(t)&&s.set(t,h),h}function Sd(t){return t[0]!=="$"&&!uo(t)}const eh=t=>t==="_"||t==="_ctx"||t==="$stable",th=t=>fe(t)?t.map(Hn):[Hn(t)],Kv=(t,e,n)=>{if(e._n)return e;const s=av((...r)=>th(e(...r)),n);return s._c=!1,s},Vm=(t,e,n)=>{const s=t._ctx;for(const r in t){if(eh(r))continue;const i=t[r];if(Ae(i))e[r]=Kv(r,i,s);else if(i!=null){const o=th(i);e[r]=()=>o}}},Nm=(t,e)=>{const n=th(e);t.slots.default=()=>n},xm=(t,e,n)=>{for(const s in e)(n||!eh(s))&&(t[s]=e[s])},Gv=(t,e,n)=>{const s=t.slots=km();if(t.vnode.shapeFlag&32){const r=e._;r?(xm(s,e,n),n&&Up(s,"_",r,!0)):Vm(e,s)}else e&&Nm(t,e)},Qv=(t,e,n)=>{const{vnode:s,slots:r}=t;let i=!0,o=Qe;if(s.shapeFlag&32){const l=e._;l?n&&l===1?i=!1:xm(r,e,n):(i=!e.$stable,Vm(e,r)),o=e}else e&&(Nm(t,e),o={default:1});if(i)for(const l in r)!eh(l)&&o[l]==null&&delete r[l]},$t=tw;function Jv(t){return Xv(t)}function Xv(t,e){const n=Ul();n.__VUE__=!0;const{insert:s,remove:r,patchProp:i,createElement:o,createText:l,createComment:u,setText:h,setElementText:p,parentNode:g,nextSibling:w,setScopeId:P=Gn,insertStaticContent:N}=t,F=(I,C,O,K=null,B=null,z=null,X=void 0,Y=null,J=!!C.dynamicChildren)=>{if(I===C)return;I&&!Zi(I,C)&&(K=cn(I),We(I,B,z,!0),I=null),C.patchFlag===-2&&(J=!1,C.dynamicChildren=null),C.dynamicChildren&&I&&I.dynamicChildren&&I.dynamicChildren.hasOnce&&(C.dynamicChildren===Rr&&(C.dynamicChildren=[]),C.dynamicChildren.hasOnce=!0);const{type:H,ref:ae,shapeFlag:ee}=C;switch(H){case zl:$(I,C,O,K);break;case xn:ne(I,C,O,K);break;case xu:I==null&&Q(C,O,K,X);break;case Ve:V(I,C,O,K,B,z,X,Y,J);break;default:ee&1?Ie(I,C,O,K,B,z,X,Y,J):ee&6?b(I,C,O,K,B,z,X,Y,J):(ee&64||ee&128)&&H.process(I,C,O,K,B,z,X,Y,J,yn)}ae!=null&&B?go(ae,I&&I.ref,z,C||I,!C):ae==null&&I&&I.ref!=null&&go(I.ref,null,z,I,!0)},$=(I,C,O,K)=>{if(I==null)s(C.el=l(C.children),O,K);else{const B=C.el=I.el;C.children!==I.children&&h(B,C.children)}},ne=(I,C,O,K)=>{I==null?s(C.el=u(C.children||""),O,K):C.el=I.el},Q=(I,C,O,K)=>{[I.el,I.anchor]=N(I.children,C,O,K,I.el,I.anchor)},se=({el:I,anchor:C},O,K)=>{let B;for(;I&&I!==C;)B=w(I),s(I,O,K),I=B;s(C,O,K)},Z=({el:I,anchor:C})=>{let O;for(;I&&I!==C;)O=w(I),r(I),I=O;r(C)},Ie=(I,C,O,K,B,z,X,Y,J)=>{if(C.type==="svg"?X="svg":C.type==="math"&&(X="mathml"),I==null)Ne(C,O,K,B,z,X,Y,J);else{const H=I.el&&I.el._isVueCE?I.el:null;try{H&&H._beginPatch(),T(I,C,B,z,X,Y,J)}finally{H&&H._endPatch()}}},Ne=(I,C,O,K,B,z,X,Y)=>{let J,H;const{props:ae,shapeFlag:ee,transition:le,dirs:pe}=I;if(J=I.el=o(I.type,z,ae&&ae.is,ae),ee&8?p(J,I.children):ee&16&&E(I.children,J,null,K,B,Nu(I,z),X,Y),pe&&wr(I,null,K,"created"),k(J,I,I.scopeId,X,K),ae){for(const ve in ae)ve!=="value"&&!uo(ve)&&i(J,ve,null,ae[ve],z,K);"value"in ae&&i(J,"value",null,ae.value,z),(H=ae.onVnodeBeforeMount)&&$n(H,K,I)}pe&&wr(I,null,K,"beforeMount");const Pe=Yv(B,le);Pe?le.beforeEnter(J):le&&!le.persisted&&(J[ew]=!0),s(J,C,O),((H=ae&&ae.onVnodeMounted)||Pe||pe)&&$t(()=>{try{H&&$n(H,K,I),Pe&&le.enter(J),pe&&wr(I,null,K,"mounted")}finally{}},B)},k=(I,C,O,K,B)=>{if(O&&P(I,O),K)for(let z=0;z<K.length;z++)P(I,K[z]);if(B){let z=B.subTree;if(C===z||Om(z.type)&&(z.ssContent===C||z.ssFallback===C)){const X=B.vnode;k(I,X,X.scopeId,X.slotScopeIds,B.parent)}}},E=(I,C,O,K,B,z,X,Y,J=0)=>{for(let H=J;H<I.length;H++){const ae=I[H]=Y?gs(I[H]):Hn(I[H]);F(null,ae,C,O,K,B,z,X,Y)}},T=(I,C,O,K,B,z,X)=>{const Y=C.el=I.el;let{patchFlag:J,dynamicChildren:H,dirs:ae}=C;J|=I.patchFlag&16;const ee=I.props||Qe,le=C.props||Qe;let pe;if(O&&Er(O,!1),(pe=le.onVnodeBeforeUpdate)&&$n(pe,O,C,I),ae&&wr(C,I,O,"beforeUpdate"),O&&Er(O,!0),H&&(!I.dynamicChildren||I.dynamicChildren.length!==H.length)&&(J=0,X=!1,H=null),(ee.innerHTML&&le.innerHTML==null||ee.textContent&&le.textContent==null)&&p(Y,""),H?R(I.dynamicChildren,H,Y,O,K,Nu(C,B),z):X||Re(I,C,Y,null,O,K,Nu(C,B),z,!1),J>0){if(J&16)D(Y,ee,le,O,B);else if(J&2&&ee.class!==le.class&&i(Y,"class",null,le.class,B),J&4&&i(Y,"style",ee.style,le.style,B),J&8){const Pe=C.dynamicProps;for(let ve=0;ve<Pe.length;ve++){const ge=Pe[ve],He=ee[ge],nt=le[ge];(nt!==He||ge==="value")&&i(Y,ge,He,nt,B,O)}}J&1&&I.children!==C.children&&p(Y,C.children)}else!X&&H==null&&D(Y,ee,le,O,B);((pe=le.onVnodeUpdated)||ae)&&$t(()=>{pe&&$n(pe,O,C,I),ae&&wr(C,I,O,"updated")},K)},R=(I,C,O,K,B,z,X)=>{for(let Y=0;Y<C.length;Y++){const J=I[Y],H=C[Y],ae=J.el||vo(J),ee=ae&&(J.type===Ve||!Zi(J,H)||J.shapeFlag&198)?g(ae):O;F(J,H,ee,null,K,B,z,X,!0)}},D=(I,C,O,K,B)=>{if(C!==O){if(C!==Qe)for(const z in C)!uo(z)&&!(z in O)&&i(I,z,C[z],null,B,K);for(const z in O){if(uo(z))continue;const X=O[z],Y=C[z];X!==Y&&z!=="value"&&i(I,z,Y,X,B,K)}"value"in O&&i(I,"value",C.value,O.value,B)}},V=(I,C,O,K,B,z,X,Y,J)=>{const H=C.el=I?I.el:l(""),ae=C.anchor=I?I.anchor:l("");let{patchFlag:ee,dynamicChildren:le,slotScopeIds:pe}=C;pe&&(Y=Y?Y.concat(pe):pe),I==null?(s(H,O,K),s(ae,O,K),E(C.children||[],O,ae,B,z,X,Y,J)):ee>0&&ee&64&&le&&I.dynamicChildren&&I.dynamicChildren.length===le.length?(R(I.dynamicChildren,le,O,B,z,X,Y),(C.key!=null||B&&C===B.subTree)&&nh(I,C,!0)):Re(I,C,O,ae,B,z,X,Y,J)},b=(I,C,O,K,B,z,X,Y,J)=>{C.slotScopeIds=Y,I==null?C.shapeFlag&512?B.ctx.activate(C,O,K,X,J):ct(C,O,K,B,z,X,J):St(I,C,J)},ct=(I,C,O,K,B,z,X)=>{const Y=I.component=aw(I,K,B);if(Zc(I)&&(Y.ctx.renderer=yn),uw(Y,!1,X),Y.asyncDep){if(B&&B.registerDep(Y,Se,X,z),!I.el){const J=Y.subTree=ce(xn);ne(null,J,C,O),I.placeholder=J.el}}else Se(Y,I,C,O,B,z,X)},St=(I,C,O)=>{const K=C.component=I.component;if(jv(I,C,O))if(K.asyncDep&&!K.asyncResolved){C.el=I.el,C.placeholder=I.placeholder,be(K,C,O);return}else K.next=C,K.update();else C.el=I.el,C.placeholder=I.placeholder,K.vnode=C},Se=(I,C,O,K,B,z,X)=>{const Y=()=>{if(I.isMounted){let{next:ee,bu:le,u:pe,parent:Pe,vnode:ve}=I;{const Wt=Mm(I);if(Wt){ee&&(ee.el=ve.el,be(I,ee,X)),Wt.asyncDep.then(()=>{const ot=()=>{I.job.flags&8||(B&&B.pendingBranch?$t(ot,B):H())};ot.flags=48,$t(ot,B)});return}}let ge=ee,He;Er(I,!1),ee?(ee.el=ve.el,be(I,ee,X)):ee=ve,le&&Qa(le),(He=ee.props&&ee.props.onVnodeBeforeUpdate)&&$n(He,Pe,ee,ve),Er(I,!0);const nt=bd(I),_t=I.subTree;I.subTree=nt,F(_t,nt,g(_t.el||vo(_t)),cn(_t),I,B,z),ee.el=nt.el,ge===null&&Bv(I,nt.el),pe&&$t(pe,B),(He=ee.props&&ee.props.onVnodeUpdated)&&$t(()=>$n(He,Pe,ee,ve),B)}else{let ee;const{el:le,props:pe}=C,{bm:Pe,m:ve,parent:ge,root:He,type:nt}=I,_t=_o(C);Er(I,!1),Pe&&Qa(Pe),!_t&&(ee=pe&&pe.onVnodeBeforeMount)&&$n(ee,ge,C),Er(I,!0);{He.ce&&He.ce._hasShadowRoot()&&He.ce._injectChildStyle(nt,I.parent?I.parent.type:void 0);const Wt=I.subTree=bd(I);F(null,Wt,O,K,I,B,z),C.el=Wt.el}if(ve&&$t(ve,B),!_t&&(ee=pe&&pe.onVnodeMounted)){const Wt=C;$t(()=>$n(ee,ge,Wt),B)}(C.shapeFlag&256||ge&&_o(ge.vnode)&&ge.vnode.shapeFlag&256)&&I.a&&$t(I.a,B),I.isMounted=!0,C=O=K=null}};I.scope.on();const J=I.effect=new zp(Y);I.scope.off();const H=I.update=J.run.bind(J),ae=I.job=J.runIfDirty.bind(J);ae.i=I,ae.id=I.uid,J.scheduler=()=>Yc(ae),Er(I,!0),H()},be=(I,C,O)=>{C.component=I;const K=I.vnode.props;I.vnode=C,I.next=null,Hv(I,C.props,K,O),Qv(I,C.children,O),ts(),um(I),ns()},Re=(I,C,O,K,B,z,X,Y,J=!1)=>{const H=I&&I.children,ae=I?I.shapeFlag:0,ee=C.children,{patchFlag:le,shapeFlag:pe}=C;if(le>0){if(le&128){en(H,ee,O,K,B,z,X,Y,J);return}else if(le&256){Et(H,ee,O,K,B,z,X,Y,J);return}}pe&8?(ae&16&&un(H,B,z),ee!==H&&p(O,ee)):ae&16?pe&16?en(H,ee,O,K,B,z,X,Y,J):un(H,B,z,!0):(ae&8&&p(O,""),pe&16&&E(ee,O,K,B,z,X,Y,J))},Et=(I,C,O,K,B,z,X,Y,J)=>{I=I||Rr,C=C||Rr;const H=I.length,ae=C.length,ee=Math.min(H,ae);let le;for(le=0;le<ee;le++){const pe=C[le]=J?gs(C[le]):Hn(C[le]);F(I[le],pe,O,null,B,z,X,Y,J)}H>ae?un(I,B,z,!0,!1,ee):E(C,O,K,B,z,X,Y,J,ee)},en=(I,C,O,K,B,z,X,Y,J)=>{let H=0;const ae=C.length;let ee=I.length-1,le=ae-1;for(;H<=ee&&H<=le;){const pe=I[H],Pe=C[H]=J?gs(C[H]):Hn(C[H]);if(Zi(pe,Pe))F(pe,Pe,O,null,B,z,X,Y,J);else break;H++}for(;H<=ee&&H<=le;){const pe=I[ee],Pe=C[le]=J?gs(C[le]):Hn(C[le]);if(Zi(pe,Pe))F(pe,Pe,O,null,B,z,X,Y,J);else break;ee--,le--}if(H>ee){if(H<=le){const pe=le+1,Pe=pe<ae?C[pe].el:K;for(;H<=le;)F(null,C[H]=J?gs(C[H]):Hn(C[H]),O,Pe,B,z,X,Y,J),H++}}else if(H>le)for(;H<=ee;)We(I[H],B,z,!0),H++;else{const pe=H,Pe=H,ve=new Map;for(H=Pe;H<=le;H++){const ht=C[H]=J?gs(C[H]):Hn(C[H]);ht.key!=null&&ve.set(ht.key,H)}let ge,He=0;const nt=le-Pe+1;let _t=!1,Wt=0;const ot=new Array(nt);for(H=0;H<nt;H++)ot[H]=0;for(H=pe;H<=ee;H++){const ht=I[H];if(He>=nt){We(ht,B,z,!0);continue}let xt;if(ht.key!=null)xt=ve.get(ht.key);else for(ge=Pe;ge<=le;ge++)if(ot[ge-Pe]===0&&Zi(ht,C[ge])){xt=ge;break}xt===void 0?We(ht,B,z,!0):(ot[xt-Pe]=H+1,xt>=Wt?Wt=xt:_t=!0,F(ht,C[xt],O,null,B,z,X,Y,J),He++)}const Ps=_t?Zv(ot):Rr;for(ge=Ps.length-1,H=nt-1;H>=0;H--){const ht=Pe+H,xt=C[ht],os=C[ht+1],Wr=ht+1<ae?os.el||vo(os):K;ot[H]===0?F(null,xt,O,Wr,B,z,X,Y,J):_t&&(ge<0||H!==Ps[ge]?Ct(xt,O,Wr,2):ge--)}}},Ct=(I,C,O,K,B=null)=>{const{el:z,type:X,transition:Y,children:J,shapeFlag:H}=I;if(H&6){Ct(I.component.subTree,C,O,K);return}if(H&128){I.suspense.move(C,O,K);return}if(H&64){X.move(I,C,O,yn);return}if(X===Ve){s(z,C,O);for(let ee=0;ee<J.length;ee++)Ct(J[ee],C,O,K);s(I.anchor,C,O);return}if(X===xu){se(I,C,O);return}if(K!==2&&H&1&&Y)if(K===0)Y.persisted&&!z[Du]?s(z,C,O):(Y.beforeEnter(z),s(z,C,O),$t(()=>Y.enter(z),B));else{const{leave:ee,delayLeave:le,afterLeave:pe}=Y,Pe=()=>{I.ctx.isUnmounted?r(z):s(z,C,O)},ve=()=>{const ge=z._isLeaving||!!z[Du];z._isLeaving&&z[Du](!0),Y.persisted&&!ge?Pe():ee(z,()=>{Pe(),pe&&pe()})};le?le(z,Pe,ve):ve()}else s(z,C,O)},We=(I,C,O,K=!1,B=!1)=>{const{type:z,props:X,ref:Y,children:J,dynamicChildren:H,shapeFlag:ae,patchFlag:ee,dirs:le,cacheIndex:pe,memo:Pe}=I;if((ee===-2||H&&H.hasOnce)&&(B=!1),Y!=null&&(ts(),go(Y,null,O,I,!0),ns()),pe!=null&&(!I.ctx||I.ctx===C)&&(C.renderCache[pe]=void 0),ae&256&&C.ctx.deactivate(I))return;const ve=ae&1&&le,ge=!_o(I);let He;if(ge&&(He=X&&X.onVnodeBeforeUnmount)&&$n(He,C,I),ae&6)ln(I.component,O,K);else{if(ae&128){I.suspense.unmount(O,K);return}ve&&wr(I,null,C,"beforeUnmount"),ae&64?I.type.remove(I,C,O,yn,K):H&&!H.hasOnce&&(z!==Ve||ee>0&&ee&64)?un(H,C,O,!1,!0):(z===Ve&&ee&384||!B&&ae&16)&&un(J,C,O),K&&Ke(I)}const nt=Pe!=null&&pe==null;(ge&&(He=X&&X.onVnodeUnmounted)||ve||nt)&&$t(()=>{He&&$n(He,C,I),ve&&wr(I,null,C,"unmounted"),nt&&(I.el=null)},O)},Ke=I=>{const{type:C,el:O,anchor:K,transition:B}=I,z=C===Ve;if(z&&!B){_n(O,K);return}if(C===xu){Z(I),B&&!B.persisted&&B.afterLeave&&B.afterLeave();return}const X=z?oc(I):I,Y=()=>{z?g(O)&&_n(O,K):r(O),B&&!B.persisted&&B.afterLeave&&B.afterLeave()};if(X&&X.shapeFlag&1&&B&&!B.persisted){const{leave:J,delayLeave:H}=B,ae=X.el,ee=()=>J(ae,Y);H?H(ae,Y,ee):ee()}else Y()},_n=(I,C)=>{let O;for(;I!==C;)O=w(I),r(I),I=O;r(C)},ln=(I,C,O)=>{const{bum:K,scope:B,job:z,subTree:X,um:Y,m:J,a:H}=I;Cd(J),Cd(H),K&&Qa(K),B.stop(),z?(z.flags|=8,We(X,I,C,O)):X&&(X.transition=I.vnode.transition,We(X,I,C,O)),Y&&$t(Y,C);const ae=()=>{I.isUnmounted=!0};ae.flags=16,$t(ae,C)},un=(I,C,O,K=!1,B=!1,z=0)=>{for(let X=z;X<I.length;X++)We(I[X],C,O,K,B)},cn=I=>{if(I.shapeFlag&6)return cn(I.component.subTree);if(I.shapeFlag&128)return I.suspense.next();const C=w(I.anchor||I.el),O=C&&C[mm];return O?w(O):C},Hr=(I,C,O)=>{const K=I&&C._vnode?void 0:I&&I.component?I.component.uid:ow();ov(()=>{I==null?C._vnode&&We(C._vnode,null,null,!0):F(C._vnode||null,I,C,null,null,null,O),C._vnode=I},K)},yn={p:F,um:We,m:Ct,r:Ke,mt:ct,mc:E,pc:Re,pbc:R,n:cn,o:t};return{render:Hr,hydrate:void 0,createApp:Ov(Hr)}}function Nu({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Er({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function Yv(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function nh(t,e,n=!1){const s=t.children,r=e.children;if(fe(s)&&fe(r))for(let i=0;i<s.length;i++){const o=s[i];let l=r[i];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=r[i]=gs(r[i]),l.el=o.el),!n&&l.patchFlag!==-2&&nh(o,l)),l.type===zl&&(l.patchFlag===-1&&(l=r[i]=gs(l)),l.el=o.el),l.type===xn&&!l.el&&(l.el=o.el)}}function Zv(t){const e=t.slice(),n=[0];let s,r,i,o,l;const u=t.length;for(s=0;s<u;s++){const h=t[s];if(h!==0){if(r=n[n.length-1],t[r]<h){e[s]=r,n.push(s);continue}for(i=0,o=n.length-1;i<o;)l=i+o>>1,t[n[l]]<h?i=l+1:o=l;h<t[n[i]]&&(i>0&&(e[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=e[o];return n}function Mm(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Mm(e)}function Cd(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function vo(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return vo(e.subTree);const n=t.suspense;return n&&n.activeBranch?vo(n.activeBranch):null}const Om=t=>t.__isSuspense,ew=Symbol("_deferredEnter");function tw(t,e){e&&e.pendingBranch?fe(t)?e.effects.push(...t):e.effects.push(t):iv(t)}const Ve=Symbol.for("v-fgt"),zl=Symbol.for("v-txt"),xn=Symbol.for("v-cmt"),xu=Symbol.for("v-stc"),Nr=[];let on=null;function L(t=!1){Nr.push(on=t?null:[])}function Lm(){Nr.pop(),on=Nr[Nr.length-1]||null}let Po=1;function pl(t,e=!1){Po+=t,t<0&&on&&e&&(on.hasOnce=!0)}function Fm(t){return t.dynamicChildren=Po>0?on||Rr:null,Lm(),Po>0&&on&&on.push(t),t}function q(t,e,n,s,r,i){return Fm(_(t,e,n,s,r,i,!0))}function Tt(t,e,n,s,r){return Fm(ce(t,e,n,s,r,!0))}function Do(t){return t?t.__v_isVNode===!0:!1}function Zi(t,e){return t.type===e.type&&t.key===e.key}const Um=({key:t})=>t??null,Ja=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?rt(t)||zt(t)||Ae(t)?{i:pn,r:t,k:e,f:!!n}:t:null);function _(t,e=null,n=null,s=0,r=null,i=t===Ve?0:1,o=!1,l=!1){const u={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Um(e),ref:e&&Ja(e),scopeId:dm,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:pn};return l?(ml(u,n),i&128&&t.normalize(u)):n&&(u.shapeFlag|=rt(n)?8:16),Po>0&&!o&&on&&(u.patchFlag>0||i&6)&&u.patchFlag!==32&&on.push(u),u}const ce=nw;function nw(t,e=null,n=null,s=0,r=null,i=!1){if((!t||t===kv)&&(t=xn),Do(t)){const l=Ti(t,e,!0);return n&&ml(l,n),Po>0&&!i&&on&&(l.shapeFlag&6?on[on.indexOf(t)]=l:on.push(l)),l.patchFlag=-2,l}if(fw(t)&&(t=t.__vccOpts),e){e=sw(e);let{class:l,style:u}=e;l&&!rt(l)&&(e.class=Oe(l)),ze(u)&&(Xc(u)&&!fe(u)&&(u=wt({},u)),e.style=qn(u))}const o=rt(t)?1:Om(t)?128:jl(t)?64:ze(t)?4:Ae(t)?2:0;return _(t,e,n,s,r,o,i,!0)}function sw(t){return t?Xc(t)?wt({},t):Rm(t)?wt({},t[Bm]||t):t:null}function Ti(t,e,n=!1,s=!1){const{props:r,ref:i,patchFlag:o,children:l,transition:u}=t,h=e?rw(r||{},e):r,p={__v_isVNode:!0,__v_skip:!0,type:t.type,props:h,key:h&&Um(h),ref:e&&e.ref?n&&i?fe(i)?i.concat(Ja(e)):[i,Ja(e)]:Ja(e):i,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:l,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==Ve?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:u,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Ti(t.ssContent),ssFallback:t.ssFallback&&Ti(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return u&&s&&mo(p,u.clone(p)),p}function lt(t=" ",e=0){return ce(zl,null,t,e)}function ye(t="",e=!1){return e?(L(),Tt(xn,null,t)):ce(xn,null,t)}function Hn(t){return t==null||typeof t=="boolean"?ce(xn):fe(t)?ce(Ve,null,t.slice()):Do(t)?gs(t):ce(zl,null,String(t))}function gs(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Ti(t)}function ml(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(fe(e))n=16;else if(typeof e=="object")if(s&65){const r=e.default;r&&(r._c&&(r._d=!1),ml(t,r()),r._c&&(r._d=!0));return}else{n=32;const r=e._;!r&&!Rm(e)?e._ctx=pn:r===3&&pn&&(pn.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(Ae(e)){if(s&65){ml(t,{default:e});return}e={default:e,_ctx:pn},n=32}else e=String(e),s&64?(n=16,e=[lt(e)]):n=8;t.children=e,t.shapeFlag|=n}function rw(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const r in s)if(r==="class")e.class!==s.class&&(e.class=Oe([e.class,s.class]));else if(r==="style")e.style=qn([e.style,s.style]);else if(Ol(r)){const i=e[r],o=s[r];o&&i!==o&&!(fe(i)&&i.includes(o))?e[r]=i?[].concat(i,o):o:o==null&&i==null&&!Ll(r)&&(e[r]=o)}else r!==""&&(e[r]=s[r])}return e}function $n(t,e,n,s=null){Nn(t,e,7,[n,s])}const iw=Tm();let $m=0;function ow(){return $m}function aw(t,e,n){const s=t.type,r=(e?e.appContext:t.appContext)||iw,i={uid:$m++,vnode:t,type:s,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Bp(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Dm(s,r),emitsOptions:bm(s,r),emit:null,emitted:null,propsDefaults:Qe,inheritAttrs:s.inheritAttrs,ctx:Qe,data:Qe,props:Qe,attrs:Qe,slots:Qe,refs:Qe,setupState:Qe,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=e?e.root:i,i.emit=Fv.bind(null,i),t.ce&&t.ce(i),i}let Xt=null;const lw=()=>Xt||pn;let gl,Vo;{const t=Ul(),e=(n,s)=>{let r;return(r=t[n])||(r=t[n]=[]),r.push(s),i=>{r.length>1?r.forEach(o=>o(i)):r[0](i)}};gl=e("__VUE_INSTANCE_SETTERS__",n=>Xt=n),Vo=e("__VUE_SSR_SETTERS__",n=>No=n)}const Go=t=>{const e=Xt;return gl(t),t.scope.on(),()=>{t.scope.off(),gl(e)}},kd=()=>{Xt&&Xt.scope.off(),gl(null)};function qm(t){return t.vnode.shapeFlag&4}let No=!1;function uw(t,e=!1,n=!1){e&&Vo(e);const{props:s,children:r}=t.vnode,i=qm(t);zv(t,s,i,e),Gv(t,r,n||e);const o=i?cw(t,e):void 0;return e&&Vo(!1),o}function cw(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Rv);const{setup:s}=n;if(s){ts();const r=t.setupContext=s.length>1?dw(t):null,i=Go(t),o=Ko(s,t,0,[t.props,r]),l=Mp(o);if(ns(),i(),(l||t.sp)&&!_o(t)&&_m(t),l){if(o.then(kd,kd),e)return o.then(u=>{Vo(!0);try{Rd(t,u,e)}finally{Vo(!1)}}).catch(u=>{ql(u,t,0,void 0,!0),t.ssrRender=(h,p)=>p("<!---->")});t.asyncDep=o}else Rd(t,o)}else jm(t)}function Rd(t,e,n){Ae(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:ze(e)&&(t.setupState=om(e)),jm(t)}function jm(t,e,n){const s=t.type;t.render||(t.render=s.render||Gn);{const r=Go(t);ts();try{Pv(t)}finally{ns(),r()}}}const Bm=Symbol(),hw={get(t,e){return jt(t,"get",""),e===Bm?t:t[e]}};function dw(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,hw),slots:t.slots,emit:t.emit,expose:e}}function Hl(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(om(im(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in yo)return yo[n](t)},has(e,n){return n in e||n in yo}})):t.proxy}function fw(t){return Ae(t)&&"__vccOpts"in t}const dt=(t,e)=>ev(t,e,No);function hc(t,e,n){try{pl(-1);const s=arguments.length;return s===2?ze(e)&&!fe(e)?Do(e)?ce(t,null,[e]):ce(t,e):ce(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Do(n)&&(n=[n]),ce(t,e,n))}finally{pl(1)}}const pw="3.5.45";/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let dc;const Pd=typeof window<"u"&&window.trustedTypes;if(Pd)try{dc=Pd.createPolicy("vue",{createHTML:t=>t})}catch{}const zm=dc?t=>dc.createHTML(t):t=>t,mw="http://www.w3.org/2000/svg",gw="http://www.w3.org/1998/Math/MathML",ms=typeof document<"u"?document:null,Dd=ms&&ms.createElement("template"),_w={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const r=e==="svg"?ms.createElementNS(mw,t):e==="mathml"?ms.createElementNS(gw,t):n?ms.createElement(t,{is:n}):ms.createElement(t);return t==="select"&&s&&s.multiple!=null&&r.setAttribute("multiple",s.multiple),r},createText:t=>ms.createTextNode(t),createComment:t=>ms.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>ms.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,r,i){const o=n?n.previousSibling:e.lastChild;if(r&&(r===i||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),n),!(r===i||!(r=r.nextSibling)););else{Dd.innerHTML=zm(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const l=Dd.content;if(s==="svg"||s==="mathml"){const u=l.firstChild;for(;u.firstChild;)l.appendChild(u.firstChild);l.removeChild(u)}e.insertBefore(l,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},yw=Symbol("_vtc");function vw(t,e,n){const s=t[yw];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Vd=Symbol("_vod"),ww=Symbol("_vsh"),Ew=Symbol(""),Iw=/(?:^|;)\s*display\s*:/;function Tw(t,e,n){const s=t.style,r=rt(n);let i=!1;if(n&&!r){if(e)if(rt(e))for(const o of e.split(";")){const l=o.slice(0,o.indexOf(":")).trim();n[l]==null&&ro(s,l,"")}else for(const o in e)n[o]==null&&ro(s,o,"");for(const o in n){o==="display"&&(i=!0);const l=n[o];l!=null?Aw(t,o,!rt(e)&&e?e[o]:void 0,l)||ro(s,o,l):ro(s,o,"")}}else if(r){if(e!==n){const o=s[Ew];o&&(n+=";"+o),s.cssText=n,i=Iw.test(n)}}else e&&t.removeAttribute("style");Vd in t&&((!r||e!==n)&&(t[Vd]=i?s.display:""),t[ww]&&(s.display="none"))}const Oa=/\s*!important$/;function ro(t,e,n){if(fe(n))n.forEach(s=>ro(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))Oa.test(n)?t.setProperty(e,n.replace(Oa,""),"important"):t.setProperty(e,n);else{const s=bw(t,e);Oa.test(n)?t.setProperty(or(s),n.replace(Oa,""),"important"):t[s]=n}}const Nd=["Webkit","Moz","ms"],Mu={};function bw(t,e){const n=Mu[e];if(n)return n;let s=kn(e);if(s!=="filter"&&s in t)return Mu[e]=s;s=Fp(s);for(let r=0;r<Nd.length;r++){const i=Nd[r]+s;if(i in t)return Mu[e]=i}return e}function Aw(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&rt(s)&&n===s}const xd="http://www.w3.org/1999/xlink";function Md(t,e,n,s,r,i=ky(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(xd,e.slice(6,e.length)):t.setAttributeNS(xd,e,n):n==null||i&&!$p(n)?t.removeAttribute(e):t.setAttribute(e,i?"":es(n)?String(n):n)}function Od(t,e,n,s,r){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?zm(n):n);return}const i=t.tagName;if(e==="value"&&i!=="PROGRESS"&&!i.includes("-")){const l=i==="OPTION"?t.getAttribute("value")||"":t.value,u=n==null?t.type==="checkbox"?"on":"":String(n);(l!==u||!("_value"in t))&&(t.value=u),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const l=typeof t[e];l==="boolean"?n=$p(n):n==null&&l==="string"?(n="",o=!0):l==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(r||e)}function Us(t,e,n,s){t.addEventListener(e,n,s)}function Sw(t,e,n,s){t.removeEventListener(e,n,s)}const Ld=Symbol("_vei");function Cw(t,e,n,s,r=null){const i=t[Ld]||(t[Ld]={}),o=i[e];if(s&&o)o.value=s;else{const[l,u]=Pw(e);if(s){const h=i[e]=Nw(s,r);Us(t,l,h,u)}else o&&(Sw(t,l,o,u),i[e]=void 0)}}const kw=/(Once|Passive|Capture)$/,Rw=/^on:?(?:Once|Passive|Capture)$/;function Pw(t){let e,n;for(;(n=t.match(kw))&&!Rw.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):or(t.slice(2)),e]}let Ou=0;const Dw=Promise.resolve(),Vw=()=>Ou||(Dw.then(()=>Ou=0),Ou=Date.now());function Nw(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const r=n.value;if(fe(r)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=r.slice(),l=[s];for(let u=0;u<o.length&&!s._stopped;u++){const h=o[u];h&&Nn(h,e,5,l)}}else Nn(r,e,5,[s])};return n.value=t,n.attached=Vw(),n}const Fd=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,xw=(t,e,n,s,r,i)=>{const o=r==="svg";e==="class"?vw(t,s,o):e==="style"?Tw(t,n,s):Ol(e)?Ll(e)||Cw(t,e,n,s,i):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Mw(t,e,s,o))?(Od(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Md(t,e,s,o,i,e!=="value")):t._isVueCE&&(Ow(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!rt(s)))?Od(t,kn(e),s,i,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),Md(t,e,s,o))};function Mw(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&Fd(e)&&Ae(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=t.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Fd(e)&&rt(n)?!1:e in t}function Ow(t,e){const n=t._def.props;if(!n)return!1;const s=kn(e);return Array.isArray(n)?n.some(r=>kn(r)===s):Object.keys(n).some(r=>kn(r)===s)}const bi=t=>{const e=t.props["onUpdate:modelValue"]||!1;return fe(e)?n=>Qa(e,n):e};function Lw(t){t.target.composing=!0}function Ud(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Kn=Symbol("_assign"),La=Symbol("_initialValue");function Lu(t,e,n){return e&&(t=t.trim()),n&&(t=Wo(t)),t}const ps={created(t,{modifiers:{lazy:e,trim:n,number:s}},r){t.parentNode&&(t.type==="text"?t[La]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[La]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Kn]=bi(r);const i=s||r.props&&r.props.type==="number";Us(t,e?"change":"input",o=>{o.target.composing||t[Kn](Lu(t.value,n,i))}),(n||i)&&Us(t,"change",()=>{t.value=Lu(t.value,n,i)}),e||(Us(t,"compositionstart",Lw),Us(t,"compositionend",Ud),Us(t,"change",Ud))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const r=e??"",i=t[La];delete t[La],i!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==i?t[Kn](Lu(t.value,n,s)):t.value=r},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:r,number:i}},o){if(t[Kn]=bi(o),t.composing)return;const l=(i||t.type==="number")&&!/^0\d/.test(t.value)?Wo(t.value):t.value,u=e??"";if(l===u)return;const h=t.getRootNode();(h instanceof Document||h instanceof ShadowRoot)&&h.activeElement===t&&t.type!=="range"&&(s&&e===n||r&&t.value.trim()===u)||(t.value=u)}},Fa={deep:!0,created(t,e,n){t[Kn]=bi(n),Us(t,"change",()=>{const s=t._modelValue,r=xo(t),i=t.checked,o=t[Kn];if(fe(s)){const l=Bc(s,r),u=l!==-1;if(i&&!u)o(s.concat(r));else if(!i&&u){const h=[...s];h.splice(l,1),o(h)}}else if(Is(s)){const l=new Set(s);i?l.add(r):l.delete(r),o(l)}else o(Hm(t,i))})},mounted:$d,beforeUpdate(t,e,n){t[Kn]=bi(n),$d(t,e,n)}};function $d(t,{value:e,oldValue:n},s){t._modelValue=e;let r;if(fe(e))r=Bc(e,s.props.value)>-1;else if(Is(e))r=e.has(s.props.value);else{if(e===n)return;r=Ts(e,Hm(t,!0))}t.checked!==r&&(t.checked=r)}const qd={deep:!0,created(t,{value:e,modifiers:{number:n}},s){t._modelValue=e,Us(t,"change",()=>{const r=Array.prototype.filter.call(t.options,u=>u.selected).map(u=>n?Wo(xo(u)):xo(u)),i=t.multiple,o=i?Is(t._modelValue)?new Set(r):r:r[0],l=t._pendingValue=[i,i?fe(o)?r.slice():r:o];try{t[Kn](o)}finally{cl(()=>{t._pendingValue===l&&(t._pendingValue=void 0)})}}),t[Kn]=bi(s)},mounted(t,{value:e,modifiers:{number:n}}){jd(t,e,n)},beforeUpdate(t,{value:e},n){t._modelValue=e,t[Kn]=bi(n)},updated(t,{value:e,modifiers:{number:n}}){const s=t._pendingValue;t._pendingValue=void 0,(!s||s[0]!==t.multiple||!Fw(e,s[1],s[0]))&&jd(t,e,n)}};function Fw(t,e,n){if(!n||fe(t))return Ts(t,e);if(Is(t)){if(t.size!==e.length)return!1;for(const s of e)if(!t.has(s))return!1;return!0}return!1}function jd(t,e,n=!1){const s=t.multiple,r=fe(e);if(!(s&&!r&&!Is(e))){for(let i=0,o=t.options.length;i<o;i++){const l=t.options[i],u=xo(l);if(s)if(r){const h=typeof u;h==="string"||h==="number"?l.selected=e.some(p=>String(p)===String(u)):l.selected=Bc(e,u)>-1}else l.selected=e.has(u)||n&&typeof u=="string"&&e.has(Wo(u));else if(Ts(xo(l),e)){t.selectedIndex!==i&&(t.selectedIndex=i);return}}!s&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function xo(t){return"_value"in t?t._value:t.value}function Hm(t,e){const n=e?"_trueValue":"_falseValue";return n in t?t[n]:e}const Uw=["ctrl","shift","alt","meta"],$w={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>Uw.some(n=>t[`${n}Key`]&&!e.includes(n))},It=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),s=e.join(".");return n[s]||(n[s]=((r,...i)=>{for(let o=0;o<e.length;o++){const l=$w[e[o]];if(l&&l(r,e))return}return t(r,...i)}))},qw={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},jw=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join(".");return n[s]||(n[s]=(r=>{if(!("key"in r))return;const i=or(r.key);if(e.some(o=>o===i||qw[o]===i))return t(r)}))},Bw=wt({patchProp:xw},_w);let Bd;function zw(){return Bd||(Bd=Jv(Bw))}const Hw=((...t)=>{const e=zw().createApp(...t),{mount:n}=e;return e.mount=s=>{const r=Kw(s);if(!r)return;const i=e._component;!Ae(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=n(r,!1,Ww(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function Ww(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Kw(t){return rt(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Gw=Symbol();var zd;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(zd||(zd={}));function Qw(){const t=Dy(!0),e=t.run(()=>ke({}));let n=[],s=[];const r=im({install(i){r._a=i,i.provide(Gw,r),i.config.globalProperties.$pinia=r,s.forEach(o=>n.push(o)),s=[]},use(i){return this._a?n.push(i):s.push(i),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return r}const Jw="1.7.8",Xw={version:Jw},Yw=()=>{};var Hd={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wm=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let r=t.charCodeAt(s);r<128?e[n++]=r:r<2048?(e[n++]=r>>6|192,e[n++]=r&63|128):(r&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=r>>18|240,e[n++]=r>>12&63|128,e[n++]=r>>6&63|128,e[n++]=r&63|128):(e[n++]=r>>12|224,e[n++]=r>>6&63|128,e[n++]=r&63|128)}return e},Zw=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const r=t[n++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=t[n++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=t[n++],o=t[n++],l=t[n++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const i=t[n++],o=t[n++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Km={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<t.length;r+=3){const i=t[r],o=r+1<t.length,l=o?t[r+1]:0,u=r+2<t.length,h=u?t[r+2]:0,p=i>>2,g=(i&3)<<4|l>>4;let w=(l&15)<<2|h>>6,P=h&63;u||(P=64,o||(w=64)),s.push(n[p],n[g],n[w],n[P])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Wm(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Zw(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<t.length;){const i=n[t.charAt(r++)],l=r<t.length?n[t.charAt(r)]:0;++r;const h=r<t.length?n[t.charAt(r)]:64;++r;const g=r<t.length?n[t.charAt(r)]:64;if(++r,i==null||l==null||h==null||g==null)throw new eE;const w=i<<2|l>>4;if(s.push(w),h!==64){const P=l<<4&240|h>>2;if(s.push(P),g!==64){const N=h<<6&192|g;s.push(N)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class eE extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const tE=function(t){const e=Wm(t);return Km.encodeByteArray(e,!0)},_l=function(t){return tE(t).replace(/\./g,"")},Gm=function(t){try{return Km.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sE=()=>nE().__FIREBASE_DEFAULTS__,rE=()=>{if(typeof process>"u"||typeof Hd>"u")return;const t=Hd.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},iE=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Gm(t[1]);return e&&JSON.parse(e)},Wl=()=>{try{return Yw()||sE()||rE()||iE()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Qm=t=>{var e,n;return(n=(e=Wl())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},oE=t=>{const e=Qm(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Jm=()=>{var t;return(t=Wl())===null||t===void 0?void 0:t.config},Xm=t=>{var e;return(e=Wl())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aE{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vi(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ym(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lE(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",r=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},t);return[_l(JSON.stringify(n)),_l(JSON.stringify(o)),""].join(".")}const wo={};function uE(){const t={prod:[],emulator:[]};for(const e of Object.keys(wo))wo[e]?t.emulator.push(e):t.prod.push(e);return t}function cE(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Wd=!1;function Zm(t,e){if(typeof window>"u"||typeof document>"u"||!Vi(window.location.host)||wo[t]===e||wo[t]||Wd)return;wo[t]=e;function n(w){return`__firebase__banner__${w}`}const s="__firebase__banner",i=uE().prod.length>0;function o(){const w=document.getElementById(s);w&&w.remove()}function l(w){w.style.display="flex",w.style.background="#7faaf0",w.style.position="fixed",w.style.bottom="5px",w.style.left="5px",w.style.padding=".5em",w.style.borderRadius="5px",w.style.alignItems="center"}function u(w,P){w.setAttribute("width","24"),w.setAttribute("id",P),w.setAttribute("height","24"),w.setAttribute("viewBox","0 0 24 24"),w.setAttribute("fill","none"),w.style.marginLeft="-6px"}function h(){const w=document.createElement("span");return w.style.cursor="pointer",w.style.marginLeft="16px",w.style.fontSize="24px",w.innerHTML=" &times;",w.onclick=()=>{Wd=!0,o()},w}function p(w,P){w.setAttribute("id",P),w.innerText="Learn more",w.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",w.setAttribute("target","__blank"),w.style.paddingLeft="5px",w.style.textDecoration="underline"}function g(){const w=cE(s),P=n("text"),N=document.getElementById(P)||document.createElement("span"),F=n("learnmore"),$=document.getElementById(F)||document.createElement("a"),ne=n("preprendIcon"),Q=document.getElementById(ne)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(w.created){const se=w.element;l(se),p($,F);const Z=h();u(Q,ne),se.append(Q,N,$,Z),document.body.appendChild(se)}i?(N.innerText="Preview backend disconnected.",Q.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(Q.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",P)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ht(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function hE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ht())}function dE(){var t;const e=(t=Wl())===null||t===void 0?void 0:t.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function fE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function pE(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function mE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function gE(){const t=Ht();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function _E(){return!dE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function yE(){try{return typeof indexedDB=="object"}catch{return!1}}function vE(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},r.onupgradeneeded=()=>{n=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wE="FirebaseError";class Rs extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=wE,Object.setPrototypeOf(this,Rs.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Qo.prototype.create)}}class Qo{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?EE(i,s):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new Rs(r,l,s)}}function EE(t,e){return t.replace(IE,(n,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const IE=/\{\$([^}]+)}/g;function TE(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Or(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const r of n){if(!s.includes(r))return!1;const i=t[r],o=e[r];if(Kd(i)&&Kd(o)){if(!Or(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!n.includes(r))return!1;return!0}function Kd(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jo(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function bE(t,e){const n=new AE(t,e);return n.subscribe.bind(n)}class AE{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let r;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");SE(e,["next","error","complete"])?r=e:r={next:e,error:n,complete:s},r.next===void 0&&(r.next=Fu),r.error===void 0&&(r.error=Fu),r.complete===void 0&&(r.complete=Fu);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function SE(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Fu(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function At(t){return t&&t._delegate?t._delegate:t}class Lr{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CE{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new aE;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:n});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(RE(e))try{this.getOrInitializeService({instanceIdentifier:Cr})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Cr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Cr){return this.instances.has(e)}getOptions(e=Cr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);s===l&&o.resolve(r)}return r}onInit(e,n){var s;const r=this.normalizeInstanceIdentifier(n),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const r of s)try{r(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:kE(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Cr){return this.component?this.component.multipleInstances?e:Cr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function kE(t){return t===Cr?void 0:t}function RE(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PE{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new CE(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(xe||(xe={}));const DE={debug:xe.DEBUG,verbose:xe.VERBOSE,info:xe.INFO,warn:xe.WARN,error:xe.ERROR,silent:xe.SILENT},VE=xe.INFO,NE={[xe.DEBUG]:"log",[xe.VERBOSE]:"log",[xe.INFO]:"info",[xe.WARN]:"warn",[xe.ERROR]:"error"},xE=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),r=NE[e];if(r)console[r](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class sh{constructor(e){this.name=e,this._logLevel=VE,this._logHandler=xE,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in xe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?DE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,xe.DEBUG,...e),this._logHandler(this,xe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,xe.VERBOSE,...e),this._logHandler(this,xe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,xe.INFO,...e),this._logHandler(this,xe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,xe.WARN,...e),this._logHandler(this,xe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,xe.ERROR,...e),this._logHandler(this,xe.ERROR,...e)}}const ME=(t,e)=>e.some(n=>t instanceof n);let Gd,Qd;function OE(){return Gd||(Gd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function LE(){return Qd||(Qd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const eg=new WeakMap,fc=new WeakMap,tg=new WeakMap,Uu=new WeakMap,rh=new WeakMap;function FE(t){const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Ws(t.result)),r()},o=()=>{s(t.error),r()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&eg.set(n,t)}).catch(()=>{}),rh.set(e,t),e}function UE(t){if(fc.has(t))return;const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),r()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});fc.set(t,e)}let pc={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return fc.get(t);if(e==="objectStoreNames")return t.objectStoreNames||tg.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Ws(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function $E(t){pc=t(pc)}function qE(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call($u(this),e,...n);return tg.set(s,e.sort?e.sort():[e]),Ws(s)}:LE().includes(t)?function(...e){return t.apply($u(this),e),Ws(eg.get(this))}:function(...e){return Ws(t.apply($u(this),e))}}function jE(t){return typeof t=="function"?qE(t):(t instanceof IDBTransaction&&UE(t),ME(t,OE())?new Proxy(t,pc):t)}function Ws(t){if(t instanceof IDBRequest)return FE(t);if(Uu.has(t))return Uu.get(t);const e=jE(t);return e!==t&&(Uu.set(t,e),rh.set(e,t)),e}const $u=t=>rh.get(t);function BE(t,e,{blocked:n,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(t,e),l=Ws(o);return s&&o.addEventListener("upgradeneeded",u=>{s(Ws(o.result),u.oldVersion,u.newVersion,Ws(o.transaction),u)}),n&&o.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",h=>r(h.oldVersion,h.newVersion,h))}).catch(()=>{}),l}const zE=["get","getKey","getAll","getAllKeys","count"],HE=["put","add","delete","clear"],qu=new Map;function Jd(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(qu.get(e))return qu.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,r=HE.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(r||zE.includes(n)))return;const i=async function(o,...l){const u=this.transaction(o,r?"readwrite":"readonly");let h=u.store;return s&&(h=h.index(l.shift())),(await Promise.all([h[n](...l),r&&u.done]))[0]};return qu.set(e,i),i}$E(t=>({...t,get:(e,n,s)=>Jd(e,n)||t.get(e,n,s),has:(e,n)=>!!Jd(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WE{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(KE(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function KE(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const mc="@firebase/app",Xd="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bs=new sh("@firebase/app"),GE="@firebase/app-compat",QE="@firebase/analytics-compat",JE="@firebase/analytics",XE="@firebase/app-check-compat",YE="@firebase/app-check",ZE="@firebase/auth",e0="@firebase/auth-compat",t0="@firebase/database",n0="@firebase/data-connect",s0="@firebase/database-compat",r0="@firebase/functions",i0="@firebase/functions-compat",o0="@firebase/installations",a0="@firebase/installations-compat",l0="@firebase/messaging",u0="@firebase/messaging-compat",c0="@firebase/performance",h0="@firebase/performance-compat",d0="@firebase/remote-config",f0="@firebase/remote-config-compat",p0="@firebase/storage",m0="@firebase/storage-compat",g0="@firebase/firestore",_0="@firebase/ai",y0="@firebase/firestore-compat",v0="firebase",w0="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gc="[DEFAULT]",E0={[mc]:"fire-core",[GE]:"fire-core-compat",[JE]:"fire-analytics",[QE]:"fire-analytics-compat",[YE]:"fire-app-check",[XE]:"fire-app-check-compat",[ZE]:"fire-auth",[e0]:"fire-auth-compat",[t0]:"fire-rtdb",[n0]:"fire-data-connect",[s0]:"fire-rtdb-compat",[r0]:"fire-fn",[i0]:"fire-fn-compat",[o0]:"fire-iid",[a0]:"fire-iid-compat",[l0]:"fire-fcm",[u0]:"fire-fcm-compat",[c0]:"fire-perf",[h0]:"fire-perf-compat",[d0]:"fire-rc",[f0]:"fire-rc-compat",[p0]:"fire-gcs",[m0]:"fire-gcs-compat",[g0]:"fire-fst",[y0]:"fire-fst-compat",[_0]:"fire-vertex","fire-js":"fire-js",[v0]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yl=new Map,I0=new Map,_c=new Map;function Yd(t,e){try{t.container.addComponent(e)}catch(n){bs.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ai(t){const e=t.name;if(_c.has(e))return bs.debug(`There were multiple attempts to register component ${e}.`),!1;_c.set(e,t);for(const n of yl.values())Yd(n,t);for(const n of I0.values())Yd(n,t);return!0}function ih(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Sn(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ks=new Qo("app","Firebase",T0);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b0{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Lr("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ks.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ni=w0;function ng(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:gc,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Ks.create("bad-app-name",{appName:String(r)});if(n||(n=Jm()),!n)throw Ks.create("no-options");const i=yl.get(r);if(i){if(Or(n,i.options)&&Or(s,i.config))return i;throw Ks.create("duplicate-app",{appName:r})}const o=new PE(r);for(const u of _c.values())o.addComponent(u);const l=new b0(n,s,o);return yl.set(r,l),l}function sg(t=gc){const e=yl.get(t);if(!e&&t===gc&&Jm())return ng();if(!e)throw Ks.create("no-app",{appName:t});return e}function Gs(t,e,n){var s;let r=(s=E0[t])!==null&&s!==void 0?s:t;n&&(r+=`-${n}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const l=[`Unable to register library "${r}" with version "${e}":`];i&&l.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),bs.warn(l.join(" "));return}Ai(new Lr(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A0="firebase-heartbeat-database",S0=1,Mo="firebase-heartbeat-store";let ju=null;function rg(){return ju||(ju=BE(A0,S0,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Mo)}catch(n){console.warn(n)}}}}).catch(t=>{throw Ks.create("idb-open",{originalErrorMessage:t.message})})),ju}async function C0(t){try{const n=(await rg()).transaction(Mo),s=await n.objectStore(Mo).get(ig(t));return await n.done,s}catch(e){if(e instanceof Rs)bs.warn(e.message);else{const n=Ks.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});bs.warn(n.message)}}}async function Zd(t,e){try{const s=(await rg()).transaction(Mo,"readwrite");await s.objectStore(Mo).put(e,ig(t)),await s.done}catch(n){if(n instanceof Rs)bs.warn(n.message);else{const s=Ks.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});bs.warn(s.message)}}}function ig(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const k0=1024,R0=30;class P0{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new V0(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=ef();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>R0){const o=N0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){bs.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=ef(),{heartbeatsToSend:s,unsentEntries:r}=D0(this._heartbeatsCache.heartbeats),i=_l(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return bs.warn(n),""}}}function ef(){return new Date().toISOString().substring(0,10)}function D0(t,e=k0){const n=[];let s=t.slice();for(const r of t){const i=n.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),tf(n)>e){i.dates.pop();break}}else if(n.push({agent:r.agent,dates:[r.date]}),tf(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class V0{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return yE()?vE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await C0(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const r=await this.read();return Zd(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const r=await this.read();return Zd(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function tf(t){return _l(JSON.stringify({version:2,heartbeats:t})).length}function N0(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x0(t){Ai(new Lr("platform-logger",e=>new WE(e),"PRIVATE")),Ai(new Lr("heartbeat",e=>new P0(e),"PRIVATE")),Gs(mc,Xd,t),Gs(mc,Xd,"esm2017"),Gs("fire-js","")}x0("");function oh(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(t);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(t,s[r])&&(n[s[r]]=t[s[r]]);return n}function og(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const M0=og,ag=new Qo("auth","Firebase",og());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vl=new sh("@firebase/auth");function O0(t,...e){vl.logLevel<=xe.WARN&&vl.warn(`Auth (${Ni}): ${t}`,...e)}function Xa(t,...e){vl.logLevel<=xe.ERROR&&vl.error(`Auth (${Ni}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rs(t,...e){throw lh(t,...e)}function Pn(t,...e){return lh(t,...e)}function ah(t,e,n){const s=Object.assign(Object.assign({},M0()),{[e]:n});return new Qo("auth","Firebase",s).create(e,{appName:t.name})}function xr(t){return ah(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function L0(t,e,n){const s=n;if(!(e instanceof s))throw s.name!==e.constructor.name&&rs(t,"argument-error"),ah(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function lh(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return ag.create(t,...e)}function we(t,e,...n){if(!t)throw lh(e,...n)}function ws(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Xa(e),new Error(e)}function As(t,e){t||ws(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function F0(){return nf()==="http:"||nf()==="https:"}function nf(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(F0()||pE()||"connection"in navigator)?navigator.onLine:!0}function $0(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xo{constructor(e,n){this.shortDelay=e,this.longDelay=n,As(n>e,"Short delay should be less than long delay!"),this.isMobile=hE()||mE()}get(){return U0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uh(t,e){As(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lg{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ws("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ws("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ws("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const j0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],B0=new Xo(3e4,6e4);function ch(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function xi(t,e,n,s,r={}){return ug(t,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const l=Jo(Object.assign({key:t.config.apiKey},o)).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const h=Object.assign({method:e,headers:u},i);return fE()||(h.referrerPolicy="no-referrer"),t.emulatorConfig&&Vi(t.emulatorConfig.host)&&(h.credentials="include"),lg.fetch()(await cg(t,t.config.apiHost,n,l),h)})}async function ug(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},q0),e);try{const r=new H0(t),i=await Promise.race([n(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Ua(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,h]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ua(t,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw Ua(t,"email-already-in-use",o);if(u==="USER_DISABLED")throw Ua(t,"user-disabled",o);const p=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw ah(t,p,h);rs(t,p)}}catch(r){if(r instanceof Rs)throw r;rs(t,"network-request-failed",{message:String(r)})}}async function z0(t,e,n,s,r={}){const i=await xi(t,e,n,s,r);return"mfaPendingCredential"in i&&rs(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function cg(t,e,n,s){const r=`${e}${n}?${s}`,i=t,o=i.config.emulator?uh(t.config,r):`${t.config.apiScheme}://${r}`;return j0.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}class H0{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Pn(this.auth,"network-request-failed")),B0.get())})}}function Ua(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const r=Pn(t,e,s);return r.customData._tokenResponse=n,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function W0(t,e){return xi(t,"POST","/v1/accounts:delete",e)}async function wl(t,e){return xi(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eo(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function K0(t,e=!1){const n=At(t),s=await n.getIdToken(e),r=hh(s);we(r&&r.exp&&r.auth_time&&r.iat,n.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:Eo(Bu(r.auth_time)),issuedAtTime:Eo(Bu(r.iat)),expirationTime:Eo(Bu(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Bu(t){return Number(t)*1e3}function hh(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Xa("JWT malformed, contained fewer than 3 sections"),null;try{const r=Gm(n);return r?JSON.parse(r):(Xa("Failed to decode base64 JWT payload"),null)}catch(r){return Xa("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function sf(t){const e=hh(t);return we(e,"internal-error"),we(typeof e.exp<"u","internal-error"),we(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Oo(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof Rs&&G0(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function G0({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q0{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vc{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Eo(this.lastLoginAt),this.creationTime=Eo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function El(t){var e;const n=t.auth,s=await t.getIdToken(),r=await Oo(t,wl(n,{idToken:s}));we(r==null?void 0:r.users.length,n,"internal-error");const i=r.users[0];t._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?hg(i.providerUserInfo):[],l=X0(t.providerData,o),u=t.isAnonymous,h=!(t.email&&i.passwordHash)&&!(l!=null&&l.length),p=u?h:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:l,metadata:new vc(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(t,g)}async function J0(t){const e=At(t);await El(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function X0(t,e){return[...t.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function hg(t){return t.map(e=>{var{providerId:n}=e,s=oh(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Y0(t,e){const n=await ug(t,{},async()=>{const s=Jo({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=t.config,o=await cg(t,r,"/v1/token",`key=${i}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:s};return t.emulatorConfig&&Vi(t.emulatorConfig.host)&&(u.credentials="include"),lg.fetch()(o,u)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Z0(t,e){return xi(t,"POST","/v2/accounts:revokeToken",ch(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yi{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){we(e.idToken,"internal-error"),we(typeof e.idToken<"u","internal-error"),we(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):sf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){we(e.length!==0,"internal-error");const n=sf(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(we(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:r,expiresIn:i}=await Y0(e,n);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:r,expirationTime:i}=n,o=new yi;return s&&(we(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(we(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(we(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new yi,this.toJSON())}_performRefresh(){return ws("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Os(t,e){we(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Cn{constructor(e){var{uid:n,auth:s,stsTokenManager:r}=e,i=oh(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Q0(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new vc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Oo(this,this.stsTokenManager.getToken(this.auth,e));return we(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return K0(this,e)}reload(){return J0(this)}_assign(e){this!==e&&(we(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Cn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){we(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await El(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Sn(this.auth.app))return Promise.reject(xr(this.auth));const e=await this.getIdToken();return await Oo(this,W0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,r,i,o,l,u,h,p;const g=(s=n.displayName)!==null&&s!==void 0?s:void 0,w=(r=n.email)!==null&&r!==void 0?r:void 0,P=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,N=(o=n.photoURL)!==null&&o!==void 0?o:void 0,F=(l=n.tenantId)!==null&&l!==void 0?l:void 0,$=(u=n._redirectEventId)!==null&&u!==void 0?u:void 0,ne=(h=n.createdAt)!==null&&h!==void 0?h:void 0,Q=(p=n.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:se,emailVerified:Z,isAnonymous:Ie,providerData:Ne,stsTokenManager:k}=n;we(se&&k,e,"internal-error");const E=yi.fromJSON(this.name,k);we(typeof se=="string",e,"internal-error"),Os(g,e.name),Os(w,e.name),we(typeof Z=="boolean",e,"internal-error"),we(typeof Ie=="boolean",e,"internal-error"),Os(P,e.name),Os(N,e.name),Os(F,e.name),Os($,e.name),Os(ne,e.name),Os(Q,e.name);const T=new Cn({uid:se,auth:e,email:w,emailVerified:Z,displayName:g,isAnonymous:Ie,photoURL:N,phoneNumber:P,tenantId:F,stsTokenManager:E,createdAt:ne,lastLoginAt:Q});return Ne&&Array.isArray(Ne)&&(T.providerData=Ne.map(R=>Object.assign({},R))),$&&(T._redirectEventId=$),T}static async _fromIdTokenResponse(e,n,s=!1){const r=new yi;r.updateFromServerResponse(n);const i=new Cn({uid:n.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await El(i),i}static async _fromGetAccountInfoResponse(e,n,s){const r=n.users[0];we(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?hg(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!(i!=null&&i.length),l=new yi;l.updateFromIdToken(s);const u=new Cn({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),h={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new vc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,h),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rf=new Map;function Es(t){As(t instanceof Function,"Expected a class definition");let e=rf.get(t);return e?(As(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,rf.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dg{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}dg.type="NONE";const of=dg;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ya(t,e,n){return`firebase:${t}:${e}:${n}`}class vi{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=Ya(this.userKey,r.apiKey,i),this.fullPersistenceKey=Ya("persistence",r.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await wl(this.auth,{idToken:e}).catch(()=>{});return n?Cn._fromGetAccountInfoResponse(this.auth,n,e):null}return Cn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new vi(Es(of),e,s);const r=(await Promise.all(n.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let i=r[0]||Es(of);const o=Ya(s,e.config.apiKey,e.name);let l=null;for(const h of n)try{const p=await h._get(o);if(p){let g;if(typeof p=="string"){const w=await wl(e,{idToken:p}).catch(()=>{});if(!w)break;g=await Cn._fromGetAccountInfoResponse(e,w,p)}else g=Cn._fromJSON(e,p);h!==i&&(l=g),i=h;break}}catch{}const u=r.filter(h=>h._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new vi(i,e,s):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(n.map(async h=>{if(h!==i)try{await h._remove(o)}catch{}})),new vi(i,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function af(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(gg(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(fg(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(yg(e))return"Blackberry";if(vg(e))return"Webos";if(pg(e))return"Safari";if((e.includes("chrome/")||mg(e))&&!e.includes("edge/"))return"Chrome";if(_g(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function fg(t=Ht()){return/firefox\//i.test(t)}function pg(t=Ht()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function mg(t=Ht()){return/crios\//i.test(t)}function gg(t=Ht()){return/iemobile/i.test(t)}function _g(t=Ht()){return/android/i.test(t)}function yg(t=Ht()){return/blackberry/i.test(t)}function vg(t=Ht()){return/webos/i.test(t)}function dh(t=Ht()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function eI(t=Ht()){var e;return dh(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function tI(){return gE()&&document.documentMode===10}function wg(t=Ht()){return dh(t)||_g(t)||vg(t)||yg(t)||/windows phone/i.test(t)||gg(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eg(t,e=[]){let n;switch(t){case"Browser":n=af(Ht());break;case"Worker":n=`${af(Ht())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Ni}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});s.onAbort=n,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const r of n)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sI(t,e={}){return xi(t,"GET","/v2/passwordPolicy",ch(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rI=6;class iI{constructor(e){var n,s,r,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:rI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,r,i,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(n=u.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),r&&(n.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oI{constructor(e,n,s,r){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new lf(this),this.idTokenSubscription=new lf(this),this.beforeStateQueue=new nI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=ag,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Es(n)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await vi.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await wl(this,{idToken:e}),s=await Cn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Sn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,l=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return we(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await El(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=$0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Sn(this.app))return Promise.reject(xr(this));const n=e?At(e):null;return n&&we(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&we(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Sn(this.app)?Promise.reject(xr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Sn(this.app)?Promise.reject(xr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Es(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await sI(this),n=new iI(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Qo("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await Z0(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Es(e)||this._popupRedirectResolver;we(n,this,"argument-error"),this.redirectPersistenceManager=await vi.create(this,[Es(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,r){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(we(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,s,r);return()=>{o=!0,u()}}else{const u=e.addObserver(n);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return we(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Eg(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const r=await this._getAppCheckToken();return r&&(n["X-Firebase-AppCheck"]=r),n}async _getAppCheckToken(){var e;if(Sn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&O0(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Kl(t){return At(t)}class lf{constructor(e){this.auth=e,this.observer=null,this.addObserver=bE(n=>this.observer=n)}get next(){return we(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let fh={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function aI(t){fh=t}function lI(t){return fh.loadJS(t)}function uI(){return fh.gapiScript}function cI(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hI(t,e){const n=ih(t,"auth");if(n.isInitialized()){const r=n.getImmediate(),i=n.getOptions();if(Or(i,e??{}))return r;rs(r,"already-initialized")}return n.initialize({options:e})}function dI(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(Es);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function fI(t,e,n){const s=Kl(t);we(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=Ig(e),{host:o,port:l}=pI(e),u=l===null?"":`:${l}`,h={url:`${i}//${o}${u}/`},p=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){we(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),we(Or(h,s.config.emulator)&&Or(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=h,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Vi(o)?(Ym(`${i}//${o}${u}`),Zm("Auth",!0)):mI()}function Ig(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function pI(t){const e=Ig(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:uf(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:uf(o)}}}function uf(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function mI(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tg{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ws("not implemented")}_getIdTokenResponse(e){return ws("not implemented")}_linkToIdToken(e,n){return ws("not implemented")}_getReauthenticationResolver(e){return ws("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wi(t,e){return z0(t,"POST","/v1/accounts:signInWithIdp",ch(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gI="http://localhost";class Fr extends Tg{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Fr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):rs("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=n,i=oh(n,["providerId","signInMethod"]);if(!s||!r)return null;const o=new Fr(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return wi(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,wi(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,wi(e,n)}buildRequest(){const e={requestUri:gI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Jo(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ph{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yo extends ph{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s extends Yo{constructor(){super("facebook.com")}static credential(e){return Fr._fromParams({providerId:$s.PROVIDER_ID,signInMethod:$s.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $s.credentialFromTaggedObject(e)}static credentialFromError(e){return $s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $s.credential(e.oauthAccessToken)}catch{return null}}}$s.FACEBOOK_SIGN_IN_METHOD="facebook.com";$s.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs extends Yo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Fr._fromParams({providerId:vs.PROVIDER_ID,signInMethod:vs.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return vs.credentialFromTaggedObject(e)}static credentialFromError(e){return vs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return vs.credential(n,s)}catch{return null}}}vs.GOOGLE_SIGN_IN_METHOD="google.com";vs.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qs extends Yo{constructor(){super("github.com")}static credential(e){return Fr._fromParams({providerId:qs.PROVIDER_ID,signInMethod:qs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return qs.credentialFromTaggedObject(e)}static credentialFromError(e){return qs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return qs.credential(e.oauthAccessToken)}catch{return null}}}qs.GITHUB_SIGN_IN_METHOD="github.com";qs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class js extends Yo{constructor(){super("twitter.com")}static credential(e,n){return Fr._fromParams({providerId:js.PROVIDER_ID,signInMethod:js.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return js.credentialFromTaggedObject(e)}static credentialFromError(e){return js.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return js.credential(n,s)}catch{return null}}}js.TWITTER_SIGN_IN_METHOD="twitter.com";js.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Si{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,r=!1){const i=await Cn._fromIdTokenResponse(e,s,r),o=cf(s);return new Si({user:i,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const r=cf(s);return new Si({user:e,providerId:r,_tokenResponse:s,operationType:n})}}function cf(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il extends Rs{constructor(e,n,s,r){var i;super(n.code,n.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,Il.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,r){return new Il(e,n,s,r)}}function bg(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Il._fromErrorAndOperation(t,i,e,s):i})}async function _I(t,e,n=!1){const s=await Oo(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Si._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yI(t,e,n=!1){const{auth:s}=t;if(Sn(s.app))return Promise.reject(xr(s));const r="reauthenticate";try{const i=await Oo(t,bg(s,r,e,t),n);we(i.idToken,s,"internal-error");const o=hh(i.idToken);we(o,s,"internal-error");const{sub:l}=o;return we(t.uid===l,s,"user-mismatch"),Si._forOperation(t,r,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&rs(s,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vI(t,e,n=!1){if(Sn(t.app))return Promise.reject(xr(t));const s="signIn",r=await bg(t,s,e),i=await Si._fromIdTokenResponse(t,s,r);return n||await t._updateCurrentUser(i.user),i}function wI(t,e,n,s){return At(t).onIdTokenChanged(e,n,s)}function EI(t,e,n){return At(t).beforeAuthStateChanged(e,n)}function II(t,e,n,s){return At(t).onAuthStateChanged(e,n,s)}function TI(t){return At(t).signOut()}const Tl="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ag{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Tl,"1"),this.storage.removeItem(Tl),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bI=1e3,AI=10;class Sg extends Ag{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=wg(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),r=this.localCache[n];s!==r&&e(n,r,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const s=e.key;n?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);tI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,AI):r()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},bI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Sg.type="LOCAL";const SI=Sg;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cg extends Ag{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Cg.type="SESSION";const kg=Cg;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CI(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gl{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(r=>r.isListeningto(e));if(n)return n;const s=new Gl(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:r,data:i}=n.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const l=Array.from(o).map(async h=>h(n.origin,i)),u=await CI(l);n.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Gl.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mh(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const h=mh("",20);r.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(g){const w=g;if(w.data.eventId===h)switch(w.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(w.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:n},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qn(){return window}function RI(t){Qn().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rg(){return typeof Qn().WorkerGlobalScope<"u"&&typeof Qn().importScripts=="function"}async function PI(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function DI(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function VI(){return Rg()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pg="firebaseLocalStorageDb",NI=1,bl="firebaseLocalStorage",Dg="fbase_key";class Zo{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Ql(t,e){return t.transaction([bl],e?"readwrite":"readonly").objectStore(bl)}function xI(){const t=indexedDB.deleteDatabase(Pg);return new Zo(t).toPromise()}function wc(){const t=indexedDB.open(Pg,NI);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(bl,{keyPath:Dg})}catch(r){n(r)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(bl)?e(s):(s.close(),await xI(),e(await wc()))})})}async function hf(t,e,n){const s=Ql(t,!0).put({[Dg]:e,value:n});return new Zo(s).toPromise()}async function MI(t,e){const n=Ql(t,!1).get(e),s=await new Zo(n).toPromise();return s===void 0?null:s.value}function df(t,e){const n=Ql(t,!0).delete(e);return new Zo(n).toPromise()}const OI=800,LI=3;class Vg{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await wc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>LI)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Rg()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Gl._getInstance(VI()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await PI(),!this.activeServiceWorker)return;this.sender=new kI(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||DI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await wc();return await hf(e,Tl,"1"),await df(e,Tl),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>hf(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>MI(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>df(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=Ql(r,!1).getAll();return new Zo(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),n.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),n.push(r));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),OI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Vg.type="LOCAL";const FI=Vg;new Xo(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ng(t,e){return e?Es(e):(we(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gh extends Tg{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return wi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return wi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return wi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function UI(t){return vI(t.auth,new gh(t),t.bypassAuthState)}function $I(t){const{auth:e,user:n}=t;return we(n,e,"internal-error"),yI(n,new gh(t),t.bypassAuthState)}async function qI(t){const{auth:e,user:n}=t;return we(n,e,"internal-error"),_I(n,new gh(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xg{constructor(e,n,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:n,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return UI;case"linkViaPopup":case"linkViaRedirect":return qI;case"reauthViaPopup":case"reauthViaRedirect":return $I;default:rs(this.auth,"internal-error")}}resolve(e){As(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){As(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jI=new Xo(2e3,1e4);async function BI(t,e,n){if(Sn(t.app))return Promise.reject(Pn(t,"operation-not-supported-in-this-environment"));const s=Kl(t);L0(t,e,ph);const r=Ng(s,n);return new Pr(s,"signInViaPopup",e,r).executeNotNull()}class Pr extends xg{constructor(e,n,s,r,i){super(e,n,r,i),this.provider=s,this.authWindow=null,this.pollId=null,Pr.currentPopupAction&&Pr.currentPopupAction.cancel(),Pr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return we(e,this.auth,"internal-error"),e}async onExecution(){As(this.filter.length===1,"Popup operations only handle one event");const e=mh();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Pn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Pn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Pr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Pn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,jI.get())};e()}}Pr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zI="pendingRedirect",Za=new Map;class HI extends xg{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Za.get(this.auth._key());if(!e){try{const s=await WI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Za.set(this.auth._key(),e)}return this.bypassAuthState||Za.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function WI(t,e){const n=QI(e),s=GI(t);if(!await s._isAvailable())return!1;const r=await s._get(n)==="true";return await s._remove(n),r}function KI(t,e){Za.set(t._key(),e)}function GI(t){return Es(t._redirectPersistence)}function QI(t){return Ya(zI,t.config.apiKey,t.name)}async function JI(t,e,n=!1){if(Sn(t.app))return Promise.reject(xr(t));const s=Kl(t),r=Ng(s,e),o=await new HI(s,r,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XI=600*1e3;class YI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!ZI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Mg(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(Pn(this.auth,r))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=XI&&this.cachedEventUids.clear(),this.cachedEventUids.has(ff(e))}saveEventToCache(e){this.cachedEventUids.add(ff(e)),this.lastProcessedEventTime=Date.now()}}function ff(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Mg({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function ZI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Mg(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eT(t,e={}){return xi(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tT=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,nT=/^https?/;async function sT(t){if(t.config.emulator)return;const{authorizedDomains:e}=await eT(t);for(const n of e)try{if(rT(n))return}catch{}rs(t,"unauthorized-domain")}function rT(t){const e=yc(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!nT.test(n))return!1;if(tT.test(t))return s===t;const r=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iT=new Xo(3e4,6e4);function pf(){const t=Qn().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function oT(t){return new Promise((e,n)=>{var s,r,i;function o(){pf(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{pf(),n(Pn(t,"network-request-failed"))},timeout:iT.get()})}if(!((r=(s=Qn().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=Qn().gapi)===null||i===void 0)&&i.load)o();else{const l=cI("iframefcb");return Qn()[l]=()=>{gapi.load?o():n(Pn(t,"network-request-failed"))},lI(`${uI()}?onload=${l}`).catch(u=>n(u))}}).catch(e=>{throw el=null,e})}let el=null;function aT(t){return el=el||oT(t),el}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lT=new Xo(5e3,15e3),uT="__/auth/iframe",cT="emulator/auth/iframe",hT={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},dT=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function fT(t){const e=t.config;we(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?uh(e,cT):`https://${t.config.authDomain}/${uT}`,s={apiKey:e.apiKey,appName:t.name,v:Ni},r=dT.get(t.config.apiHost);r&&(s.eid=r);const i=t._getFrameworks();return i.length&&(s.fw=i.join(",")),`${n}?${Jo(s).slice(1)}`}async function pT(t){const e=await aT(t),n=Qn().gapi;return we(n,t,"internal-error"),e.open({where:document.body,url:fT(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hT,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=Pn(t,"network-request-failed"),l=Qn().setTimeout(()=>{i(o)},lT.get());function u(){Qn().clearTimeout(l),r(s)}s.ping(u).then(u,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mT={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},gT=500,_T=600,yT="_blank",vT="http://localhost";class mf{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function wT(t,e,n,s=gT,r=_T){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const u=Object.assign(Object.assign({},mT),{width:s.toString(),height:r.toString(),top:i,left:o}),h=Ht().toLowerCase();n&&(l=mg(h)?yT:n),fg(h)&&(e=e||vT,u.scrollbars="yes");const p=Object.entries(u).reduce((w,[P,N])=>`${w}${P}=${N},`,"");if(eI(h)&&l!=="_self")return ET(e||"",l),new mf(null);const g=window.open(e||"",l,p);we(g,t,"popup-blocked");try{g.focus()}catch{}return new mf(g)}function ET(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IT="__/auth/handler",TT="emulator/auth/handler",bT=encodeURIComponent("fac");async function gf(t,e,n,s,r,i){we(t.config.authDomain,t,"auth-domain-config-required"),we(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:Ni,eventId:r};if(e instanceof ph){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",TE(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,g]of Object.entries({}))o[p]=g}if(e instanceof Yo){const p=e.getScopes().filter(g=>g!=="");p.length>0&&(o.scopes=p.join(","))}t.tenantId&&(o.tid=t.tenantId);const l=o;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const u=await t._getAppCheckToken(),h=u?`#${bT}=${encodeURIComponent(u)}`:"";return`${AT(t)}?${Jo(l).slice(1)}${h}`}function AT({config:t}){return t.emulator?uh(t,TT):`https://${t.authDomain}/${IT}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zu="webStorageSupport";class ST{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=kg,this._completeRedirectFn=JI,this._overrideRedirectResult=KI}async _openPopup(e,n,s,r){var i;As((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await gf(e,n,s,yc(),r);return wT(e,o,mh())}async _openRedirect(e,n,s,r){await this._originValidation(e);const i=await gf(e,n,s,yc(),r);return RI(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:r,promise:i}=this.eventManagers[n];return r?Promise.resolve(r):(As(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await pT(e),s=new YI(e);return n.register("authEvent",r=>(we(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(zu,{type:zu},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[zu];o!==void 0&&n(!!o),rs(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=sT(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return wg()||pg()||dh()}}const CT=ST;var _f="@firebase/auth",yf="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kT{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){we(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RT(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function PT(t){Ai(new Lr("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=s.options;we(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Eg(t)},h=new oI(s,r,i,u);return dI(h,n),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ai(new Lr("auth-internal",e=>{const n=Kl(e.getProvider("auth").getImmediate());return(s=>new kT(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Gs(_f,yf,RT(t)),Gs(_f,yf,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DT=300,VT=Xm("authIdTokenMaxAge")||DT;let vf=null;const NT=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>VT)return;const r=n==null?void 0:n.token;vf!==r&&(vf=r,await fetch(t,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function xT(t=sg()){const e=ih(t,"auth");if(e.isInitialized())return e.getImmediate();const n=hI(t,{popupRedirectResolver:CT,persistence:[FI,SI,kg]}),s=Xm("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(s,location.origin);if(location.origin===i.origin){const o=NT(i.toString());EI(n,o,()=>o(n.currentUser)),wI(n,l=>o(l))}}const r=Qm("auth");return r&&fI(n,`http://${r}`),n}function MT(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}aI({loadJS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=r=>{const i=Pn("internal-error");i.customData=r,n(i)},s.type="text/javascript",s.charset="UTF-8",MT().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});PT("Browser");var wf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Qs,Og;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(k,E){function T(){}T.prototype=E.prototype,k.D=E.prototype,k.prototype=new T,k.prototype.constructor=k,k.C=function(R,D,V){for(var b=Array(arguments.length-2),ct=2;ct<arguments.length;ct++)b[ct-2]=arguments[ct];return E.prototype[D].apply(R,b)}}function n(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,n),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(k,E,T){T||(T=0);var R=Array(16);if(typeof E=="string")for(var D=0;16>D;++D)R[D]=E.charCodeAt(T++)|E.charCodeAt(T++)<<8|E.charCodeAt(T++)<<16|E.charCodeAt(T++)<<24;else for(D=0;16>D;++D)R[D]=E[T++]|E[T++]<<8|E[T++]<<16|E[T++]<<24;E=k.g[0],T=k.g[1],D=k.g[2];var V=k.g[3],b=E+(V^T&(D^V))+R[0]+3614090360&4294967295;E=T+(b<<7&4294967295|b>>>25),b=V+(D^E&(T^D))+R[1]+3905402710&4294967295,V=E+(b<<12&4294967295|b>>>20),b=D+(T^V&(E^T))+R[2]+606105819&4294967295,D=V+(b<<17&4294967295|b>>>15),b=T+(E^D&(V^E))+R[3]+3250441966&4294967295,T=D+(b<<22&4294967295|b>>>10),b=E+(V^T&(D^V))+R[4]+4118548399&4294967295,E=T+(b<<7&4294967295|b>>>25),b=V+(D^E&(T^D))+R[5]+1200080426&4294967295,V=E+(b<<12&4294967295|b>>>20),b=D+(T^V&(E^T))+R[6]+2821735955&4294967295,D=V+(b<<17&4294967295|b>>>15),b=T+(E^D&(V^E))+R[7]+4249261313&4294967295,T=D+(b<<22&4294967295|b>>>10),b=E+(V^T&(D^V))+R[8]+1770035416&4294967295,E=T+(b<<7&4294967295|b>>>25),b=V+(D^E&(T^D))+R[9]+2336552879&4294967295,V=E+(b<<12&4294967295|b>>>20),b=D+(T^V&(E^T))+R[10]+4294925233&4294967295,D=V+(b<<17&4294967295|b>>>15),b=T+(E^D&(V^E))+R[11]+2304563134&4294967295,T=D+(b<<22&4294967295|b>>>10),b=E+(V^T&(D^V))+R[12]+1804603682&4294967295,E=T+(b<<7&4294967295|b>>>25),b=V+(D^E&(T^D))+R[13]+4254626195&4294967295,V=E+(b<<12&4294967295|b>>>20),b=D+(T^V&(E^T))+R[14]+2792965006&4294967295,D=V+(b<<17&4294967295|b>>>15),b=T+(E^D&(V^E))+R[15]+1236535329&4294967295,T=D+(b<<22&4294967295|b>>>10),b=E+(D^V&(T^D))+R[1]+4129170786&4294967295,E=T+(b<<5&4294967295|b>>>27),b=V+(T^D&(E^T))+R[6]+3225465664&4294967295,V=E+(b<<9&4294967295|b>>>23),b=D+(E^T&(V^E))+R[11]+643717713&4294967295,D=V+(b<<14&4294967295|b>>>18),b=T+(V^E&(D^V))+R[0]+3921069994&4294967295,T=D+(b<<20&4294967295|b>>>12),b=E+(D^V&(T^D))+R[5]+3593408605&4294967295,E=T+(b<<5&4294967295|b>>>27),b=V+(T^D&(E^T))+R[10]+38016083&4294967295,V=E+(b<<9&4294967295|b>>>23),b=D+(E^T&(V^E))+R[15]+3634488961&4294967295,D=V+(b<<14&4294967295|b>>>18),b=T+(V^E&(D^V))+R[4]+3889429448&4294967295,T=D+(b<<20&4294967295|b>>>12),b=E+(D^V&(T^D))+R[9]+568446438&4294967295,E=T+(b<<5&4294967295|b>>>27),b=V+(T^D&(E^T))+R[14]+3275163606&4294967295,V=E+(b<<9&4294967295|b>>>23),b=D+(E^T&(V^E))+R[3]+4107603335&4294967295,D=V+(b<<14&4294967295|b>>>18),b=T+(V^E&(D^V))+R[8]+1163531501&4294967295,T=D+(b<<20&4294967295|b>>>12),b=E+(D^V&(T^D))+R[13]+2850285829&4294967295,E=T+(b<<5&4294967295|b>>>27),b=V+(T^D&(E^T))+R[2]+4243563512&4294967295,V=E+(b<<9&4294967295|b>>>23),b=D+(E^T&(V^E))+R[7]+1735328473&4294967295,D=V+(b<<14&4294967295|b>>>18),b=T+(V^E&(D^V))+R[12]+2368359562&4294967295,T=D+(b<<20&4294967295|b>>>12),b=E+(T^D^V)+R[5]+4294588738&4294967295,E=T+(b<<4&4294967295|b>>>28),b=V+(E^T^D)+R[8]+2272392833&4294967295,V=E+(b<<11&4294967295|b>>>21),b=D+(V^E^T)+R[11]+1839030562&4294967295,D=V+(b<<16&4294967295|b>>>16),b=T+(D^V^E)+R[14]+4259657740&4294967295,T=D+(b<<23&4294967295|b>>>9),b=E+(T^D^V)+R[1]+2763975236&4294967295,E=T+(b<<4&4294967295|b>>>28),b=V+(E^T^D)+R[4]+1272893353&4294967295,V=E+(b<<11&4294967295|b>>>21),b=D+(V^E^T)+R[7]+4139469664&4294967295,D=V+(b<<16&4294967295|b>>>16),b=T+(D^V^E)+R[10]+3200236656&4294967295,T=D+(b<<23&4294967295|b>>>9),b=E+(T^D^V)+R[13]+681279174&4294967295,E=T+(b<<4&4294967295|b>>>28),b=V+(E^T^D)+R[0]+3936430074&4294967295,V=E+(b<<11&4294967295|b>>>21),b=D+(V^E^T)+R[3]+3572445317&4294967295,D=V+(b<<16&4294967295|b>>>16),b=T+(D^V^E)+R[6]+76029189&4294967295,T=D+(b<<23&4294967295|b>>>9),b=E+(T^D^V)+R[9]+3654602809&4294967295,E=T+(b<<4&4294967295|b>>>28),b=V+(E^T^D)+R[12]+3873151461&4294967295,V=E+(b<<11&4294967295|b>>>21),b=D+(V^E^T)+R[15]+530742520&4294967295,D=V+(b<<16&4294967295|b>>>16),b=T+(D^V^E)+R[2]+3299628645&4294967295,T=D+(b<<23&4294967295|b>>>9),b=E+(D^(T|~V))+R[0]+4096336452&4294967295,E=T+(b<<6&4294967295|b>>>26),b=V+(T^(E|~D))+R[7]+1126891415&4294967295,V=E+(b<<10&4294967295|b>>>22),b=D+(E^(V|~T))+R[14]+2878612391&4294967295,D=V+(b<<15&4294967295|b>>>17),b=T+(V^(D|~E))+R[5]+4237533241&4294967295,T=D+(b<<21&4294967295|b>>>11),b=E+(D^(T|~V))+R[12]+1700485571&4294967295,E=T+(b<<6&4294967295|b>>>26),b=V+(T^(E|~D))+R[3]+2399980690&4294967295,V=E+(b<<10&4294967295|b>>>22),b=D+(E^(V|~T))+R[10]+4293915773&4294967295,D=V+(b<<15&4294967295|b>>>17),b=T+(V^(D|~E))+R[1]+2240044497&4294967295,T=D+(b<<21&4294967295|b>>>11),b=E+(D^(T|~V))+R[8]+1873313359&4294967295,E=T+(b<<6&4294967295|b>>>26),b=V+(T^(E|~D))+R[15]+4264355552&4294967295,V=E+(b<<10&4294967295|b>>>22),b=D+(E^(V|~T))+R[6]+2734768916&4294967295,D=V+(b<<15&4294967295|b>>>17),b=T+(V^(D|~E))+R[13]+1309151649&4294967295,T=D+(b<<21&4294967295|b>>>11),b=E+(D^(T|~V))+R[4]+4149444226&4294967295,E=T+(b<<6&4294967295|b>>>26),b=V+(T^(E|~D))+R[11]+3174756917&4294967295,V=E+(b<<10&4294967295|b>>>22),b=D+(E^(V|~T))+R[2]+718787259&4294967295,D=V+(b<<15&4294967295|b>>>17),b=T+(V^(D|~E))+R[9]+3951481745&4294967295,k.g[0]=k.g[0]+E&4294967295,k.g[1]=k.g[1]+(D+(b<<21&4294967295|b>>>11))&4294967295,k.g[2]=k.g[2]+D&4294967295,k.g[3]=k.g[3]+V&4294967295}s.prototype.u=function(k,E){E===void 0&&(E=k.length);for(var T=E-this.blockSize,R=this.B,D=this.h,V=0;V<E;){if(D==0)for(;V<=T;)r(this,k,V),V+=this.blockSize;if(typeof k=="string"){for(;V<E;)if(R[D++]=k.charCodeAt(V++),D==this.blockSize){r(this,R),D=0;break}}else for(;V<E;)if(R[D++]=k[V++],D==this.blockSize){r(this,R),D=0;break}}this.h=D,this.o+=E},s.prototype.v=function(){var k=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);k[0]=128;for(var E=1;E<k.length-8;++E)k[E]=0;var T=8*this.o;for(E=k.length-8;E<k.length;++E)k[E]=T&255,T/=256;for(this.u(k),k=Array(16),E=T=0;4>E;++E)for(var R=0;32>R;R+=8)k[T++]=this.g[E]>>>R&255;return k};function i(k,E){var T=l;return Object.prototype.hasOwnProperty.call(T,k)?T[k]:T[k]=E(k)}function o(k,E){this.h=E;for(var T=[],R=!0,D=k.length-1;0<=D;D--){var V=k[D]|0;R&&V==E||(T[D]=V,R=!1)}this.g=T}var l={};function u(k){return-128<=k&&128>k?i(k,function(E){return new o([E|0],0>E?-1:0)}):new o([k|0],0>k?-1:0)}function h(k){if(isNaN(k)||!isFinite(k))return g;if(0>k)return $(h(-k));for(var E=[],T=1,R=0;k>=T;R++)E[R]=k/T|0,T*=4294967296;return new o(E,0)}function p(k,E){if(k.length==0)throw Error("number format error: empty string");if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(k.charAt(0)=="-")return $(p(k.substring(1),E));if(0<=k.indexOf("-"))throw Error('number format error: interior "-" character');for(var T=h(Math.pow(E,8)),R=g,D=0;D<k.length;D+=8){var V=Math.min(8,k.length-D),b=parseInt(k.substring(D,D+V),E);8>V?(V=h(Math.pow(E,V)),R=R.j(V).add(h(b))):(R=R.j(T),R=R.add(h(b)))}return R}var g=u(0),w=u(1),P=u(16777216);t=o.prototype,t.m=function(){if(F(this))return-$(this).m();for(var k=0,E=1,T=0;T<this.g.length;T++){var R=this.i(T);k+=(0<=R?R:4294967296+R)*E,E*=4294967296}return k},t.toString=function(k){if(k=k||10,2>k||36<k)throw Error("radix out of range: "+k);if(N(this))return"0";if(F(this))return"-"+$(this).toString(k);for(var E=h(Math.pow(k,6)),T=this,R="";;){var D=Z(T,E).g;T=ne(T,D.j(E));var V=((0<T.g.length?T.g[0]:T.h)>>>0).toString(k);if(T=D,N(T))return V+R;for(;6>V.length;)V="0"+V;R=V+R}},t.i=function(k){return 0>k?0:k<this.g.length?this.g[k]:this.h};function N(k){if(k.h!=0)return!1;for(var E=0;E<k.g.length;E++)if(k.g[E]!=0)return!1;return!0}function F(k){return k.h==-1}t.l=function(k){return k=ne(this,k),F(k)?-1:N(k)?0:1};function $(k){for(var E=k.g.length,T=[],R=0;R<E;R++)T[R]=~k.g[R];return new o(T,~k.h).add(w)}t.abs=function(){return F(this)?$(this):this},t.add=function(k){for(var E=Math.max(this.g.length,k.g.length),T=[],R=0,D=0;D<=E;D++){var V=R+(this.i(D)&65535)+(k.i(D)&65535),b=(V>>>16)+(this.i(D)>>>16)+(k.i(D)>>>16);R=b>>>16,V&=65535,b&=65535,T[D]=b<<16|V}return new o(T,T[T.length-1]&-2147483648?-1:0)};function ne(k,E){return k.add($(E))}t.j=function(k){if(N(this)||N(k))return g;if(F(this))return F(k)?$(this).j($(k)):$($(this).j(k));if(F(k))return $(this.j($(k)));if(0>this.l(P)&&0>k.l(P))return h(this.m()*k.m());for(var E=this.g.length+k.g.length,T=[],R=0;R<2*E;R++)T[R]=0;for(R=0;R<this.g.length;R++)for(var D=0;D<k.g.length;D++){var V=this.i(R)>>>16,b=this.i(R)&65535,ct=k.i(D)>>>16,St=k.i(D)&65535;T[2*R+2*D]+=b*St,Q(T,2*R+2*D),T[2*R+2*D+1]+=V*St,Q(T,2*R+2*D+1),T[2*R+2*D+1]+=b*ct,Q(T,2*R+2*D+1),T[2*R+2*D+2]+=V*ct,Q(T,2*R+2*D+2)}for(R=0;R<E;R++)T[R]=T[2*R+1]<<16|T[2*R];for(R=E;R<2*E;R++)T[R]=0;return new o(T,0)};function Q(k,E){for(;(k[E]&65535)!=k[E];)k[E+1]+=k[E]>>>16,k[E]&=65535,E++}function se(k,E){this.g=k,this.h=E}function Z(k,E){if(N(E))throw Error("division by zero");if(N(k))return new se(g,g);if(F(k))return E=Z($(k),E),new se($(E.g),$(E.h));if(F(E))return E=Z(k,$(E)),new se($(E.g),E.h);if(30<k.g.length){if(F(k)||F(E))throw Error("slowDivide_ only works with positive integers.");for(var T=w,R=E;0>=R.l(k);)T=Ie(T),R=Ie(R);var D=Ne(T,1),V=Ne(R,1);for(R=Ne(R,2),T=Ne(T,2);!N(R);){var b=V.add(R);0>=b.l(k)&&(D=D.add(T),V=b),R=Ne(R,1),T=Ne(T,1)}return E=ne(k,D.j(E)),new se(D,E)}for(D=g;0<=k.l(E);){for(T=Math.max(1,Math.floor(k.m()/E.m())),R=Math.ceil(Math.log(T)/Math.LN2),R=48>=R?1:Math.pow(2,R-48),V=h(T),b=V.j(E);F(b)||0<b.l(k);)T-=R,V=h(T),b=V.j(E);N(V)&&(V=w),D=D.add(V),k=ne(k,b)}return new se(D,k)}t.A=function(k){return Z(this,k).h},t.and=function(k){for(var E=Math.max(this.g.length,k.g.length),T=[],R=0;R<E;R++)T[R]=this.i(R)&k.i(R);return new o(T,this.h&k.h)},t.or=function(k){for(var E=Math.max(this.g.length,k.g.length),T=[],R=0;R<E;R++)T[R]=this.i(R)|k.i(R);return new o(T,this.h|k.h)},t.xor=function(k){for(var E=Math.max(this.g.length,k.g.length),T=[],R=0;R<E;R++)T[R]=this.i(R)^k.i(R);return new o(T,this.h^k.h)};function Ie(k){for(var E=k.g.length+1,T=[],R=0;R<E;R++)T[R]=k.i(R)<<1|k.i(R-1)>>>31;return new o(T,k.h)}function Ne(k,E){var T=E>>5;E%=32;for(var R=k.g.length-T,D=[],V=0;V<R;V++)D[V]=0<E?k.i(V+T)>>>E|k.i(V+T+1)<<32-E:k.i(V+T);return new o(D,k.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,Og=s,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=p,Qs=o}).apply(typeof wf<"u"?wf:typeof self<"u"?self:typeof window<"u"?window:{});var $a=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Lg,io,Fg,tl,Ec,Ug,$g,qg;(function(){var t,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,c,f){return a==Array.prototype||a==Object.prototype||(a[c]=f.value),a};function n(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof $a=="object"&&$a];for(var c=0;c<a.length;++c){var f=a[c];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var s=n(this);function r(a,c){if(c)e:{var f=s;a=a.split(".");for(var v=0;v<a.length-1;v++){var x=a[v];if(!(x in f))break e;f=f[x]}a=a[a.length-1],v=f[a],c=c(v),c!=v&&c!=null&&e(f,a,{configurable:!0,writable:!0,value:c})}}function i(a,c){a instanceof String&&(a+="");var f=0,v=!1,x={next:function(){if(!v&&f<a.length){var U=f++;return{value:c(U,a[U]),done:!1}}return v=!0,{done:!0,value:void 0}}};return x[Symbol.iterator]=function(){return x},x}r("Array.prototype.values",function(a){return a||function(){return i(this,function(c,f){return f})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var c=typeof a;return c=c!="object"?c:a?Array.isArray(a)?"array":c:"null",c=="array"||c=="object"&&typeof a.length=="number"}function h(a){var c=typeof a;return c=="object"&&a!=null||c=="function"}function p(a,c,f){return a.call.apply(a.bind,arguments)}function g(a,c,f){if(!a)throw Error();if(2<arguments.length){var v=Array.prototype.slice.call(arguments,2);return function(){var x=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(x,v),a.apply(c,x)}}return function(){return a.apply(c,arguments)}}function w(a,c,f){return w=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:g,w.apply(null,arguments)}function P(a,c){var f=Array.prototype.slice.call(arguments,1);return function(){var v=f.slice();return v.push.apply(v,arguments),a.apply(this,v)}}function N(a,c){function f(){}f.prototype=c.prototype,a.aa=c.prototype,a.prototype=new f,a.prototype.constructor=a,a.Qb=function(v,x,U){for(var re=Array(arguments.length-2),Ge=2;Ge<arguments.length;Ge++)re[Ge-2]=arguments[Ge];return c.prototype[x].apply(v,re)}}function F(a){const c=a.length;if(0<c){const f=Array(c);for(let v=0;v<c;v++)f[v]=a[v];return f}return[]}function $(a,c){for(let f=1;f<arguments.length;f++){const v=arguments[f];if(u(v)){const x=a.length||0,U=v.length||0;a.length=x+U;for(let re=0;re<U;re++)a[x+re]=v[re]}else a.push(v)}}class ne{constructor(c,f){this.i=c,this.j=f,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function Q(a){return/^[\s\xa0]*$/.test(a)}function se(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function Z(a){return Z[" "](a),a}Z[" "]=function(){};var Ie=se().indexOf("Gecko")!=-1&&!(se().toLowerCase().indexOf("webkit")!=-1&&se().indexOf("Edge")==-1)&&!(se().indexOf("Trident")!=-1||se().indexOf("MSIE")!=-1)&&se().indexOf("Edge")==-1;function Ne(a,c,f){for(const v in a)c.call(f,a[v],v,a)}function k(a,c){for(const f in a)c.call(void 0,a[f],f,a)}function E(a){const c={};for(const f in a)c[f]=a[f];return c}const T="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function R(a,c){let f,v;for(let x=1;x<arguments.length;x++){v=arguments[x];for(f in v)a[f]=v[f];for(let U=0;U<T.length;U++)f=T[U],Object.prototype.hasOwnProperty.call(v,f)&&(a[f]=v[f])}}function D(a){var c=1;a=a.split(":");const f=[];for(;0<c&&a.length;)f.push(a.shift()),c--;return a.length&&f.push(a.join(":")),f}function V(a){l.setTimeout(()=>{throw a},0)}function b(){var a=Et;let c=null;return a.g&&(c=a.g,a.g=a.g.next,a.g||(a.h=null),c.next=null),c}class ct{constructor(){this.h=this.g=null}add(c,f){const v=St.get();v.set(c,f),this.h?this.h.next=v:this.g=v,this.h=v}}var St=new ne(()=>new Se,a=>a.reset());class Se{constructor(){this.next=this.g=this.h=null}set(c,f){this.h=c,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let be,Re=!1,Et=new ct,en=()=>{const a=l.Promise.resolve(void 0);be=()=>{a.then(Ct)}};var Ct=()=>{for(var a;a=b();){try{a.h.call(a.g)}catch(f){V(f)}var c=St;c.j(a),100>c.h&&(c.h++,a.next=c.g,c.g=a)}Re=!1};function We(){this.s=this.s,this.C=this.C}We.prototype.s=!1,We.prototype.ma=function(){this.s||(this.s=!0,this.N())},We.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Ke(a,c){this.type=a,this.g=this.target=c,this.defaultPrevented=!1}Ke.prototype.h=function(){this.defaultPrevented=!0};var _n=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,c=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const f=()=>{};l.addEventListener("test",f,c),l.removeEventListener("test",f,c)}catch{}return a})();function ln(a,c){if(Ke.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var f=this.type=a.type,v=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=c,c=a.relatedTarget){if(Ie){e:{try{Z(c.nodeName);var x=!0;break e}catch{}x=!1}x||(c=null)}}else f=="mouseover"?c=a.fromElement:f=="mouseout"&&(c=a.toElement);this.relatedTarget=c,v?(this.clientX=v.clientX!==void 0?v.clientX:v.pageX,this.clientY=v.clientY!==void 0?v.clientY:v.pageY,this.screenX=v.screenX||0,this.screenY=v.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:un[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&ln.aa.h.call(this)}}N(ln,Ke);var un={2:"touch",3:"pen",4:"mouse"};ln.prototype.h=function(){ln.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var cn="closure_listenable_"+(1e6*Math.random()|0),Hr=0;function yn(a,c,f,v,x){this.listener=a,this.proxy=null,this.src=c,this.type=f,this.capture=!!v,this.ha=x,this.key=++Hr,this.da=this.fa=!1}function ur(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function I(a){this.src=a,this.g={},this.h=0}I.prototype.add=function(a,c,f,v,x){var U=a.toString();a=this.g[U],a||(a=this.g[U]=[],this.h++);var re=O(a,c,v,x);return-1<re?(c=a[re],f||(c.fa=!1)):(c=new yn(c,this.src,U,!!v,x),c.fa=f,a.push(c)),c};function C(a,c){var f=c.type;if(f in a.g){var v=a.g[f],x=Array.prototype.indexOf.call(v,c,void 0),U;(U=0<=x)&&Array.prototype.splice.call(v,x,1),U&&(ur(c),a.g[f].length==0&&(delete a.g[f],a.h--))}}function O(a,c,f,v){for(var x=0;x<a.length;++x){var U=a[x];if(!U.da&&U.listener==c&&U.capture==!!f&&U.ha==v)return x}return-1}var K="closure_lm_"+(1e6*Math.random()|0),B={};function z(a,c,f,v,x){if(Array.isArray(c)){for(var U=0;U<c.length;U++)z(a,c[U],f,v,x);return null}return f=Pe(f),a&&a[cn]?a.K(c,f,h(v)?!!v.capture:!1,x):X(a,c,f,!1,v,x)}function X(a,c,f,v,x,U){if(!c)throw Error("Invalid event type");var re=h(x)?!!x.capture:!!x,Ge=le(a);if(Ge||(a[K]=Ge=new I(a)),f=Ge.add(c,f,v,re,U),f.proxy)return f;if(v=Y(),f.proxy=v,v.src=a,v.listener=f,a.addEventListener)_n||(x=re),x===void 0&&(x=!1),a.addEventListener(c.toString(),v,x);else if(a.attachEvent)a.attachEvent(ae(c.toString()),v);else if(a.addListener&&a.removeListener)a.addListener(v);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Y(){function a(f){return c.call(a.src,a.listener,f)}const c=ee;return a}function J(a,c,f,v,x){if(Array.isArray(c))for(var U=0;U<c.length;U++)J(a,c[U],f,v,x);else v=h(v)?!!v.capture:!!v,f=Pe(f),a&&a[cn]?(a=a.i,c=String(c).toString(),c in a.g&&(U=a.g[c],f=O(U,f,v,x),-1<f&&(ur(U[f]),Array.prototype.splice.call(U,f,1),U.length==0&&(delete a.g[c],a.h--)))):a&&(a=le(a))&&(c=a.g[c.toString()],a=-1,c&&(a=O(c,f,v,x)),(f=-1<a?c[a]:null)&&H(f))}function H(a){if(typeof a!="number"&&a&&!a.da){var c=a.src;if(c&&c[cn])C(c.i,a);else{var f=a.type,v=a.proxy;c.removeEventListener?c.removeEventListener(f,v,a.capture):c.detachEvent?c.detachEvent(ae(f),v):c.addListener&&c.removeListener&&c.removeListener(v),(f=le(c))?(C(f,a),f.h==0&&(f.src=null,c[K]=null)):ur(a)}}}function ae(a){return a in B?B[a]:B[a]="on"+a}function ee(a,c){if(a.da)a=!0;else{c=new ln(c,this);var f=a.listener,v=a.ha||a.src;a.fa&&H(a),a=f.call(v,c)}return a}function le(a){return a=a[K],a instanceof I?a:null}var pe="__closure_events_fn_"+(1e9*Math.random()>>>0);function Pe(a){return typeof a=="function"?a:(a[pe]||(a[pe]=function(c){return a.handleEvent(c)}),a[pe])}function ve(){We.call(this),this.i=new I(this),this.M=this,this.F=null}N(ve,We),ve.prototype[cn]=!0,ve.prototype.removeEventListener=function(a,c,f,v){J(this,a,c,f,v)};function ge(a,c){var f,v=a.F;if(v)for(f=[];v;v=v.F)f.push(v);if(a=a.M,v=c.type||c,typeof c=="string")c=new Ke(c,a);else if(c instanceof Ke)c.target=c.target||a;else{var x=c;c=new Ke(v,a),R(c,x)}if(x=!0,f)for(var U=f.length-1;0<=U;U--){var re=c.g=f[U];x=He(re,v,!0,c)&&x}if(re=c.g=a,x=He(re,v,!0,c)&&x,x=He(re,v,!1,c)&&x,f)for(U=0;U<f.length;U++)re=c.g=f[U],x=He(re,v,!1,c)&&x}ve.prototype.N=function(){if(ve.aa.N.call(this),this.i){var a=this.i,c;for(c in a.g){for(var f=a.g[c],v=0;v<f.length;v++)ur(f[v]);delete a.g[c],a.h--}}this.F=null},ve.prototype.K=function(a,c,f,v){return this.i.add(String(a),c,!1,f,v)},ve.prototype.L=function(a,c,f,v){return this.i.add(String(a),c,!0,f,v)};function He(a,c,f,v){if(c=a.i.g[String(c)],!c)return!0;c=c.concat();for(var x=!0,U=0;U<c.length;++U){var re=c[U];if(re&&!re.da&&re.capture==f){var Ge=re.listener,Rt=re.ha||re.src;re.fa&&C(a.i,re),x=Ge.call(Rt,v)!==!1&&x}}return x&&!v.defaultPrevented}function nt(a,c,f){if(typeof a=="function")f&&(a=w(a,f));else if(a&&typeof a.handleEvent=="function")a=w(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(a,c||0)}function _t(a){a.g=nt(()=>{a.g=null,a.i&&(a.i=!1,_t(a))},a.l);const c=a.h;a.h=null,a.m.apply(null,c)}class Wt extends We{constructor(c,f){super(),this.m=c,this.l=f,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:_t(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ot(a){We.call(this),this.h=a,this.g={}}N(ot,We);var Ps=[];function ht(a){Ne(a.g,function(c,f){this.g.hasOwnProperty(f)&&H(c)},a),a.g={}}ot.prototype.N=function(){ot.aa.N.call(this),ht(this)},ot.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var xt=l.JSON.stringify,os=l.JSON.parse,Wr=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function $i(){}$i.prototype.h=null;function Kr(a){return a.h||(a.h=a.i())}function aa(){}var cr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function hr(){Ke.call(this,"d")}N(hr,Ke);function Gr(){Ke.call(this,"c")}N(Gr,Ke);var On={},qi=null;function Qr(){return qi=qi||new ve}On.La="serverreachability";function la(a){Ke.call(this,On.La,a)}N(la,Ke);function tn(a){const c=Qr();ge(c,new la(c))}On.STAT_EVENT="statevent";function as(a,c){Ke.call(this,On.STAT_EVENT,a),this.stat=c}N(as,Ke);function yt(a){const c=Qr();ge(c,new as(c,a))}On.Ma="timingevent";function Ds(a,c){Ke.call(this,On.Ma,a),this.size=c}N(Ds,Ke);function Mt(a,c){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},c)}function Ot(){this.g=!0}Ot.prototype.xa=function(){this.g=!1};function hn(a,c,f,v,x,U){a.info(function(){if(a.g)if(U)for(var re="",Ge=U.split("&"),Rt=0;Rt<Ge.length;Rt++){var Fe=Ge[Rt].split("=");if(1<Fe.length){var Lt=Fe[0];Fe=Fe[1];var Ft=Lt.split("_");re=2<=Ft.length&&Ft[1]=="type"?re+(Lt+"="+Fe+"&"):re+(Lt+"=redacted&")}}else re=null;else re=U;return"XMLHTTP REQ ("+v+") [attempt "+x+"]: "+c+`
`+f+`
`+re})}function dn(a,c,f,v,x,U,re){a.info(function(){return"XMLHTTP RESP ("+v+") [ attempt "+x+"]: "+c+`
`+f+`
`+U+" "+re})}function vn(a,c,f,v){a.info(function(){return"XMLHTTP TEXT ("+c+"): "+ua(a,f)+(v?" "+v:"")})}function du(a,c){a.info(function(){return"TIMEOUT: "+c})}Ot.prototype.info=function(){};function ua(a,c){if(!a.g)return c;if(!c)return null;try{var f=JSON.parse(c);if(f){for(a=0;a<f.length;a++)if(Array.isArray(f[a])){var v=f[a];if(!(2>v.length)){var x=v[1];if(Array.isArray(x)&&!(1>x.length)){var U=x[0];if(U!="noop"&&U!="stop"&&U!="close")for(var re=1;re<x.length;re++)x[re]=""}}}}return xt(f)}catch{return c}}var Jr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ca={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ji;function Kt(){}N(Kt,$i),Kt.prototype.g=function(){return new XMLHttpRequest},Kt.prototype.i=function(){return{}},ji=new Kt;function wn(a,c,f,v){this.j=a,this.i=c,this.l=f,this.R=v||1,this.U=new ot(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Vs}function Vs(){this.i=null,this.g="",this.h=!1}var ha={},Xr={};function ls(a,c,f){a.L=1,a.v=pr(En(c)),a.m=f,a.P=!0,Bi(a,null)}function Bi(a,c){a.F=Date.now(),Yr(a),a.A=En(a.v);var f=a.A,v=a.R;Array.isArray(v)||(v=[String(v)]),Ia(f.i,"t",v),a.C=0,f=a.j.J,a.h=new Vs,a.g=id(a.j,f?c:null,!a.m),0<a.O&&(a.M=new Wt(w(a.Y,a,a.g),a.O)),c=a.U,f=a.g,v=a.ca;var x="readystatechange";Array.isArray(x)||(x&&(Ps[0]=x.toString()),x=Ps);for(var U=0;U<x.length;U++){var re=z(f,x[U],v||c.handleEvent,!1,c.h||c);if(!re)break;c.g[re.key]=re}c=a.H?E(a.H):{},a.m?(a.u||(a.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,c)):(a.u="GET",a.g.ea(a.A,a.u,null,c)),tn(),hn(a.i,a.u,a.A,a.l,a.R,a.m)}wn.prototype.ca=function(a){a=a.target;const c=this.M;c&&S(a)==3?c.j():this.Y(a)},wn.prototype.Y=function(a){try{if(a==this.g)e:{const Ft=S(this.g);var c=this.g.Ba();const ai=this.g.Z();if(!(3>Ft)&&(Ft!=3||this.g&&(this.h.h||this.g.oa()||G(this.g)))){this.J||Ft!=4||c==7||(c==8||0>=ai?tn(3):tn(2)),dr(this);var f=this.g.Z();this.X=f;t:if(da(this)){var v=G(this.g);a="";var x=v.length,U=S(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){us(this),Ns(this);var re="";break t}this.h.i=new l.TextDecoder}for(c=0;c<x;c++)this.h.h=!0,a+=this.h.i.decode(v[c],{stream:!(U&&c==x-1)});v.length=0,this.h.g+=a,this.C=0,re=this.h.g}else re=this.g.oa();if(this.o=f==200,dn(this.i,this.u,this.A,this.l,this.R,Ft,f),this.o){if(this.T&&!this.K){t:{if(this.g){var Ge,Rt=this.g;if((Ge=Rt.g?Rt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!Q(Ge)){var Fe=Ge;break t}}Fe=null}if(f=Fe)vn(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Hi(this,f);else{this.o=!1,this.s=3,yt(12),us(this),Ns(this);break e}}if(this.P){f=!0;let bn;for(;!this.J&&this.C<re.length;)if(bn=fu(this,re),bn==Xr){Ft==4&&(this.s=4,yt(14),f=!1),vn(this.i,this.l,null,"[Incomplete Response]");break}else if(bn==ha){this.s=4,yt(15),vn(this.i,this.l,re,"[Invalid Chunk]"),f=!1;break}else vn(this.i,this.l,bn,null),Hi(this,bn);if(da(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ft!=4||re.length!=0||this.h.h||(this.s=1,yt(16),f=!1),this.o=this.o&&f,!f)vn(this.i,this.l,re,"[Invalid Chunked Response]"),us(this),Ns(this);else if(0<re.length&&!this.W){this.W=!0;var Lt=this.j;Lt.g==this&&Lt.ba&&!Lt.M&&(Lt.j.info("Great, no buffering proxy detected. Bytes received: "+re.length),Tu(Lt),Lt.M=!0,yt(11))}}else vn(this.i,this.l,re,null),Hi(this,re);Ft==4&&us(this),this.o&&!this.J&&(Ft==4?td(this.j,this):(this.o=!1,Yr(this)))}else te(this.g),f==400&&0<re.indexOf("Unknown SID")?(this.s=3,yt(12)):(this.s=0,yt(13)),us(this),Ns(this)}}}catch{}finally{}};function da(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function fu(a,c){var f=a.C,v=c.indexOf(`
`,f);return v==-1?Xr:(f=Number(c.substring(f,v)),isNaN(f)?ha:(v+=1,v+f>c.length?Xr:(c=c.slice(v,v+f),a.C=v+f,c)))}wn.prototype.cancel=function(){this.J=!0,us(this)};function Yr(a){a.S=Date.now()+a.I,zi(a,a.I)}function zi(a,c){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Mt(w(a.ba,a),c)}function dr(a){a.B&&(l.clearTimeout(a.B),a.B=null)}wn.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(du(this.i,this.A),this.L!=2&&(tn(),yt(17)),us(this),this.s=2,Ns(this)):zi(this,this.S-a)};function Ns(a){a.j.G==0||a.J||td(a.j,a)}function us(a){dr(a);var c=a.M;c&&typeof c.ma=="function"&&c.ma(),a.M=null,ht(a.U),a.g&&(c=a.g,a.g=null,c.abort(),c.ma())}function Hi(a,c){try{var f=a.j;if(f.G!=0&&(f.g==a||Wi(f.h,a))){if(!a.K&&Wi(f.h,a)&&f.G==3){try{var v=f.Da.g.parse(c)}catch{v=null}if(Array.isArray(v)&&v.length==3){var x=v;if(x[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<a.F)Ra(f),at(f);else break e;Iu(f),yt(18)}}else f.za=x[1],0<f.za-f.T&&37500>x[2]&&f.F&&f.v==0&&!f.C&&(f.C=Mt(w(f.Za,f),6e3));if(1>=Zr(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else vr(f,11)}else if((a.K||f.g==a)&&Ra(f),!Q(c))for(x=f.Da.g.parse(c),c=0;c<x.length;c++){let Fe=x[c];if(f.T=Fe[0],Fe=Fe[1],f.G==2)if(Fe[0]=="c"){f.K=Fe[1],f.ia=Fe[2];const Lt=Fe[3];Lt!=null&&(f.la=Lt,f.j.info("VER="+f.la));const Ft=Fe[4];Ft!=null&&(f.Aa=Ft,f.j.info("SVER="+f.Aa));const ai=Fe[5];ai!=null&&typeof ai=="number"&&0<ai&&(v=1.5*ai,f.L=v,f.j.info("backChannelRequestTimeoutMs_="+v)),v=f;const bn=a.g;if(bn){const Da=bn.g?bn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Da){var U=v.h;U.g||Da.indexOf("spdy")==-1&&Da.indexOf("quic")==-1&&Da.indexOf("h2")==-1||(U.j=U.l,U.g=new Set,U.h&&(ei(U,U.h),U.h=null))}if(v.D){const bu=bn.g?bn.g.getResponseHeader("X-HTTP-Session-Id"):null;bu&&(v.ya=bu,je(v.I,v.D,bu))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-a.F,f.j.info("Handshake RTT: "+f.R+"ms")),v=f;var re=a;if(v.qa=rd(v,v.J?v.ia:null,v.W),re.K){Ki(v.h,re);var Ge=re,Rt=v.L;Rt&&(Ge.I=Rt),Ge.B&&(dr(Ge),Yr(Ge)),v.g=re}else ka(v);0<f.i.length&&kt(f)}else Fe[0]!="stop"&&Fe[0]!="close"||vr(f,7);else f.G==3&&(Fe[0]=="stop"||Fe[0]=="close"?Fe[0]=="stop"?vr(f,7):Ce(f):Fe[0]!="noop"&&f.l&&f.l.ta(Fe),f.v=0)}}tn(4)}catch{}}var pu=class{constructor(a,c){this.g=a,this.map=c}};function fa(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function pa(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Zr(a){return a.h?1:a.g?a.g.size:0}function Wi(a,c){return a.h?a.h==c:a.g?a.g.has(c):!1}function ei(a,c){a.g?a.g.add(c):a.h=c}function Ki(a,c){a.h&&a.h==c?a.h=null:a.g&&a.g.has(c)&&a.g.delete(c)}fa.prototype.cancel=function(){if(this.i=ma(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function ma(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let c=a.i;for(const f of a.g.values())c=c.concat(f.D);return c}return F(a.i)}function Gi(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var c=[],f=a.length,v=0;v<f;v++)c.push(a[v]);return c}c=[],f=0;for(v in a)c[f++]=a[v];return c}function ti(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var c=[];a=a.length;for(var f=0;f<a;f++)c.push(f);return c}c=[],f=0;for(const v in a)c[f++]=v;return c}}}function fr(a,c){if(a.forEach&&typeof a.forEach=="function")a.forEach(c,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,c,void 0);else for(var f=ti(a),v=Gi(a),x=v.length,U=0;U<x;U++)c.call(void 0,v[U],f&&f[U],a)}var ga=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function _a(a,c){if(a){a=a.split("&");for(var f=0;f<a.length;f++){var v=a[f].indexOf("="),x=null;if(0<=v){var U=a[f].substring(0,v);x=a[f].substring(v+1)}else U=a[f];c(U,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function Ln(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Ln){this.h=a.h,nn(this,a.j),this.o=a.o,this.g=a.g,ni(this,a.s),this.l=a.l;var c=a.i,f=new cs;f.i=c.i,c.g&&(f.g=new Map(c.g),f.h=c.h),ya(this,f),this.m=a.m}else a&&(c=String(a).match(ga))?(this.h=!1,nn(this,c[1]||"",!0),this.o=xs(c[2]||""),this.g=xs(c[3]||"",!0),ni(this,c[4]),this.l=xs(c[5]||"",!0),ya(this,c[6]||"",!0),this.m=xs(c[7]||"")):(this.h=!1,this.i=new cs(null,this.h))}Ln.prototype.toString=function(){var a=[],c=this.j;c&&a.push(Fn(c,Qi,!0),":");var f=this.g;return(f||c=="file")&&(a.push("//"),(c=this.o)&&a.push(Fn(c,Qi,!0),"@"),a.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&a.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Fn(f,f.charAt(0)=="/"?gu:mu,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Fn(f,_u)),a.join("")};function En(a){return new Ln(a)}function nn(a,c,f){a.j=f?xs(c,!0):c,a.j&&(a.j=a.j.replace(/:$/,""))}function ni(a,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);a.s=c}else a.s=null}function ya(a,c,f){c instanceof cs?(a.i=c,yu(a.i,a.h)):(f||(c=Fn(c,va)),a.i=new cs(c,a.h))}function je(a,c,f){a.i.set(c,f)}function pr(a){return je(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function xs(a,c){return a?c?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Fn(a,c,f){return typeof a=="string"?(a=encodeURI(a).replace(c,si),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function si(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Qi=/[#\/\?@]/g,mu=/[#\?:]/g,gu=/[#\?]/g,va=/[#\?@]/g,_u=/#/g;function cs(a,c){this.h=this.g=null,this.i=a||null,this.j=!!c}function Un(a){a.g||(a.g=new Map,a.h=0,a.i&&_a(a.i,function(c,f){a.add(decodeURIComponent(c.replace(/\+/g," ")),f)}))}t=cs.prototype,t.add=function(a,c){Un(this),this.i=null,a=Ms(this,a);var f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(c),this.h+=1,this};function wa(a,c){Un(a),c=Ms(a,c),a.g.has(c)&&(a.i=null,a.h-=a.g.get(c).length,a.g.delete(c))}function Ea(a,c){return Un(a),c=Ms(a,c),a.g.has(c)}t.forEach=function(a,c){Un(this),this.g.forEach(function(f,v){f.forEach(function(x){a.call(c,x,v,this)},this)},this)},t.na=function(){Un(this);const a=Array.from(this.g.values()),c=Array.from(this.g.keys()),f=[];for(let v=0;v<c.length;v++){const x=a[v];for(let U=0;U<x.length;U++)f.push(c[v])}return f},t.V=function(a){Un(this);let c=[];if(typeof a=="string")Ea(this,a)&&(c=c.concat(this.g.get(Ms(this,a))));else{a=Array.from(this.g.values());for(let f=0;f<a.length;f++)c=c.concat(a[f])}return c},t.set=function(a,c){return Un(this),this.i=null,a=Ms(this,a),Ea(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[c]),this.h+=1,this},t.get=function(a,c){return a?(a=this.V(a),0<a.length?String(a[0]):c):c};function Ia(a,c,f){wa(a,c),0<f.length&&(a.i=null,a.g.set(Ms(a,c),F(f)),a.h+=f.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],c=Array.from(this.g.keys());for(var f=0;f<c.length;f++){var v=c[f];const U=encodeURIComponent(String(v)),re=this.V(v);for(v=0;v<re.length;v++){var x=U;re[v]!==""&&(x+="="+encodeURIComponent(String(re[v]))),a.push(x)}}return this.i=a.join("&")};function Ms(a,c){return c=String(c),a.j&&(c=c.toLowerCase()),c}function yu(a,c){c&&!a.j&&(Un(a),a.i=null,a.g.forEach(function(f,v){var x=v.toLowerCase();v!=x&&(wa(this,v),Ia(this,x,f))},a)),a.j=c}function vu(a,c){const f=new Ot;if(l.Image){const v=new Image;v.onload=P(In,f,"TestLoadImage: loaded",!0,c,v),v.onerror=P(In,f,"TestLoadImage: error",!1,c,v),v.onabort=P(In,f,"TestLoadImage: abort",!1,c,v),v.ontimeout=P(In,f,"TestLoadImage: timeout",!1,c,v),l.setTimeout(function(){v.ontimeout&&v.ontimeout()},1e4),v.src=a}else c(!1)}function wu(a,c){const f=new Ot,v=new AbortController,x=setTimeout(()=>{v.abort(),In(f,"TestPingServer: timeout",!1,c)},1e4);fetch(a,{signal:v.signal}).then(U=>{clearTimeout(x),U.ok?In(f,"TestPingServer: ok",!0,c):In(f,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(x),In(f,"TestPingServer: error",!1,c)})}function In(a,c,f,v,x){try{x&&(x.onload=null,x.onerror=null,x.onabort=null,x.ontimeout=null),v(f)}catch{}}function Ta(){this.g=new Wr}function ri(a,c,f){const v=f||"";try{fr(a,function(x,U){let re=x;h(x)&&(re=xt(x)),c.push(v+U+"="+encodeURIComponent(re))})}catch(x){throw c.push(v+"type="+encodeURIComponent("_badmap")),x}}function ii(a){this.l=a.Ub||null,this.j=a.eb||!1}N(ii,$i),ii.prototype.g=function(){return new mr(this.l,this.j)},ii.prototype.i=(function(a){return function(){return a}})({});function mr(a,c){ve.call(this),this.D=a,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(mr,ve),t=mr.prototype,t.open=function(a,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=c,this.readyState=1,gr(this)},t.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(c.body=a),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,hs(this)),this.readyState=0},t.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,gr(this)),this.g&&(this.readyState=3,gr(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;ba(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function ba(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}t.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var c=a.value?a.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!a.done}))&&(this.response=this.responseText+=c)}a.done?hs(this):gr(this),this.readyState==3&&ba(this)}},t.Ra=function(a){this.g&&(this.response=this.responseText=a,hs(this))},t.Qa=function(a){this.g&&(this.response=a,hs(this))},t.ga=function(){this.g&&hs(this)};function hs(a){a.readyState=4,a.l=null,a.j=null,a.v=null,gr(a)}t.setRequestHeader=function(a,c){this.u.append(a,c)},t.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],c=this.h.entries();for(var f=c.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=c.next();return a.join(`\r
`)};function gr(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(mr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Ji(a){let c="";return Ne(a,function(f,v){c+=v,c+=":",c+=f,c+=`\r
`}),c}function _r(a,c,f){e:{for(v in f){var v=!1;break e}v=!0}v||(f=Ji(f),typeof a=="string"?f!=null&&encodeURIComponent(String(f)):je(a,c,f))}function et(a){ve.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(et,ve);var Aa=/^https?$/i,Eu=["POST","PUT"];t=et.prototype,t.Ha=function(a){this.J=a},t.ea=function(a,c,f,v){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);c=c?c.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ji.g(),this.v=this.o?Kr(this.o):Kr(ji),this.g.onreadystatechange=w(this.Ea,this);try{this.B=!0,this.g.open(c,String(a),!0),this.B=!1}catch(U){Sa(this,U);return}if(a=f||"",f=new Map(this.headers),v)if(Object.getPrototypeOf(v)===Object.prototype)for(var x in v)f.set(x,v[x]);else if(typeof v.keys=="function"&&typeof v.get=="function")for(const U of v.keys())f.set(U,v.get(U));else throw Error("Unknown input type for opt_headers: "+String(v));v=Array.from(f.keys()).find(U=>U.toLowerCase()=="content-type"),x=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Eu,c,void 0))||v||x||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[U,re]of f)this.g.setRequestHeader(U,re);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{m(this),this.u=!0,this.g.send(a),this.u=!1}catch(U){Sa(this,U)}};function Sa(a,c){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=c,a.m=5,y(a),A(a)}function y(a){a.A||(a.A=!0,ge(a,"complete"),ge(a,"error"))}t.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,ge(this,"complete"),ge(this,"abort"),A(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),A(this,!0)),et.aa.N.call(this)},t.Ea=function(){this.s||(this.B||this.u||this.j?d(this):this.bb())},t.bb=function(){d(this)};function d(a){if(a.h&&typeof o<"u"&&(!a.v[1]||S(a)!=4||a.Z()!=2)){if(a.u&&S(a)==4)nt(a.Ea,0,a);else if(ge(a,"readystatechange"),S(a)==4){a.h=!1;try{const re=a.Z();e:switch(re){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var f;if(!(f=c)){var v;if(v=re===0){var x=String(a.D).match(ga)[1]||null;!x&&l.self&&l.self.location&&(x=l.self.location.protocol.slice(0,-1)),v=!Aa.test(x?x.toLowerCase():"")}f=v}if(f)ge(a,"complete"),ge(a,"success");else{a.m=6;try{var U=2<S(a)?a.g.statusText:""}catch{U=""}a.l=U+" ["+a.Z()+"]",y(a)}}finally{A(a)}}}}function A(a,c){if(a.g){m(a);const f=a.g,v=a.v[0]?()=>{}:null;a.g=null,a.v=null,c||ge(a,"ready");try{f.onreadystatechange=v}catch{}}}function m(a){a.I&&(l.clearTimeout(a.I),a.I=null)}t.isActive=function(){return!!this.g};function S(a){return a.g?a.g.readyState:0}t.Z=function(){try{return 2<S(this)?this.g.status:-1}catch{return-1}},t.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.Oa=function(a){if(this.g){var c=this.g.responseText;return a&&c.indexOf(a)==0&&(c=c.substring(a.length)),os(c)}};function G(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function te(a){const c={};a=(a.g&&2<=S(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let v=0;v<a.length;v++){if(Q(a[v]))continue;var f=D(a[v]);const x=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const U=c[x]||[];c[x]=U,U.push(f)}k(c,function(v){return v.join(", ")})}t.Ba=function(){return this.m},t.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function me(a,c,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||c}function de(a){this.Aa=0,this.i=[],this.j=new Ot,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=me("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=me("baseRetryDelayMs",5e3,a),this.cb=me("retryDelaySeedMs",1e4,a),this.Wa=me("forwardChannelMaxRetries",2,a),this.wa=me("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new fa(a&&a.concurrentRequestLimit),this.Da=new Ta,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}t=de.prototype,t.la=8,t.G=1,t.connect=function(a,c,f,v){yt(0),this.W=a,this.H=c||{},f&&v!==void 0&&(this.H.OSID=f,this.H.OAID=v),this.F=this.X,this.I=rd(this,null,this.W),kt(this)};function Ce(a){if(st(a),a.G==3){var c=a.U++,f=En(a.I);if(je(f,"SID",a.K),je(f,"RID",c),je(f,"TYPE","terminate"),ds(a,f),c=new wn(a,a.j,c),c.L=2,c.v=pr(En(f)),f=!1,l.navigator&&l.navigator.sendBeacon)try{f=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!f&&l.Image&&(new Image().src=c.v,f=!0),f||(c.g=id(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Yr(c)}sd(a)}function at(a){a.g&&(Tu(a),a.g.cancel(),a.g=null)}function st(a){at(a),a.u&&(l.clearTimeout(a.u),a.u=null),Ra(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function kt(a){if(!pa(a.h)&&!a.s){a.s=!0;var c=a.Ga;be||en(),Re||(be(),Re=!0),Et.add(c,a),a.B=0}}function Tn(a,c){return Zr(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=c.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Mt(w(a.Ga,a,c),nd(a,a.B)),a.B++,!0)}t.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const x=new wn(this,this.j,a);let U=this.o;if(this.S&&(U?(U=E(U),R(U,this.S)):U=this.S),this.m!==null||this.O||(x.H=U,U=null),this.P)e:{for(var c=0,f=0;f<this.i.length;f++){t:{var v=this.i[f];if("__data__"in v.map&&(v=v.map.__data__,typeof v=="string")){v=v.length;break t}v=void 0}if(v===void 0)break;if(c+=v,4096<c){c=f;break e}if(c===4096||f===this.i.length-1){c=f+1;break e}}c=1e3}else c=1e3;c=Ca(this,x,c),f=En(this.I),je(f,"RID",a),je(f,"CVER",22),this.D&&je(f,"X-HTTP-Session-Id",this.D),ds(this,f),U&&(this.O?c="headers="+encodeURIComponent(String(Ji(U)))+"&"+c:this.m&&_r(f,this.m,U)),ei(this.h,x),this.Ua&&je(f,"TYPE","init"),this.P?(je(f,"$req",c),je(f,"SID","null"),x.T=!0,ls(x,f,null)):ls(x,f,c),this.G=2}}else this.G==3&&(a?yr(this,a):this.i.length==0||pa(this.h)||yr(this))};function yr(a,c){var f;c?f=c.l:f=a.U++;const v=En(a.I);je(v,"SID",a.K),je(v,"RID",f),je(v,"AID",a.T),ds(a,v),a.m&&a.o&&_r(v,a.m,a.o),f=new wn(a,a.j,f,a.B+1),a.m===null&&(f.H=a.o),c&&(a.i=c.D.concat(a.i)),c=Ca(a,f,1e3),f.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),ei(a.h,f),ls(f,v,c)}function ds(a,c){a.H&&Ne(a.H,function(f,v){je(c,v,f)}),a.l&&fr({},function(f,v){je(c,v,f)})}function Ca(a,c,f){f=Math.min(a.i.length,f);var v=a.l?w(a.l.Na,a.l,a):null;e:{var x=a.i;let U=-1;for(;;){const re=["count="+f];U==-1?0<f?(U=x[0].g,re.push("ofs="+U)):U=0:re.push("ofs="+U);let Ge=!0;for(let Rt=0;Rt<f;Rt++){let Fe=x[Rt].g;const Lt=x[Rt].map;if(Fe-=U,0>Fe)U=Math.max(0,x[Rt].g-100),Ge=!1;else try{ri(Lt,re,"req"+Fe+"_")}catch{v&&v(Lt)}}if(Ge){v=re.join("&");break e}}}return a=a.i.splice(0,f),c.D=a,v}function ka(a){if(!a.g&&!a.u){a.Y=1;var c=a.Fa;be||en(),Re||(be(),Re=!0),Et.add(c,a),a.v=0}}function Iu(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Mt(w(a.Fa,a),nd(a,a.v)),a.v++,!0)}t.Fa=function(){if(this.u=null,ed(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Mt(w(this.ab,this),a)}},t.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,yt(10),at(this),ed(this))};function Tu(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function ed(a){a.g=new wn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var c=En(a.qa);je(c,"RID","rpc"),je(c,"SID",a.K),je(c,"AID",a.T),je(c,"CI",a.F?"0":"1"),!a.F&&a.ja&&je(c,"TO",a.ja),je(c,"TYPE","xmlhttp"),ds(a,c),a.m&&a.o&&_r(c,a.m,a.o),a.L&&(a.g.I=a.L);var f=a.g;a=a.ia,f.L=1,f.v=pr(En(c)),f.m=null,f.P=!0,Bi(f,a)}t.Za=function(){this.C!=null&&(this.C=null,at(this),Iu(this),yt(19))};function Ra(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function td(a,c){var f=null;if(a.g==c){Ra(a),Tu(a),a.g=null;var v=2}else if(Wi(a.h,c))f=c.D,Ki(a.h,c),v=1;else return;if(a.G!=0){if(c.o)if(v==1){f=c.m?c.m.length:0,c=Date.now()-c.F;var x=a.B;v=Qr(),ge(v,new Ds(v,f)),kt(a)}else ka(a);else if(x=c.s,x==3||x==0&&0<c.X||!(v==1&&Tn(a,c)||v==2&&Iu(a)))switch(f&&0<f.length&&(c=a.h,c.i=c.i.concat(f)),x){case 1:vr(a,5);break;case 4:vr(a,10);break;case 3:vr(a,6);break;default:vr(a,2)}}}function nd(a,c){let f=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(f*=2),f*c}function vr(a,c){if(a.j.info("Error code "+c),c==2){var f=w(a.fb,a),v=a.Xa;const x=!v;v=new Ln(v||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||nn(v,"https"),pr(v),x?vu(v.toString(),f):wu(v.toString(),f)}else yt(2);a.G=0,a.l&&a.l.sa(c),sd(a),st(a)}t.fb=function(a){a?(this.j.info("Successfully pinged google.com"),yt(2)):(this.j.info("Failed to ping google.com"),yt(1))};function sd(a){if(a.G=0,a.ka=[],a.l){const c=ma(a.h);(c.length!=0||a.i.length!=0)&&($(a.ka,c),$(a.ka,a.i),a.h.i.length=0,F(a.i),a.i.length=0),a.l.ra()}}function rd(a,c,f){var v=f instanceof Ln?En(f):new Ln(f);if(v.g!="")c&&(v.g=c+"."+v.g),ni(v,v.s);else{var x=l.location;v=x.protocol,c=c?c+"."+x.hostname:x.hostname,x=+x.port;var U=new Ln(null);v&&nn(U,v),c&&(U.g=c),x&&ni(U,x),f&&(U.l=f),v=U}return f=a.D,c=a.ya,f&&c&&je(v,f,c),je(v,"VER",a.la),ds(a,v),v}function id(a,c,f){if(c&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=a.Ca&&!a.pa?new et(new ii({eb:f})):new et(a.pa),c.Ha(a.J),c}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function od(){}t=od.prototype,t.ua=function(){},t.ta=function(){},t.sa=function(){},t.ra=function(){},t.isActive=function(){return!0},t.Na=function(){};function Pa(){}Pa.prototype.g=function(a,c){return new sn(a,c)};function sn(a,c){ve.call(this),this.g=new de(c),this.l=a,this.h=c&&c.messageUrlParams||null,a=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(a?a["X-WebChannel-Content-Type"]=c.messageContentType:a={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(a?a["X-WebChannel-Client-Profile"]=c.va:a={"X-WebChannel-Client-Profile":c.va}),this.g.S=a,(a=c&&c.Sb)&&!Q(a)&&(this.g.m=a),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!Q(c)&&(this.g.D=c,a=this.h,a!==null&&c in a&&(a=this.h,c in a&&delete a[c])),this.j=new oi(this)}N(sn,ve),sn.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},sn.prototype.close=function(){Ce(this.g)},sn.prototype.o=function(a){var c=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.u&&(f={},f.__data__=xt(a),a=f);c.i.push(new pu(c.Ya++,a)),c.G==3&&kt(c)},sn.prototype.N=function(){this.g.l=null,delete this.j,Ce(this.g),delete this.g,sn.aa.N.call(this)};function ad(a){hr.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var c=a.__sm__;if(c){e:{for(const f in c){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,c=c!==null&&a in c?c[a]:void 0),this.data=c}else this.data=a}N(ad,hr);function ld(){Gr.call(this),this.status=1}N(ld,Gr);function oi(a){this.g=a}N(oi,od),oi.prototype.ua=function(){ge(this.g,"a")},oi.prototype.ta=function(a){ge(this.g,new ad(a))},oi.prototype.sa=function(a){ge(this.g,new ld)},oi.prototype.ra=function(){ge(this.g,"b")},Pa.prototype.createWebChannel=Pa.prototype.g,sn.prototype.send=sn.prototype.o,sn.prototype.open=sn.prototype.m,sn.prototype.close=sn.prototype.close,qg=function(){return new Pa},$g=function(){return Qr()},Ug=On,Ec={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Jr.NO_ERROR=0,Jr.TIMEOUT=8,Jr.HTTP_ERROR=6,tl=Jr,ca.COMPLETE="complete",Fg=ca,aa.EventType=cr,cr.OPEN="a",cr.CLOSE="b",cr.ERROR="c",cr.MESSAGE="d",ve.prototype.listen=ve.prototype.K,io=aa,et.prototype.listenOnce=et.prototype.L,et.prototype.getLastError=et.prototype.Ka,et.prototype.getLastErrorCode=et.prototype.Ba,et.prototype.getStatus=et.prototype.Z,et.prototype.getResponseJson=et.prototype.Oa,et.prototype.getResponseText=et.prototype.oa,et.prototype.send=et.prototype.ea,et.prototype.setWithCredentials=et.prototype.Ha,Lg=et}).apply(typeof $a<"u"?$a:typeof self<"u"?self:typeof window<"u"?window:{});const Ef="@firebase/firestore",If="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}qt.UNAUTHENTICATED=new qt(null),qt.GOOGLE_CREDENTIALS=new qt("google-credentials-uid"),qt.FIRST_PARTY=new qt("first-party-uid"),qt.MOCK_USER=new qt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Mi="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ur=new sh("@firebase/firestore");function fi(){return Ur.logLevel}function oe(t,...e){if(Ur.logLevel<=xe.DEBUG){const n=e.map(_h);Ur.debug(`Firestore (${Mi}): ${t}`,...n)}}function Ss(t,...e){if(Ur.logLevel<=xe.ERROR){const n=e.map(_h);Ur.error(`Firestore (${Mi}): ${t}`,...n)}}function Zs(t,...e){if(Ur.logLevel<=xe.WARN){const n=e.map(_h);Ur.warn(`Firestore (${Mi}): ${t}`,...n)}}function _h(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(n){return JSON.stringify(n)})(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _e(t,e,n){let s="Unexpected state";typeof e=="string"?s=e:n=e,jg(t,s,n)}function jg(t,e,n){let s=`FIRESTORE (${Mi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{s+=" CONTEXT: "+JSON.stringify(n)}catch{s+=" CONTEXT: "+n}throw Ss(s),new Error(s)}function qe(t,e,n,s){let r="Unexpected state";typeof n=="string"?r=n:s=n,t||jg(e,r,s)}function Te(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const j={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ie extends Rs{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Js{constructor(){this.promise=new Promise(((e,n)=>{this.resolve=e,this.reject=n}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bg{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class OT{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable((()=>n(qt.UNAUTHENTICATED)))}shutdown(){}}class LT{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable((()=>n(this.token.user)))}shutdown(){this.changeListener=null}}class FT{constructor(e){this.t=e,this.currentUser=qt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){qe(this.o===void 0,42304);let s=this.i;const r=u=>this.i!==s?(s=this.i,n(u)):Promise.resolve();let i=new Js;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Js,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{oe("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(oe("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Js)}}),0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then((s=>this.i!==e?(oe("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(qe(typeof s.accessToken=="string",31837,{l:s}),new Bg(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return qe(e===null||typeof e=="string",2055,{h:e}),new qt(e)}}class UT{constructor(e,n,s){this.P=e,this.T=n,this.I=s,this.type="FirstParty",this.user=qt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class $T{constructor(e,n,s){this.P=e,this.T=n,this.I=s}getToken(){return Promise.resolve(new UT(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable((()=>n(qt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Tf{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class qT{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Sn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){qe(this.o===void 0,3512);const s=i=>{i.error!=null&&oe("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,oe("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{oe("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?r(i):oe("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Tf(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((n=>n?(qe(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new Tf(n.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jT(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let s=0;s<t;s++)n[s]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zg(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yh{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const r=jT(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<n&&(s+=e.charAt(r[i]%62))}return s}}function De(t,e){return t<e?-1:t>e?1:0}function Ic(t,e){let n=0;for(;n<t.length&&n<e.length;){const s=t.codePointAt(n),r=e.codePointAt(n);if(s!==r){if(s<128&&r<128)return De(s,r);{const i=zg(),o=BT(i.encode(bf(t,n)),i.encode(bf(e,n)));return o!==0?o:De(s,r)}}n+=s>65535?2:1}return De(t.length,e.length)}function bf(t,e){return t.codePointAt(e)>65535?t.substring(e,e+2):t.substring(e,e+1)}function BT(t,e){for(let n=0;n<t.length&&n<e.length;++n)if(t[n]!==e[n])return De(t[n],e[n]);return De(t.length,e.length)}function Ci(t,e,n){return t.length===e.length&&t.every(((s,r)=>n(s,e[r])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Af="__name__";class jn{constructor(e,n,s){n===void 0?n=0:n>e.length&&_e(637,{offset:n,range:e.length}),s===void 0?s=e.length-n:s>e.length-n&&_e(1746,{length:s,range:e.length-n}),this.segments=e,this.offset=n,this.len=s}get length(){return this.len}isEqual(e){return jn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof jn?e.forEach((s=>{n.push(s)})):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,s=this.limit();n<s;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const s=Math.min(e.length,n.length);for(let r=0;r<s;r++){const i=jn.compareSegments(e.get(r),n.get(r));if(i!==0)return i}return De(e.length,n.length)}static compareSegments(e,n){const s=jn.isNumericId(e),r=jn.isNumericId(n);return s&&!r?-1:!s&&r?1:s&&r?jn.extractNumericId(e).compare(jn.extractNumericId(n)):Ic(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Qs.fromString(e.substring(4,e.length-2))}}class Xe extends jn{construct(e,n,s){return new Xe(e,n,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const s of e){if(s.indexOf("//")>=0)throw new ie(j.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);n.push(...s.split("/").filter((r=>r.length>0)))}return new Xe(n)}static emptyPath(){return new Xe([])}}const zT=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Vt extends jn{construct(e,n,s){return new Vt(e,n,s)}static isValidIdentifier(e){return zT.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Vt.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Af}static keyField(){return new Vt([Af])}static fromServerFormat(e){const n=[];let s="",r=0;const i=()=>{if(s.length===0)throw new ie(j.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(s),s=""};let o=!1;for(;r<e.length;){const l=e[r];if(l==="\\"){if(r+1===e.length)throw new ie(j.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new ie(j.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(s+=l,r++):(i(),r++)}if(i(),o)throw new ie(j.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Vt(n)}static emptyPath(){return new Vt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{constructor(e){this.path=e}static fromPath(e){return new he(Xe.fromString(e))}static fromName(e){return new he(Xe.fromString(e).popFirst(5))}static empty(){return new he(Xe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Xe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Xe.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new he(new Xe(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hg(t,e,n){if(!n)throw new ie(j.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function HT(t,e,n,s){if(e===!0&&s===!0)throw new ie(j.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Sf(t){if(!he.isDocumentKey(t))throw new ie(j.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Cf(t){if(he.isDocumentKey(t))throw new ie(j.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Wg(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Jl(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":_e(12329,{type:typeof t})}function Dn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new ie(j.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Jl(t);throw new ie(j.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gt(t,e){const n={typeString:t};return e&&(n.value=e),n}function ea(t,e){if(!Wg(t))throw new ie(j.INVALID_ARGUMENT,"JSON must be an object");let n;for(const s in e)if(e[s]){const r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in t)){n=`JSON missing required field: '${s}'`;break}const o=t[s];if(r&&typeof o!==r){n=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${s}' field to equal '${i.value}'`;break}}if(n)throw new ie(j.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kf=-62135596800,Rf=1e6;class Ye{static now(){return Ye.fromMillis(Date.now())}static fromDate(e){return Ye.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),s=Math.floor((e-1e3*n)*Rf);return new Ye(n,s)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new ie(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new ie(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<kf)throw new ie(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new ie(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Rf}_compareTo(e){return this.seconds===e.seconds?De(this.nanoseconds,e.nanoseconds):De(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ye._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ea(e,Ye._jsonSchema))return new Ye(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-kf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ye._jsonSchemaVersion="firestore/timestamp/1.0",Ye._jsonSchema={type:gt("string",Ye._jsonSchemaVersion),seconds:gt("number"),nanoseconds:gt("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee{static fromTimestamp(e){return new Ee(e)}static min(){return new Ee(new Ye(0,0))}static max(){return new Ee(new Ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lo=-1;function WT(t,e){const n=t.toTimestamp().seconds,s=t.toTimestamp().nanoseconds+1,r=Ee.fromTimestamp(s===1e9?new Ye(n+1,0):new Ye(n,s));return new er(r,he.empty(),e)}function KT(t){return new er(t.readTime,t.key,Lo)}class er{constructor(e,n,s){this.readTime=e,this.documentKey=n,this.largestBatchId=s}static min(){return new er(Ee.min(),he.empty(),Lo)}static max(){return new er(Ee.max(),he.empty(),Lo)}}function GT(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=he.comparator(t.documentKey,e.documentKey),n!==0?n:De(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QT="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class JT{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Oi(t){if(t.code!==j.FAILED_PRECONDITION||t.message!==QT)throw t;oe("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)}),(n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)}))}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&_e(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new W(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(n,i).next(s,r)}}))}toPromise(){return new Promise(((e,n)=>{this.next(e,n)}))}wrapUserFunction(e){try{const n=e();return n instanceof W?n:W.resolve(n)}catch(n){return W.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction((()=>e(n))):W.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction((()=>e(n))):W.reject(n)}static resolve(e){return new W(((n,s)=>{n(e)}))}static reject(e){return new W(((n,s)=>{s(e)}))}static waitFor(e){return new W(((n,s)=>{let r=0,i=0,o=!1;e.forEach((l=>{++r,l.next((()=>{++i,o&&i===r&&n()}),(u=>s(u)))})),o=!0,i===r&&n()}))}static or(e){let n=W.resolve(!1);for(const s of e)n=n.next((r=>r?W.resolve(r):s()));return n}static forEach(e,n){const s=[];return e.forEach(((r,i)=>{s.push(n.call(this,r,i))})),this.waitFor(s)}static mapArray(e,n){return new W(((s,r)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const h=u;n(e[h]).next((p=>{o[h]=p,++l,l===i&&s(o)}),(p=>r(p)))}}))}static doWhile(e,n){return new W(((s,r)=>{const i=()=>{e()===!0?n().next((()=>{i()}),r):s()};i()}))}}function XT(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Li(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xl{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=s=>this._e(s),this.ae=s=>n.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Xl.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vh=-1;function Yl(t){return t==null}function Al(t){return t===0&&1/t==-1/0}function YT(t){return typeof t=="number"&&Number.isInteger(t)&&!Al(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kg="";function ZT(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=Pf(e)),e=eb(t.get(n),e);return Pf(e)}function eb(t,e){let n=e;const s=t.length;for(let r=0;r<s;r++){const i=t.charAt(r);switch(i){case"\0":n+="";break;case Kg:n+="";break;default:n+=i}}return n}function Pf(t){return t+Kg+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Df(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ar(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Gg(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class it{constructor(e,n){this.comparator=e,this.root=n||Dt.EMPTY}insert(e,n){return new it(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Dt.BLACK,null,null))}remove(e){return new it(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Dt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return n.value;s<0?n=n.left:s>0&&(n=n.right)}return null}indexOf(e){let n=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return n+s.left.size;r<0?s=s.left:(n+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((n,s)=>(e(n,s),!1)))}toString(){const e=[];return this.inorderTraversal(((n,s)=>(e.push(`${n}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new qa(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new qa(this.root,e,this.comparator,!1)}getReverseIterator(){return new qa(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new qa(this.root,e,this.comparator,!0)}}class qa{constructor(e,n,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?s(e.key,n):1,n&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Dt{constructor(e,n,s,r,i){this.key=e,this.value=n,this.color=s??Dt.RED,this.left=r??Dt.EMPTY,this.right=i??Dt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,s,r,i){return new Dt(e??this.key,n??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,n,s),null):i===0?r.copy(null,n,null,null,null):r.copy(null,null,null,null,r.right.insert(e,n,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return Dt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let s,r=this;if(n(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,n),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),n(e,r.key)===0){if(r.right.isEmpty())return Dt.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,n))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Dt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Dt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw _e(43730,{key:this.key,value:this.value});if(this.right.isRed())throw _e(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw _e(27949);return e+(this.isRed()?0:1)}}Dt.EMPTY=null,Dt.RED=!0,Dt.BLACK=!1;Dt.EMPTY=new class{constructor(){this.size=0}get key(){throw _e(57766)}get value(){throw _e(16141)}get color(){throw _e(16727)}get left(){throw _e(29726)}get right(){throw _e(36894)}copy(e,n,s,r,i){return this}insert(e,n,s){return new Dt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vt{constructor(e){this.comparator=e,this.data=new it(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((n,s)=>(e(n),!1)))}forEachInRange(e,n){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;n(r.key)}}forEachWhile(e,n){let s;for(s=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Vf(this.data.getIterator())}getIteratorFrom(e){return new Vf(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach((s=>{n=n.add(s)})),n}isEqual(e){if(!(e instanceof vt)||this.size!==e.size)return!1;const n=this.data.getIterator(),s=e.data.getIterator();for(;n.hasNext();){const r=n.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((n=>{e.push(n)})),e}toString(){const e=[];return this.forEach((n=>e.push(n))),"SortedSet("+e.toString()+")"}copy(e){const n=new vt(this.comparator);return n.data=e,n}}class Vf{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class an{constructor(e){this.fields=e,e.sort(Vt.comparator)}static empty(){return new an([])}unionWith(e){let n=new vt(Vt.comparator);for(const s of this.fields)n=n.add(s);for(const s of e)n=n.add(s);return new an(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Ci(this.fields,e.fields,((n,s)=>n.isEqual(s)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qg extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Qg("Invalid base64 string: "+i):i}})(e);return new Nt(n)}static fromUint8Array(e){const n=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new Nt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(n){return btoa(n)})(this.binaryString)}toUint8Array(){return(function(n){const s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return De(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Nt.EMPTY_BYTE_STRING=new Nt("");const tb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function tr(t){if(qe(!!t,39018),typeof t=="string"){let e=0;const n=tb.exec(t);if(qe(!!n,46558,{timestamp:t}),n[1]){let r=n[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(t);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ft(t.seconds),nanos:ft(t.nanos)}}function ft(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function nr(t){return typeof t=="string"?Nt.fromBase64String(t):Nt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jg="server_timestamp",Xg="__type__",Yg="__previous_value__",Zg="__local_write_time__";function wh(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[Xg])===null||n===void 0?void 0:n.stringValue)===Jg}function Zl(t){const e=t.mapValue.fields[Yg];return wh(e)?Zl(e):e}function Fo(t){const e=tr(t.mapValue.fields[Zg].timestampValue);return new Ye(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nb{constructor(e,n,s,r,i,o,l,u,h,p){this.databaseId=e,this.appId=n,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=p}}const Sl="(default)";class Uo{constructor(e,n){this.projectId=e,this.database=n||Sl}static empty(){return new Uo("","")}get isDefaultDatabase(){return this.database===Sl}isEqual(e){return e instanceof Uo&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const e_="__type__",sb="__max__",ja={mapValue:{}},t_="__vector__",Cl="value";function sr(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?wh(t)?4:ib(t)?9007199254740991:rb(t)?10:11:_e(28295,{value:t})}function is(t,e){if(t===e)return!0;const n=sr(t);if(n!==sr(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Fo(t).isEqual(Fo(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;const o=tr(r.timestampValue),l=tr(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(r,i){return nr(r.bytesValue).isEqual(nr(i.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(r,i){return ft(r.geoPointValue.latitude)===ft(i.geoPointValue.latitude)&&ft(r.geoPointValue.longitude)===ft(i.geoPointValue.longitude)})(t,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return ft(r.integerValue)===ft(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){const o=ft(r.doubleValue),l=ft(i.doubleValue);return o===l?Al(o)===Al(l):isNaN(o)&&isNaN(l)}return!1})(t,e);case 9:return Ci(t.arrayValue.values||[],e.arrayValue.values||[],is);case 10:case 11:return(function(r,i){const o=r.mapValue.fields||{},l=i.mapValue.fields||{};if(Df(o)!==Df(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!is(o[u],l[u])))return!1;return!0})(t,e);default:return _e(52216,{left:t})}}function $o(t,e){return(t.values||[]).find((n=>is(n,e)))!==void 0}function ki(t,e){if(t===e)return 0;const n=sr(t),s=sr(e);if(n!==s)return De(n,s);switch(n){case 0:case 9007199254740991:return 0;case 1:return De(t.booleanValue,e.booleanValue);case 2:return(function(i,o){const l=ft(i.integerValue||i.doubleValue),u=ft(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(t,e);case 3:return Nf(t.timestampValue,e.timestampValue);case 4:return Nf(Fo(t),Fo(e));case 5:return Ic(t.stringValue,e.stringValue);case 6:return(function(i,o){const l=nr(i),u=nr(o);return l.compareTo(u)})(t.bytesValue,e.bytesValue);case 7:return(function(i,o){const l=i.split("/"),u=o.split("/");for(let h=0;h<l.length&&h<u.length;h++){const p=De(l[h],u[h]);if(p!==0)return p}return De(l.length,u.length)})(t.referenceValue,e.referenceValue);case 8:return(function(i,o){const l=De(ft(i.latitude),ft(o.latitude));return l!==0?l:De(ft(i.longitude),ft(o.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return xf(t.arrayValue,e.arrayValue);case 10:return(function(i,o){var l,u,h,p;const g=i.fields||{},w=o.fields||{},P=(l=g[Cl])===null||l===void 0?void 0:l.arrayValue,N=(u=w[Cl])===null||u===void 0?void 0:u.arrayValue,F=De(((h=P==null?void 0:P.values)===null||h===void 0?void 0:h.length)||0,((p=N==null?void 0:N.values)===null||p===void 0?void 0:p.length)||0);return F!==0?F:xf(P,N)})(t.mapValue,e.mapValue);case 11:return(function(i,o){if(i===ja.mapValue&&o===ja.mapValue)return 0;if(i===ja.mapValue)return 1;if(o===ja.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),h=o.fields||{},p=Object.keys(h);u.sort(),p.sort();for(let g=0;g<u.length&&g<p.length;++g){const w=Ic(u[g],p[g]);if(w!==0)return w;const P=ki(l[u[g]],h[p[g]]);if(P!==0)return P}return De(u.length,p.length)})(t.mapValue,e.mapValue);default:throw _e(23264,{le:n})}}function Nf(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return De(t,e);const n=tr(t),s=tr(e),r=De(n.seconds,s.seconds);return r!==0?r:De(n.nanos,s.nanos)}function xf(t,e){const n=t.values||[],s=e.values||[];for(let r=0;r<n.length&&r<s.length;++r){const i=ki(n[r],s[r]);if(i)return i}return De(n.length,s.length)}function Ri(t){return Tc(t)}function Tc(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?(function(n){const s=tr(n);return`time(${s.seconds},${s.nanos})`})(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?(function(n){return nr(n).toBase64()})(t.bytesValue):"referenceValue"in t?(function(n){return he.fromName(n).toString()})(t.referenceValue):"geoPointValue"in t?(function(n){return`geo(${n.latitude},${n.longitude})`})(t.geoPointValue):"arrayValue"in t?(function(n){let s="[",r=!0;for(const i of n.values||[])r?r=!1:s+=",",s+=Tc(i);return s+"]"})(t.arrayValue):"mapValue"in t?(function(n){const s=Object.keys(n.fields||{}).sort();let r="{",i=!0;for(const o of s)i?i=!1:r+=",",r+=`${o}:${Tc(n.fields[o])}`;return r+"}"})(t.mapValue):_e(61005,{value:t})}function nl(t){switch(sr(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Zl(t);return e?16+nl(e):16;case 5:return 2*t.stringValue.length;case 6:return nr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+nl(i)),0)})(t.arrayValue);case 10:case 11:return(function(s){let r=0;return ar(s.fields,((i,o)=>{r+=i.length+nl(o)})),r})(t.mapValue);default:throw _e(13486,{value:t})}}function Mf(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function bc(t){return!!t&&"integerValue"in t}function Eh(t){return!!t&&"arrayValue"in t}function Of(t){return!!t&&"nullValue"in t}function Lf(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function sl(t){return!!t&&"mapValue"in t}function rb(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[e_])===null||n===void 0?void 0:n.stringValue)===t_}function Io(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return ar(t.mapValue.fields,((n,s)=>e.mapValue.fields[n]=Io(s))),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Io(t.arrayValue.values[n]);return e}return Object.assign({},t)}function ib(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===sb}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(e){this.value=e}static empty(){return new Zt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let s=0;s<e.length-1;++s)if(n=(n.mapValue.fields||{})[e.get(s)],!sl(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Io(n)}setAll(e){let n=Vt.emptyPath(),s={},r=[];e.forEach(((o,l)=>{if(!n.isImmediateParentOf(l)){const u=this.getFieldsMap(n);this.applyChanges(u,s,r),s={},r=[],n=l.popLast()}o?s[l.lastSegment()]=Io(o):r.push(l.lastSegment())}));const i=this.getFieldsMap(n);this.applyChanges(i,s,r)}delete(e){const n=this.field(e.popLast());sl(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return is(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=n.mapValue.fields[e.get(s)];sl(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},n.mapValue.fields[e.get(s)]=r),n=r}return n.mapValue.fields}applyChanges(e,n,s){ar(n,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new Zt(Io(this.value))}}function n_(t){const e=[];return ar(t.fields,((n,s)=>{const r=new Vt([n]);if(sl(s)){const i=n_(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new an(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bt{constructor(e,n,s,r,i,o,l){this.key=e,this.documentType=n,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new Bt(e,0,Ee.min(),Ee.min(),Ee.min(),Zt.empty(),0)}static newFoundDocument(e,n,s,r){return new Bt(e,1,n,Ee.min(),s,r,0)}static newNoDocument(e,n){return new Bt(e,2,n,Ee.min(),Ee.min(),Zt.empty(),0)}static newUnknownDocument(e,n){return new Bt(e,3,n,Ee.min(),Ee.min(),Zt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(Ee.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Zt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Zt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Ee.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Bt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Bt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(e,n){this.position=e,this.inclusive=n}}function Ff(t,e,n){let s=0;for(let r=0;r<t.position.length;r++){const i=e[r],o=t.position[r];if(i.field.isKeyField()?s=he.comparator(he.fromName(o.referenceValue),n.key):s=ki(o,n.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function Uf(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!is(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qo{constructor(e,n="asc"){this.field=e,this.dir=n}}function ob(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s_{}class mt extends s_{constructor(e,n,s){super(),this.field=e,this.op=n,this.value=s}static create(e,n,s){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,s):new lb(e,n,s):n==="array-contains"?new hb(e,s):n==="in"?new db(e,s):n==="not-in"?new fb(e,s):n==="array-contains-any"?new pb(e,s):new mt(e,n,s)}static createKeyFieldInFilter(e,n,s){return n==="in"?new ub(e,s):new cb(e,s)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(ki(n,this.value)):n!==null&&sr(this.value)===sr(n)&&this.matchesComparison(ki(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return _e(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Mn extends s_{constructor(e,n){super(),this.filters=e,this.op=n,this.he=null}static create(e,n){return new Mn(e,n)}matches(e){return r_(this)?this.filters.find((n=>!n.matches(e)))===void 0:this.filters.find((n=>n.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,n)=>e.concat(n.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function r_(t){return t.op==="and"}function i_(t){return ab(t)&&r_(t)}function ab(t){for(const e of t.filters)if(e instanceof Mn)return!1;return!0}function Ac(t){if(t instanceof mt)return t.field.canonicalString()+t.op.toString()+Ri(t.value);if(i_(t))return t.filters.map((e=>Ac(e))).join(",");{const e=t.filters.map((n=>Ac(n))).join(",");return`${t.op}(${e})`}}function o_(t,e){return t instanceof mt?(function(s,r){return r instanceof mt&&s.op===r.op&&s.field.isEqual(r.field)&&is(s.value,r.value)})(t,e):t instanceof Mn?(function(s,r){return r instanceof Mn&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,o,l)=>i&&o_(o,r.filters[l])),!0):!1})(t,e):void _e(19439)}function a_(t){return t instanceof mt?(function(n){return`${n.field.canonicalString()} ${n.op} ${Ri(n.value)}`})(t):t instanceof Mn?(function(n){return n.op.toString()+" {"+n.getFilters().map(a_).join(" ,")+"}"})(t):"Filter"}class lb extends mt{constructor(e,n,s){super(e,n,s),this.key=he.fromName(s.referenceValue)}matches(e){const n=he.comparator(e.key,this.key);return this.matchesComparison(n)}}class ub extends mt{constructor(e,n){super(e,"in",n),this.keys=l_("in",n)}matches(e){return this.keys.some((n=>n.isEqual(e.key)))}}class cb extends mt{constructor(e,n){super(e,"not-in",n),this.keys=l_("not-in",n)}matches(e){return!this.keys.some((n=>n.isEqual(e.key)))}}function l_(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map((s=>he.fromName(s.referenceValue)))}class hb extends mt{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Eh(n)&&$o(n.arrayValue,this.value)}}class db extends mt{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&$o(this.value.arrayValue,n)}}class fb extends mt{constructor(e,n){super(e,"not-in",n)}matches(e){if($o(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!$o(this.value.arrayValue,n)}}class pb extends mt{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Eh(n)||!n.arrayValue.values)&&n.arrayValue.values.some((s=>$o(this.value.arrayValue,s)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mb{constructor(e,n=null,s=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Pe=null}}function $f(t,e=null,n=[],s=[],r=null,i=null,o=null){return new mb(t,e,n,s,r,i,o)}function Ih(t){const e=Te(t);if(e.Pe===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map((s=>Ac(s))).join(","),n+="|ob:",n+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),Yl(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map((s=>Ri(s))).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map((s=>Ri(s))).join(",")),e.Pe=n}return e.Pe}function Th(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!ob(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!o_(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Uf(t.startAt,e.startAt)&&Uf(t.endAt,e.endAt)}function Sc(t){return he.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fi{constructor(e,n=null,s=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function gb(t,e,n,s,r,i,o,l){return new Fi(t,e,n,s,r,i,o,l)}function eu(t){return new Fi(t)}function qf(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function u_(t){return t.collectionGroup!==null}function To(t){const e=Te(t);if(e.Te===null){e.Te=[];const n=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),n.add(i.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new vt(Vt.comparator);return o.filters.forEach((u=>{u.getFlattenedFilters().forEach((h=>{h.isInequality()&&(l=l.add(h.field))}))})),l})(e).forEach((i=>{n.has(i.canonicalString())||i.isKeyField()||e.Te.push(new qo(i,s))})),n.has(Vt.keyField().canonicalString())||e.Te.push(new qo(Vt.keyField(),s))}return e.Te}function Jn(t){const e=Te(t);return e.Ie||(e.Ie=_b(e,To(t))),e.Ie}function _b(t,e){if(t.limitType==="F")return $f(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map((r=>{const i=r.dir==="desc"?"asc":"desc";return new qo(r.field,i)}));const n=t.endAt?new kl(t.endAt.position,t.endAt.inclusive):null,s=t.startAt?new kl(t.startAt.position,t.startAt.inclusive):null;return $f(t.path,t.collectionGroup,e,t.filters,t.limit,n,s)}}function Cc(t,e){const n=t.filters.concat([e]);return new Fi(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function kc(t,e,n){return new Fi(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function tu(t,e){return Th(Jn(t),Jn(e))&&t.limitType===e.limitType}function c_(t){return`${Ih(Jn(t))}|lt:${t.limitType}`}function pi(t){return`Query(target=${(function(n){let s=n.path.canonicalString();return n.collectionGroup!==null&&(s+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(s+=`, filters: [${n.filters.map((r=>a_(r))).join(", ")}]`),Yl(n.limit)||(s+=", limit: "+n.limit),n.orderBy.length>0&&(s+=`, orderBy: [${n.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),n.startAt&&(s+=", startAt: ",s+=n.startAt.inclusive?"b:":"a:",s+=n.startAt.position.map((r=>Ri(r))).join(",")),n.endAt&&(s+=", endAt: ",s+=n.endAt.inclusive?"a:":"b:",s+=n.endAt.position.map((r=>Ri(r))).join(",")),`Target(${s})`})(Jn(t))}; limitType=${t.limitType})`}function nu(t,e){return e.isFoundDocument()&&(function(s,r){const i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):he.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(t,e)&&(function(s,r){for(const i of To(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(t,e)&&(function(s,r){for(const i of s.filters)if(!i.matches(r))return!1;return!0})(t,e)&&(function(s,r){return!(s.startAt&&!(function(o,l,u){const h=Ff(o,l,u);return o.inclusive?h<=0:h<0})(s.startAt,To(s),r)||s.endAt&&!(function(o,l,u){const h=Ff(o,l,u);return o.inclusive?h>=0:h>0})(s.endAt,To(s),r))})(t,e)}function yb(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function h_(t){return(e,n)=>{let s=!1;for(const r of To(t)){const i=vb(r,e,n);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function vb(t,e,n){const s=t.field.isKeyField()?he.comparator(e.key,n.key):(function(i,o,l){const u=o.data.field(i),h=l.data.field(i);return u!==null&&h!==null?ki(u,h):_e(42886)})(t.field,e,n);switch(t.dir){case"asc":return s;case"desc":return-1*s;default:return _e(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jr{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,n]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,n]);r.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[n]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){ar(this.inner,((n,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return Gg(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wb=new it(he.comparator);function Cs(){return wb}const d_=new it(he.comparator);function oo(...t){let e=d_;for(const n of t)e=e.insert(n.key,n);return e}function f_(t){let e=d_;return t.forEach(((n,s)=>e=e.insert(n,s.overlayedDocument))),e}function Dr(){return bo()}function p_(){return bo()}function bo(){return new jr((t=>t.toString()),((t,e)=>t.isEqual(e)))}const Eb=new it(he.comparator),Ib=new vt(he.comparator);function Me(...t){let e=Ib;for(const n of t)e=e.add(n);return e}const Tb=new vt(De);function bb(){return Tb}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bh(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Al(e)?"-0":e}}function m_(t){return{integerValue:""+t}}function Ab(t,e){return YT(e)?m_(e):bh(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class su{constructor(){this._=void 0}}function Sb(t,e,n){return t instanceof jo?(function(r,i){const o={fields:{[Xg]:{stringValue:Jg},[Zg]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&wh(i)&&(i=Zl(i)),i&&(o.fields[Yg]=i),{mapValue:o}})(n,e):t instanceof Bo?__(t,e):t instanceof zo?y_(t,e):(function(r,i){const o=g_(r,i),l=jf(o)+jf(r.Ee);return bc(o)&&bc(r.Ee)?m_(l):bh(r.serializer,l)})(t,e)}function Cb(t,e,n){return t instanceof Bo?__(t,e):t instanceof zo?y_(t,e):n}function g_(t,e){return t instanceof Rl?(function(s){return bc(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}class jo extends su{}class Bo extends su{constructor(e){super(),this.elements=e}}function __(t,e){const n=v_(e);for(const s of t.elements)n.some((r=>is(r,s)))||n.push(s);return{arrayValue:{values:n}}}class zo extends su{constructor(e){super(),this.elements=e}}function y_(t,e){let n=v_(e);for(const s of t.elements)n=n.filter((r=>!is(r,s)));return{arrayValue:{values:n}}}class Rl extends su{constructor(e,n){super(),this.serializer=e,this.Ee=n}}function jf(t){return ft(t.integerValue||t.doubleValue)}function v_(t){return Eh(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kb{constructor(e,n){this.field=e,this.transform=n}}function Rb(t,e){return t.field.isEqual(e.field)&&(function(s,r){return s instanceof Bo&&r instanceof Bo||s instanceof zo&&r instanceof zo?Ci(s.elements,r.elements,is):s instanceof Rl&&r instanceof Rl?is(s.Ee,r.Ee):s instanceof jo&&r instanceof jo})(t.transform,e.transform)}class Pb{constructor(e,n){this.version=e,this.transformResults=n}}class Vn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new Vn}static exists(e){return new Vn(void 0,e)}static updateTime(e){return new Vn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function rl(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class ru{}function w_(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Ah(t.key,Vn.none()):new ta(t.key,t.data,Vn.none());{const n=t.data,s=Zt.empty();let r=new vt(Vt.comparator);for(let i of e.fields)if(!r.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new lr(t.key,s,new an(r.toArray()),Vn.none())}}function Db(t,e,n){t instanceof ta?(function(r,i,o){const l=r.value.clone(),u=zf(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(t,e,n):t instanceof lr?(function(r,i,o){if(!rl(r.precondition,i))return void i.convertToUnknownDocument(o.version);const l=zf(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(E_(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(t,e,n):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,n)}function Ao(t,e,n,s){return t instanceof ta?(function(i,o,l,u){if(!rl(i.precondition,o))return l;const h=i.value.clone(),p=Hf(i.fieldTransforms,u,o);return h.setAll(p),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null})(t,e,n,s):t instanceof lr?(function(i,o,l,u){if(!rl(i.precondition,o))return l;const h=Hf(i.fieldTransforms,u,o),p=o.data;return p.setAll(E_(i)),p.setAll(h),o.convertToFoundDocument(o.version,p).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(t,e,n,s):(function(i,o,l){return rl(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(t,e,n)}function Vb(t,e){let n=null;for(const s of t.fieldTransforms){const r=e.data.field(s.field),i=g_(s.transform,r||null);i!=null&&(n===null&&(n=Zt.empty()),n.set(s.field,i))}return n||null}function Bf(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Ci(s,r,((i,o)=>Rb(i,o)))})(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class ta extends ru{constructor(e,n,s,r=[]){super(),this.key=e,this.value=n,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class lr extends ru{constructor(e,n,s,r,i=[]){super(),this.key=e,this.data=n,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function E_(t){const e=new Map;return t.fieldMask.fields.forEach((n=>{if(!n.isEmpty()){const s=t.data.field(n);e.set(n,s)}})),e}function zf(t,e,n){const s=new Map;qe(t.length===n.length,32656,{Ae:n.length,Re:t.length});for(let r=0;r<n.length;r++){const i=t[r],o=i.transform,l=e.data.field(i.field);s.set(i.field,Cb(o,l,n[r]))}return s}function Hf(t,e,n){const s=new Map;for(const r of t){const i=r.transform,o=n.data.field(r.field);s.set(r.field,Sb(i,o,e))}return s}class Ah extends ru{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Nb extends ru{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xb{constructor(e,n,s,r){this.batchId=e,this.localWriteTime=n,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,n){const s=n.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&Db(i,e,s[r])}}applyToLocalView(e,n){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(n=Ao(s,e,n,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(n=Ao(s,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const s=p_();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=n.has(r.key)?null:l;const u=w_(o,l);u!==null&&s.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(Ee.min())})),s}keys(){return this.mutations.reduce(((e,n)=>e.add(n.key)),Me())}isEqual(e){return this.batchId===e.batchId&&Ci(this.mutations,e.mutations,((n,s)=>Bf(n,s)))&&Ci(this.baseMutations,e.baseMutations,((n,s)=>Bf(n,s)))}}class Sh{constructor(e,n,s,r){this.batch=e,this.commitVersion=n,this.mutationResults=s,this.docVersions=r}static from(e,n,s){qe(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return Eb})();const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new Sh(e,n,s,r)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mb{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ob{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pt,Le;function Lb(t){switch(t){case j.OK:return _e(64938);case j.CANCELLED:case j.UNKNOWN:case j.DEADLINE_EXCEEDED:case j.RESOURCE_EXHAUSTED:case j.INTERNAL:case j.UNAVAILABLE:case j.UNAUTHENTICATED:return!1;case j.INVALID_ARGUMENT:case j.NOT_FOUND:case j.ALREADY_EXISTS:case j.PERMISSION_DENIED:case j.FAILED_PRECONDITION:case j.ABORTED:case j.OUT_OF_RANGE:case j.UNIMPLEMENTED:case j.DATA_LOSS:return!0;default:return _e(15467,{code:t})}}function I_(t){if(t===void 0)return Ss("GRPC error has no .code"),j.UNKNOWN;switch(t){case pt.OK:return j.OK;case pt.CANCELLED:return j.CANCELLED;case pt.UNKNOWN:return j.UNKNOWN;case pt.DEADLINE_EXCEEDED:return j.DEADLINE_EXCEEDED;case pt.RESOURCE_EXHAUSTED:return j.RESOURCE_EXHAUSTED;case pt.INTERNAL:return j.INTERNAL;case pt.UNAVAILABLE:return j.UNAVAILABLE;case pt.UNAUTHENTICATED:return j.UNAUTHENTICATED;case pt.INVALID_ARGUMENT:return j.INVALID_ARGUMENT;case pt.NOT_FOUND:return j.NOT_FOUND;case pt.ALREADY_EXISTS:return j.ALREADY_EXISTS;case pt.PERMISSION_DENIED:return j.PERMISSION_DENIED;case pt.FAILED_PRECONDITION:return j.FAILED_PRECONDITION;case pt.ABORTED:return j.ABORTED;case pt.OUT_OF_RANGE:return j.OUT_OF_RANGE;case pt.UNIMPLEMENTED:return j.UNIMPLEMENTED;case pt.DATA_LOSS:return j.DATA_LOSS;default:return _e(39323,{code:t})}}(Le=pt||(pt={}))[Le.OK=0]="OK",Le[Le.CANCELLED=1]="CANCELLED",Le[Le.UNKNOWN=2]="UNKNOWN",Le[Le.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Le[Le.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Le[Le.NOT_FOUND=5]="NOT_FOUND",Le[Le.ALREADY_EXISTS=6]="ALREADY_EXISTS",Le[Le.PERMISSION_DENIED=7]="PERMISSION_DENIED",Le[Le.UNAUTHENTICATED=16]="UNAUTHENTICATED",Le[Le.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Le[Le.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Le[Le.ABORTED=10]="ABORTED",Le[Le.OUT_OF_RANGE=11]="OUT_OF_RANGE",Le[Le.UNIMPLEMENTED=12]="UNIMPLEMENTED",Le[Le.INTERNAL=13]="INTERNAL",Le[Le.UNAVAILABLE=14]="UNAVAILABLE",Le[Le.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fb=new Qs([4294967295,4294967295],0);function Wf(t){const e=zg().encode(t),n=new Og;return n.update(e),new Uint8Array(n.digest())}function Kf(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Qs([n,s],0),new Qs([r,i],0)]}class Ch{constructor(e,n,s){if(this.bitmap=e,this.padding=n,this.hashCount=s,n<0||n>=8)throw new ao(`Invalid padding: ${n}`);if(s<0)throw new ao(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new ao(`Invalid hash count: ${s}`);if(e.length===0&&n!==0)throw new ao(`Invalid padding when bitmap length is 0: ${n}`);this.fe=8*e.length-n,this.ge=Qs.fromNumber(this.fe)}pe(e,n,s){let r=e.add(n.multiply(Qs.fromNumber(s)));return r.compare(Fb)===1&&(r=new Qs([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const n=Wf(e),[s,r]=Kf(n);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);if(!this.ye(o))return!1}return!0}static create(e,n,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Ch(i,r,n);return s.forEach((l=>o.insert(l))),o}insert(e){if(this.fe===0)return;const n=Wf(e),[s,r]=Kf(n);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);this.we(o)}}we(e){const n=Math.floor(e/8),s=e%8;this.bitmap[n]|=1<<s}}class ao extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iu{constructor(e,n,s,r,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,s){const r=new Map;return r.set(e,na.createSynthesizedTargetChangeForCurrentChange(e,n,s)),new iu(Ee.min(),r,new it(De),Cs(),Me())}}class na{constructor(e,n,s,r,i){this.resumeToken=e,this.current=n,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,s){return new na(s,n,Me(),Me(),Me())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class il{constructor(e,n,s,r){this.Se=e,this.removedTargetIds=n,this.key=s,this.be=r}}class T_{constructor(e,n){this.targetId=e,this.De=n}}class b_{constructor(e,n,s=Nt.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=n,this.resumeToken=s,this.cause=r}}class Gf{constructor(){this.ve=0,this.Ce=Qf(),this.Fe=Nt.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Me(),n=Me(),s=Me();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:n=n.add(r);break;case 1:s=s.add(r);break;default:_e(38017,{changeType:i})}})),new na(this.Fe,this.Me,e,n,s)}ke(){this.xe=!1,this.Ce=Qf()}qe(e,n){this.xe=!0,this.Ce=this.Ce.insert(e,n)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,qe(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class Ub{constructor(e){this.We=e,this.Ge=new Map,this.ze=Cs(),this.je=Ba(),this.Je=Ba(),this.He=new it(De)}Ye(e){for(const n of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(n,e.be):this.Xe(n,e.key,e.be);for(const n of e.removedTargetIds)this.Xe(n,e.key,e.be)}et(e){this.forEachTarget(e,(n=>{const s=this.tt(n);switch(e.state){case 0:this.nt(n)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(n);break;case 3:this.nt(n)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(n)&&(this.rt(n),s.Be(e.resumeToken));break;default:_e(56790,{state:e.state})}}))}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Ge.forEach(((s,r)=>{this.nt(r)&&n(r)}))}it(e){const n=e.targetId,s=e.De.count,r=this.st(n);if(r){const i=r.target;if(Sc(i))if(s===0){const o=new he(i.path);this.Xe(n,o,Bt.newNoDocument(o,Ee.min()))}else qe(s===1,20013,{expectedCount:s});else{const o=this.ot(n);if(o!==s){const l=this._t(e),u=l?this.ut(l,e,o):1;if(u!==0){this.rt(n);const h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(n,h)}}}}}_t(e){const n=e.De.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=n;let o,l;try{o=nr(s).toUint8Array()}catch(u){if(u instanceof Qg)return Zs("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new Ch(o,r,i)}catch(u){return Zs(u instanceof ao?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,n,s){return n.De.count===s-this.ht(e,n.targetId)?0:2}ht(e,n){const s=this.We.getRemoteKeysForTarget(n);let r=0;return s.forEach((i=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.Xe(n,i,null),r++)})),r}Pt(e){const n=new Map;this.Ge.forEach(((i,o)=>{const l=this.st(o);if(l){if(i.current&&Sc(l.target)){const u=new he(l.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Bt.newNoDocument(u,e))}i.Ne&&(n.set(o,i.Le()),i.ke())}}));let s=Me();this.Je.forEach(((i,o)=>{let l=!0;o.forEachWhile((u=>{const h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));const r=new iu(e,n,this.He,this.ze,s);return this.ze=Cs(),this.je=Ba(),this.Je=Ba(),this.He=new it(De),r}Ze(e,n){if(!this.nt(e))return;const s=this.It(e,n.key)?2:0;this.tt(e).qe(n.key,s),this.ze=this.ze.insert(n.key,n),this.je=this.je.insert(n.key,this.Tt(n.key).add(e)),this.Je=this.Je.insert(n.key,this.dt(n.key).add(e))}Xe(e,n,s){if(!this.nt(e))return;const r=this.tt(e);this.It(e,n)?r.qe(n,1):r.Qe(n),this.Je=this.Je.insert(n,this.dt(n).delete(e)),this.Je=this.Je.insert(n,this.dt(n).add(e)),s&&(this.ze=this.ze.insert(n,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const n=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let n=this.Ge.get(e);return n||(n=new Gf,this.Ge.set(e,n)),n}dt(e){let n=this.Je.get(e);return n||(n=new vt(De),this.Je=this.Je.insert(e,n)),n}Tt(e){let n=this.je.get(e);return n||(n=new vt(De),this.je=this.je.insert(e,n)),n}nt(e){const n=this.st(e)!==null;return n||oe("WatchChangeAggregator","Detected inactive target",e),n}st(e){const n=this.Ge.get(e);return n&&n.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Gf),this.We.getRemoteKeysForTarget(e).forEach((n=>{this.Xe(e,n,null)}))}It(e,n){return this.We.getRemoteKeysForTarget(e).has(n)}}function Ba(){return new it(he.comparator)}function Qf(){return new it(he.comparator)}const $b={asc:"ASCENDING",desc:"DESCENDING"},qb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},jb={and:"AND",or:"OR"};class Bb{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Rc(t,e){return t.useProto3Json||Yl(e)?e:{value:e}}function Pl(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function A_(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function zb(t,e){return Pl(t,e.toTimestamp())}function Xn(t){return qe(!!t,49232),Ee.fromTimestamp((function(n){const s=tr(n);return new Ye(s.seconds,s.nanos)})(t))}function kh(t,e){return Pc(t,e).canonicalString()}function Pc(t,e){const n=(function(r){return new Xe(["projects",r.projectId,"databases",r.database])})(t).child("documents");return e===void 0?n:n.child(e)}function S_(t){const e=Xe.fromString(t);return qe(D_(e),10190,{key:e.toString()}),e}function Dc(t,e){return kh(t.databaseId,e.path)}function Hu(t,e){const n=S_(e);if(n.get(1)!==t.databaseId.projectId)throw new ie(j.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new ie(j.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new he(k_(n))}function C_(t,e){return kh(t.databaseId,e)}function Hb(t){const e=S_(t);return e.length===4?Xe.emptyPath():k_(e)}function Vc(t){return new Xe(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function k_(t){return qe(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function Jf(t,e,n){return{name:Dc(t,e),fields:n.value.mapValue.fields}}function Wb(t,e){let n;if("targetChange"in e){e.targetChange;const s=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:_e(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(h,p){return h.useProto3Json?(qe(p===void 0||typeof p=="string",58123),Nt.fromBase64String(p||"")):(qe(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Nt.fromUint8Array(p||new Uint8Array))})(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(h){const p=h.code===void 0?j.UNKNOWN:I_(h.code);return new ie(p,h.message||"")})(o);n=new b_(s,r,i,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=Hu(t,s.document.name),i=Xn(s.document.updateTime),o=s.document.createTime?Xn(s.document.createTime):Ee.min(),l=new Zt({mapValue:{fields:s.document.fields}}),u=Bt.newFoundDocument(r,i,o,l),h=s.targetIds||[],p=s.removedTargetIds||[];n=new il(h,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=Hu(t,s.document),i=s.readTime?Xn(s.readTime):Ee.min(),o=Bt.newNoDocument(r,i),l=s.removedTargetIds||[];n=new il([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=Hu(t,s.document),i=s.removedTargetIds||[];n=new il([],i,r,null)}else{if(!("filter"in e))return _e(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,o=new Ob(r,i),l=s.targetId;n=new T_(l,o)}}return n}function Kb(t,e){let n;if(e instanceof ta)n={update:Jf(t,e.key,e.value)};else if(e instanceof Ah)n={delete:Dc(t,e.key)};else if(e instanceof lr)n={update:Jf(t,e.key,e.data),updateMask:n1(e.fieldMask)};else{if(!(e instanceof Nb))return _e(16599,{Rt:e.type});n={verify:Dc(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map((s=>(function(i,o){const l=o.transform;if(l instanceof jo)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Bo)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof zo)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Rl)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw _e(20930,{transform:o.transform})})(0,s)))),e.precondition.isNone||(n.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:zb(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:_e(27497)})(t,e.precondition)),n}function Gb(t,e){return t&&t.length>0?(qe(e!==void 0,14353),t.map((n=>(function(r,i){let o=r.updateTime?Xn(r.updateTime):Xn(i);return o.isEqual(Ee.min())&&(o=Xn(i)),new Pb(o,r.transformResults||[])})(n,e)))):[]}function Qb(t,e){return{documents:[C_(t,e.path)]}}function Jb(t,e){const n={structuredQuery:{}},s=e.path;let r;e.collectionGroup!==null?(r=s,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),n.structuredQuery.from=[{collectionId:s.lastSegment()}]),n.parent=C_(t,r);const i=(function(h){if(h.length!==0)return P_(Mn.create(h,"and"))})(e.filters);i&&(n.structuredQuery.where=i);const o=(function(h){if(h.length!==0)return h.map((p=>(function(w){return{field:mi(w.field),direction:Zb(w.dir)}})(p)))})(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=Rc(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(n.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:n,parent:r}}function Xb(t){let e=Hb(t.parent);const n=t.structuredQuery,s=n.from?n.from.length:0;let r=null;if(s>0){qe(s===1,65062);const p=n.from[0];p.allDescendants?r=p.collectionId:e=e.child(p.collectionId)}let i=[];n.where&&(i=(function(g){const w=R_(g);return w instanceof Mn&&i_(w)?w.getFilters():[w]})(n.where));let o=[];n.orderBy&&(o=(function(g){return g.map((w=>(function(N){return new qo(gi(N.field),(function($){switch($){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(N.direction))})(w)))})(n.orderBy));let l=null;n.limit&&(l=(function(g){let w;return w=typeof g=="object"?g.value:g,Yl(w)?null:w})(n.limit));let u=null;n.startAt&&(u=(function(g){const w=!!g.before,P=g.values||[];return new kl(P,w)})(n.startAt));let h=null;return n.endAt&&(h=(function(g){const w=!g.before,P=g.values||[];return new kl(P,w)})(n.endAt)),gb(e,r,o,i,l,"F",u,h)}function Yb(t,e){const n=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return _e(28987,{purpose:r})}})(e.purpose);return n==null?null:{"goog-listen-tags":n}}function R_(t){return t.unaryFilter!==void 0?(function(n){switch(n.unaryFilter.op){case"IS_NAN":const s=gi(n.unaryFilter.field);return mt.create(s,"==",{doubleValue:NaN});case"IS_NULL":const r=gi(n.unaryFilter.field);return mt.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=gi(n.unaryFilter.field);return mt.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=gi(n.unaryFilter.field);return mt.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return _e(61313);default:return _e(60726)}})(t):t.fieldFilter!==void 0?(function(n){return mt.create(gi(n.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return _e(58110);default:return _e(50506)}})(n.fieldFilter.op),n.fieldFilter.value)})(t):t.compositeFilter!==void 0?(function(n){return Mn.create(n.compositeFilter.filters.map((s=>R_(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return _e(1026)}})(n.compositeFilter.op))})(t):_e(30097,{filter:t})}function Zb(t){return $b[t]}function e1(t){return qb[t]}function t1(t){return jb[t]}function mi(t){return{fieldPath:t.canonicalString()}}function gi(t){return Vt.fromServerFormat(t.fieldPath)}function P_(t){return t instanceof mt?(function(n){if(n.op==="=="){if(Lf(n.value))return{unaryFilter:{field:mi(n.field),op:"IS_NAN"}};if(Of(n.value))return{unaryFilter:{field:mi(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Lf(n.value))return{unaryFilter:{field:mi(n.field),op:"IS_NOT_NAN"}};if(Of(n.value))return{unaryFilter:{field:mi(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:mi(n.field),op:e1(n.op),value:n.value}}})(t):t instanceof Mn?(function(n){const s=n.getFilters().map((r=>P_(r)));return s.length===1?s[0]:{compositeFilter:{op:t1(n.op),filters:s}}})(t):_e(54877,{filter:t})}function n1(t){const e=[];return t.fields.forEach((n=>e.push(n.canonicalString()))),{fieldPaths:e}}function D_(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{constructor(e,n,s,r,i=Ee.min(),o=Ee.min(),l=Nt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new Bs(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Bs(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Bs(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Bs(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s1{constructor(e){this.gt=e}}function r1(t){const e=Xb({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?kc(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i1{constructor(){this.Dn=new o1}addToCollectionParentIndex(e,n){return this.Dn.add(n),W.resolve()}getCollectionParents(e,n){return W.resolve(this.Dn.getEntries(n))}addFieldIndex(e,n){return W.resolve()}deleteFieldIndex(e,n){return W.resolve()}deleteAllFieldIndexes(e){return W.resolve()}createTargetIndexes(e,n){return W.resolve()}getDocumentsMatchingTarget(e,n){return W.resolve(null)}getIndexType(e,n){return W.resolve(0)}getFieldIndexes(e,n){return W.resolve([])}getNextCollectionGroupToUpdate(e){return W.resolve(null)}getMinOffset(e,n){return W.resolve(er.min())}getMinOffsetFromCollectionGroup(e,n){return W.resolve(er.min())}updateCollectionGroup(e,n,s){return W.resolve()}updateIndexEntries(e,n){return W.resolve()}}class o1{constructor(){this.index={}}add(e){const n=e.lastSegment(),s=e.popLast(),r=this.index[n]||new vt(Xe.comparator),i=!r.has(s);return this.index[n]=r.add(s),i}has(e){const n=e.lastSegment(),s=e.popLast(),r=this.index[n];return r&&r.has(s)}getEntries(e){return(this.index[e]||new vt(Xe.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},V_=41943040;class Yt{static withCacheSize(e){return new Yt(e,Yt.DEFAULT_COLLECTION_PERCENTILE,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Yt.DEFAULT_COLLECTION_PERCENTILE=10,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Yt.DEFAULT=new Yt(V_,Yt.DEFAULT_COLLECTION_PERCENTILE,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Yt.DISABLED=new Yt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pi{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Pi(0)}static ur(){return new Pi(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yf="LruGarbageCollector",a1=1048576;function Zf([t,e],[n,s]){const r=De(t,n);return r===0?De(e,s):r}class l1{constructor(e){this.Tr=e,this.buffer=new vt(Zf),this.Ir=0}dr(){return++this.Ir}Er(e){const n=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(n);else{const s=this.buffer.last();Zf(n,s)<0&&(this.buffer=this.buffer.delete(s).add(n))}}get maxValue(){return this.buffer.last()[0]}}class u1{constructor(e,n,s){this.garbageCollector=e,this.asyncQueue=n,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){oe(Yf,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Li(n)?oe(Yf,"Ignoring IndexedDB error during garbage collection: ",n):await Oi(n)}await this.Rr(3e5)}))}}class c1{constructor(e,n){this.Vr=e,this.params=n}calculateTargetCount(e,n){return this.Vr.mr(e).next((s=>Math.floor(n/100*s)))}nthSequenceNumber(e,n){if(n===0)return W.resolve(Xl.ue);const s=new l1(n);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,n,s){return this.Vr.removeTargets(e,n,s)}removeOrphanedDocuments(e,n){return this.Vr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(oe("LruGarbageCollector","Garbage collection skipped; disabled"),W.resolve(Xf)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(oe("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Xf):this.pr(e,n)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,n){let s,r,i,o,l,u,h;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(oe("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),r=this.params.maximumSequenceNumbersToCollect):r=g,o=Date.now(),this.nthSequenceNumber(e,r)))).next((g=>(s=g,l=Date.now(),this.removeTargets(e,s,n)))).next((g=>(i=g,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(h=Date.now(),fi()<=xe.DEBUG&&oe("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-p}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${g} documents in `+(h-u)+`ms
Total Duration: ${h-p}ms`),W.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:g}))))}}function h1(t,e){return new c1(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d1{constructor(){this.changes=new jr((e=>e.toString()),((e,n)=>e.isEqual(n))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,Bt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const s=this.changes.get(n);return s!==void 0?W.resolve(s):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f1{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p1{constructor(e,n,s,r){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,n){let s=null;return this.documentOverlayCache.getOverlay(e,n).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,n)))).next((r=>(s!==null&&Ao(s.mutation,r,an.empty(),Ye.now()),r)))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next((s=>this.getLocalViewOfDocuments(e,s,Me()).next((()=>s))))}getLocalViewOfDocuments(e,n,s=Me()){const r=Dr();return this.populateOverlays(e,r,n).next((()=>this.computeViews(e,n,r,s).next((i=>{let o=oo();return i.forEach(((l,u)=>{o=o.insert(l,u.overlayedDocument)})),o}))))}getOverlayedDocuments(e,n){const s=Dr();return this.populateOverlays(e,s,n).next((()=>this.computeViews(e,n,s,Me())))}populateOverlays(e,n,s){const r=[];return s.forEach((i=>{n.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,l)=>{n.set(o,l)}))}))}computeViews(e,n,s,r){let i=Cs();const o=bo(),l=(function(){return bo()})();return n.forEach(((u,h)=>{const p=s.get(h.key);r.has(h.key)&&(p===void 0||p.mutation instanceof lr)?i=i.insert(h.key,h):p!==void 0?(o.set(h.key,p.mutation.getFieldMask()),Ao(p.mutation,h,p.mutation.getFieldMask(),Ye.now())):o.set(h.key,an.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((h,p)=>o.set(h,p))),n.forEach(((h,p)=>{var g;return l.set(h,new f1(p,(g=o.get(h))!==null&&g!==void 0?g:null))})),l)))}recalculateAndSaveOverlays(e,n){const s=bo();let r=new it(((o,l)=>o-l)),i=Me();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next((o=>{for(const l of o)l.keys().forEach((u=>{const h=n.get(u);if(h===null)return;let p=s.get(u)||an.empty();p=l.applyToLocalView(h,p),s.set(u,p);const g=(r.get(l.batchId)||Me()).add(u);r=r.insert(l.batchId,g)}))})).next((()=>{const o=[],l=r.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),h=u.key,p=u.value,g=p_();p.forEach((w=>{if(!i.has(w)){const P=w_(n.get(w),s.get(w));P!==null&&g.set(w,P),i=i.add(w)}})),o.push(this.documentOverlayCache.saveOverlays(e,h,g))}return W.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,n,s,r){return(function(o){return he.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):u_(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,s,r):this.getDocumentsMatchingCollectionQuery(e,n,s,r)}getNextDocuments(e,n,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,s.largestBatchId,r-i.size):W.resolve(Dr());let l=Lo,u=i;return o.next((h=>W.forEach(h,((p,g)=>(l<g.largestBatchId&&(l=g.largestBatchId),i.get(p)?W.resolve():this.remoteDocumentCache.getEntry(e,p).next((w=>{u=u.insert(p,w)}))))).next((()=>this.populateOverlays(e,h,i))).next((()=>this.computeViews(e,u,h,Me()))).next((p=>({batchId:l,changes:f_(p)})))))}))}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new he(n)).next((s=>{let r=oo();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,n,s,r){const i=n.collectionGroup;let o=oo();return this.indexManager.getCollectionParents(e,i).next((l=>W.forEach(l,(u=>{const h=(function(g,w){return new Fi(w,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(n,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,h,s,r).next((p=>{p.forEach(((g,w)=>{o=o.insert(g,w)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,n,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,s.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,s,i,r)))).next((o=>{i.forEach(((u,h)=>{const p=h.getKey();o.get(p)===null&&(o=o.insert(p,Bt.newInvalidDocument(p)))}));let l=oo();return o.forEach(((u,h)=>{const p=i.get(u);p!==void 0&&Ao(p.mutation,h,an.empty(),Ye.now()),nu(n,h)&&(l=l.insert(u,h))})),l}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m1{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,n){return W.resolve(this.Br.get(n))}saveBundleMetadata(e,n){return this.Br.set(n.id,(function(r){return{id:r.id,version:r.version,createTime:Xn(r.createTime)}})(n)),W.resolve()}getNamedQuery(e,n){return W.resolve(this.Lr.get(n))}saveNamedQuery(e,n){return this.Lr.set(n.name,(function(r){return{name:r.name,query:r1(r.bundledQuery),readTime:Xn(r.readTime)}})(n)),W.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g1{constructor(){this.overlays=new it(he.comparator),this.kr=new Map}getOverlay(e,n){return W.resolve(this.overlays.get(n))}getOverlays(e,n){const s=Dr();return W.forEach(n,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,n,s){return s.forEach(((r,i)=>{this.wt(e,n,i)})),W.resolve()}removeOverlaysForBatchId(e,n,s){const r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),W.resolve()}getOverlaysForCollection(e,n,s){const r=Dr(),i=n.length+1,o=new he(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,h=u.getKey();if(!n.isPrefixOf(h.path))break;h.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return W.resolve(r)}getOverlaysForCollectionGroup(e,n,s,r){let i=new it(((h,p)=>h-p));const o=this.overlays.getIterator();for(;o.hasNext();){const h=o.getNext().value;if(h.getKey().getCollectionGroup()===n&&h.largestBatchId>s){let p=i.get(h.largestBatchId);p===null&&(p=Dr(),i=i.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}const l=Dr(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((h,p)=>l.set(h,p))),!(l.size()>=r)););return W.resolve(l)}wt(e,n,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new Mb(n,s));let i=this.kr.get(n);i===void 0&&(i=Me(),this.kr.set(n,i)),this.kr.set(n,i.add(s.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _1{constructor(){this.sessionToken=Nt.EMPTY_BYTE_STRING}getSessionToken(e){return W.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,W.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rh{constructor(){this.qr=new vt(bt.Qr),this.$r=new vt(bt.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,n){const s=new bt(e,n);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,n){e.forEach((s=>this.addReference(s,n)))}removeReference(e,n){this.Wr(new bt(e,n))}Gr(e,n){e.forEach((s=>this.removeReference(s,n)))}zr(e){const n=new he(new Xe([])),s=new bt(n,e),r=new bt(n,e+1),i=[];return this.$r.forEachInRange([s,r],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const n=new he(new Xe([])),s=new bt(n,e),r=new bt(n,e+1);let i=Me();return this.$r.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const n=new bt(e,0),s=this.qr.firstAfterOrEqual(n);return s!==null&&e.isEqual(s.key)}}class bt{constructor(e,n){this.key=e,this.Hr=n}static Qr(e,n){return he.comparator(e.key,n.key)||De(e.Hr,n.Hr)}static Ur(e,n){return De(e.Hr,n.Hr)||he.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y1{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.er=1,this.Yr=new vt(bt.Qr)}checkEmpty(e){return W.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,s,r){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new xb(i,n,s,r);this.mutationQueue.push(o);for(const l of r)this.Yr=this.Yr.add(new bt(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return W.resolve(o)}lookupMutationBatch(e,n){return W.resolve(this.Zr(n))}getNextMutationBatchAfterBatchId(e,n){const s=n+1,r=this.Xr(s),i=r<0?0:r;return W.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return W.resolve(this.mutationQueue.length===0?vh:this.er-1)}getAllMutationBatches(e){return W.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const s=new bt(n,0),r=new bt(n,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(o=>{const l=this.Zr(o.Hr);i.push(l)})),W.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let s=new vt(De);return n.forEach((r=>{const i=new bt(r,0),o=new bt(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(l=>{s=s.add(l.Hr)}))})),W.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,n){const s=n.path,r=s.length+1;let i=s;he.isDocumentKey(i)||(i=i.child(""));const o=new bt(new he(i),0);let l=new vt(De);return this.Yr.forEachWhile((u=>{const h=u.key.path;return!!s.isPrefixOf(h)&&(h.length===r&&(l=l.add(u.Hr)),!0)}),o),W.resolve(this.ei(l))}ei(e){const n=[];return e.forEach((s=>{const r=this.Zr(s);r!==null&&n.push(r)})),n}removeMutationBatch(e,n){qe(this.ti(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return W.forEach(n.mutations,(r=>{const i=new bt(r.key,n.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,n){const s=new bt(n,0),r=this.Yr.firstAfterOrEqual(s);return W.resolve(n.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,W.resolve()}ti(e,n){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const n=this.Xr(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v1{constructor(e){this.ni=e,this.docs=(function(){return new it(he.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const s=n.key,r=this.docs.get(s),i=r?r.size:0,o=this.ni(n);return this.docs=this.docs.insert(s,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const s=this.docs.get(n);return W.resolve(s?s.document.mutableCopy():Bt.newInvalidDocument(n))}getEntries(e,n){let s=Cs();return n.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Bt.newInvalidDocument(r))})),W.resolve(s)}getDocumentsMatchingQuery(e,n,s,r){let i=Cs();const o=n.path,l=new he(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:h,value:{document:p}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||GT(KT(p),s)<=0||(r.has(p.key)||nu(n,p))&&(i=i.insert(p.key,p.mutableCopy()))}return W.resolve(i)}getAllFromCollectionGroup(e,n,s,r){_e(9500)}ri(e,n){return W.forEach(this.docs,(s=>n(s)))}newChangeBuffer(e){return new w1(this)}getSize(e){return W.resolve(this.size)}}class w1 extends d1{constructor(e){super(),this.Or=e}applyChanges(e){const n=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?n.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),W.waitFor(n)}getFromCache(e,n){return this.Or.getEntry(e,n)}getAllFromCache(e,n){return this.Or.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class E1{constructor(e){this.persistence=e,this.ii=new jr((n=>Ih(n)),Th),this.lastRemoteSnapshotVersion=Ee.min(),this.highestTargetId=0,this.si=0,this.oi=new Rh,this.targetCount=0,this._i=Pi.ar()}forEachTarget(e,n){return this.ii.forEach(((s,r)=>n(r))),W.resolve()}getLastRemoteSnapshotVersion(e){return W.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return W.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),W.resolve(this.highestTargetId)}setTargetsMetadata(e,n,s){return s&&(this.lastRemoteSnapshotVersion=s),n>this.si&&(this.si=n),W.resolve()}hr(e){this.ii.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this._i=new Pi(n),this.highestTargetId=n),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,n){return this.hr(n),this.targetCount+=1,W.resolve()}updateTargetData(e,n){return this.hr(n),W.resolve()}removeTargetData(e,n){return this.ii.delete(n.target),this.oi.zr(n.targetId),this.targetCount-=1,W.resolve()}removeTargets(e,n,s){let r=0;const i=[];return this.ii.forEach(((o,l)=>{l.sequenceNumber<=n&&s.get(l.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),W.waitFor(i).next((()=>r))}getTargetCount(e){return W.resolve(this.targetCount)}getTargetData(e,n){const s=this.ii.get(n)||null;return W.resolve(s)}addMatchingKeys(e,n,s){return this.oi.Kr(n,s),W.resolve()}removeMatchingKeys(e,n,s){this.oi.Gr(n,s);const r=this.persistence.referenceDelegate,i=[];return r&&n.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),W.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this.oi.zr(n),W.resolve()}getMatchingKeysForTargetId(e,n){const s=this.oi.Jr(n);return W.resolve(s)}containsKey(e,n){return W.resolve(this.oi.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N_{constructor(e,n){this.ai={},this.overlays={},this.ui=new Xl(0),this.ci=!1,this.ci=!0,this.li=new _1,this.referenceDelegate=e(this),this.hi=new E1(this),this.indexManager=new i1,this.remoteDocumentCache=(function(r){return new v1(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new s1(n),this.Ti=new m1(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new g1,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let s=this.ai[e.toKey()];return s||(s=new y1(n,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,n,s){oe("MemoryPersistence","Starting transaction:",e);const r=new I1(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,n){return W.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,n))))}}class I1 extends JT{constructor(e){super(),this.currentSequenceNumber=e}}class Ph{constructor(e){this.persistence=e,this.Ai=new Rh,this.Ri=null}static Vi(e){return new Ph(e)}get mi(){if(this.Ri)return this.Ri;throw _e(60996)}addReference(e,n,s){return this.Ai.addReference(s,n),this.mi.delete(s.toString()),W.resolve()}removeReference(e,n,s){return this.Ai.removeReference(s,n),this.mi.add(s.toString()),W.resolve()}markPotentiallyOrphaned(e,n){return this.mi.add(n.toString()),W.resolve()}removeTarget(e,n){this.Ai.zr(n.targetId).forEach((r=>this.mi.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,n.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,n)))}Ii(){this.Ri=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return W.forEach(this.mi,(s=>{const r=he.fromPath(s);return this.fi(e,r).next((i=>{i||n.removeEntry(r,Ee.min())}))})).next((()=>(this.Ri=null,n.apply(e))))}updateLimboDocument(e,n){return this.fi(e,n).next((s=>{s?this.mi.delete(n.toString()):this.mi.add(n.toString())}))}Pi(e){return 0}fi(e,n){return W.or([()=>W.resolve(this.Ai.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ei(e,n)])}}class Dl{constructor(e,n){this.persistence=e,this.gi=new jr((s=>ZT(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=h1(this,n)}static Vi(e,n){return new Dl(e,n)}Ii(){}di(e){return W.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}mr(e){const n=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>n.next((r=>s+r))))}yr(e){let n=0;return this.gr(e,(s=>{n++})).next((()=>n))}gr(e,n){return W.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?W.resolve():n(r)))))}removeTargets(e,n,s){return this.persistence.getTargetCache().removeTargets(e,n,s)}removeOrphanedDocuments(e,n){let s=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(o=>this.Sr(e,o,n).next((l=>{l||(s++,i.removeEntry(o,Ee.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,n){return this.gi.set(n,e.currentSequenceNumber),W.resolve()}removeTarget(e,n){const s=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,n,s){return this.gi.set(s,e.currentSequenceNumber),W.resolve()}removeReference(e,n,s){return this.gi.set(s,e.currentSequenceNumber),W.resolve()}updateLimboDocument(e,n){return this.gi.set(n,e.currentSequenceNumber),W.resolve()}Pi(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=nl(e.data.value)),n}Sr(e,n,s){return W.or([()=>this.persistence.Ei(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const r=this.gi.get(n);return W.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dh{constructor(e,n,s,r){this.targetId=e,this.fromCache=n,this.Is=s,this.ds=r}static Es(e,n){let s=Me(),r=Me();for(const i of n.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new Dh(e,n.fromCache,s,r)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T1{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b1{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return _E()?8:XT(Ht())>0?6:4})()}initialize(e,n){this.gs=e,this.indexManager=n,this.As=!0}getDocumentsMatchingQuery(e,n,s,r){const i={result:null};return this.ps(e,n).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,n,r,s).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new T1;return this.ws(e,n,o).next((l=>{if(i.result=l,this.Rs)return this.Ss(e,n,o,l.size)}))})).next((()=>i.result))}Ss(e,n,s,r){return s.documentReadCount<this.Vs?(fi()<=xe.DEBUG&&oe("QueryEngine","SDK will not create cache indexes for query:",pi(n),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),W.resolve()):(fi()<=xe.DEBUG&&oe("QueryEngine","Query:",pi(n),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(fi()<=xe.DEBUG&&oe("QueryEngine","The SDK decides to create cache indexes for query:",pi(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Jn(n))):W.resolve())}ps(e,n){if(qf(n))return W.resolve(null);let s=Jn(n);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(n.limit!==null&&r===1&&(n=kc(n,null,"F"),s=Jn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=Me(...i);return this.gs.getDocuments(e,o).next((l=>this.indexManager.getMinOffset(e,s).next((u=>{const h=this.bs(n,l);return this.Ds(n,h,o,u.readTime)?this.ps(e,kc(n,null,"F")):this.vs(e,h,n,u)}))))})))))}ys(e,n,s,r){return qf(n)||r.isEqual(Ee.min())?W.resolve(null):this.gs.getDocuments(e,s).next((i=>{const o=this.bs(n,i);return this.Ds(n,o,s,r)?W.resolve(null):(fi()<=xe.DEBUG&&oe("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),pi(n)),this.vs(e,o,n,WT(r,Lo)).next((l=>l)))}))}bs(e,n){let s=new vt(h_(e));return n.forEach(((r,i)=>{nu(e,i)&&(s=s.add(i))})),s}Ds(e,n,s,r){if(e.limit===null)return!1;if(s.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,n,s){return fi()<=xe.DEBUG&&oe("QueryEngine","Using full collection scan to execute query:",pi(n)),this.gs.getDocumentsMatchingQuery(e,n,er.min(),s)}vs(e,n,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(n.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vh="LocalStore",A1=3e8;class S1{constructor(e,n,s,r){this.persistence=e,this.Cs=n,this.serializer=r,this.Fs=new it(De),this.Ms=new jr((i=>Ih(i)),Th),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new p1(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(n=>e.collect(n,this.Fs)))}}function C1(t,e,n,s){return new S1(t,e,n,s)}async function x_(t,e){const n=Te(t);return await n.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return n.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,n.Ns(e),n.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],l=[];let u=Me();for(const h of r){o.push(h.batchId);for(const p of h.mutations)u=u.add(p.key)}for(const h of i){l.push(h.batchId);for(const p of h.mutations)u=u.add(p.key)}return n.localDocuments.getDocuments(s,u).next((h=>({Bs:h,removedBatchIds:o,addedBatchIds:l})))}))}))}function k1(t,e){const n=Te(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=n.Os.newChangeBuffer({trackRemovals:!0});return(function(l,u,h,p){const g=h.batch,w=g.keys();let P=W.resolve();return w.forEach((N=>{P=P.next((()=>p.getEntry(u,N))).next((F=>{const $=h.docVersions.get(N);qe($!==null,48541),F.version.compareTo($)<0&&(g.applyToRemoteDocument(F,h),F.isValidDocument()&&(F.setReadTime(h.commitVersion),p.addEntry(F)))}))})),P.next((()=>l.mutationQueue.removeMutationBatch(u,g)))})(n,s,e,i).next((()=>i.apply(s))).next((()=>n.mutationQueue.performConsistencyCheck(s))).next((()=>n.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let u=Me();for(let h=0;h<l.mutationResults.length;++h)l.mutationResults[h].transformResults.length>0&&(u=u.add(l.batch.mutations[h].key));return u})(e)))).next((()=>n.localDocuments.getDocuments(s,r)))}))}function M_(t){const e=Te(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(n=>e.hi.getLastRemoteSnapshotVersion(n)))}function R1(t,e){const n=Te(t),s=e.snapshotVersion;let r=n.Fs;return n.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=n.Os.newChangeBuffer({trackRemovals:!0});r=n.Fs;const l=[];e.targetChanges.forEach(((p,g)=>{const w=r.get(g);if(!w)return;l.push(n.hi.removeMatchingKeys(i,p.removedDocuments,g).next((()=>n.hi.addMatchingKeys(i,p.addedDocuments,g))));let P=w.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?P=P.withResumeToken(Nt.EMPTY_BYTE_STRING,Ee.min()).withLastLimboFreeSnapshotVersion(Ee.min()):p.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(p.resumeToken,s)),r=r.insert(g,P),(function(F,$,ne){return F.resumeToken.approximateByteSize()===0||$.snapshotVersion.toMicroseconds()-F.snapshotVersion.toMicroseconds()>=A1?!0:ne.addedDocuments.size+ne.modifiedDocuments.size+ne.removedDocuments.size>0})(w,P,p)&&l.push(n.hi.updateTargetData(i,P))}));let u=Cs(),h=Me();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(i,p))})),l.push(P1(i,o,e.documentUpdates).next((p=>{u=p.Ls,h=p.ks}))),!s.isEqual(Ee.min())){const p=n.hi.getLastRemoteSnapshotVersion(i).next((g=>n.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));l.push(p)}return W.waitFor(l).next((()=>o.apply(i))).next((()=>n.localDocuments.getLocalViewOfDocuments(i,u,h))).next((()=>u))})).then((i=>(n.Fs=r,i)))}function P1(t,e,n){let s=Me(),r=Me();return n.forEach((i=>s=s.add(i))),e.getEntries(t,s).next((i=>{let o=Cs();return n.forEach(((l,u)=>{const h=i.get(l);u.isFoundDocument()!==h.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(Ee.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):oe(Vh,"Ignoring outdated watch update for ",l,". Current version:",h.version," Watch version:",u.version)})),{Ls:o,ks:r}}))}function D1(t,e){const n=Te(t);return n.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=vh),n.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function V1(t,e){const n=Te(t);return n.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return n.hi.getTargetData(s,e).next((i=>i?(r=i,W.resolve(r)):n.hi.allocateTargetId(s).next((o=>(r=new Bs(e,o,"TargetPurposeListen",s.currentSequenceNumber),n.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=n.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(n.Fs=n.Fs.insert(s.targetId,s),n.Ms.set(e,s.targetId)),s}))}async function Nc(t,e,n){const s=Te(t),r=s.Fs.get(e),i=n?"readwrite":"readwrite-primary";try{n||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!Li(o))throw o;oe(Vh,`Failed to update sequence numbers for target ${e}: ${o}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function ep(t,e,n){const s=Te(t);let r=Ee.min(),i=Me();return s.persistence.runTransaction("Execute query","readwrite",(o=>(function(u,h,p){const g=Te(u),w=g.Ms.get(p);return w!==void 0?W.resolve(g.Fs.get(w)):g.hi.getTargetData(h,p)})(s,o,Jn(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(o,l.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(o,e,n?r:Ee.min(),n?i:Me()))).next((l=>(N1(s,yb(e),l),{documents:l,qs:i})))))}function N1(t,e,n){let s=t.xs.get(e)||Ee.min();n.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),t.xs.set(e,s)}class tp{constructor(){this.activeTargetIds=bb()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class x1{constructor(){this.Fo=new tp,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,s){}addLocalQueryTarget(e,n=!0){return n&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,n,s){this.Mo[e]=n}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new tp,Promise.resolve()}handleUserChange(e,n,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M1{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const np="ConnectivityMonitor";class sp{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){oe(np,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){oe(np,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let za=null;function xc(){return za===null?za=(function(){return 268435456+Math.round(2147483648*Math.random())})():za++,"0x"+za.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wu="RestConnection",O1={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class L1{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=n+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===Sl?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,n,s,r,i){const o=xc(),l=this.Go(e,n.toUriEncodedString());oe(Wu,`Sending RPC '${e}' ${o}:`,l,s);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);const{host:h}=new URL(l),p=Vi(h);return this.jo(e,l,u,s,p).then((g=>(oe(Wu,`Received RPC '${e}' ${o}: `,g),g)),(g=>{throw Zs(Wu,`RPC '${e}' ${o} failed with error: `,g,"url: ",l,"request:",s),g}))}Jo(e,n,s,r,i,o){return this.Wo(e,n,s,r,i)}zo(e,n,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Mi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,n){const s=O1[e];return`${this.$o}/v1/${n}:${s}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F1{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ut="WebChannelConnection";class U1 extends L1{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,n,s,r,i){const o=xc();return new Promise(((l,u)=>{const h=new Lg;h.setWithCredentials(!0),h.listenOnce(Fg.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case tl.NO_ERROR:const g=h.getResponseJson();oe(Ut,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(g)),l(g);break;case tl.TIMEOUT:oe(Ut,`RPC '${e}' ${o} timed out`),u(new ie(j.DEADLINE_EXCEEDED,"Request time out"));break;case tl.HTTP_ERROR:const w=h.getStatus();if(oe(Ut,`RPC '${e}' ${o} failed with status:`,w,"response text:",h.getResponseText()),w>0){let P=h.getResponseJson();Array.isArray(P)&&(P=P[0]);const N=P==null?void 0:P.error;if(N&&N.status&&N.message){const F=(function(ne){const Q=ne.toLowerCase().replace(/_/g,"-");return Object.values(j).indexOf(Q)>=0?Q:j.UNKNOWN})(N.status);u(new ie(F,N.message))}else u(new ie(j.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new ie(j.UNAVAILABLE,"Connection failed."));break;default:_e(9055,{c_:e,streamId:o,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{oe(Ut,`RPC '${e}' ${o} completed.`)}}));const p=JSON.stringify(r);oe(Ut,`RPC '${e}' ${o} sending request:`,r),h.send(n,"POST",p,s,15)}))}P_(e,n,s){const r=xc(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=qg(),l=$g(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,n,s),u.encodeInitMessageHeaders=!0;const p=i.join("");oe(Ut,`Creating RPC '${e}' stream ${r}: ${p}`,u);const g=o.createWebChannel(p,u);this.T_(g);let w=!1,P=!1;const N=new F1({Ho:$=>{P?oe(Ut,`Not sending because RPC '${e}' stream ${r} is closed:`,$):(w||(oe(Ut,`Opening RPC '${e}' stream ${r} transport.`),g.open(),w=!0),oe(Ut,`RPC '${e}' stream ${r} sending:`,$),g.send($))},Yo:()=>g.close()}),F=($,ne,Q)=>{$.listen(ne,(se=>{try{Q(se)}catch(Z){setTimeout((()=>{throw Z}),0)}}))};return F(g,io.EventType.OPEN,(()=>{P||(oe(Ut,`RPC '${e}' stream ${r} transport opened.`),N.s_())})),F(g,io.EventType.CLOSE,(()=>{P||(P=!0,oe(Ut,`RPC '${e}' stream ${r} transport closed`),N.__(),this.I_(g))})),F(g,io.EventType.ERROR,($=>{P||(P=!0,Zs(Ut,`RPC '${e}' stream ${r} transport errored. Name:`,$.name,"Message:",$.message),N.__(new ie(j.UNAVAILABLE,"The operation could not be completed")))})),F(g,io.EventType.MESSAGE,($=>{var ne;if(!P){const Q=$.data[0];qe(!!Q,16349);const se=Q,Z=(se==null?void 0:se.error)||((ne=se[0])===null||ne===void 0?void 0:ne.error);if(Z){oe(Ut,`RPC '${e}' stream ${r} received error:`,Z);const Ie=Z.status;let Ne=(function(T){const R=pt[T];if(R!==void 0)return I_(R)})(Ie),k=Z.message;Ne===void 0&&(Ne=j.INTERNAL,k="Unknown error status: "+Ie+" with message "+Z.message),P=!0,N.__(new ie(Ne,k)),g.close()}else oe(Ut,`RPC '${e}' stream ${r} received:`,Q),N.a_(Q)}})),F(l,Ug.STAT_EVENT,($=>{$.stat===Ec.PROXY?oe(Ut,`RPC '${e}' stream ${r} detected buffering proxy`):$.stat===Ec.NOPROXY&&oe(Ut,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{N.o_()}),0),N}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((n=>n===e))}}function Ku(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ou(t){return new Bb(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O_{constructor(e,n,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=n,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const n=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,n-s);r>0&&oe("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${n} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rp="PersistentStream";class L_{constructor(e,n,s,r,i,o,l,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new O_(e,n)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():n&&n.code===j.RESOURCE_EXHAUSTED?(Ss(n.toString()),Ss("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):n&&n.code===j.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(n)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),n=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===n&&this.W_(s,r)}),(s=>{e((()=>{const r=new ie(j.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,n){const s=this.K_(this.b_);this.stream=this.z_(e,n),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return oe(rp,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return n=>{this.Fi.enqueueAndForget((()=>this.b_===e?n():(oe(rp,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class $1 extends L_{constructor(e,n,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,s,r,o),this.serializer=i}z_(e,n){return this.connection.P_("Listen",e,n)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const n=Wb(this.serializer,e),s=(function(i){if(!("targetChange"in i))return Ee.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?Ee.min():o.readTime?Xn(o.readTime):Ee.min()})(e);return this.listener.J_(n,s)}H_(e){const n={};n.database=Vc(this.serializer),n.addTarget=(function(i,o){let l;const u=o.target;if(l=Sc(u)?{documents:Qb(i,u)}:{query:Jb(i,u).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=A_(i,o.resumeToken);const h=Rc(i,o.expectedCount);h!==null&&(l.expectedCount=h)}else if(o.snapshotVersion.compareTo(Ee.min())>0){l.readTime=Pl(i,o.snapshotVersion.toTimestamp());const h=Rc(i,o.expectedCount);h!==null&&(l.expectedCount=h)}return l})(this.serializer,e);const s=Yb(this.serializer,e);s&&(n.labels=s),this.k_(n)}Y_(e){const n={};n.database=Vc(this.serializer),n.removeTarget=e,this.k_(n)}}class q1 extends L_{constructor(e,n,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,s,r,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,n){return this.connection.P_("Write",e,n)}j_(e){return qe(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,qe(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){qe(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const n=Gb(e.writeResults,e.commitTime),s=Xn(e.commitTime);return this.listener.ta(s,n)}na(){const e={};e.database=Vc(this.serializer),this.k_(e)}X_(e){const n={streamToken:this.lastStreamToken,writes:e.map((s=>Kb(this.serializer,s)))};this.k_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j1{}class B1 extends j1{constructor(e,n,s,r){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new ie(j.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,n,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,Pc(n,s),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new ie(j.UNKNOWN,i.toString())}))}Jo(e,n,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Jo(e,Pc(n,s),r,o,l,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new ie(j.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class z1{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Ss(n),this._a=!1):oe("OnlineStateTracker",n)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $r="RemoteStore";class H1{constructor(e,n,s,r,i){this.localStore=e,this.datastore=n,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{s.enqueueAndForget((async()=>{Br(this)&&(oe($r,"Restarting streams for network reachability change."),await(async function(u){const h=Te(u);h.Ia.add(4),await sa(h),h.Aa.set("Unknown"),h.Ia.delete(4),await au(h)})(this))}))})),this.Aa=new z1(s,r)}}async function au(t){if(Br(t))for(const e of t.da)await e(!0)}async function sa(t){for(const e of t.da)await e(!1)}function F_(t,e){const n=Te(t);n.Ta.has(e.targetId)||(n.Ta.set(e.targetId,e),Oh(n)?Mh(n):Ui(n).x_()&&xh(n,e))}function Nh(t,e){const n=Te(t),s=Ui(n);n.Ta.delete(e),s.x_()&&U_(n,e),n.Ta.size===0&&(s.x_()?s.B_():Br(n)&&n.Aa.set("Unknown"))}function xh(t,e){if(t.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Ee.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Ui(t).H_(e)}function U_(t,e){t.Ra.$e(e),Ui(t).Y_(e)}function Mh(t){t.Ra=new Ub({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>t.Ta.get(e)||null,lt:()=>t.datastore.serializer.databaseId}),Ui(t).start(),t.Aa.aa()}function Oh(t){return Br(t)&&!Ui(t).M_()&&t.Ta.size>0}function Br(t){return Te(t).Ia.size===0}function $_(t){t.Ra=void 0}async function W1(t){t.Aa.set("Online")}async function K1(t){t.Ta.forEach(((e,n)=>{xh(t,e)}))}async function G1(t,e){$_(t),Oh(t)?(t.Aa.la(e),Mh(t)):t.Aa.set("Unknown")}async function Q1(t,e,n){if(t.Aa.set("Online"),e instanceof b_&&e.state===2&&e.cause)try{await(async function(r,i){const o=i.cause;for(const l of i.targetIds)r.Ta.has(l)&&(await r.remoteSyncer.rejectListen(l,o),r.Ta.delete(l),r.Ra.removeTarget(l))})(t,e)}catch(s){oe($r,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Vl(t,s)}else if(e instanceof il?t.Ra.Ye(e):e instanceof T_?t.Ra.it(e):t.Ra.et(e),!n.isEqual(Ee.min()))try{const s=await M_(t.localStore);n.compareTo(s)>=0&&await(function(i,o){const l=i.Ra.Pt(o);return l.targetChanges.forEach(((u,h)=>{if(u.resumeToken.approximateByteSize()>0){const p=i.Ta.get(h);p&&i.Ta.set(h,p.withResumeToken(u.resumeToken,o))}})),l.targetMismatches.forEach(((u,h)=>{const p=i.Ta.get(u);if(!p)return;i.Ta.set(u,p.withResumeToken(Nt.EMPTY_BYTE_STRING,p.snapshotVersion)),U_(i,u);const g=new Bs(p.target,u,h,p.sequenceNumber);xh(i,g)})),i.remoteSyncer.applyRemoteEvent(l)})(t,n)}catch(s){oe($r,"Failed to raise snapshot:",s),await Vl(t,s)}}async function Vl(t,e,n){if(!Li(e))throw e;t.Ia.add(1),await sa(t),t.Aa.set("Offline"),n||(n=()=>M_(t.localStore)),t.asyncQueue.enqueueRetryable((async()=>{oe($r,"Retrying IndexedDB access"),await n(),t.Ia.delete(1),await au(t)}))}function q_(t,e){return e().catch((n=>Vl(t,n,e)))}async function lu(t){const e=Te(t),n=rr(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:vh;for(;J1(e);)try{const r=await D1(e.localStore,s);if(r===null){e.Pa.length===0&&n.B_();break}s=r.batchId,X1(e,r)}catch(r){await Vl(e,r)}j_(e)&&B_(e)}function J1(t){return Br(t)&&t.Pa.length<10}function X1(t,e){t.Pa.push(e);const n=rr(t);n.x_()&&n.Z_&&n.X_(e.mutations)}function j_(t){return Br(t)&&!rr(t).M_()&&t.Pa.length>0}function B_(t){rr(t).start()}async function Y1(t){rr(t).na()}async function Z1(t){const e=rr(t);for(const n of t.Pa)e.X_(n.mutations)}async function eA(t,e,n){const s=t.Pa.shift(),r=Sh.from(s,e,n);await q_(t,(()=>t.remoteSyncer.applySuccessfulWrite(r))),await lu(t)}async function tA(t,e){e&&rr(t).Z_&&await(async function(s,r){if((function(o){return Lb(o)&&o!==j.ABORTED})(r.code)){const i=s.Pa.shift();rr(s).N_(),await q_(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await lu(s)}})(t,e),j_(t)&&B_(t)}async function ip(t,e){const n=Te(t);n.asyncQueue.verifyOperationInProgress(),oe($r,"RemoteStore received new credentials");const s=Br(n);n.Ia.add(3),await sa(n),s&&n.Aa.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ia.delete(3),await au(n)}async function nA(t,e){const n=Te(t);e?(n.Ia.delete(2),await au(n)):e||(n.Ia.add(2),await sa(n),n.Aa.set("Unknown"))}function Ui(t){return t.Va||(t.Va=(function(n,s,r){const i=Te(n);return i.ia(),new $1(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Zo:W1.bind(null,t),e_:K1.bind(null,t),n_:G1.bind(null,t),J_:Q1.bind(null,t)}),t.da.push((async e=>{e?(t.Va.N_(),Oh(t)?Mh(t):t.Aa.set("Unknown")):(await t.Va.stop(),$_(t))}))),t.Va}function rr(t){return t.ma||(t.ma=(function(n,s,r){const i=Te(n);return i.ia(),new q1(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Zo:()=>Promise.resolve(),e_:Y1.bind(null,t),n_:tA.bind(null,t),ea:Z1.bind(null,t),ta:eA.bind(null,t)}),t.da.push((async e=>{e?(t.ma.N_(),await lu(t)):(await t.ma.stop(),t.Pa.length>0&&(oe($r,`Stopping write stream with ${t.Pa.length} pending writes`),t.Pa=[]))}))),t.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lh{constructor(e,n,s,r,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new Js,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,n,s,r,i){const o=Date.now()+s,l=new Lh(e,n,o,r,i);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new ie(j.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Fh(t,e){if(Ss("AsyncQueue",`${e}: ${t}`),Li(t))return new ie(j.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei{static emptySet(e){return new Ei(e.comparator)}constructor(e){this.comparator=e?(n,s)=>e(n,s)||he.comparator(n.key,s.key):(n,s)=>he.comparator(n.key,s.key),this.keyedMap=oo(),this.sortedSet=new it(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((n,s)=>(e(n),!1)))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Ei)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;n.hasNext();){const r=n.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((n=>{e.push(n.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const s=new Ei;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=n,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class op{constructor(){this.fa=new it(he.comparator)}track(e){const n=e.doc.key,s=this.fa.get(n);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(n,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(n,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(n,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(n,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(n):e.type===1&&s.type===2?this.fa=this.fa.insert(n,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(n,{type:2,doc:e.doc}):_e(63341,{At:e,ga:s}):this.fa=this.fa.insert(n,e)}pa(){const e=[];return this.fa.inorderTraversal(((n,s)=>{e.push(s)})),e}}class Di{constructor(e,n,s,r,i,o,l,u,h){this.query=e,this.docs=n,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,n,s,r,i){const o=[];return n.forEach((l=>{o.push({type:0,doc:l})})),new Di(e,n,Ei.emptySet(n),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&tu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,s=e.docChanges;if(n.length!==s.length)return!1;for(let r=0;r<n.length;r++)if(n[r].type!==s[r].type||!n[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sA{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class rA{constructor(){this.queries=ap(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(n,s){const r=Te(n),i=r.queries;r.queries=ap(),i.forEach(((o,l)=>{for(const u of l.wa)u.onError(s)}))})(this,new ie(j.ABORTED,"Firestore shutting down"))}}function ap(){return new jr((t=>c_(t)),tu)}async function z_(t,e){const n=Te(t);let s=3;const r=e.query;let i=n.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new sA,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await n.onListen(r,!0);break;case 1:i.ya=await n.onListen(r,!1);break;case 2:await n.onFirstRemoteStoreListen(r)}}catch(o){const l=Fh(o,`Initialization of query '${pi(e.query)}' failed`);return void e.onError(l)}n.queries.set(r,i),i.wa.push(e),e.va(n.onlineState),i.ya&&e.Ca(i.ya)&&Uh(n)}async function H_(t,e){const n=Te(t),s=e.query;let r=3;const i=n.queries.get(s);if(i){const o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return n.queries.delete(s),n.onUnlisten(s,!0);case 1:return n.queries.delete(s),n.onUnlisten(s,!1);case 2:return n.onLastRemoteStoreUnlisten(s);default:return}}function iA(t,e){const n=Te(t);let s=!1;for(const r of e){const i=r.query,o=n.queries.get(i);if(o){for(const l of o.wa)l.Ca(r)&&(s=!0);o.ya=r}}s&&Uh(n)}function oA(t,e,n){const s=Te(t),r=s.queries.get(e);if(r)for(const i of r.wa)i.onError(n);s.queries.delete(e)}function Uh(t){t.Da.forEach((e=>{e.next()}))}var Mc,lp;(lp=Mc||(Mc={})).Fa="default",lp.Cache="cache";class W_{constructor(e,n,s){this.query=e,this.Ma=n,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new Di(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),n=!0):this.Ba(e,this.onlineState)&&(this.La(e),n=!0),this.Oa=e,n}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let n=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),n=!0),n}Ba(e,n){if(!e.fromCache||!this.ba())return!0;const s=n!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const n=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}La(e){e=Di.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Mc.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K_{constructor(e){this.key=e}}class G_{constructor(e){this.key=e}}class aA{constructor(e,n){this.query=e,this.Ha=n,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Me(),this.mutatedKeys=Me(),this.Xa=h_(e),this.eu=new Ei(this.Xa)}get tu(){return this.Ha}nu(e,n){const s=n?n.ru:new op,r=n?n.eu:this.eu;let i=n?n.mutatedKeys:this.mutatedKeys,o=r,l=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,h=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((p,g)=>{const w=r.get(p),P=nu(this.query,g)?g:null,N=!!w&&this.mutatedKeys.has(w.key),F=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations);let $=!1;w&&P?w.data.isEqual(P.data)?N!==F&&(s.track({type:3,doc:P}),$=!0):this.iu(w,P)||(s.track({type:2,doc:P}),$=!0,(u&&this.Xa(P,u)>0||h&&this.Xa(P,h)<0)&&(l=!0)):!w&&P?(s.track({type:0,doc:P}),$=!0):w&&!P&&(s.track({type:1,doc:w}),$=!0,(u||h)&&(l=!0)),$&&(P?(o=o.add(P),i=F?i.add(p):i.delete(p)):(o=o.delete(p),i=i.delete(p)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),i=i.delete(p.key),s.track({type:1,doc:p})}return{eu:o,ru:s,Ds:l,mutatedKeys:i}}iu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,s,r){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort(((p,g)=>(function(P,N){const F=$=>{switch($){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return _e(20277,{At:$})}};return F(P)-F(N)})(p.type,g.type)||this.Xa(p.doc,g.doc))),this.su(s),r=r!=null&&r;const l=n&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,h=u!==this.Ya;return this.Ya=u,o.length!==0||h?{snapshot:new Di(this.query,e.eu,i,o,e.mutatedKeys,u===0,h,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new op,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((n=>this.Ha=this.Ha.add(n))),e.modifiedDocuments.forEach((n=>{})),e.removedDocuments.forEach((n=>this.Ha=this.Ha.delete(n))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Me(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const n=[];return e.forEach((s=>{this.Za.has(s)||n.push(new G_(s))})),this.Za.forEach((s=>{e.has(s)||n.push(new K_(s))})),n}uu(e){this.Ha=e.qs,this.Za=Me();const n=this.nu(e.documents);return this.applyChanges(n,!0)}cu(){return Di.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const $h="SyncEngine";class lA{constructor(e,n,s){this.query=e,this.targetId=n,this.view=s}}class uA{constructor(e){this.key=e,this.lu=!1}}class cA{constructor(e,n,s,r,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new jr((l=>c_(l)),tu),this.Tu=new Map,this.Iu=new Set,this.du=new it(he.comparator),this.Eu=new Map,this.Au=new Rh,this.Ru={},this.Vu=new Map,this.mu=Pi.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function hA(t,e,n=!0){const s=ey(t);let r;const i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await Q_(s,e,n,!0),r}async function dA(t,e){const n=ey(t);await Q_(n,e,!0,!1)}async function Q_(t,e,n,s){const r=await V1(t.localStore,Jn(e)),i=r.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let l;return s&&(l=await fA(t,e,i,o==="current",r.resumeToken)),t.isPrimaryClient&&n&&F_(t.remoteStore,r),l}async function fA(t,e,n,s,r){t.gu=(g,w,P)=>(async function(F,$,ne,Q){let se=$.view.nu(ne);se.Ds&&(se=await ep(F.localStore,$.query,!1).then((({documents:k})=>$.view.nu(k,se))));const Z=Q&&Q.targetChanges.get($.targetId),Ie=Q&&Q.targetMismatches.get($.targetId)!=null,Ne=$.view.applyChanges(se,F.isPrimaryClient,Z,Ie);return cp(F,$.targetId,Ne._u),Ne.snapshot})(t,g,w,P);const i=await ep(t.localStore,e,!0),o=new aA(e,i.qs),l=o.nu(i.documents),u=na.createSynthesizedTargetChangeForCurrentChange(n,s&&t.onlineState!=="Offline",r),h=o.applyChanges(l,t.isPrimaryClient,u);cp(t,n,h._u);const p=new lA(e,n,o);return t.Pu.set(e,p),t.Tu.has(n)?t.Tu.get(n).push(e):t.Tu.set(n,[e]),h.snapshot}async function pA(t,e,n){const s=Te(t),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((o=>!tu(o,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await Nc(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),n&&Nh(s.remoteStore,r.targetId),Oc(s,r.targetId)})).catch(Oi)):(Oc(s,r.targetId),await Nc(s.localStore,r.targetId,!0))}async function mA(t,e){const n=Te(t),s=n.Pu.get(e),r=n.Tu.get(s.targetId);n.isPrimaryClient&&r.length===1&&(n.sharedClientState.removeLocalQueryTarget(s.targetId),Nh(n.remoteStore,s.targetId))}async function gA(t,e,n){const s=TA(t);try{const r=await(function(o,l){const u=Te(o),h=Ye.now(),p=l.reduce(((P,N)=>P.add(N.key)),Me());let g,w;return u.persistence.runTransaction("Locally write mutations","readwrite",(P=>{let N=Cs(),F=Me();return u.Os.getEntries(P,p).next(($=>{N=$,N.forEach(((ne,Q)=>{Q.isValidDocument()||(F=F.add(ne))}))})).next((()=>u.localDocuments.getOverlayedDocuments(P,N))).next(($=>{g=$;const ne=[];for(const Q of l){const se=Vb(Q,g.get(Q.key).overlayedDocument);se!=null&&ne.push(new lr(Q.key,se,n_(se.value.mapValue),Vn.exists(!0)))}return u.mutationQueue.addMutationBatch(P,h,ne,l)})).next(($=>{w=$;const ne=$.applyToLocalDocumentSet(g,F);return u.documentOverlayCache.saveOverlays(P,$.batchId,ne)}))})).then((()=>({batchId:w.batchId,changes:f_(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let h=o.Ru[o.currentUser.toKey()];h||(h=new it(De)),h=h.insert(l,u),o.Ru[o.currentUser.toKey()]=h})(s,r.batchId,n),await ra(s,r.changes),await lu(s.remoteStore)}catch(r){const i=Fh(r,"Failed to persist write");n.reject(i)}}async function J_(t,e){const n=Te(t);try{const s=await R1(n.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=n.Eu.get(i);o&&(qe(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.lu=!0:r.modifiedDocuments.size>0?qe(o.lu,14607):r.removedDocuments.size>0&&(qe(o.lu,42227),o.lu=!1))})),await ra(n,s,e)}catch(s){await Oi(s)}}function up(t,e,n){const s=Te(t);if(s.isPrimaryClient&&n===0||!s.isPrimaryClient&&n===1){const r=[];s.Pu.forEach(((i,o)=>{const l=o.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(o,l){const u=Te(o);u.onlineState=l;let h=!1;u.queries.forEach(((p,g)=>{for(const w of g.wa)w.va(l)&&(h=!0)})),h&&Uh(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function _A(t,e,n){const s=Te(t);s.sharedClientState.updateQueryState(e,"rejected",n);const r=s.Eu.get(e),i=r&&r.key;if(i){let o=new it(he.comparator);o=o.insert(i,Bt.newNoDocument(i,Ee.min()));const l=Me().add(i),u=new iu(Ee.min(),new Map,new it(De),o,l);await J_(s,u),s.du=s.du.remove(i),s.Eu.delete(e),qh(s)}else await Nc(s.localStore,e,!1).then((()=>Oc(s,e,n))).catch(Oi)}async function yA(t,e){const n=Te(t),s=e.batch.batchId;try{const r=await k1(n.localStore,e);Y_(n,s,null),X_(n,s),n.sharedClientState.updateMutationState(s,"acknowledged"),await ra(n,r)}catch(r){await Oi(r)}}async function vA(t,e,n){const s=Te(t);try{const r=await(function(o,l){const u=Te(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let p;return u.mutationQueue.lookupMutationBatch(h,l).next((g=>(qe(g!==null,37113),p=g.keys(),u.mutationQueue.removeMutationBatch(h,g)))).next((()=>u.mutationQueue.performConsistencyCheck(h))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(h,p,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,p))).next((()=>u.localDocuments.getDocuments(h,p)))}))})(s.localStore,e);Y_(s,e,n),X_(s,e),s.sharedClientState.updateMutationState(e,"rejected",n),await ra(s,r)}catch(r){await Oi(r)}}function X_(t,e){(t.Vu.get(e)||[]).forEach((n=>{n.resolve()})),t.Vu.delete(e)}function Y_(t,e,n){const s=Te(t);let r=s.Ru[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(n?i.reject(n):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function Oc(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const s of t.Tu.get(e))t.Pu.delete(s),n&&t.hu.pu(s,n);t.Tu.delete(e),t.isPrimaryClient&&t.Au.zr(e).forEach((s=>{t.Au.containsKey(s)||Z_(t,s)}))}function Z_(t,e){t.Iu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(Nh(t.remoteStore,n),t.du=t.du.remove(e),t.Eu.delete(n),qh(t))}function cp(t,e,n){for(const s of n)s instanceof K_?(t.Au.addReference(s.key,e),wA(t,s)):s instanceof G_?(oe($h,"Document no longer in limbo: "+s.key),t.Au.removeReference(s.key,e),t.Au.containsKey(s.key)||Z_(t,s.key)):_e(19791,{yu:s})}function wA(t,e){const n=e.key,s=n.path.canonicalString();t.du.get(n)||t.Iu.has(s)||(oe($h,"New document in limbo: "+n),t.Iu.add(s),qh(t))}function qh(t){for(;t.Iu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Iu.values().next().value;t.Iu.delete(e);const n=new he(Xe.fromString(e)),s=t.mu.next();t.Eu.set(s,new uA(n)),t.du=t.du.insert(n,s),F_(t.remoteStore,new Bs(Jn(eu(n.path)),s,"TargetPurposeLimboResolution",Xl.ue))}}async function ra(t,e,n){const s=Te(t),r=[],i=[],o=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,u)=>{o.push(s.gu(u,e,n).then((h=>{var p;if((h||n)&&s.isPrimaryClient){const g=h?!h.fromCache:(p=n==null?void 0:n.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(h){r.push(h);const g=Dh.Es(u.targetId,h);i.push(g)}})))})),await Promise.all(o),s.hu.J_(r),await(async function(u,h){const p=Te(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>W.forEach(h,(w=>W.forEach(w.Is,(P=>p.persistence.referenceDelegate.addReference(g,w.targetId,P))).next((()=>W.forEach(w.ds,(P=>p.persistence.referenceDelegate.removeReference(g,w.targetId,P)))))))))}catch(g){if(!Li(g))throw g;oe(Vh,"Failed to update sequence numbers: "+g)}for(const g of h){const w=g.targetId;if(!g.fromCache){const P=p.Fs.get(w),N=P.snapshotVersion,F=P.withLastLimboFreeSnapshotVersion(N);p.Fs=p.Fs.insert(w,F)}}})(s.localStore,i))}async function EA(t,e){const n=Te(t);if(!n.currentUser.isEqual(e)){oe($h,"User change. New user:",e.toKey());const s=await x_(n.localStore,e);n.currentUser=e,(function(i,o){i.Vu.forEach((l=>{l.forEach((u=>{u.reject(new ie(j.CANCELLED,o))}))})),i.Vu.clear()})(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await ra(n,s.Bs)}}function IA(t,e){const n=Te(t),s=n.Eu.get(e);if(s&&s.lu)return Me().add(s.key);{let r=Me();const i=n.Tu.get(e);if(!i)return r;for(const o of i){const l=n.Pu.get(o);r=r.unionWith(l.view.tu)}return r}}function ey(t){const e=Te(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=J_.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=IA.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=_A.bind(null,e),e.hu.J_=iA.bind(null,e.eventManager),e.hu.pu=oA.bind(null,e.eventManager),e}function TA(t){const e=Te(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=yA.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=vA.bind(null,e),e}class Nl{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ou(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,n){return null}Fu(e,n){return null}vu(e){return C1(this.persistence,new b1,e.initialUser,this.serializer)}Du(e){return new N_(Ph.Vi,this.serializer)}bu(e){return new x1}async terminate(){var e,n;(e=this.gcScheduler)===null||e===void 0||e.stop(),(n=this.indexBackfillerScheduler)===null||n===void 0||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Nl.provider={build:()=>new Nl};class bA extends Nl{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,n){qe(this.persistence.referenceDelegate instanceof Dl,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new u1(s,e.asyncQueue,n)}Du(e){const n=this.cacheSizeBytes!==void 0?Yt.withCacheSize(this.cacheSizeBytes):Yt.DEFAULT;return new N_((s=>Dl.Vi(s,n)),this.serializer)}}class Lc{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>up(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=EA.bind(null,this.syncEngine),await nA(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new rA})()}createDatastore(e){const n=ou(e.databaseInfo.databaseId),s=(function(i){return new U1(i)})(e.databaseInfo);return(function(i,o,l,u){return new B1(i,o,l,u)})(e.authCredentials,e.appCheckCredentials,s,n)}createRemoteStore(e){return(function(s,r,i,o,l){return new H1(s,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,(n=>up(this.syncEngine,n,0)),(function(){return sp.C()?new sp:new M1})())}createSyncEngine(e,n){return(function(r,i,o,l,u,h,p){const g=new cA(r,i,o,l,u,h);return p&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await(async function(r){const i=Te(r);oe($r,"RemoteStore shutting down."),i.Ia.add(5),await sa(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(n=this.eventManager)===null||n===void 0||n.terminate()}}Lc.provider={build:()=>new Lc};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ty{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Ss("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,n){setTimeout((()=>{this.muted||e(n)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ir="FirestoreClient";class AA{constructor(e,n,s,r,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=s,this.databaseInfo=r,this.user=qt.UNAUTHENTICATED,this.clientId=yh.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async o=>{oe(ir,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(s,(o=>(oe(ir,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Js;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const s=Fh(n,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function Gu(t,e){t.asyncQueue.verifyOperationInProgress(),oe(ir,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let s=n.initialUser;t.setCredentialChangeListener((async r=>{s.isEqual(r)||(await x_(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Zs("Terminating Firestore due to IndexedDb database deletion"),t.terminate().then((()=>{oe("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Zs("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),t._offlineComponents=e}async function hp(t,e){t.asyncQueue.verifyOperationInProgress();const n=await SA(t);oe(ir,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener((s=>ip(e.remoteStore,s))),t.setAppCheckTokenChangeListener(((s,r)=>ip(e.remoteStore,r))),t._onlineComponents=e}async function SA(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){oe(ir,"Using user provided OfflineComponentProvider");try{await Gu(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!(function(r){return r.name==="FirebaseError"?r.code===j.FAILED_PRECONDITION||r.code===j.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(n))throw n;Zs("Error using user provided cache. Falling back to memory cache: "+n),await Gu(t,new Nl)}}else oe(ir,"Using default OfflineComponentProvider"),await Gu(t,new bA(void 0));return t._offlineComponents}async function ny(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(oe(ir,"Using user provided OnlineComponentProvider"),await hp(t,t._uninitializedComponentsProvider._online)):(oe(ir,"Using default OnlineComponentProvider"),await hp(t,new Lc))),t._onlineComponents}function CA(t){return ny(t).then((e=>e.syncEngine))}async function Fc(t){const e=await ny(t),n=e.eventManager;return n.onListen=hA.bind(null,e.syncEngine),n.onUnlisten=pA.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=dA.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=mA.bind(null,e.syncEngine),n}function kA(t,e,n={}){const s=new Js;return t.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,h){const p=new ty({next:w=>{p.Ou(),o.enqueueAndForget((()=>H_(i,g)));const P=w.docs.has(l);!P&&w.fromCache?h.reject(new ie(j.UNAVAILABLE,"Failed to get document because the client is offline.")):P&&w.fromCache&&u&&u.source==="server"?h.reject(new ie(j.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(w)},error:w=>h.reject(w)}),g=new W_(eu(l.path),p,{includeMetadataChanges:!0,ka:!0});return z_(i,g)})(await Fc(t),t.asyncQueue,e,n,s))),s.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sy(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dp=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ry="firestore.googleapis.com",fp=!0;class pp{constructor(e){var n,s;if(e.host===void 0){if(e.ssl!==void 0)throw new ie(j.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ry,this.ssl=fp}else this.host=e.host,this.ssl=(n=e.ssl)!==null&&n!==void 0?n:fp;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=V_;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<a1)throw new ie(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}HT("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=sy((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new ie(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new ie(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new ie(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class uu{constructor(e,n,s,r){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new pp({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new ie(j.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new ie(j.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new pp(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new OT;switch(s.type){case"firstParty":return new $T(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new ie(j.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(n){const s=dp.get(n);s&&(oe("ComponentProvider","Removing Datastore"),dp.delete(n),s.terminate())})(this),Promise.resolve()}}function RA(t,e,n,s={}){var r;t=Dn(t,uu);const i=Vi(e),o=t._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:t._getEmulatorOptions()}),u=`${e}:${n}`;i&&(Ym(`https://${u}`),Zm("Firestore",!0)),o.host!==ry&&o.host!==u&&Zs("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const h=Object.assign(Object.assign({},o),{host:u,ssl:i,emulatorOptions:s});if(!Or(h,l)&&(t._setSettings(h),s.mockUserToken)){let p,g;if(typeof s.mockUserToken=="string")p=s.mockUserToken,g=qt.MOCK_USER;else{p=lE(s.mockUserToken,(r=t._app)===null||r===void 0?void 0:r.options.projectId);const w=s.mockUserToken.sub||s.mockUserToken.user_id;if(!w)throw new ie(j.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new qt(w)}t._authCredentials=new LT(new Bg(p,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zr{constructor(e,n,s){this.converter=n,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new zr(this.firestore,e,this._query)}}class ut{constructor(e,n,s){this.converter=n,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Xs(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ut(this.firestore,e,this._key)}toJSON(){return{type:ut._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,s){if(ea(n,ut._jsonSchema))return new ut(e,s||null,new he(Xe.fromString(n.referencePath)))}}ut._jsonSchemaVersion="firestore/documentReference/1.0",ut._jsonSchema={type:gt("string",ut._jsonSchemaVersion),referencePath:gt("string")};class Xs extends zr{constructor(e,n,s){super(e,n,eu(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ut(this.firestore,null,new he(e))}withConverter(e){return new Xs(this.firestore,e,this._path)}}function Qu(t,e,...n){if(t=At(t),Hg("collection","path",e),t instanceof uu){const s=Xe.fromString(e,...n);return Cf(s),new Xs(t,null,s)}{if(!(t instanceof ut||t instanceof Xs))throw new ie(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(Xe.fromString(e,...n));return Cf(s),new Xs(t.firestore,null,s)}}function rn(t,e,...n){if(t=At(t),arguments.length===1&&(e=yh.newId()),Hg("doc","path",e),t instanceof uu){const s=Xe.fromString(e,...n);return Sf(s),new ut(t,null,new he(s))}{if(!(t instanceof ut||t instanceof Xs))throw new ie(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(Xe.fromString(e,...n));return Sf(s),new ut(t.firestore,t instanceof Xs?t.converter:null,new he(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mp="AsyncQueue";class gp{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new O_(this,"async_queue_retry"),this.oc=()=>{const s=Ku();s&&oe(mp,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const n=Ku();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const n=Ku();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const n=new Js;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise))).then((()=>n.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Li(e))throw e;oe(mp,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const n=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,Ss("INTERNAL UNHANDLED ERROR: ",_p(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=n,n}enqueueAfterDelay(e,n,s){this.ac(),this.sc.indexOf(e)>-1&&(n=0);const r=Lh.createAndSchedule(this,e,n,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&_e(47125,{hc:_p(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const n of this.ec)if(n.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((n,s)=>n.targetTimeMs-s.targetTimeMs));for(const n of this.ec)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const n=this.ec.indexOf(e);this.ec.splice(n,1)}}function _p(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yp(t){return(function(n,s){if(typeof n!="object"||n===null)return!1;const r=n;for(const i of s)if(i in r&&typeof r[i]=="function")return!0;return!1})(t,["next","error","complete"])}class qr extends uu{constructor(e,n,s,r){super(e,n,s,r),this.type="firestore",this._queue=new gp,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new gp(e),this._firestoreClient=void 0,await e}}}function PA(t,e){const n=typeof t=="object"?t:sg(),s=typeof t=="string"?t:Sl,r=ih(n,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=oE("firestore");i&&RA(r,...i)}return r}function jh(t){if(t._terminated)throw new ie(j.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||DA(t),t._firestoreClient}function DA(t){var e,n,s;const r=t._freezeSettings(),i=(function(l,u,h,p){return new nb(l,u,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,sy(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,r);t._componentsProvider||!((n=r.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(t._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),t._firestoreClient=new AA(t._authCredentials,t._appCheckCredentials,t._queue,i,t._componentsProvider&&(function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}})(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new fn(Nt.fromBase64String(e))}catch(n){throw new ie(j.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new fn(Nt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:fn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ea(e,fn._jsonSchema))return fn.fromBase64String(e.bytes)}}fn._jsonSchemaVersion="firestore/bytes/1.0",fn._jsonSchema={type:gt("string",fn._jsonSchemaVersion),bytes:gt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cu{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new ie(j.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Vt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hu{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yn{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new ie(j.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new ie(j.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return De(this._lat,e._lat)||De(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Yn._jsonSchemaVersion}}static fromJSON(e){if(ea(e,Yn._jsonSchema))return new Yn(e.latitude,e.longitude)}}Yn._jsonSchemaVersion="firestore/geoPoint/1.0",Yn._jsonSchema={type:gt("string",Yn._jsonSchemaVersion),latitude:gt("number"),longitude:gt("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zn{constructor(e){this._values=(e||[]).map((n=>n))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:Zn._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ea(e,Zn._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((n=>typeof n=="number")))return new Zn(e.vectorValues);throw new ie(j.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Zn._jsonSchemaVersion="firestore/vectorValue/1.0",Zn._jsonSchema={type:gt("string",Zn._jsonSchemaVersion),vectorValues:gt("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VA=/^__.*__$/;class NA{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return this.fieldMask!==null?new lr(e,this.data,this.fieldMask,n,this.fieldTransforms):new ta(e,this.data,n,this.fieldTransforms)}}class iy{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return new lr(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function oy(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw _e(40011,{Ec:t})}}class Bh{constructor(e,n,s,r,i,o){this.settings=e,this.databaseId=n,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new Bh(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return xl(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((n=>e.isPrefixOf(n)))!==void 0||this.fieldTransforms.find((n=>e.isPrefixOf(n.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(oy(this.Ec)&&VA.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class xA{constructor(e,n,s){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=s||ou(e)}Dc(e,n,s,r=!1){return new Bh({Ec:e,methodName:n,bc:s,path:Vt.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function zh(t){const e=t._freezeSettings(),n=ou(t._databaseId);return new xA(t._databaseId,!!e.ignoreUndefinedProperties,n)}function MA(t,e,n,s,r,i={}){const o=t.Dc(i.merge||i.mergeFields?2:0,e,n,r);Wh("Data must be an object, but it was:",o,s);const l=ay(s,o);let u,h;if(i.merge)u=new an(o.fieldMask),h=o.fieldTransforms;else if(i.mergeFields){const p=[];for(const g of i.mergeFields){const w=Uc(e,g,n);if(!o.contains(w))throw new ie(j.INVALID_ARGUMENT,`Field '${w}' is specified in your field mask but missing from your input data.`);uy(p,w)||p.push(w)}u=new an(p),h=o.fieldTransforms.filter((g=>u.covers(g.field)))}else u=null,h=o.fieldTransforms;return new NA(new Zt(l),u,h)}class ia extends hu{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ia}}class Hh extends hu{_toFieldTransform(e){return new kb(e.path,new jo)}isEqual(e){return e instanceof Hh}}function OA(t,e,n,s){const r=t.Dc(1,e,n);Wh("Data must be an object, but it was:",r,s);const i=[],o=Zt.empty();ar(s,((u,h)=>{const p=Kh(e,u,n);h=At(h);const g=r.gc(p);if(h instanceof ia)i.push(p);else{const w=oa(h,g);w!=null&&(i.push(p),o.set(p,w))}}));const l=new an(i);return new iy(o,l,r.fieldTransforms)}function LA(t,e,n,s,r,i){const o=t.Dc(1,e,n),l=[Uc(e,s,n)],u=[r];if(i.length%2!=0)throw new ie(j.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let w=0;w<i.length;w+=2)l.push(Uc(e,i[w])),u.push(i[w+1]);const h=[],p=Zt.empty();for(let w=l.length-1;w>=0;--w)if(!uy(h,l[w])){const P=l[w];let N=u[w];N=At(N);const F=o.gc(P);if(N instanceof ia)h.push(P);else{const $=oa(N,F);$!=null&&(h.push(P),p.set(P,$))}}const g=new an(h);return new iy(p,g,o.fieldTransforms)}function FA(t,e,n,s=!1){return oa(n,t.Dc(s?4:3,e))}function oa(t,e){if(ly(t=At(t)))return Wh("Unsupported field value:",e,t),ay(t,e);if(t instanceof hu)return(function(s,r){if(!oy(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);const i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){const i=[];let o=0;for(const l of s){let u=oa(l,r.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}})(t,e)}return(function(s,r){if((s=At(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Ab(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const i=Ye.fromDate(s);return{timestampValue:Pl(r.serializer,i)}}if(s instanceof Ye){const i=new Ye(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Pl(r.serializer,i)}}if(s instanceof Yn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof fn)return{bytesValue:A_(r.serializer,s._byteString)};if(s instanceof ut){const i=r.databaseId,o=s.firestore._databaseId;if(!o.isEqual(i))throw r.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:kh(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof Zn)return(function(o,l){return{mapValue:{fields:{[e_]:{stringValue:t_},[Cl]:{arrayValue:{values:o.toArray().map((h=>{if(typeof h!="number")throw l.wc("VectorValues must only contain numeric values.");return bh(l.serializer,h)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Jl(s)}`)})(t,e)}function ay(t,e){const n={};return Gg(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ar(t,((s,r)=>{const i=oa(r,e.Vc(s));i!=null&&(n[s]=i)})),{mapValue:{fields:n}}}function ly(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Ye||t instanceof Yn||t instanceof fn||t instanceof ut||t instanceof hu||t instanceof Zn)}function Wh(t,e,n){if(!ly(n)||!Wg(n)){const s=Jl(n);throw s==="an object"?e.wc(t+" a custom object"):e.wc(t+" "+s)}}function Uc(t,e,n){if((e=At(e))instanceof cu)return e._internalPath;if(typeof e=="string")return Kh(t,e);throw xl("Field path arguments must be of type string or ",t,!1,void 0,n)}const UA=new RegExp("[~\\*/\\[\\]]");function Kh(t,e,n){if(e.search(UA)>=0)throw xl(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new cu(...e.split("."))._internalPath}catch{throw xl(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function xl(t,e,n,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${s}`),o&&(u+=` in document ${r}`),u+=")"),new ie(j.INVALID_ARGUMENT,l+t+u)}function uy(t,e){return t.some((n=>n.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cy{constructor(e,n,s,r,i){this._firestore=e,this._userDataWriter=n,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ut(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new $A(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(Gh("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class $A extends cy{data(){return super.data()}}function Gh(t,e){return typeof e=="string"?Kh(t,e):e instanceof cu?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qA(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new ie(j.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Qh{}class hy extends Qh{}function vp(t,e,...n){let s=[];e instanceof Qh&&s.push(e),s=s.concat(n),(function(i){const o=i.filter((u=>u instanceof Xh)).length,l=i.filter((u=>u instanceof Jh)).length;if(o>1||o>0&&l>0)throw new ie(j.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(const r of s)t=r._apply(t);return t}class Jh extends hy{constructor(e,n,s){super(),this._field=e,this._op=n,this._value=s,this.type="where"}static _create(e,n,s){return new Jh(e,n,s)}_apply(e){const n=this._parse(e);return dy(e._query,n),new zr(e.firestore,e.converter,Cc(e._query,n))}_parse(e){const n=zh(e.firestore);return(function(i,o,l,u,h,p,g){let w;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new ie(j.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Ip(g,p);const N=[];for(const F of g)N.push(Ep(u,i,F));w={arrayValue:{values:N}}}else w=Ep(u,i,g)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Ip(g,p),w=FA(l,o,g,p==="in"||p==="not-in");return mt.create(h,p,w)})(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}class Xh extends Qh{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new Xh(e,n)}_parse(e){const n=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return n.length===1?n[0]:Mn.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:((function(r,i){let o=r;const l=i.getFlattenedFilters();for(const u of l)dy(o,u),o=Cc(o,u)})(e._query,n),new zr(e.firestore,e.converter,Cc(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Yh extends hy{constructor(e,n){super(),this._field=e,this._direction=n,this.type="orderBy"}static _create(e,n){return new Yh(e,n)}_apply(e){const n=(function(r,i,o){if(r.startAt!==null)throw new ie(j.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(r.endAt!==null)throw new ie(j.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new qo(i,o)})(e._query,this._field,this._direction);return new zr(e.firestore,e.converter,(function(r,i){const o=r.explicitOrderBy.concat([i]);return new Fi(r.path,r.collectionGroup,o,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)})(e._query,n))}}function wp(t,e="asc"){const n=e,s=Gh("orderBy",t);return Yh._create(s,n)}function Ep(t,e,n){if(typeof(n=At(n))=="string"){if(n==="")throw new ie(j.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!u_(e)&&n.indexOf("/")!==-1)throw new ie(j.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const s=e.path.child(Xe.fromString(n));if(!he.isDocumentKey(s))throw new ie(j.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Mf(t,new he(s))}if(n instanceof ut)return Mf(t,n._key);throw new ie(j.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Jl(n)}.`)}function Ip(t,e){if(!Array.isArray(t)||t.length===0)throw new ie(j.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function dy(t,e){const n=(function(r,i){for(const o of r)for(const l of o.getFlattenedFilters())if(i.indexOf(l.op)>=0)return l.op;return null})(t.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(n!==null)throw n===e.op?new ie(j.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new ie(j.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class jA{convertValue(e,n="none"){switch(sr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ft(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(nr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw _e(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const s={};return ar(e,((r,i)=>{s[r]=this.convertValue(i,n)})),s}convertVectorValue(e){var n,s,r;const i=(r=(s=(n=e.fields)===null||n===void 0?void 0:n[Cl].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((o=>ft(o.doubleValue)));return new Zn(i)}convertGeoPoint(e){return new Yn(ft(e.latitude),ft(e.longitude))}convertArray(e,n){return(e.values||[]).map((s=>this.convertValue(s,n)))}convertServerTimestamp(e,n){switch(n){case"previous":const s=Zl(e);return s==null?null:this.convertValue(s,n);case"estimate":return this.convertTimestamp(Fo(e));default:return null}}convertTimestamp(e){const n=tr(e);return new Ye(n.seconds,n.nanos)}convertDocumentKey(e,n){const s=Xe.fromString(e);qe(D_(s),9688,{name:e});const r=new Uo(s.get(1),s.get(3)),i=new he(s.popFirst(5));return r.isEqual(n)||Ss(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BA(t,e,n){let s;return s=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,s}class lo{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Mr extends cy{constructor(e,n,s,r,i,o){super(e,n,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new ol(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const s=this._document.data.field(Gh("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new ie(j.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Mr._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Mr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Mr._jsonSchema={type:gt("string",Mr._jsonSchemaVersion),bundleSource:gt("string","DocumentSnapshot"),bundleName:gt("string"),bundle:gt("string")};class ol extends Mr{data(e={}){return super.data(e)}}class Ii{constructor(e,n,s,r){this._firestore=e,this._userDataWriter=n,this._snapshot=r,this.metadata=new lo(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((n=>e.push(n))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach((s=>{e.call(n,new ol(this._firestore,this._userDataWriter,s.key,s,new lo(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new ie(j.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((l=>{const u=new ol(r._firestore,r._userDataWriter,l.doc.key,l.doc,new lo(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{const u=new ol(r._firestore,r._userDataWriter,l.doc.key,l.doc,new lo(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);let h=-1,p=-1;return l.type!==0&&(h=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),p=o.indexOf(l.doc.key)),{type:zA(l.type),doc:u,oldIndex:h,newIndex:p}}))}})(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new ie(j.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Ii._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=yh.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(n.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function zA(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return _e(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HA(t){t=Dn(t,ut);const e=Dn(t.firestore,qr);return kA(jh(e),t._key).then((n=>py(e,t,n)))}Ii._jsonSchemaVersion="firestore/querySnapshot/1.0",Ii._jsonSchema={type:gt("string",Ii._jsonSchemaVersion),bundleSource:gt("string","QuerySnapshot"),bundleName:gt("string"),bundle:gt("string")};class fy extends jA{constructor(e){super(),this.firestore=e}convertBytes(e){return new fn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ut(this.firestore,null,n)}}function ui(t,e,n){t=Dn(t,ut);const s=Dn(t.firestore,qr),r=BA(t.converter,e,n);return Zh(s,[MA(zh(s),"setDoc",t._key,r,t.converter!==null,n).toMutation(t._key,Vn.none())])}function Ir(t,e,n,...s){t=Dn(t,ut);const r=Dn(t.firestore,qr),i=zh(r);let o;return o=typeof(e=At(e))=="string"||e instanceof cu?LA(i,"updateDoc",t._key,e,n,s):OA(i,"updateDoc",t._key,e),Zh(r,[o.toMutation(t._key,Vn.exists(!0))])}function WA(t){return Zh(Dn(t.firestore,qr),[new Ah(t._key,Vn.none())])}function Ha(t,...e){var n,s,r;t=At(t);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||yp(e[o])||(i=e[o++]);const l={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(yp(e[o])){const g=e[o];e[o]=(n=g.next)===null||n===void 0?void 0:n.bind(g),e[o+1]=(s=g.error)===null||s===void 0?void 0:s.bind(g),e[o+2]=(r=g.complete)===null||r===void 0?void 0:r.bind(g)}let u,h,p;if(t instanceof ut)h=Dn(t.firestore,qr),p=eu(t._key.path),u={next:g=>{e[o]&&e[o](py(h,t,g))},error:e[o+1],complete:e[o+2]};else{const g=Dn(t,zr);h=Dn(g.firestore,qr),p=g._query;const w=new fy(h);u={next:P=>{e[o]&&e[o](new Ii(h,w,g,P))},error:e[o+1],complete:e[o+2]},qA(t._query)}return(function(w,P,N,F){const $=new ty(F),ne=new W_(P,$,N);return w.asyncQueue.enqueueAndForget((async()=>z_(await Fc(w),ne))),()=>{$.Ou(),w.asyncQueue.enqueueAndForget((async()=>H_(await Fc(w),ne)))}})(jh(h),p,l,u)}function Zh(t,e){return(function(s,r){const i=new Js;return s.asyncQueue.enqueueAndForget((async()=>gA(await CA(s),r,i))),i.promise})(jh(t),e)}function py(t,e,n){const s=n.docs.get(e._key),r=new fy(t);return new Mr(t,r,e._key,s,new lo(n.hasPendingWrites,n.fromCache),e.converter)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ju(){return new ia("deleteField")}function eo(){return new Hh("serverTimestamp")}(function(e,n=!0){(function(r){Mi=r})(Ni),Ai(new Lr("firestore",((s,{instanceIdentifier:r,options:i})=>{const o=s.getProvider("app").getImmediate(),l=new qr(new FT(s.getProvider("auth-internal")),new qT(o,s.getProvider("app-check-internal")),(function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new ie(j.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Uo(h.options.projectId,p)})(o,r),o);return i=Object.assign({useFetchStreams:n},i),l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),Gs(Ef,If,e),Gs(Ef,If,"esm2017")})();var KA="firebase",GA="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Gs(KA,GA,"app");const al={apiKey:"AIzaSyApsoJQfyOGdk_mjXTDm-XRGEoOLNqC97Q",authDomain:"diet-67.firebaseapp.com",projectId:"diet-67",storageBucket:"diet-67.firebasestorage.app",messagingSenderId:"680276410340",appId:"1:680276410340:web:7a414f113cf43212ddd1f1"},my=!!(al.apiKey&&al.projectId&&al.appId),Ml=my?ng(al):null,ci=Ml?xT(Ml):null,Be=Ml?PA(Ml):null,QA=new vs,gy=["calories","carbs","protein","fat","fiber","salt"];function _y(){return{calories:null,carbs:null,protein:null,fat:null,fiber:null,salt:null}}function JA(t){return typeof t=="object"&&t!==null?t:void 0}function yy(t){if(typeof t=="object"&&t!==null){const n=t;return yy(n.value_computed??n.value??n.value_string)}if(typeof t!="number"&&typeof t!="string"||String(t).trim()==="")return null;const e=Number(t);return Number.isFinite(e)&&e>=0?e:null}function Wa(t){const e=JA(t);if(!e)return;const n=_y();let s=!1;for(const r of gy){const i=yy(e[r]);n[r]=i,i!==null&&(s=!0)}return s?n:void 0}function Ka(t){var s;const e=t.filter(r=>!r.secondary),n={};for(const r of gy){let i=0,o=0;for(const u of e){const h=String(u.quantity??"").trim();if(!h)continue;const p=Number(h);if(!Number.isFinite(p)||p<0)continue;const g=u.nutritionBasis||"100g",w=u.quantityUnit||"g";if(!(g==="100g"&&w==="g"||g==="unit"&&w==="unit"))continue;const N=(s=u.nutrition)==null?void 0:s[r];typeof N!="number"||!Number.isFinite(N)||N<0||(i+=N*(g==="100g"?p/100:p),o+=1)}const l={value:o?Number(i.toFixed(2)):null,knownIngredients:o,totalIngredients:e.length};n[r]=l}return n}/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=(...t)=>t.filter((e,n,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===n).join(" ").trim();/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Xu(t){return t!=null}function XA(t,e={}){var w,P;const n=e.attributeNames??{},s=N=>n[N]??N,r=t.size??t.width??Tr.width,i=t.size??t.height??Tr.height,o=((w=t.aliases)==null?void 0:w.filter(N=>typeof N=="string"&&N.trim()!=="").map(N=>`lucide-${N}`))??[],l=[...t.name?[`lucide-${t.name}`]:[],...o],u=((P=e.className)==null?void 0:P.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?Tp(...u):Tp("lucide",...l,...u),p=e.absoluteStrokeWidth?Number(e.strokeWidth??Tr["stroke-width"])*Number(t.size??t.width??Tr.width)/Number(e.size??e.width??Tr.width):e.strokeWidth??Tr["stroke-width"];return["svg",{...Object.entries(Tr).reduce((N,[F,$])=>(N[s(F)]=$,N),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&Xu(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&Xu(e.width)&&{[s("width")]:e.width},..."height"in e&&Xu(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:p,...h&&{[s("class")]:h},[s("viewBox")]:`0 0 ${r} ${i}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(N=>{const[F,$,ne]=N,Q=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...$}:$;return ne?[F,Q,ne]:[F,Q]})]}/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YA=t=>{for(const e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=t=>t==="";/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZA=t=>t==null?void 0:t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=Symbol("lucide-icons");function tS(){return fo(eS,{})}/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=({name:t,iconNode:e,"icon-node":n,icon:s={name:t&&ZA(t),node:e??n??[],size:24,aliases:[]},absoluteStrokeWidth:r,"absolute-stroke-width":i,nonScalingStroke:o,"non-scaling-stroke":l,strokeWidth:u,"stroke-width":h,size:p,width:g=p,height:w=p,color:P,...N},{slots:F})=>{var D;const{size:$,color:ne,strokeWidth:Q=2,absoluteStrokeWidth:se=!1,nonScalingStroke:Z=!1,class:Ie=""}=tS(),Ne=Ga(r)||Ga(i)||r===!0||i===!0||se===!0,k=Ga(o)||Ga(l)||o===!0||l===!0||Z===!0;delete N.class;const E=(D=F.default)==null?void 0:D.call(F),[,T,R=[]]=XA(s,{color:P??ne,width:g??p??$,height:w??p??$,strokeWidth:u??h??Q,absoluteStrokeWidth:Ne,nonScalingStroke:k,className:Ie,hasA11yProp:E!=null&&E.length>0||YA(N),attributes:N});return hc("svg",T,[...R.map(([V,b])=>hc(V,b)),...E??[]])};/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Ze(t,e=[]){const n=typeof t=="string"?{name:t,node:e}:t;return(s,{slots:r})=>hc(nS,{...s,icon:n},r.default?{default:r.default}:void 0)}/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS={name:"chart-pie",size:24,node:[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]],aliases:["pie-chart"]},rS=Ze(sS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]},hi=Ze(iS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS={name:"chef-hat",size:24,node:[["path",{d:"M10 11v5",key:"urfl79"}],["path",{d:"M14 11v5",key:"w9lfkh"}],["path",{d:"M6 12.65c0-.457-.316-.844-.727-1.041A4 4 0 017.52 4.034a1.53 1.53 0 001.367-.547 4 4 0 016.225 0 1.53 1.53 0 001.367.547 4 4 0 012.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 01-2 2H8a2 2 0 01-2-2z",key:"1dq1bt"}],["path",{d:"M6 16h12",key:"u522kt"}]]},bp=Ze(oS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]},lS=Ze(aS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]},Ap=Ze(uS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]},br=Ze(cS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]},dS=Ze(hS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]},Sp=Ze(fS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]},Cp=Ze(pS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS={name:"layout-grid",size:24,node:[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]},gS=Ze(mS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S={name:"list",size:24,node:[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]},yS=Ze(_S);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]},wS=Ze(vS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]},IS=Ze(ES);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]},kp=Ze(TS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]},to=Ze(bS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]},SS=Ze(AS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS={name:"shopping-basket",size:24,node:[["path",{d:"m15 11-1 9",key:"5wnq3a"}],["path",{d:"m19 11-4-7",key:"cnml18"}],["path",{d:"M2 11h20",key:"3eubbj"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4",key:"yiazzp"}],["path",{d:"M4.5 15.5h15",key:"13mye1"}],["path",{d:"m5 11 4-7",key:"116ra9"}],["path",{d:"m9 11 1 9",key:"1ojof7"}]]},Rp=Ze(CS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]},RS=Ze(kS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]},Pp=Ze(PS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]},VS=Ze(DS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS={name:"store",size:24,node:[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]]},Dp=Ze(NS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]},MS=Ze(xS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]},Yu=Ze(OS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS={name:"utensils",size:24,node:[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]],aliases:["fork-knife"]},Vp=Ze(LS);/**
 * @license @lucide/vue v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]},Ar=Ze(FS),US={key:0,class:"auth-screen center-state"},$S={class:"state-icon"},qS={key:1,class:"auth-screen center-state"},jS={key:2,class:"auth-screen login-state"},BS={class:"hero-orbit"},zS={class:"hero-plate"},HS={key:0,class:"error-text"},WS={key:3,class:"auth-screen center-state"},KS={class:"state-icon"},GS={key:4,class:"app-shell"},QS={class:"app-topbar"},JS={class:"header-main-row"},XS={class:"brand top-brand"},YS={class:"brand-mark"},ZS={class:"brand-copy"},eC={class:"brand-version"},tC={class:"header-date"},nC={class:"top-actions"},sC=["title"],rC={class:"top-nav","aria-label":"Main navigation"},iC=["onClick"],oC={class:"main-content"},aC={key:0,class:"page plan-page"},lC={class:"page-heading compact plan-heading section-heading"},uC={class:"plan-toolbar"},cC={class:"mobile-plan-view-toolbar",role:"group","aria-label":"Weekly view"},hC=["aria-pressed"],dC=["aria-pressed"],fC=["disabled"],pC={class:"week-range-display","aria-live":"polite"},mC=["data-day-key"],gC={class:"plan-day-heading"},_C={class:"day-weekday"},yC={class:"plan-day-heading-actions"},vC=["onClick"],wC={class:"day-extra-meals-count"},EC={key:1,class:"today-marker"},IC={class:"plan-day-meals"},TC={class:"plan-meal-meta"},bC={class:"day-meal-type"},AC={class:"day-meal-time"},SC={class:"meal-picker-actions day-meal-picker-actions"},CC=["aria-expanded","onClick"],kC=["onClick"],RC={key:0,class:"custom-select-empty"},PC={key:0,class:"day-meal-actions"},DC=["disabled","onClick"],VC=["onClick"],NC=["onClick"],xC={key:1,class:"page"},MC={class:"page-heading compact section-heading meals-page-heading"},OC={class:"meals-heading-actions"},LC={class:"meals-filter-toggle"},FC={class:"search-box meals-search-box"},UC={key:0,class:"meals-list"},$C={class:"meal-row-number"},qC={class:"meal-row-main"},jC={key:0,class:"meal-nutrition-indicator",title:"All nutrition values are present.","aria-label":"All nutrition values are present.",role:"img"},BC={key:0,class:"ingredient-preview"},zC={key:0},HC={key:1},WC={class:"meal-controls"},KC={class:"frequency"},GC={class:"meal-variable-toggle"},QC=["onUpdate:modelValue","onChange"],JC={class:"frequency-metric"},XC={class:"frequency-metric"},YC={class:"row-actions"},ZC=["onClick"],ek=["onClick"],tk=["onClick"],nk={key:1,class:"empty-collection"},sk={class:"state-icon"},rk={key:2,class:"page insights-page"},ik={class:"page-heading compact section-heading insights-heading"},ok={class:"insights-heading-actions"},ak={key:0,class:"nutrition-profile-panel"},lk={class:"nutrition-profile-grid"},uk={class:"nutrition-profile-footer"},ck={class:"nutrition-profile-actions"},hk={role:"status"},dk=["disabled"],fk={class:"insights-section"},pk={class:"insights-section-heading insights-week-heading"},mk={class:"plan-toolbar insights-week-toolbar"},gk=["disabled"],_k={class:"week-range-display","aria-live":"polite"},yk={class:"insights-summary-grid"},vk={class:"insights-section"},wk={class:"insights-days"},Ek={class:"insight-day-heading"},Ik={class:"insight-daily-reference-grid"},Tk={key:0,class:"insight-day-meals"},bk={class:"insight-meal-title"},Ak={class:"insight-nutrient-values"},Sk={key:1,class:"insight-empty-day"},Ck={key:3,class:"page shopping-page"},kk={class:"page-heading compact section-heading shopping-page-heading"},Rk={class:"shopping-heading-actions"},Pk={class:"shopping-filter-toggle"},Dk={class:"shopping-week-actions"},Vk=["aria-expanded"],Nk={key:0,class:"shopping-groups"},xk={class:"shopping-store-heading"},Mk={class:"shopping-item-info"},Ok={key:0},Lk={key:1},Fk=["aria-label"],Uk=["onClick"],$k=["onClick"],qk=["onClick"],jk={key:1,class:"empty-collection"},Bk={class:"muted"},zk={class:"meal-modal extra-meals-modal",role:"dialog","aria-modal":"true","aria-label":"Manage extra meals"},Hk={class:"modal-header"},Wk={class:"eyebrow"},Kk=["disabled"],Gk={class:"extra-meals-current"},Qk={class:"extra-meals-section-heading"},Jk={key:0,class:"extra-meals-list"},Xk={class:"extra-meal-info"},Yk=["aria-label","disabled","onClick"],Zk={key:1,class:"extra-meals-empty"},eR={class:"extra-meal-add-row"},tR={class:"form-field"},nR=["aria-expanded","disabled"],sR=["onClick"],rR=["disabled"],iR={key:0,class:"extra-meals-empty"},oR={key:1,class:"planned-meal-adjustment-error",role:"alert"},aR={class:"modal-actions"},lR=["disabled"],uR=["disabled"],cR={class:"meal-modal planned-meal-adjustment-modal",role:"dialog","aria-modal":"true","aria-label":"Adjust quantities for this meal"},hR={class:"modal-header"},dR={class:"eyebrow"},fR=["disabled"],pR={key:0,class:"planned-ingredient-adjustments"},mR={class:"planned-ingredient-label"},gR={class:"planned-quantity-control"},_R=["aria-label","disabled","onClick"],yR=["onUpdate:modelValue","step","inputmode","aria-label"],vR=["aria-label","onClick"],wR={key:1,class:"empty-form-hint"},ER={class:"planned-adjustment-footer"},IR=["disabled"],TR={key:1,class:"planned-meal-adjustment-error",role:"alert"},bR={class:"modal-actions"},AR=["disabled"],SR=["disabled"],CR={class:"meal-modal store-priority-modal"},kR={class:"modal-header"},RR={key:0,class:"store-priority-list"},PR={class:"priority-position"},DR={class:"store-priority-item-info"},VR={class:"priority-reorder-actions"},NR=["disabled","onClick"],xR=["disabled","onClick"],MR={key:1,class:"empty-priority-state"},OR={class:"modal-actions"},LR=["disabled"],FR={class:"modal-header"},UR={key:0,class:"meal-view-content"},$R={key:0,class:"empty-form-hint"},qR={class:"meal-view-ingredient-heading"},jR={key:0,class:"secondary-ingredient-tag"},BR={key:1,class:"meal-view-quantity"},zR={key:0,class:"meal-view-nutrition"},HR={class:"meal-view-nutrition-basis"},WR={key:0,class:"meal-view-nutrition-values"},KR={class:"meal-view-reference-value"},GR={key:1,class:"meal-view-no-nutrition"},QR={key:1,class:"meal-editor-fieldset"},JR={class:"form-field meal-name-field"},XR={class:"form-field meal-category-field"},YR={class:"meal-category-toggle",role:"group","aria-label":"Dish type"},ZR=["aria-pressed"],eP=["aria-pressed"],tP={class:"ingredients-editor-heading"},nP={class:"ingredients-heading-actions"},sP=["aria-expanded"],rP={key:0,class:"reusable-ingredients-panel"},iP={class:"form-field reusable-ingredients-search"},oP={key:0,class:"reusable-ingredients-list"},aP={class:"reusable-ingredient-info"},lP={class:"reusable-ingredient-heading"},uP={class:"reusable-ingredient-sources"},cP={key:0,class:"reusable-ingredient-nutrition"},hP={key:0},dP={key:1,class:"reusable-ingredient-missing-nutrition"},fP=["onClick"],pP={key:1,class:"empty-form-hint"},mP={key:1,class:"empty-form-hint"},gP={class:"ingredient-editor-fields"},_P={class:"form-field ingredient-name-field"},yP=["onUpdate:modelValue"],vP={class:"form-field ingredient-quantity-field"},wP=["value","step","inputmode","placeholder","onInput"],EP=["aria-expanded","onClick"],IP=["onClick"],TP=["onClick"],bP={class:"quantity-option-symbol"},AP={class:"secondary-ingredient-toggle"},SP=["onUpdate:modelValue","onChange"],CP={key:0,class:"store-picker-line"},kP=["aria-expanded","onClick"],RP=["onClick"],PP=["onClick"],DP=["aria-expanded","aria-controls","aria-label","onClick"],VP=["onClick"],NP=["id"],xP=["onKeydown"],MP=["disabled","onClick"],OP={class:"nutrition-editor-content"},LP={class:"nutrition-basis-row"},FP=["for"],UP=["id","value","onChange"],$P={key:0,class:"nutrition-unit-warning"},qP={class:"nutrition-input-grid"},jP=["value","onInput"],BP={key:2,class:"modal-actions"},Np="2026-11-16",zP=gv({__name:"App",setup(t){const e=Xw.version,n=ke(null),s=ke(!1),r=ke(!0),i=ke(""),o=ke([]),l=ke([]),u=ke({}),h=ke("home"),p=ke(localStorage.getItem("diet-theme")||"dark"),g=ke(""),w=ke(!0),P=ke("inline"),N=ke({weightKg:60,heightCm:170,age:null,sex:"",activityLevel:"sedentary"}),F=ke(!1),$=ke(!1),ne=ke(""),Q=ke(!1),se=ke(null),Z=ke(!1),Ie=ke(""),Ne=dt(()=>{var y;return((y=se.value)==null?void 0:y.ingredients.some(d=>tn(d.quantity,d.quantityUnit)!==d.baseQuantity))??!1}),k=ke(null),E=ke(""),T=ke(!1),R=ke(""),D=ke(null),V=ke(!1),b=ke(null),ct=ke(null),St=ke({visibility:"hidden"}),Se=ke({name:"",category:"main",variable:!1,ingredients:[]}),be=ke(null),Re=ke(""),Et=ke(!1),en=ke(""),Ct=ke({}),We=ke([]),Ke=ke([]),_n=ke(!1),ln=dt(()=>{const y=new Map(l.value.map(m=>[m.id,m])),d=We.value.map(m=>y.get(m)).filter(m=>!!m),A=new Set(d.map(m=>m.id));return[...d,...l.value.filter(m=>!A.has(m.id))]}),un=dt(()=>{const y=new Map(l.value.map(d=>[d.id,d]));return Ke.value.map(d=>y.get(d)).filter(d=>!!d)}),cn=["breakfast","lunch","snack","dinner"],Hr={home:"Home",meals:"Meals",shopping:"Shopping",insights:"Insights"},yn={breakfast:"Breakfast",lunch:"Lunch",snack:"Snack",dinner:"Dinner"},ur=["10:00","13:00","16:00","20:00"],I=new Date,C=y=>`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,"0")}-${String(y.getDate()).padStart(2,"0")}`,O=C(I),K=new Date(2026,10,16),B=I<K?K:I,z=new Date(I);I.getDay()===6?z.setDate(z.getDate()+2):I.getDay()===0&&z.setDate(z.getDate()+1);const X=ke(new Date(z<K?K:z)),Y=ke(I.getDay()===0||I.getDay()===6?"next":"this"),J=ke(!0),H=dt(()=>C(X.value));po(()=>[h.value,P.value,s.value,r.value,C(X.value)],async()=>{var y;await cl(),window.matchMedia("(max-width: 650px)").matches&&h.value==="home"&&P.value==="inline"&&s.value&&!r.value&&((y=document.querySelector(`[data-day-key="${O}"]`))==null||y.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}))},{flush:"post"});const ae=y=>{const[d,A,m]=y.split("-").map(Number);return new Date(d,A-1,m)},ee=y=>{const d=new Date(y);return d.setHours(0,0,0,0),d.setDate(d.getDate()-(d.getDay()+6)%7),d},le=C(ee(K)),pe=dt(()=>{const y=ee(I);return Y.value==="next"&&y.setDate(y.getDate()+7),C(y)}),Pe=dt(()=>C(ee(X.value))>le),ve=y=>new Intl.DateTimeFormat("en-US",{weekday:"long",day:"numeric",month:"long"}).format(y),ge=y=>new Intl.DateTimeFormat("en-US",{day:"numeric",month:"short"}).format(y),He=dt(()=>{const y=new Map;o.value.forEach(A=>{var m;((m=D.value)==null?void 0:m.id)!==A.id&&as(A.ingredients).filter(S=>!S.secondary).forEach(S=>{const G=JSON.stringify([S.name.trim().toLocaleLowerCase(),S.quantity,S.quantityUnit,[...S.storeIds].sort(),S.nutritionBasis||"100g",S.nutrition||null]),te=y.get(G);if(te){te.sourceMeals.includes(A.name)||te.sourceMeals.push(A.name);return}y.set(G,{...S,storeIds:[...S.storeIds],...S.nutrition?{nutrition:{...S.nutrition}}:{},key:G,sourceMeals:[A.name]})})});const d=en.value.trim().toLocaleLowerCase();return[...y.values()].filter(A=>!d||A.name.toLocaleLowerCase().includes(d)).sort((A,m)=>A.name.localeCompare(m.name)||A.sourceMeals[0].localeCompare(m.sourceMeals[0]))}),nt=dt(()=>o.value.filter(y=>!w.value||!y.variable).filter(y=>y.name.toLowerCase().includes(g.value.toLowerCase())).sort((y,d)=>y.name.localeCompare(d.name))),_t=dt(()=>{const y=ee(X.value);return Array.from({length:7},(d,A)=>{const m=new Date(y);return m.setDate(y.getDate()+A),m})}),Wt=dt(()=>{const y=_t.value[0],d=_t.value[6],A=new Intl.DateTimeFormat("en-US",{month:"short"}).format(y);return y.getMonth()===d.getMonth()&&y.getFullYear()===d.getFullYear()?`${A} ${y.getDate()}–${d.getDate()}`:`${ge(y)} – ${ge(d)}`}),ot=dt(()=>[{key:"calories",label:"Calories",shortLabel:"kcal",unit:"kcal"},{key:"carbs",label:"Carbohydrates",shortLabel:"Carbs",unit:"g"},{key:"protein",label:"Protein",shortLabel:"Protein",unit:"g"},{key:"fat",label:"Fat",shortLabel:"Fat",unit:"g"},{key:"fiber",label:"Fiber",shortLabel:"Fiber",unit:"g"},{key:"salt",label:"Salt",shortLabel:"Salt",unit:"g"}]),Ps=dt(()=>_t.value.map(y=>{var G;const d=C(y),A=cn.flatMap(te=>{var at,st;const me=(st=(at=u.value[d])==null?void 0:at.meals)==null?void 0:st[te];if(!me)return[];const de=o.value.find(kt=>kt.id===me.mealId),Ce=de?Ds(me,de):[];return[{key:te,label:yn[te],name:(de==null?void 0:de.name)||me.mealName,ingredients:Ce,nutrition:Ka(Ce)}]}),m=(((G=u.value[d])==null?void 0:G.extraMeals)||[]).map(te=>{const me=o.value.find(Ce=>Ce.id===te.mealId),de=me?Ds(te,me):[];return{key:`extra-${te.id}`,label:"Extra",name:(me==null?void 0:me.name)||te.mealName,ingredients:de,nutrition:Ka(de)}}),S=[...A,...m];return{date:y,key:d,meals:S,nutrition:Ka(S.flatMap(te=>te.ingredients))}})),ht=dt(()=>Ka(Ps.value.flatMap(y=>y.meals.flatMap(d=>d.ingredients)))),xt={sedentary:1.2,light:1.375,moderate:1.55,high:1.725},os=dt(()=>{const y=N.value;return Number.isFinite(y.weightKg)&&y.weightKg>=20&&y.weightKg<=300&&Number.isFinite(y.heightCm)&&y.heightCm>=120&&y.heightCm<=230&&typeof y.age=="number"&&Number.isInteger(y.age)&&y.age>=19&&y.age<=78&&(y.sex==="female"||y.sex==="male")}),Wr=dt(()=>{if(!os.value)return null;const y=N.value,d=10*y.weightKg+6.25*y.heightCm-5*y.age+(y.sex==="male"?5:-161),A=Math.round(d*xt[y.activityLevel]),m=A*.45/4,S=A*.6/4,G=A*.2/9,te=A*.35/9;return{calories:{min:A*.9,max:A*1.1,goal:A},carbs:{min:m,max:S,goal:(m+S)/2},protein:{min:y.weightKg*.83,max:null,goal:y.weightKg*.83},fat:{min:G,max:te,goal:(G+te)/2},fiber:{min:25,max:null,goal:25},salt:{min:null,max:5,goal:5}}}),$i=dt(()=>C(ee(X.value))),Kr=new Date(ee(B));Kr.setDate(Kr.getDate()+6);const aa=C(Kr),cr=y=>C(ee(ae(y)));function hr(y,d){const A=Object.values(y.meals||{}).filter(S=>(S==null?void 0:S.mealId)===d).length,m=(y.extraMeals||[]).filter(S=>S.mealId===d).length;return A+m}function Gr(y){return Object.entries(u.value).reduce((d,[A,m])=>cr(A)!==$i.value?d:d+hr(m,y),0)}function On(y){const d=Object.entries(u.value).filter(([de,Ce])=>de>=Np&&de<=aa&&hr(Ce,y)>0).sort(([de],[Ce])=>de.localeCompare(Ce));if(!d.length)return 0;const A=ee(ae(d[0][0])),m=ee(B),S=Date.UTC(A.getFullYear(),A.getMonth(),A.getDate()),G=Date.UTC(m.getFullYear(),m.getMonth(),m.getDate()),te=Math.floor((G-S)/(10080*60*1e3))+1,me=d.reduce((de,[,Ce])=>de+hr(Ce,y),0);return Number((me/Math.max(1,te)).toFixed(1))}function qi(y){return y>=3?"high":y>=1.5?"medium":"low"}function Qr(y){if(typeof y!="string"&&typeof y!="number")return"";const d=String(y).trim();if(!d)return"";const A=d.match(/^([0-9]+(?:[.,][0-9]+)?)\s*(g|gr|grammi|grams|kg|kilogrammi|kilograms)?$/i);if(!A)return"";const m=Number(A[1].replace(",",".")),S=/^k/i.test(A[2]||"")?m*1e3:m;return Number.isFinite(S)&&S>=0?String(Number(S.toFixed(3))):""}function la(y){if(typeof y!="string"&&typeof y!="number")return"";const d=String(y).trim();if(!d)return"";const A=d.match(/^([0-9]+(?:[.,][0-9]+)?)\s*(?:u|unit(?:à|a)?|units?|pcs?|pieces?|pezzi)?$/i);if(!A)return"";const m=Number(A[1].replace(",","."));return Number.isFinite(m)&&m>=0?String(Number(m.toFixed(3))):""}function tn(y,d){return d==="unit"?la(y):Qr(y)}function as(y){return Array.isArray(y)?y.map(d=>{if(typeof d=="string")return{name:d,quantity:"",quantityUnit:"g",storeIds:[],nutritionBasis:"100g"};if(d&&typeof d=="object"){const A=d,m=typeof A.storeId=="string"&&A.storeId?[A.storeId]:[],S=Array.isArray(A.storeIds)?A.storeIds.filter(de=>typeof de=="string"&&!!de):m,G=A.quantityUnit==="unit"?"unit":"g",te=Wa(A.nutrition),me=A.nutritionBasis==="unit"||!A.nutritionBasis&&G==="unit"?"unit":"100g";return{name:typeof A.name=="string"?A.name:"",quantity:tn(A.quantity,G),quantityUnit:G,storeIds:A.secondary===!0?[]:[...new Set(S)],secondary:A.secondary===!0,nutritionBasis:me,...A.secondary!==!0&&te?{nutrition:te}:{}}}return{name:"",quantity:"",quantityUnit:"g",storeIds:[],nutritionBasis:"100g"}}).filter(d=>d.name.trim()):[]}function yt(y,d){var S;const A=((S=y[d])==null?void 0:S.name.trim().toLowerCase())||`ingredient-${d}`,m=y.slice(0,d).filter(G=>G.name.trim().toLowerCase()===A).length;return`${encodeURIComponent(A).split(".").join("%2E")}:${m}`}function Ds(y,d){const A=as(d.ingredients),m=y.ingredientQuantities||{};return A.map((S,G)=>{const te=yt(A,G);return{...S,quantity:Object.prototype.hasOwnProperty.call(m,te)?tn(m[te],S.quantityUnit):S.quantity}})}let Mt,Ot,hn,dn,vn;function du(){Be&&(Mt==null||Mt(),Ot==null||Ot(),hn==null||hn(),dn==null||dn(),Mt=Ha(vp(Qu(Be,"meals"),wp("name")),y=>{o.value=y.docs.map(d=>{const A=d.data();return{id:d.id,name:String(A.name||""),category:A.category==="snack"?"snack":"main",ingredients:as(A.ingredients),variable:A.variable===!0,createdAt:A.createdAt}})}),Ot=Ha(Qu(Be,"plan"),y=>{const d={};y.docs.forEach(A=>{const m=A.data();d[A.id]={id:A.id,date:String(m.date||A.id),meals:m.meals||{},extraMeals:Array.isArray(m.extraMeals)?m.extraMeals:[]}}),u.value=d}),hn=Ha(vp(Qu(Be,"stores"),wp("name")),y=>{l.value=y.docs.map(d=>({id:d.id,name:String(d.data().name||"")}))}),dn=Ha(rn(Be,"shoppingLists","current"),y=>{const d=y.data()||{},A=d.statuses||{},m=Array.isArray(d.storePriorityOrder)?d.storePriorityOrder.filter(S=>typeof S=="string"&&!!S):[];Ct.value=Object.fromEntries(Object.entries(A).map(([S,G])=>[S,G==="todo"?"buy":G])),We.value=[...new Set(m)]}))}function ua(){N.value={weightKg:60,heightCm:170,age:null,sex:"",activityLevel:"sedentary"},ne.value=""}function Jr(y){if(typeof y!="object"||y===null){ua();return}const d=y;N.value={weightKg:typeof d.weightKg=="number"&&Number.isFinite(d.weightKg)?d.weightKg:60,heightCm:typeof d.heightCm=="number"&&Number.isFinite(d.heightCm)?d.heightCm:170,age:typeof d.age=="number"&&Number.isInteger(d.age)?d.age:null,sex:d.sex==="female"||d.sex==="male"?d.sex:"",activityLevel:d.activityLevel==="light"||d.activityLevel==="moderate"||d.activityLevel==="high"?d.activityLevel:"sedentary"},ne.value=""}async function ca(){if(!(!Be||!n.value||!os.value||$.value)){$.value=!0,ne.value="";try{await Ir(rn(Be,"users",n.value.uid),{nutritionProfile:{weightKg:N.value.weightKg,heightCm:N.value.heightCm,age:N.value.age,sex:N.value.sex,activityLevel:N.value.activityLevel}}),ne.value="Reference profile saved."}catch(y){console.error("Unable to save nutrition profile:",y),ne.value="Could not save the profile. Check Firestore permissions."}finally{$.value=!1}}}async function ji(y){if(!Be){r.value=!1;return}try{const d=await HA(rn(Be,"users",y.uid)),A=d.exists()?d.data():void 0;s.value=(A==null?void 0:A.enabled)===!0,A&&s.value&&(Jr(A.nutritionProfile),du())}catch(d){console.error("Unable to verify user access:",d),s.value=!1}finally{r.value=!1}}function Kt(){b.value=null,ct.value=null,St.value={visibility:"hidden"}}function wn(){Kt()}function Vs(){const y=ct.value;if(!y||!y.isConnected||!b.value)return;const d=y.getBoundingClientRect(),A=document.querySelector(".dropdown-menu-portal"),m=b.value.startsWith("quantity-"),S=m?140:245,G=Math.min((A==null?void 0:A.scrollHeight)||S,S),te=7,me=8,de=Math.max(0,window.innerHeight-d.bottom-te-me),Ce=Math.max(0,d.top-te-me),at=de<G&&Ce>de,kt=Math.min(S,at?Ce:de),Tn=Math.min(G,kt),yr=at?Math.max(me,d.top-te-Tn):Math.min(window.innerHeight-me,d.bottom+te),ds=Math.min(m?172:d.width,window.innerWidth-me*2),Ca=m?d.right-ds:d.left,ka=Math.max(me,Math.min(Ca,window.innerWidth-ds-me));St.value={top:`${yr}px`,left:`${ka}px`,width:`${ds}px`,maxHeight:`${kt}px`,visibility:"visible"}}vm(()=>{if(document.addEventListener("click",wn),document.addEventListener("scroll",Vs,!0),window.addEventListener("resize",Vs),!ci||!Be){r.value=!1;return}vn=II(ci,async y=>{n.value=y,s.value=!1,r.value=!0,Mt==null||Mt(),Ot==null||Ot(),hn==null||hn(),dn==null||dn(),o.value=[],u.value={},l.value=[],Ct.value={},We.value=[],Ke.value=[],ua(),F.value=!1,y?await ji(y):r.value=!1})}),wm(()=>{document.removeEventListener("click",wn),document.removeEventListener("scroll",Vs,!0),window.removeEventListener("resize",Vs),vn==null||vn(),Mt==null||Mt(),Ot==null||Ot(),hn==null||hn(),dn==null||dn()}),po(p,y=>{document.documentElement.dataset.theme=y,localStorage.setItem("diet-theme",y)},{immediate:!0});async function ha(){if(ci){i.value="";try{await BI(ci,QA)}catch(y){i.value=y instanceof Error?y.message:"Authentication failed"}}}async function Xr(){ci&&await TI(ci)}async function ls(y,d){if(b.value===y){Kt();return}b.value=y,ct.value=d.currentTarget,St.value={visibility:"hidden"},await cl(),Vs()}function Bi(y){Y.value=y,Kt()}function da(y){E.value=y,Kt()}function fu(y,d,A){Ta(y,d,A),Kt()}function Yr(y,d){Ta(y,d,""),Kt()}function zi(y,d){var m,S,G;const A=(G=(S=(m=u.value[y])==null?void 0:m.meals)==null?void 0:S[d])==null?void 0:G.mealId;return o.value.find(te=>te.id===A)}function dr(y){return y==="breakfast"||y==="snack"?"snack":"main"}function Ns(y){const d=dr(y);return o.value.filter(A=>A.category===d)}function us(y,d){var m,S,G;const A=(S=(m=u.value[y])==null?void 0:m.meals)==null?void 0:S[d];if(A)return((G=o.value.find(te=>te.id===A.mealId))==null?void 0:G.name)||A.mealName||void 0}function Hi(y){var A;Kt();const d=C(y);k.value={dateKey:d,meals:(((A=u.value[d])==null?void 0:A.extraMeals)||[]).map(m=>({...m,...m.ingredientQuantities?{ingredientQuantities:{...m.ingredientQuantities}}:{}}))},E.value="",R.value=""}function pu(){const y=k.value,d=o.value.find(A=>A.id===E.value);!y||!d||(y.meals.push({id:crypto.randomUUID(),mealId:d.id,mealName:d.name}),E.value="")}function fa(y){k.value&&(k.value.meals=k.value.meals.filter(d=>d.id!==y))}function pa(y){const d=o.value.find(A=>A.id===y.mealId);return d?d.category==="snack"?"Snack":"Main dish":"Saved dish"}function Zr(){T.value||(k.value=null)}async function Wi(){const y=k.value;if(!Be||!y||T.value)return;const d=y.meals.map(A=>{const m=o.value.find(S=>S.id===A.mealId);return{...A,mealName:(m==null?void 0:m.name)||A.mealName}});T.value=!0,R.value="";try{const A=rn(Be,"plan",y.dateKey);u.value[y.dateKey]?await Ir(A,{extraMeals:d}):await ui(A,{date:y.dateKey,extraMeals:d},{merge:!0}),k.value=null}catch(A){R.value="Unable to save extra meals. Please try again.",console.error("Unable to save extra meals:",A)}finally{T.value=!1}}function ei(y,d){if(!d){y.storeIds=[],Kt();return}y.storeIds=y.storeIds.includes(d)?y.storeIds.filter(A=>A!==d):[...y.storeIds,d]}function Ki(y){return l.value.filter(d=>y.includes(d.id)).map(d=>d.name).join(", ")}function ma(y){const d=y.length;return d?d===1?Ki(y)||"Choose stores":`${d} shops selected`:"Choose stores"}function Gi(y){return y==="unit"?"pcs":"g"}function ti(y,d){if(!y)return"";const A=d==="unit"&&Number(y)===1?"pc":Gi(d);return`${y} ${A}`}function fr(y){return Wa(y.nutrition)!==void 0}function ga(y){const d=Wa(y.nutrition);return!!d&&Object.values(d).every(A=>A!==null)}function _a(y){const d=y.ingredients.filter(A=>!A.secondary);return d.length>0&&d.every(ga)}function Ln(y,d){y.quantityUnit=d,!!y.nutrition&&Object.values(y.nutrition).some(m=>typeof m=="number")||(y.nutritionBasis=d==="g"?"100g":"unit"),Kt()}function En(y,d,A){const m=A.target.value,S=m.trim()===""?null:Number(m);S!==null&&(!Number.isFinite(S)||S<0)||(y.nutrition={..._y(),...y.nutrition||{},[d]:S})}function nn(y,d){if(y===null||!Number.isFinite(y))return"—";const A=d==="kcal"?Math.round(y):Number(y.toFixed(1));return`${new Intl.NumberFormat("en-US").format(A)} ${d}`}function ni(y,d){var te;const A=(te=y.nutrition)==null?void 0:te[d];if(typeof A!="number"||!Number.isFinite(A))return null;const m=y.quantity.trim();if(!m)return null;const S=Number(m);return!Number.isFinite(S)||S<0?null:(y.nutritionBasis||(y.quantityUnit==="unit"?"unit":"100g"))==="100g"?y.quantityUnit!=="g"?null:A*S/100:y.quantityUnit!=="unit"?null:A*S}function ya(y,d){const A=d.target.value;A!=="100g"&&A!=="unit"||y.nutritionBasis!==A&&(y.nutritionBasis=A,y.nutrition=void 0)}function je(y,d){var m;const A=(m=Wr.value)==null?void 0:m[y];return A?{min:A.min===null?null:A.min*d,max:A.max===null?null:A.max*d,goal:A.goal*d}:null}function pr(y,d=1){const A=je(y,d);if(!A)return"Set profile to calculate";const m=y==="calories"?"kcal":"g",S=G=>nn(y==="calories"?G:Math.round(G),m);return y==="calories"?`Target: ${S(A.goal)}`:y==="salt"?`Limit: < ${S(A.max??0)}`:A.min!==null&&A.max!==null?`Range: ${S(A.min)}–${S(A.max)}`:A.min!==null?`Minimum: ${S(A.min)}`:`Maximum: ${S(A.max??0)}`}function xs(y,d,A=1){const m=je(y,A);return!m||d===null||!Number.isFinite(d)||m.goal<=0?"0%":`${Math.min(100,Math.max(0,d/m.goal*100)).toFixed(1)}%`}function Fn(y,d,A=1){const m=je(y,A);return!m||d===null||!Number.isFinite(d)?"no-reference":d<(m.min??-1/0)?"below-target":d>(m.max??1/0)?"above-target":"on-target"}function si(y,d=!1){V.value=d,D.value=y||null,Se.value=y?{name:y.name,category:y.category==="snack"?"snack":"main",variable:y.variable,ingredients:as(y.ingredients).map(A=>({...A,localId:crypto.randomUUID()}))}:{name:"",category:"main",variable:!1,ingredients:[]},be.value=null,Re.value="",Et.value=!1,en.value="",b.value=null,Q.value=!0}function Qi(y){si(y,!0)}function mu(y,d){var S,G;const A=(G=(S=u.value[C(y)])==null?void 0:S.meals)==null?void 0:G[d],m=o.value.find(te=>te.id===(A==null?void 0:A.mealId));m&&A&&Qi({...m,ingredients:Ds(A,m)})}function gu(y,d){var me,de;const A=C(y),m=(de=(me=u.value[A])==null?void 0:me.meals)==null?void 0:de[d],S=o.value.find(Ce=>Ce.id===(m==null?void 0:m.mealId));if(!S||!m)return;const G=as(S.ingredients),te=Ds(m,S);se.value={dateKey:A,type:d,mealId:S.id,mealName:S.name,ingredients:G.map((Ce,at)=>{var st;return{key:yt(G,at),name:Ce.name,quantity:((st=te[at])==null?void 0:st.quantity)??Ce.quantity,baseQuantity:Ce.quantity,quantityUnit:Ce.quantityUnit}})},Ie.value=""}function va(y,d){const A=Number(tn(y.quantity,y.quantityUnit)||0),m=y.quantityUnit==="unit"?1:10,S=Math.max(0,A+d*m);y.quantity=String(Number(S.toFixed(3)))}function _u(){var y;(y=se.value)==null||y.ingredients.forEach(d=>{d.quantity=d.baseQuantity})}function cs(){Z.value||(se.value=null)}async function Un(){var G,te;const y=se.value;if(!Be||!y||Z.value)return;const d=(te=(G=u.value[y.dateKey])==null?void 0:G.meals)==null?void 0:te[y.type],A=o.value.find(me=>me.id===y.mealId);if(!d||d.mealId!==y.mealId||!A){Ie.value="This planned meal changed. Close this editor and reopen it.";return}const m=as(A.ingredients),S={};y.ingredients.forEach(me=>{const de=m.findIndex((st,kt)=>yt(m,kt)===me.key);if(de<0)return;const Ce=m[de],at=tn(me.quantity,Ce.quantityUnit);at!==Ce.quantity&&(S[me.key]=at)}),Z.value=!0,Ie.value="";try{await Ir(rn(Be,"plan",y.dateKey),{[`meals.${y.type}`]:{...d,ingredientQuantities:S}}),se.value=null}catch(me){Ie.value="Unable to save these quantities. Please try again.",console.error("Unable to save planned meal quantities:",me)}finally{Z.value=!1}}function wa(y){y.secondary&&(y.storeIds=[],y.nutrition=void 0,y.nutritionBasis=y.quantityUnit==="unit"?"unit":"100g",be.value===y.localId&&(be.value=null),b.value===`store-${y.localId}`&&Kt())}function Ea(){Se.value.ingredients.push({localId:crypto.randomUUID(),name:"",quantity:"",quantityUnit:"g",storeIds:[],secondary:!1,nutritionBasis:"100g"})}function Ia(y){Se.value.ingredients.push({localId:crypto.randomUUID(),name:y.name,quantity:y.quantity,quantityUnit:y.quantityUnit,storeIds:[...y.storeIds],nutritionBasis:y.nutritionBasis||(y.quantityUnit==="g"?"100g":"unit"),...y.nutrition?{nutrition:{...y.nutrition}}:{}})}function Ms(y){Se.value.ingredients=Se.value.ingredients.filter(d=>d.localId!==y),be.value===y&&(be.value=null)}async function yu(y){if(!Be)return;const d=!y.variable;try{await Ir(rn(Be,"meals",y.id),{variable:y.variable})}catch(A){y.variable=d,console.error("Unable to update meal variability:",A)}}async function vu(){if(!Be||!Se.value.name.trim())return;const y=Se.value.ingredients.filter(A=>A.name.trim()).map(A=>{const m=Wa(A.nutrition);return{name:A.name.trim(),quantity:tn(A.quantity,A.quantityUnit),quantityUnit:A.quantityUnit,storeIds:A.secondary?[]:[...new Set(A.storeIds)],secondary:!!A.secondary,nutritionBasis:A.nutritionBasis||(A.quantityUnit==="g"?"100g":"unit"),...!A.secondary&&m?{nutrition:m}:{}}}),d={name:Se.value.name.trim(),category:Se.value.category,ingredients:y,variable:Se.value.variable,updatedAt:eo()};D.value?await Ir(rn(Be,"meals",D.value.id),{...d,description:Ju(),tags:Ju()}):await ui(rn(Be,"meals",crypto.randomUUID()),{...d,createdAt:eo()}),Q.value=!1}async function wu(y){!Be||!confirm("Delete this meal?")||await WA(rn(Be,"meals",y.id))}async function In(y){if(!Be||!Re.value.trim())return;const d=crypto.randomUUID(),A=Re.value.trim();await ui(rn(Be,"stores",d),{name:A,createdAt:eo()});const m=Se.value.ingredients.find(S=>S.localId===y);m&&(m.storeIds=[...new Set([...m.storeIds,d])]),Re.value="",be.value=null}async function Ta(y,d,A){var te,me;if(!Be)return;const m=C(y),S=rn(Be,"plan",m),G=o.value.find(de=>de.id===A);if(G){if(G.category!==dr(d))return;const de={mealId:G.id,mealName:G.name};u.value[m]?await Ir(S,{[`meals.${d}`]:de}):await ui(S,{date:m,meals:{[d]:de}},{merge:!0});return}(me=(te=u.value[m])==null?void 0:te.meals)!=null&&me[d]&&await Ir(S,{[`meals.${d}`]:Ju()})}function ri(y){const d=new Date(X.value);d.setDate(d.getDate()+y*7),!(C(ee(d))<le)&&(X.value=d)}const ii=dt(()=>{const y=ee(I);return Y.value==="next"&&y.setDate(y.getDate()+7),Array.from({length:7},(A,m)=>{const S=new Date(y);return S.setDate(y.getDate()+m),S}).filter(A=>C(A)>=O&&C(A)>=Np)});function mr(y,d,A){const m=`${pe.value}:${y.trim().toLocaleLowerCase()}:${d||"none"}`;return A==="unit"?`${m}:unit`:m}function ba(y,d){const A=y.map(S=>Number(tn(S,d))).filter(S=>Number.isFinite(S)&&S>0);if(!A.length)return"";const m=A.reduce((S,G)=>S+G,0);return String(Number(m.toFixed(3)))}const hs=dt(()=>{const y=new Map;for(const m of ii.value){const S=u.value[C(m)],G=[...Object.values((S==null?void 0:S.meals)||{}).filter(te=>!!te),...(S==null?void 0:S.extraMeals)||[]];for(const te of G){const me=o.value.find(de=>de.id===te.mealId);if(!(!me||me.variable))for(const de of Ds(te,me)){if(de.secondary)continue;const Ce=de.name.trim();if(!Ce)continue;const at=de.quantityUnit||"g",st=Sa(Ce),kt=`${st}:${at}`,Tn=y.get(kt);Tn?(Tn.occurrences+=1,de.storeIds.forEach(yr=>Tn.storeIds.add(yr)),de.quantity.trim()&&Tn.quantities.push(de.quantity.trim())):y.set(kt,{name:Ce,ingredientKey:st,quantityUnit:at,storeIds:new Set(de.storeIds),quantities:de.quantity.trim()?[de.quantity.trim()]:[],occurrences:1})}}}const d=new Map;for(const m of y.values()){const S=d.get(m.ingredientKey)||new Set;m.storeIds.forEach(G=>S.add(G)),d.set(m.ingredientKey,S)}const A=new Map(ln.value.map((m,S)=>[m.id,S]));return[...y.values()].map(m=>{const S=d.get(m.ingredientKey)||m.storeIds,G=ln.value.filter(Ce=>S.has(Ce.id)),te=G[0],me=(te==null?void 0:te.id)||"",de=mr(m.name,me,m.quantityUnit);return{...m,storeIds:G.map(Ce=>Ce.id),storeOptions:G,storeId:me,storeName:(te==null?void 0:te.name)||"No store",quantity:ba(m.quantities,m.quantityUnit),key:de,status:Ct.value[de]||G.map(Ce=>mr(m.name,Ce.id,m.quantityUnit)).map(Ce=>Ct.value[Ce]).find(Boolean)||"buy"}}).sort((m,S)=>(A.get(m.storeId)??Number.MAX_SAFE_INTEGER)-(A.get(S.storeId)??Number.MAX_SAFE_INTEGER)||m.storeName.localeCompare(S.storeName)||m.name.localeCompare(S.name))}),gr=dt(()=>{const y=new Map;for(const A of hs.value){const m=y.get(A.storeId)||[];m.push(A),y.set(A.storeId,m)}const d=new Map(ln.value.map((A,m)=>[A.id,m]));return[...y.entries()].sort(([A],[m])=>(d.get(A)??Number.MAX_SAFE_INTEGER)-(d.get(m)??Number.MAX_SAFE_INTEGER)).map(([A,m])=>{var S;return{id:A,name:((S=l.value.find(G=>G.id===A))==null?void 0:S.name)||"No store",items:m}})}),Ji=dt(()=>gr.value.map(y=>({...y,items:y.items.filter(d=>!J.value||d.status!=="home")})).filter(y=>y.items.length>0));async function _r(y,d){Be&&(Ct.value={...Ct.value,[y]:d},await ui(rn(Be,"shoppingLists","current"),{statuses:Ct.value,updatedAt:eo()},{merge:!0}))}function et(){Ke.value=ln.value.map(y=>y.id),_n.value=!0}function Aa(y,d){const A=y+d;if(A<0||A>=Ke.value.length)return;const m=[...Ke.value];[m[y],m[A]]=[m[A],m[y]],Ke.value=m}async function Eu(){if(!Be)return;const y=[...We.value],d=[...new Set(Ke.value.filter(A=>l.value.some(m=>m.id===A)))];l.value.forEach(A=>{d.includes(A.id)||d.push(A.id)}),We.value=d;try{await ui(rn(Be,"shoppingLists","current"),{storePriorityOrder:d,updatedAt:eo()},{merge:!0}),_n.value=!1}catch(A){We.value=y,console.error("Unable to save global store priority:",A)}}function Sa(y){return encodeURIComponent(y.trim().toLocaleLowerCase()).replace(/\./g,"%2E")}return(y,d)=>{var A;return ue(my)?r.value?(L(),q("div",qS,[...d[47]||(d[47]=[_("div",{class:"loader"},null,-1),_("p",null,"Loading…",-1)])])):n.value?s.value?(L(),q("div",GS,[_("header",QS,[_("div",JS,[_("div",XS,[_("div",YS,[ce(ue(Vp),{size:18})]),_("span",ZS,[d[54]||(d[54]=_("span",{class:"brand-name"},[lt("diet"),_("span",{class:"brand-dot"},".")],-1)),_("span",eC,"v"+M(ue(e)),1)])]),_("div",tC,M(ve(new Date)),1),_("div",nC,[_("button",{class:"icon-btn",onClick:d[0]||(d[0]=m=>p.value=p.value==="dark"?"light":"dark"),title:p.value==="dark"?"Light mode":"Dark mode"},[p.value==="dark"?(L(),Tt(ue(MS),{key:0})):(L(),Tt(ue(IS),{key:1}))],8,sC),_("button",{class:"icon-btn",onClick:Xr,title:"Sign out"},[ce(ue(wS))])])]),_("nav",rC,[(L(),q(Ve,null,tt(["home","meals","shopping","insights"],m=>_("button",{key:m,class:Oe(["top-nav-item",{active:h.value===m}]),onClick:S=>h.value=m},[m==="home"?(L(),Tt(ue(Cp),{key:0})):m==="meals"?(L(),Tt(ue(bp),{key:1})):m==="shopping"?(L(),Tt(ue(Rp),{key:2})):(L(),Tt(ue(rS),{key:3})),_("span",null,M(Hr[m]),1)],10,iC)),64))])]),_("main",oC,[h.value==="home"?(L(),q("section",aC,[_("div",lC,[d[55]||(d[55]=_("h1",null,M("Home"),-1)),_("div",uC,[_("div",cC,[_("button",{type:"button",class:Oe(["mobile-plan-view-button",{active:P.value==="inline"}]),"aria-pressed":P.value==="inline",title:"Inline view","aria-label":"Inline view",onClick:d[1]||(d[1]=m=>P.value="inline")},[ce(ue(yS),{size:16})],10,hC),_("button",{type:"button",class:Oe(["mobile-plan-view-button",{active:P.value==="grid"}]),"aria-pressed":P.value==="grid",title:"Grid view","aria-label":"Grid view",onClick:d[2]||(d[2]=m=>P.value="grid")},[ce(ue(gS),{size:16})],10,dC)]),_("button",{class:"icon-btn plan-arrow",title:"Previous week",disabled:!Pe.value,onClick:d[3]||(d[3]=m=>ri(-1))},[ce(ue(Ap))],8,fC),_("div",pC,M(Wt.value),1),_("button",{class:"icon-btn plan-arrow",title:"Next week",onClick:d[4]||(d[4]=m=>ri(1))},[ce(ue(br))])])]),_("div",{class:Oe(["plan-day-list",{"plan-day-list-grid":P.value==="grid"}])},[(L(!0),q(Ve,null,tt(_t.value,m=>{var S,G;return L(),q("article",{key:C(m),"data-day-key":C(m),class:Oe(["plan-day-row",{"plan-day-row-today":C(m)===ue(O),"plan-day-row-focused":C(m)===H.value}])},[_("header",gC,[_("div",null,[_("span",_C,M(new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(m)),1),_("h2",null,M(ge(m)),1)]),_("div",yC,[P.value==="inline"?(L(),q("button",{key:0,type:"button",class:"secondary-btn small-btn day-extra-meals-trigger",onClick:te=>Hi(m)},[ce(ue(to),{size:14}),d[56]||(d[56]=_("span",null,M("Extra meals"),-1)),_("span",wC,M(((G=(S=u.value[C(m)])==null?void 0:S.extraMeals)==null?void 0:G.length)||0),1)],8,vC)):ye("",!0),C(m)===ue(O)?(L(),q("span",EC,M("Today"))):ye("",!0)])]),_("div",IC,[(L(),q(Ve,null,tt(cn,(te,me)=>{var de,Ce,at;return _("div",{key:te,class:"plan-meal-slot"},[_("div",TC,[_("span",bC,M(yn[te]),1),_("span",AC,M(ur[me]),1)]),_("div",SC,[_("div",{class:"custom-select-wrap day-meal-select",onClick:d[6]||(d[6]=It(()=>{},["stop"]))},[_("button",{class:"custom-select-trigger","aria-expanded":b.value===`plan-${C(m)}-${te}`,onClick:st=>ls(`plan-${C(m)}-${te}`,st)},[_("span",null,M(us(C(m),te)||"-"),1),ce(ue(br),{class:"select-chevron",size:15})],8,CC),(L(),Tt(Yi,{to:"body"},[b.value===`plan-${C(m)}-${te}`?(L(),q("div",{key:0,class:"custom-select-menu dropdown-menu-portal",style:qn(St.value),onClick:d[5]||(d[5]=It(()=>{},["stop"]))},[(L(!0),q(Ve,null,tt(Ns(te),st=>{var kt,Tn;return L(),q("button",{key:st.id,class:Oe(["custom-select-option",{selected:((Tn=(kt=u.value[C(m)])==null?void 0:kt.meals[te])==null?void 0:Tn.mealId)===st.id}]),onClick:yr=>fu(m,te,st.id)},M(st.name),11,kC)}),128)),Ns(te).length?ye("",!0):(L(),q("div",RC,"No "+M(dr(te)==="snack"?"snack":"main dish")+" dishes available. Add one in Meals.",1))],4)):ye("",!0)]))]),zi(C(m),te)?(L(),q("div",PC,[P.value!=="grid"?(L(),q("button",{key:0,type:"button",class:Oe(["icon-btn day-meal-adjust-btn",{"has-adjustments":Object.keys(((Ce=(de=u.value[C(m)])==null?void 0:de.meals[te])==null?void 0:Ce.ingredientQuantities)||{}).length>0}]),title:"Adjust quantities for this occurrence","aria-label":"Adjust quantities for this occurrence",disabled:!((at=zi(C(m),te))!=null&&at.ingredients.length),onClick:st=>gu(m,te)},[ce(ue(kp),{size:14})],10,DC)):ye("",!0),P.value!=="grid"?(L(),q(Ve,{key:1},[_("button",{type:"button",class:"icon-btn day-meal-view-btn",title:"View meal","aria-label":"View meal",onClick:st=>mu(m,te)},[ce(ue(Sp),{size:15})],8,VC),_("button",{type:"button",class:"icon-btn clear-meal-btn",title:"Clear meal","aria-label":"Clear meal",onClick:st=>Yr(m,te)},[ce(ue(Ar),{size:15})],8,NC)],64)):ye("",!0)])):ye("",!0)])])}),64))])],10,mC)}),128))],2)])):h.value==="meals"?(L(),q("section",xC,[_("div",MC,[d[60]||(d[60]=_("h1",null,M("Meals"),-1)),_("div",OC,[_("label",LC,[Gt(_("input",{"onUpdate:modelValue":d[7]||(d[7]=m=>w.value=m),type:"checkbox"},null,512),[[Fa,w.value]]),d[57]||(d[57]=_("span",{class:"meals-filter-switch","aria-hidden":"true"},[_("span")],-1)),d[58]||(d[58]=_("span",null,M("Exclude variable meals"),-1))]),_("div",FC,[ce(ue(SS),{size:17}),Gt(_("input",{"onUpdate:modelValue":d[8]||(d[8]=m=>g.value=m),placeholder:"Search meals…"},null,512),[[ps,g.value]])]),_("button",{class:"primary-btn",onClick:d[9]||(d[9]=m=>si())},[ce(ue(to),{size:17}),d[59]||(d[59]=lt(M("Add meal"),-1))])])]),nt.value.length?(L(),q("div",UC,[(L(!0),q(Ve,null,tt(nt.value,(m,S)=>(L(),q("article",{key:m.id,class:"meal-row"},[_("div",$C,M(String(S+1).padStart(2,"0")),1),_("div",qC,[_("h3",{class:Oe(["meal-title",{"meal-title-warning":!_a(m)}])},[lt(M(m.name)+" ",1),_("span",{class:Oe(["meal-category-tag",m.category==="snack"?"meal-category-tag-snack":"meal-category-tag-main"])},M(m.category==="snack"?"Snack":"Main dish"),3),_a(m)?(L(),q("span",jC,[ce(ue(hi),{size:15})])):ye("",!0)],2),m.ingredients.length?(L(),q("div",BC,[(L(!0),q(Ve,null,tt(m.ingredients,G=>(L(),q("span",{key:`${G.name}-${G.storeIds.join(",")}`,class:"ingredient-chip"},[lt(M(G.name),1),G.quantity?(L(),q("small",zC,M(ti(G.quantity,G.quantityUnit)),1)):ye("",!0),G.storeIds.length?(L(),q("small",HC,"· "+M(Ki(G.storeIds)),1)):ye("",!0)]))),128))])):ye("",!0)]),_("div",WC,[_("div",KC,[_("label",GC,[Gt(_("input",{"onUpdate:modelValue":G=>m.variable=G,type:"checkbox","aria-label":"Variable",onChange:G=>yu(m)},null,40,QC),[[Fa,m.variable]]),d[61]||(d[61]=_("span",{class:"meal-variable-switch","aria-hidden":"true"},[_("span")],-1)),d[62]||(d[62]=_("span",null,M("Variable"),-1))]),_("div",JC,[d[63]||(d[63]=_("div",{class:"frequency-label"},M("This week"),-1)),_("strong",{class:Oe(qi(Gr(m.id)))},M(Gr(m.id)),3)]),_("div",XC,[d[64]||(d[64]=_("div",{class:"frequency-label"},M("Average per week"),-1)),_("strong",{class:Oe(qi(On(m.id)))},M(On(m.id)),3)])]),_("div",YC,[_("button",{type:"button",class:"icon-btn meal-action-btn meal-action-view",title:"View meal","aria-label":"View meal",onClick:G=>Qi(m)},[ce(ue(Sp))],8,ZC),_("button",{type:"button",class:"icon-btn meal-action-btn meal-action-edit",title:"Edit meal","aria-label":"Edit meal",onClick:G=>si(m)},[ce(ue(kp))],8,ek),_("button",{type:"button",class:"icon-btn meal-action-btn meal-action-delete",title:"Delete","aria-label":"Delete",onClick:G=>wu(m)},[ce(ue(Yu))],8,tk)])])]))),128))])):(L(),q("div",nk,[_("div",sk,[ce(ue(bp))]),d[65]||(d[65]=_("h3",null,M("No meals yet. Add your first dish."),-1)),_("button",{class:"text-btn",onClick:d[10]||(d[10]=m=>si())},M("Add meal")+" +")]))])):h.value==="insights"?(L(),q("section",rk,[_("div",ik,[d[66]||(d[66]=_("div",null,[_("h1",null,M("Insights")),_("p",{class:"insights-intro"},M("Daily and weekly nutrition compared with estimated reference values."))],-1)),_("div",ok,[_("button",{type:"button",class:"secondary-btn small-btn",onClick:d[11]||(d[11]=m=>F.value=!F.value)},[ce(ue(Pp),{size:15}),lt(" "+M(F.value?"Close profile":os.value?"Edit reference profile":"Set reference profile"),1)])])]),F.value?(L(),q("section",ak,[_("form",{class:"nutrition-profile-form",onSubmit:It(ca,["prevent"])},[_("div",lk,[_("label",null,[d[67]||(d[67]=lt("Weight (kg) ",-1)),Gt(_("input",{"onUpdate:modelValue":d[12]||(d[12]=m=>N.value.weightKg=m),type:"number",min:"20",max:"300",step:"0.1",required:""},null,512),[[ps,N.value.weightKg,void 0,{number:!0}]])]),_("label",null,[d[68]||(d[68]=lt("Height (cm) ",-1)),Gt(_("input",{"onUpdate:modelValue":d[13]||(d[13]=m=>N.value.heightCm=m),type:"number",min:"120",max:"230",step:"0.1",required:""},null,512),[[ps,N.value.heightCm,void 0,{number:!0}]])]),_("label",null,[d[69]||(d[69]=lt("Age ",-1)),Gt(_("input",{"onUpdate:modelValue":d[14]||(d[14]=m=>N.value.age=m),type:"number",min:"19",max:"78",step:"1",required:"",placeholder:"Years"},null,512),[[ps,N.value.age,void 0,{number:!0}]])]),_("label",null,[d[71]||(d[71]=lt("Sex used in the estimate ",-1)),Gt(_("select",{"onUpdate:modelValue":d[15]||(d[15]=m=>N.value.sex=m),required:""},[...d[70]||(d[70]=[_("option",{value:"",disabled:""},"Select",-1),_("option",{value:"female"},"Female",-1),_("option",{value:"male"},"Male",-1)])],512),[[qd,N.value.sex]])]),_("label",null,[d[73]||(d[73]=lt("Activity level ",-1)),Gt(_("select",{"onUpdate:modelValue":d[16]||(d[16]=m=>N.value.activityLevel=m)},[...d[72]||(d[72]=[_("option",{value:"sedentary"},"Sedentary · little or no exercise",-1),_("option",{value:"light"},"Light · 1–3 days/week",-1),_("option",{value:"moderate"},"Moderate · 3–5 days/week",-1),_("option",{value:"high"},"High · 6–7 days/week",-1)])],512),[[qd,N.value.activityLevel]])])]),_("div",uk,[d[74]||(d[74]=_("p",{class:"nutrition-profile-note"},"Calories use the Mifflin–St Jeor estimate and an activity factor. Nutrient references follow EFSA adult reference ranges and WHO salt guidance.",-1)),_("div",ck,[_("span",hk,M(ne.value),1),_("button",{class:"primary-btn small-btn",type:"submit",disabled:!os.value||$.value},M($.value?"Saving…":"Save profile"),9,dk)])])],32)])):ye("",!0),_("section",fk,[_("div",pk,[d[75]||(d[75]=_("h2",null,M("Weekly nutrition"),-1)),_("div",mk,[_("button",{class:"icon-btn plan-arrow",title:"Previous week","aria-label":"Previous week",disabled:!Pe.value,onClick:d[17]||(d[17]=m=>ri(-1))},[ce(ue(Ap))],8,gk),_("div",_k,M(Wt.value),1),_("button",{class:"icon-btn plan-arrow",title:"Next week","aria-label":"Next week",onClick:d[18]||(d[18]=m=>ri(1))},[ce(ue(br))])])]),_("div",yk,[(L(!0),q(Ve,null,tt(ot.value,m=>(L(),q("article",{key:m.key,class:Oe(["insight-metric-card",Fn(m.key,ht.value[m.key].value,7)])},[_("span",null,M(m.label),1),_("strong",null,M(nn(ht.value[m.key].value,m.unit)),1),_("small",null,M(pr(m.key,7)),1),_("div",{class:Oe(["insight-progress",Fn(m.key,ht.value[m.key].value,7)]),"aria-hidden":"true"},[_("span",{style:qn({width:xs(m.key,ht.value[m.key].value,7)})},null,4)],2)],2))),128))])]),_("section",vk,[d[76]||(d[76]=_("div",{class:"insights-section-heading"},[_("h2",null,M("Daily and meal breakdown")),_("span",null,M("Values include recipe quantities and one-off adjustments made in Home."))],-1)),_("div",wk,[(L(!0),q(Ve,null,tt(Ps.value,m=>(L(),q("article",{key:m.key,class:"insight-day-card"},[_("header",Ek,[_("div",null,[_("span",null,M(new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(m.date)),1),_("h3",null,M(ge(m.date)),1)])]),_("div",Ik,[(L(!0),q(Ve,null,tt(ot.value,S=>(L(),q("article",{key:S.key,class:Oe(["insight-daily-reference-item",Fn(S.key,m.nutrition[S.key].value)])},[_("small",null,M(S.shortLabel),1),_("strong",null,M(nn(m.nutrition[S.key].value,S.unit)),1),_("span",null,M(pr(S.key)),1),_("div",{class:Oe(["insight-progress",Fn(S.key,m.nutrition[S.key].value)]),"aria-hidden":"true"},[_("span",{style:qn({width:xs(S.key,m.nutrition[S.key].value)})},null,4)],2)],2))),128))]),m.meals.length?(L(),q("div",Tk,[(L(!0),q(Ve,null,tt(m.meals,S=>(L(),q("article",{key:S.key,class:"insight-meal-row"},[_("div",bk,[_("span",null,M(S.label),1),_("strong",null,M(S.name),1)]),_("div",Ak,[(L(!0),q(Ve,null,tt(ot.value,G=>(L(),q("span",{key:G.key},[_("small",null,M(G.shortLabel),1),_("strong",null,M(nn(S.nutrition[G.key].value,G.unit)),1)]))),128))])]))),128))])):(L(),q("p",Sk,M("No meals planned for this day.")))]))),128))])])])):(L(),q("section",Ck,[_("div",kk,[d[79]||(d[79]=_("h1",null,M("Shopping"),-1)),_("div",Rk,[_("label",Pk,[Gt(_("input",{"onUpdate:modelValue":d[19]||(d[19]=m=>J.value=m),type:"checkbox"},null,512),[[Fa,J.value]]),d[77]||(d[77]=_("span",{class:"shopping-filter-switch","aria-hidden":"true"},[_("span")],-1)),d[78]||(d[78]=_("span",{class:"shopping-filter-label"},M("Exclude already at home"),-1))]),_("div",Dk,[_("div",{class:"custom-select-wrap shopping-week-selector",onClick:d[24]||(d[24]=It(()=>{},["stop"]))},[_("button",{class:"custom-select-trigger","aria-expanded":b.value==="shopping-week",onClick:d[20]||(d[20]=m=>ls("shopping-week",m))},[_("span",null,M(Y.value==="this"?"This week":"Next week"),1),ce(ue(br),{class:"select-chevron",size:15})],8,Vk),(L(),Tt(Yi,{to:"body"},[b.value==="shopping-week"?(L(),q("div",{key:0,class:"custom-select-menu dropdown-menu-portal",style:qn(St.value),onClick:d[23]||(d[23]=It(()=>{},["stop"]))},[_("button",{class:Oe(["custom-select-option",{selected:Y.value==="this"}]),onClick:d[21]||(d[21]=m=>Bi("this"))},M("This week"),2),_("button",{class:Oe(["custom-select-option",{selected:Y.value==="next"}]),onClick:d[22]||(d[22]=m=>Bi("next"))},M("Next week"),2)],4)):ye("",!0)]))]),_("button",{class:"secondary-btn store-priority-trigger",type:"button",title:"Store priorities","aria-label":"Store priorities",onClick:et},[ce(ue(Pp),{size:16})])])])]),Ji.value.length?(L(),q("div",Nk,[(L(!0),q(Ve,null,tt(Ji.value,m=>(L(),q("section",{key:m.id||"no-store",class:"shopping-store-group"},[_("header",xk,[ce(ue(Dp),{size:17}),_("h2",null,M(m.name),1),_("span",null,M(m.items.length),1)]),(L(!0),q(Ve,null,tt(m.items,S=>(L(),q("article",{key:S.key,class:"shopping-item-row"},[_("div",Mk,[_("h3",null,M(S.name),1),_("p",null,[S.quantity?(L(),q("span",Ok,M(ti(S.quantity,S.quantityUnit)),1)):ye("",!0),!S.quantity&&S.occurrences>1?(L(),q("span",Lk,M(S.occurrences)+"×",1)):ye("",!0)])]),_("div",{class:"shopping-status-control",role:"group","aria-label":S.name},[_("button",{class:Oe({selected:S.status==="home"}),onClick:G=>_r(S.key,"home")},[ce(ue(Cp),{size:14}),d[80]||(d[80]=_("span",null,M("Already at home"),-1))],10,Uk),_("button",{class:Oe({selected:S.status==="bought"}),onClick:G=>_r(S.key,"bought")},[ce(ue(hi),{size:14}),d[81]||(d[81]=_("span",null,M("Bought"),-1))],10,$k),_("button",{class:Oe({selected:S.status==="buy"}),onClick:G=>_r(S.key,"buy")},[ce(ue(RS),{size:14}),d[82]||(d[82]=_("span",null,M("To buy"),-1))],10,qk)],8,Fk)]))),128))]))),128))])):(L(),q("div",jk,[ce(ue(Rp),{size:30}),_("h3",null,M(hs.value.length&&J.value?"Everything is already at home":"Nothing to buy yet"),1),_("p",Bk,M(hs.value.length&&J.value?"Turn off the filter to see all planned ingredients.":"Add ingredients to meals and schedule them this week."),1)]))]))]),k.value?(L(),q("div",{key:0,class:"modal-backdrop extra-meals-modal-backdrop",onClick:It(Zr,["self"])},[_("section",zk,[_("div",Hk,[_("div",null,[_("p",Wk,"HOME · "+M(ve(ae(k.value.dateKey))),1),d[83]||(d[83]=_("h2",null,M("Extra meals"),-1)),d[84]||(d[84]=_("p",{class:"extra-meals-modal-description"},"Add additional dishes to this day without replacing breakfast, lunch, snack or dinner.",-1))]),_("button",{type:"button",class:"icon-btn","aria-label":"Close",disabled:T.value,onClick:Zr},[ce(ue(Ar))],8,Kk)]),_("section",Gk,[_("div",Qk,[d[85]||(d[85]=_("h3",null,M("Added to this day"),-1)),_("span",null,M(k.value.meals.length),1)]),k.value.meals.length?(L(),q("div",Jk,[(L(!0),q(Ve,null,tt(k.value.meals,m=>(L(),q("article",{key:m.id,class:"extra-meal-row"},[_("div",Xk,[_("strong",null,M(m.mealName),1),_("small",null,M(pa(m)),1)]),_("button",{type:"button",class:"icon-btn extra-meal-remove-btn","aria-label":"Remove "+m.mealName,title:"Remove",disabled:T.value,onClick:S=>fa(m.id)},[ce(ue(Yu),{size:15})],8,Yk)]))),128))])):(L(),q("p",Zk,"No extra meals added for this day yet."))]),_("div",eR,[_("div",tR,[d[86]||(d[86]=lt(M("Choose a dish from Meals")+" ",-1)),_("div",{class:"custom-select-wrap extra-meal-select",onClick:d[27]||(d[27]=It(()=>{},["stop"]))},[_("button",{type:"button",class:"custom-select-trigger","aria-label":"Choose a dish from Meals","aria-expanded":b.value==="extra-meal-picker",disabled:T.value||!o.value.length,onClick:d[25]||(d[25]=m=>ls("extra-meal-picker",m))},[_("span",null,M(((A=o.value.find(m=>m.id===E.value))==null?void 0:A.name)||"Select a dish"),1),ce(ue(br),{class:"select-chevron",size:15})],8,nR),(L(),Tt(Yi,{to:"body"},[b.value==="extra-meal-picker"?(L(),q("div",{key:0,class:"custom-select-menu dropdown-menu-portal",style:qn(St.value),onClick:d[26]||(d[26]=It(()=>{},["stop"]))},[(L(!0),q(Ve,null,tt(o.value,m=>(L(),q("button",{key:m.id,type:"button",class:Oe(["custom-select-option",{selected:E.value===m.id}]),onClick:S=>da(m.id)},M(m.name)+" · "+M(m.category==="snack"?"Snack":"Main dish"),11,sR))),128))],4)):ye("",!0)]))])]),_("button",{type:"button",class:"secondary-btn extra-meal-add-btn",disabled:!E.value||T.value,onClick:pu},[ce(ue(to),{size:15}),d[87]||(d[87]=lt(M("Add meal"),-1))],8,rR)]),o.value.length?ye("",!0):(L(),q("p",iR,"Add dishes in Meals before creating extra meals.")),R.value?(L(),q("p",oR,M(R.value),1)):ye("",!0),_("div",aR,[_("button",{type:"button",class:"secondary-btn",disabled:T.value,onClick:Zr},M("Cancel"),8,lR),_("button",{type:"button",class:"primary-btn",disabled:T.value,onClick:Wi},M(T.value?"Saving…":"Save extra meals"),9,uR)])])])):ye("",!0),se.value?(L(),q("div",{key:1,class:"modal-backdrop planned-meal-adjustment-backdrop",onClick:It(cs,["self"])},[_("section",cR,[_("div",hR,[_("div",null,[_("p",dR,"HOME · "+M(yn[se.value.type]),1),_("h2",null,M(se.value.mealName),1),d[88]||(d[88]=_("p",{class:"planned-meal-adjustment-intro"},"Adjust each ingredient for this planned meal only. The saved recipe in Meals will not change.",-1))]),_("button",{type:"button",class:"icon-btn","aria-label":"Close",disabled:Z.value,onClick:cs},[ce(ue(Ar))],8,fR)]),_("form",{onSubmit:It(Un,["prevent"])},[se.value.ingredients.length?(L(),q("div",pR,[(L(!0),q(Ve,null,tt(se.value.ingredients,m=>(L(),q("article",{key:m.key,class:"planned-ingredient-adjustment"},[_("div",mR,[_("strong",null,M(m.name),1),_("small",null,M(m.quantityUnit==="unit"?"Pieces · ±1":"Grams · ±10"),1)]),_("div",gR,[_("button",{type:"button","aria-label":"Decrease "+m.name,disabled:Number(m.quantity)<=0||!m.quantity,onClick:S=>va(m,-1)},"−",8,_R),Gt(_("input",{"onUpdate:modelValue":S=>m.quantity=S,type:"number",min:"0",step:m.quantityUnit==="unit"&&Number.isInteger(Number(m.baseQuantity))?1:"any",inputmode:m.quantityUnit==="unit"?"numeric":"decimal","aria-label":m.name+" quantity"},null,8,yR),[[ps,m.quantity]]),_("button",{type:"button","aria-label":"Increase "+m.name,onClick:S=>va(m,1)},"+",8,vR)])]))),128))])):(L(),q("p",wR,"This meal has no ingredients to adjust.")),d[89]||(d[89]=_("p",{class:"planned-meal-adjustment-note"},"Changes are stored on this date and meal slot, and are included in Insights and Shopping. They are never written to the Meals recipe.",-1)),_("div",ER,[Ne.value?(L(),q("button",{key:0,type:"button",class:"secondary-btn small-btn",disabled:Z.value,onClick:_u},"Restore recipe quantities",8,IR)):ye("",!0),Ie.value?(L(),q("span",TR,M(Ie.value),1)):ye("",!0),_("div",bR,[_("button",{type:"button",class:"secondary-btn",disabled:Z.value,onClick:cs},M("Cancel"),8,AR),_("button",{type:"submit",class:"primary-btn",disabled:Z.value||!se.value.ingredients.length},M(Z.value?"Saving…":"Save for this occurrence"),9,SR)])])],32)])])):ye("",!0),_n.value?(L(),q("div",{key:2,class:"modal-backdrop",onClick:d[30]||(d[30]=It(m=>_n.value=!1,["self"]))},[_("section",CR,[_("div",kR,[d[90]||(d[90]=_("div",null,[_("p",{class:"eyebrow"},M("Shopping")),_("h2",null,M("Store priorities")),_("p",{class:"modal-description"},M("Set one global order for your shops. Items available in multiple shops will be assigned to the highest-priority shop available."))],-1)),_("button",{class:"icon-btn","aria-label":"Close",onClick:d[28]||(d[28]=m=>_n.value=!1)},[ce(ue(Ar))])]),un.value.length?(L(),q("div",RR,[d[91]||(d[91]=_("p",{class:"priority-order-hint"},M("Move shops up or down. Shops higher in the list are preferred whenever an ingredient is available in more than one place."),-1)),(L(!0),q(Ve,null,tt(un.value,(m,S)=>(L(),q("article",{key:m.id,class:"store-priority-row"},[_("span",PR,M(String(S+1).padStart(2,"0")),1),_("div",DR,[_("h3",null,M(m.name),1),_("p",null,M(S===0?"First choice":`Priority #${S+1}`),1)]),_("div",VR,[_("button",{type:"button",class:"icon-btn priority-move-btn",disabled:S===0,"aria-label":"Move shop up",title:"Move shop up",onClick:G=>Aa(S,-1)},[ce(ue(dS),{size:16})],8,NR),_("button",{type:"button",class:"icon-btn priority-move-btn",disabled:S===un.value.length-1,"aria-label":"Move shop down",title:"Move shop down",onClick:G=>Aa(S,1)},[ce(ue(lS),{size:16})],8,xR)])]))),128))])):(L(),q("div",MR,[ce(ue(Dp),{size:26}),d[92]||(d[92]=_("h3",null,M("No shops yet. Add the places where you shop."),-1)),d[93]||(d[93]=_("p",null,M("Add shops from the ingredient editor. Their global priority can be set here."),-1))])),_("div",OR,[_("button",{type:"button",class:"secondary-btn",onClick:d[29]||(d[29]=m=>_n.value=!1)},M("Cancel")),_("button",{type:"button",class:"primary-btn",disabled:!un.value.length,onClick:Eu},M("Save"),8,LR)])])])):ye("",!0),Q.value?(L(),q("div",{key:3,class:"modal-backdrop",onClick:d[43]||(d[43]=It(m=>Q.value=!1,["self"]))},[_("section",{class:Oe(["meal-modal",{"meal-view-modal":V.value}])},[_("div",FR,[_("div",null,[d[94]||(d[94]=_("p",{class:"eyebrow"},"MEAL LIBRARY",-1)),_("h2",null,M(V.value?Se.value.name:D.value?"Edit meal":"Add meal"),1)]),_("button",{class:"icon-btn","aria-label":"Close",onClick:d[31]||(d[31]=m=>Q.value=!1)},[ce(ue(Ar))])]),_("form",{onSubmit:It(vu,["prevent"])},[V.value?(L(),q("div",UR,[d[95]||(d[95]=_("div",{class:"ingredients-editor-heading meal-view-section-heading"},[_("h3",null,M("Ingredients"))],-1)),Se.value.ingredients.length?ye("",!0):(L(),q("p",$R,M("No ingredients added yet."))),(L(!0),q(Ve,null,tt(Se.value.ingredients,m=>(L(),q("article",{key:m.localId,class:Oe(["meal-view-ingredient",fr(m)?"has-nutrition":"missing-nutrition"])},[_("div",qR,[_("h3",null,M(m.name),1),m.secondary?(L(),q("span",jR,"Secondary")):ye("",!0),m.quantity?(L(),q("span",BR,M(ti(m.quantity,m.quantityUnit)),1)):ye("",!0)]),m.secondary?ye("",!0):(L(),q("div",zR,[_("div",HR,M("Nutrition values ("+(m.nutritionBasis==="unit"?"per unit":"per 100g")+")"),1),fr(m)?(L(),q("div",WR,[(L(!0),q(Ve,null,tt(ot.value,S=>{var G;return L(),q("span",{key:S.key},[_("small",null,M(S.shortLabel),1),_("strong",null,M(nn(ni(m,S.key),S.unit)),1),_("small",KR,"("+M(nn(((G=m.nutrition)==null?void 0:G[S.key])??null,S.unit))+" / "+M(m.nutritionBasis==="unit"?"unit":"100g")+")",1)])}),128))])):(L(),q("p",GR,M("Not enough data")))]))],2))),128))])):(L(),q("fieldset",QR,[_("label",JR,[d[96]||(d[96]=lt(M("Meal name"),-1)),Gt(_("input",{"onUpdate:modelValue":d[32]||(d[32]=m=>Se.value.name=m),required:"",maxlength:"90",autofocus:""},null,512),[[ps,Se.value.name]])]),_("div",XR,[d[97]||(d[97]=_("span",null,M("Dish type"),-1)),_("div",YR,[_("button",{type:"button",class:Oe({active:Se.value.category==="main"}),"aria-pressed":Se.value.category==="main",onClick:d[33]||(d[33]=m=>Se.value.category="main")},M("Main dish"),10,ZR),_("button",{type:"button",class:Oe({active:Se.value.category==="snack"}),"aria-pressed":Se.value.category==="snack",onClick:d[34]||(d[34]=m=>Se.value.category="snack")},M("Snack"),10,eP)])]),_("div",{class:Oe(["ingredients-editor",{"ingredients-editor-create":!D.value}])},[_("div",tP,[d[99]||(d[99]=_("h3",null,M("Ingredients"),-1)),_("div",nP,[V.value?ye("",!0):(L(),q("button",{key:0,type:"button",class:"secondary-btn small-btn","aria-expanded":Et.value,onClick:d[35]||(d[35]=m=>{Et.value=!Et.value,Et.value||(en.value="")})},"Reuse existing",8,sP)),V.value?ye("",!0):(L(),q("button",{key:1,type:"button",class:"secondary-btn small-btn",onClick:Ea},[ce(ue(to),{size:15}),d[98]||(d[98]=lt(M("Add ingredient"),-1))]))])]),!V.value&&Et.value?(L(),q("div",rP,[_("label",iP,[d[100]||(d[100]=lt(" Search saved ingredients ",-1)),Gt(_("input",{"onUpdate:modelValue":d[36]||(d[36]=m=>en.value=m),type:"search",placeholder:"Ingredient name…"},null,512),[[ps,en.value]])]),He.value.length?(L(),q("div",oP,[(L(!0),q(Ve,null,tt(He.value,m=>(L(),q("article",{key:m.key,class:"reusable-ingredient-option"},[_("div",aP,[_("div",lP,[_("strong",null,M(m.name),1),_("span",null,M(ti(m.quantity,m.quantityUnit)||"No quantity saved"),1)]),_("p",uP,"From "+M(m.sourceMeals.join(", ")),1),fr(m)?(L(),q("div",cP,[_("small",null,M(m.nutritionBasis==="unit"?"Per unit":"Per 100 g"),1),(L(!0),q(Ve,null,tt(ot.value,S=>{var G,te;return L(),q(Ve,{key:S.key},[typeof((G=m.nutrition)==null?void 0:G[S.key])=="number"?(L(),q("span",hP,M(S.shortLabel)+" "+M(nn(((te=m.nutrition)==null?void 0:te[S.key])??null,S.unit)),1)):ye("",!0)],64)}),128))])):(L(),q("small",dP,"Nutrition values not saved"))]),_("button",{type:"button",class:"secondary-btn small-btn reusable-ingredient-add",onClick:S=>Ia(m)},"Add",8,fP)]))),128))])):(L(),q("p",pP,"No saved ingredients match this search."))])):ye("",!0),Se.value.ingredients.length?ye("",!0):(L(),q("p",mP,M("No ingredients added yet."))),(L(!0),q(Ve,null,tt(Se.value.ingredients,m=>(L(),q("div",{key:m.localId,class:"ingredient-editor-row"},[_("div",gP,[_("label",_P,[d[101]||(d[101]=lt(M("Ingredient"),-1)),Gt(_("input",{"onUpdate:modelValue":S=>m.name=S,required:"",placeholder:"Ingredient"},null,8,yP),[[ps,m.name]])]),_("div",vP,[d[105]||(d[105]=_("span",null,M("Quantity"),-1)),_("span",{class:"quantity-input-wrap",onClick:d[38]||(d[38]=It(()=>{},["stop"]))},[_("input",{value:m.quantity,"aria-label":"Quantity",type:"number",min:"0",step:m.quantityUnit==="unit"?1:"any",inputmode:m.quantityUnit==="unit"?"numeric":"decimal",placeholder:m.quantityUnit==="unit"?"1":"200",onInput:S=>m.quantity=S.target.value},null,40,wP),_("button",{type:"button",class:"quantity-unit quantity-unit-select","aria-expanded":b.value===`quantity-${m.localId}`,onClick:S=>ls(`quantity-${m.localId}`,S)},[lt(M(Gi(m.quantityUnit)),1),ce(ue(br),{size:12})],8,EP),(L(),Tt(Yi,{to:"body"},[b.value===`quantity-${m.localId}`?(L(),q("div",{key:0,class:"quantity-unit-menu dropdown-menu-portal",style:qn(St.value),onClick:d[37]||(d[37]=It(()=>{},["stop"]))},[_("button",{type:"button",class:Oe(["quantity-unit-option",{selected:m.quantityUnit==="g"}]),onClick:S=>Ln(m,"g")},[d[102]||(d[102]=_("span",{class:"quantity-option-symbol"},"g",-1)),d[103]||(d[103]=_("span",{class:"quantity-option-label"},M("Grams (g)"),-1)),m.quantityUnit==="g"?(L(),Tt(ue(hi),{key:0,size:14})):ye("",!0)],10,IP),_("button",{type:"button",class:Oe(["quantity-unit-option",{selected:m.quantityUnit==="unit"}]),onClick:S=>Ln(m,"unit")},[_("span",bP,M(Gi("unit")),1),d[104]||(d[104]=_("span",{class:"quantity-option-label"},M("Units"),-1)),m.quantityUnit==="unit"?(L(),Tt(ue(hi),{key:0,size:14})):ye("",!0)],10,TP)],4)):ye("",!0)]))])])]),_("label",AP,[Gt(_("input",{"onUpdate:modelValue":S=>m.secondary=S,type:"checkbox",onChange:S=>wa(m)},null,40,SP),[[Fa,m.secondary]]),d[106]||(d[106]=_("span",null,"Secondary ingredient · not tracked",-1))]),!V.value||!m.secondary?(L(),q("div",CP,[m.secondary?ye("",!0):(L(),q(Ve,{key:0},[d[109]||(d[109]=_("span",{class:"field-caption"},M("Stores"),-1)),_("div",{class:"custom-select-wrap store-select-wrap",onClick:d[40]||(d[40]=It(()=>{},["stop"]))},[_("button",{type:"button",class:"custom-select-trigger","aria-expanded":b.value===`store-${m.localId}`,onClick:S=>ls(`store-${m.localId}`,S)},[_("span",null,M(ma(m.storeIds)),1),ce(ue(br),{class:"select-chevron",size:15})],8,kP),(L(),Tt(Yi,{to:"body"},[b.value===`store-${m.localId}`?(L(),q("div",{key:0,class:"custom-select-menu store-select-menu dropdown-menu-portal",style:qn(St.value),onClick:d[39]||(d[39]=It(()=>{},["stop"]))},[_("button",{type:"button",class:Oe(["custom-select-option",{selected:!m.storeIds.length}]),onClick:S=>ei(m,"")},[d[107]||(d[107]=lt(M("No store"),-1)),m.storeIds.length?ye("",!0):(L(),Tt(ue(hi),{key:0,size:14}))],10,RP),(L(!0),q(Ve,null,tt(l.value,S=>(L(),q("button",{key:S.id,type:"button",class:Oe(["custom-select-option multi-select-option",{selected:m.storeIds.includes(S.id)}]),onClick:G=>ei(m,S.id)},[lt(M(S.name),1),m.storeIds.includes(S.id)?(L(),Tt(ue(hi),{key:0,size:14})):ye("",!0)],10,PP))),128))],4)):ye("",!0)]))]),V.value?ye("",!0):(L(),q("button",{key:0,type:"button",class:Oe(["text-btn add-store-link",{active:be.value===m.localId}]),"aria-expanded":be.value===m.localId,"aria-controls":`new-store-${m.localId}`,"aria-label":be.value===m.localId?"Close":"Add shop",onClick:S=>be.value=be.value===m.localId?null:m.localId},[be.value===m.localId?(L(),Tt(ue(Ar),{key:0,size:14})):(L(),Tt(ue(to),{key:1,size:14})),d[108]||(d[108]=_("span",null,M("Add shop"),-1))],10,DP))],64)),V.value?ye("",!0):(L(),q("button",{key:1,type:"button",class:"icon-btn remove-ingredient",title:"Remove",onClick:S=>Ms(m.localId)},[ce(ue(Yu),{size:15})],8,VP))])):ye("",!0),!V.value&&!m.secondary&&be.value===m.localId?(L(),q("div",{key:1,id:`new-store-${m.localId}`,class:"new-store-form",role:"region","aria-label":"Add shop"},[Gt(_("input",{"onUpdate:modelValue":d[41]||(d[41]=S=>Re.value=S),placeholder:"New shop name",maxlength:"60",onKeydown:jw(It(S=>In(m.localId),["prevent"]),["enter"])},null,40,xP),[[ps,Re.value]]),_("button",{class:"primary-btn small-btn",type:"button",disabled:!Re.value.trim(),onClick:S=>In(m.localId)},M("Save shop"),8,MP)],8,NP)):ye("",!0),m.secondary?ye("",!0):(L(),q("details",{key:2,class:Oe(["ingredient-nutrition-editor",fr(m)?"has-nutrition":"missing-nutrition"])},[_("summary",null,[d[110]||(d[110]=_("span",null,M("Nutrition"),-1)),_("small",null,M("Values")+" "+M(m.nutritionBasis==="unit"?"unit":"100 g"),1)]),_("div",OP,[_("div",LP,[_("label",{for:"nutrition-basis-"+m.localId},M("Values per"),8,FP),_("select",{id:"nutrition-basis-"+m.localId,value:m.nutritionBasis||"100g",onChange:S=>ya(m,S)},[...d[111]||(d[111]=[_("option",{value:"100g"},M("100 g"),-1),_("option",{value:"unit"},M("unit"),-1)])],40,UP)]),m.nutritionBasis==="100g"&&m.quantityUnit==="unit"||m.nutritionBasis==="unit"&&m.quantityUnit==="g"?(L(),q("p",$P,M("The quantity unit and nutrition basis do not match, so this ingredient is excluded from totals."))):ye("",!0),_("div",qP,[(L(!0),q(Ve,null,tt(ot.value,S=>{var G;return L(),q("label",{key:S.key},[_("span",null,[lt(M(S.label)+" ",1),_("small",null,"("+M(S.unit)+")",1)]),_("input",{type:"number",min:"0",step:"any",value:((G=m.nutrition)==null?void 0:G[S.key])??"",onInput:te=>En(m,S.key,te)},null,40,jP)])}),128))]),d[112]||(d[112]=_("p",{class:"nutrition-editor-hint"},M("Enter values per 100 g or per unit.")+" "+M("Changing the basis clears the entered values so they are not misinterpreted."),-1))])],2))]))),128))],2)])),V.value?ye("",!0):(L(),q("div",BP,[_("button",{type:"button",class:"secondary-btn",onClick:d[42]||(d[42]=m=>Q.value=!1)},M("Cancel")),d[113]||(d[113]=_("button",{class:"primary-btn",type:"submit"},M("Save"),-1))]))],32)],2)])):ye("",!0)])):(L(),q("div",WS,[_("div",KS,[ce(ue(Ar))]),d[52]||(d[52]=_("h2",null,M("This account is not enabled for this app."),-1)),d[53]||(d[53]=_("p",{class:"muted"},"Ask the administrator to enable your UID in Firestore.",-1)),_("code",null,M(n.value.uid),1),_("button",{class:"text-btn",onClick:Xr},M("Sign out"))])):(L(),q("div",jS,[_("div",BS,[_("div",zS,[ce(ue(Vp),{size:34})])]),d[49]||(d[49]=_("p",{class:"eyebrow"},"A MORE MINDFUL ROUTINE",-1)),d[50]||(d[50]=_("h1",null,M("Your personal meal planner"),-1)),d[51]||(d[51]=_("p",{class:"muted"},"Plan ahead. Eat well. Find your rhythm.",-1)),_("button",{class:"primary-btn google-btn",onClick:ha},[...d[48]||(d[48]=[_("span",{class:"google-g"},"G",-1),lt(M("Continue with Google"),-1)])]),i.value?(L(),q("p",HS,M(i.value),1)):ye("",!0)])):(L(),q("div",US,[_("div",$S,[ce(ue(VS))]),d[44]||(d[44]=_("h1",null,M("Your personal meal planner"),-1)),d[45]||(d[45]=_("p",null,M("Configure Firebase to get started."),-1)),d[46]||(d[46]=_("code",null,"cp .env.example .env.local",-1))]))}}});Hw(zP).use(Qw()).mount("#app");
