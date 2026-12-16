import{C as e,D as t,T as n,a as r,c as i,d as a,f as o,h as s,l as c,o as l,r as u,s as d,w as f,x as p}from"./index-CsmcuAZd.js";var m=e(),h=t(f(),1),g=u(),_=(0,h.createContext)(null),v=({config:e,children:t})=>(0,g.jsx)(_.Provider,{value:e,children:t}),y=()=>{let e=(0,h.useContext)(_);if(!e)throw Error(`Missing Provider`);return e},b=n(((e,t)=>{(function(){var e={}.hasOwnProperty;function n(){for(var e=``,t=0;t<arguments.length;t++){var n=arguments[t];n&&(e=i(e,r(n)))}return e}function r(t){if(typeof t==`string`||typeof t==`number`)return t;if(typeof t!=`object`)return``;if(Array.isArray(t))return n.apply(null,t);if(t.toString!==Object.prototype.toString&&!t.toString.toString().includes(`[native code]`))return t.toString();var r=``;for(var a in t)e.call(t,a)&&t[a]&&(r=i(r,a));return r}function i(e,t){return t?e?e+` `+t:e+t:e}t!==void 0&&t.exports?(n.default=n,t.exports=n):typeof define==`function`&&typeof define.amd==`object`&&define.amd?define(`classnames`,[],function(){return n}):window.classNames=n})()})),x={btn:`_btn_10ug8_1`,btnVariantDefault:`_btnVariantDefault_10ug8_11`,btnVariantSelect:`_btnVariantSelect_10ug8_23`,active:`_active_10ug8_49`,btnVariantUnderlineLeft:`_btnVariantUnderlineLeft_10ug8_75`},S=t(b(),1),C=()=>{let e=(0,h.useRef)(null);return(0,h.useEffect)(()=>{let t=e.current,n=t?.parentElement;if(!t||!n)return;let r=new ResizeObserver(()=>{n.scrollTo({top:n.scrollHeight,behavior:`smooth`})});return r.observe(t),()=>r.disconnect()},[]),e},w=(e,t,n={},r=200)=>{let{onMouseEnter:i,onMouseLeave:a,onFocus:o,onClick:s}=t,{hoverSound:c,clickSound:l}=n,u=(0,h.useRef)(Date.now()),d=(0,h.useCallback)(t=>{let n=Date.now();e&&c&&n-u.current>r&&(e.playUiSound(c),u.current=n),i?.(t)},[e,c,r,i]),f=(0,h.useCallback)(e=>{u.current=Date.now(),a?.(e)},[a]),p=(0,h.useCallback)(t=>{e&&c&&!t.target.matches(`:hover`)&&e.playUiSound(c),o?.(t)},[e,c,o]),m=(0,h.useCallback)(t=>{e&&l&&e.playUiSound(l),s?.(t)},[e,l,s]);return{...t,onMouseEnter:d,onMouseLeave:f,onFocus:p,onClick:m}};function T(e,t,n,i){(0,h.useEffect)(()=>{if(`current`in t){let a=t.current,o=[n,e,i];return r(t,`current`,e=>{a?.removeEventListener(...o),e?.addEventListener(...o),a=e}),()=>{a?.removeEventListener(...o)}}if(t)return t.addEventListener(n,e,i),t.removeEventListener.bind(t,n,e,i)},[t,n,i])}function ee(e,t,n,r,i){let[a,o]=(0,h.useState)(!1);return(0,h.useEffect)(()=>{let a=o.bind(void 0,!0),s=o.bind(void 0,!1),c=e.addEventListener.bind(e),l=e.removeEventListener.bind(e);return typeof t==`string`?c(t,a,r):t.forEach(e=>c(e,a,r)),typeof n==`string`?c(n,s,i):n.forEach(e=>c(e,s,r)),()=>{typeof t==`string`?l(t,a,r):t.forEach(e=>l(e,a,r)),typeof n==`string`?l(n,s,i):n.forEach(e=>l(e,s,r))}},[e,t,n,r,i]),[a,o]}var E=function(e){return e.BTN_PRESSED=`gp_btnpressed`,e.BTN_RELEASED=`gp_btnreleased`,e.BTN_TOUCHSTART=`gp_btntouchstart`,e.BTN_TOUCHEND=`gp_btntouchend`,e.BTN_CHANGE=`gp_btnchange`,e.AXIS_CHANGE=`gp_axChange`,e}({}),D=class extends Event{_gamepad;constructor(e,t){super(e,{bubbles:!0,cancelable:!0,composed:!0}),this._gamepad=t}get gamepad(){return this._gamepad}},O=class extends D{_btnId;_btnState;constructor(e,t,n,r){super(e,t),this._btnId=n,this._btnState=r}get buttonId(){return this._btnId}get buttonState(){return this._btnState}},te=class extends D{_axisId;_axisValue;constructor(e,t,n){super(`gp_axChange`,e),this._axisId=t,this._axisValue=n}get axisId(){return this._axisId}get axisValue(){return this._axisValue}},ne=class{gamepad;buttons;axes;constructor(e){this.gamepad=e,this.buttons=e.buttons.map(e=>({pressed:e.pressed,touched:e.touched,value:e.value})),this.axes=[...e.axes]}*updateButtons(){let e=navigator.getGamepads()[this.gamepad.index];if(e)for(let[t,n]of e.buttons.entries())(n.pressed!=this.buttons[t].pressed||n.touched!=this.buttons[t].touched||n.value!=this.buttons[t].value)&&(yield[t,this.buttons[t],n],this.buttons[t].pressed=n.pressed,this.buttons[t].touched=n.touched,this.buttons[t].value=n.value)}*updateAxes(e,t){let n=navigator.getGamepads()[this.gamepad.index];if(n)for(let[r,i]of n.axes.entries()){let n=e instanceof Array?r<e.length?e[r]:0:e;if(Math.abs(i)<n)i=0;else{let e=t instanceof Array?r<t.length?t[r]:0:t;e>0&&(i=Math.round(i/e)*e)}i!=this.axes[r]&&(yield[r,this.axes[r],i],this.axes[r]=i)}}},re=new class{_gamepads;_pollInterval=0;_poll=null;_pollHandle=0;_axesDeadZones=0;_axesResolution=0;_enabled=!1;_eventsConfig;constructor(){this._gamepads=[],this._onConnect=this._onConnect.bind(this),this._onDisconnect=this._onDisconnect.bind(this),this._eventsConfig={btnPress:!1,btnValue:!1,btnTouch:!1,axisChange:!1}}_onConnect(e){this._gamepads.push(new ne(e.gamepad)),this._gamepads.length==1&&this._startPolling()}_onDisconnect(e){let t=this._gamepads.findIndex(t=>t.gamepad.index==e.gamepad.index);t<0||(this._gamepads.splice(t,1),this._gamepads.length==0&&this._stopPolling())}_pollFunction(){this._pollInterval==0&&this._poll&&requestAnimationFrame(this._poll);let e=document.activeElement??window;for(let t of this._gamepads){for(let[n,r,i]of t.updateButtons())this._eventsConfig.btnPress&&i.pressed!=r.pressed&&e.dispatchEvent(new O(i.pressed?`gp_btnpressed`:`gp_btnreleased`,t.gamepad,n,i)),this._eventsConfig.btnTouch&&i.touched!=r.touched&&e.dispatchEvent(new O(i.touched?`gp_btntouchstart`:`gp_btntouchend`,t.gamepad,n,i)),this._eventsConfig.btnValue&&i.value&&!r.value&&e.dispatchEvent(new O(`gp_btnchange`,t.gamepad,n,i));for(let[n,r,i]of t.updateAxes(this._axesDeadZones,this._axesResolution))this._eventsConfig.axisChange&&i!=r&&e.dispatchEvent(new te(t.gamepad,n,i))}}_startPolling(e=0){this._poll&&this._stopPolling(),this._pollInterval=e,this._poll=this._pollFunction.bind(this),this._pollHandle=e==0?requestAnimationFrame(this._poll):setInterval(this._poll,e)}_stopPolling(){this._poll&&=(this._pollInterval===0?cancelAnimationFrame(this._pollHandle):clearInterval(this._pollHandle),null)}config({axesDeadZones:e,axesResolution:t,pollPeriod:n,...r}){this._axesDeadZones=e??this._axesDeadZones,this._axesResolution=t??this._axesResolution,this._pollInterval=n??this._pollInterval,Object.assign(this._eventsConfig,r)}enable(){this._enabled||(this._enabled=!0,window.addEventListener(`gamepadconnected`,this._onConnect),window.addEventListener(`gamepaddisconnected`,this._onDisconnect))}disable(){this._enabled&&(this._enabled=!1,this._stopPolling(),window.removeEventListener(`gamepadconnected`,this._onConnect),window.removeEventListener(`gamepaddisconnected`,this._onDisconnect))}isEnabled(){return this._enabled}},ie=`keyboard`,k=new Set;function ae(e){ie!==e&&(ie=e,k.forEach(e=>e()))}var A=()=>ae(`keyboard`),oe=()=>ae(`gamepad`);function se(e){return k.size===0&&(window.addEventListener(`keydown`,A,!0),window.addEventListener(`pointerdown`,A,!0),window.addEventListener(E.BTN_PRESSED,oe,!0),window.addEventListener(E.AXIS_CHANGE,oe,!0)),k.add(e),()=>{k.delete(e),k.size===0&&(window.removeEventListener(`keydown`,A,!0),window.removeEventListener(`pointerdown`,A,!0),window.removeEventListener(E.BTN_PRESSED,oe,!0),window.removeEventListener(E.AXIS_CHANGE,oe,!0))}}var ce=()=>(0,h.useSyncExternalStore)(se,()=>ie);function le(e,t,n=!0){let r=[...Object.getOwnPropertyNames(t),...n?Object.getOwnPropertySymbols(t):[]];for(let i of r){if(!(i in e))return!1;if(t[i]!==e[i]){let r=t[i]?.constructor;if(r!=e[i]?.constructor||r!=Object&&r!=Array||!le(e[i],t[i],n))return!1}}return!0}var ue=[String,Number,BigInt,Symbol,Boolean,null,void 0];function j(e){return ue.includes(e?.constructor)}function M(e,t,{extend:n=!0,morphTypes:r=!0,clone:i=!1,clean:a=!1}={}){let o=i?{}:e;for(let s of Object.getOwnPropertyNames(t)){let c=!1,l=Object.hasOwn(e,s),u=t[s]?.constructor;if(c=l?r&&u!=e[s]?.constructor:n,c){if(j(t[s]))o[s]=t[s];else if(u==Object)o[s]=M({},t[s]);else if(u==Array)o[s]=t[s].slice(0,t[s].length);else throw Error(`cannot deep-assign ${s}:${u}`)}else if(l){if(j(t[s]))o[s]=t[s];else if(u==Object)o[s]=M(e[s],t[s],{extend:n,morphTypes:r,clone:i,clean:a});else if(u==Array)i?o[s]=Array.from(t[s]):e[s].splice(0,e[s].length,...t[s]);else throw Error(`cannot deep-assign ${s}:${u}`)}}if(i&&!a){for(let n of Object.getOwnPropertyNames(e))if(!Object.hasOwn(t,n)){if(j(e[n]))o[n]=e[n];else if(Array.isArray(e[n]))o[n]=Array.from(e[n]);else if(e[n]?.constructor==Object)o[n]=M({},e[n],{extend:!0,morphTypes:r,clone:!1});else throw Error(`cannot clone ${n}:${e[n].constructor}`)}}else if(a&&!i)for(let n of Object.getOwnPropertyNames(e))Object.hasOwn(t,n)||delete o[n];return o}function de(e,t){let n={};for(let r of Object.keys(e))if(!Object.hasOwn(t,r)||t[r]===void 0)n[r]=structuredClone(e[r]);else if(e[r]==t[r])continue;else if(j(e[r]))n[r]=e[r];else if(Array.isArray(e[r])){let i=t[r],a=e[r];(a.length!=i.length||a.some((e,t)=>e!=i[t]))&&(n[r]=Array.from(a))}else{let i=de(e[r],t[r]);Object.keys(i).length>0&&(n[r]=i)}return n}function N(e,t,{inplace:n=!1,override:r=!1}={}){let i=n?e:structuredClone(e);for(let n of Object.keys(t)){let a=t[n];if(!Object.hasOwn(e,n)||e[n]===void 0)i[n]=structuredClone(a);else{let e=i[n];if(e==a)continue;j(e)?r&&(i[n]=a):Array.isArray(e)?r&&(j(a)&&(i[n]=a),Array.isArray(a)?(a.length!=e.length||e.some((e,t)=>e!=a[t]))&&(i[n]=structuredClone(a)):i[n]=structuredClone(a)):N(e,a,{override:r,inplace:!0})}}return i}function fe(e,t){return Object.fromEntries(t.map((t=>[t,e[t]])))}function pe(e){let t,n=``;for(;(t=/[-―─―]{2,}/g.exec(e))!==null;){t.index>0&&(n+=e.substring(0,t.index));let r=t[0].length;n+=`[line=${r}/]`,e=e.substring(t.index+r)}return e.length>0&&(n+=e),n}function me(e){switch(typeof e){case null:case`undefined`:case`boolean`:return``;case`number`:return e.toString();case`string`:return e;default:return Array.isArray(e)?e.reduce((e,t)=>e+me(t),``):e.props.children?me(e.props.children):``}}function he(e,t,n=0){let r=e.indexOf(t,n);return r>=0?[e.substring(0,r),e.substring(r+1)]:[e,null]}function ge(e){let t=[];for(;e;)t.unshift(e),e=e.parentNode;return t}function _e(e,t){let n=ge(e),r=t?.includes(`up`)??!0,i=t?.includes(`down`)??!0,a=t?.includes(`left`)??!0,o=t?.includes(`right`)??!0,s=r||i,c=a||o;for(let e=n.length-1;e>=0;e--){let{clientWidth:t,clientHeight:l,clientLeft:u,clientTop:d,scrollWidth:f,scrollHeight:p,scrollLeft:m,scrollTop:h}=n[e];if(c&&t!=0&&t<f&&(a&&u>m||o&&u+t<f-m)||s&&l!=0&&l<p&&(r&&d>h||i&&d+l<p-h))return n[e]}return null}function ve(e){return!Object.is(Math.abs(e),e)}async function ye(e,t){let n=await fetch(e,t);return n.ok?await n.json():Promise.reject(`Error ${n.status} fetching resource "${e}". Message:\n${n.statusText}`)}function be(e,t,n=`text/plain`){let r=document.createElement(`a`);r.style.display=`none`,document.body.appendChild(r);let i=new Blob([e],{type:`octet/stream`}),a=window.URL.createObjectURL(i);r.href=a,r.download=t,r.click(),window.URL.revokeObjectURL(a),document.removeChild(r)}function xe({multiple:e=!1,accept:t=``}){return new Promise((n=>{let r=document.createElement(`input`);r.setAttribute(`type`,`file`),t?.length>0&&r.setAttribute(`accept`,t),e&&r.toggleAttribute(`multiple`,!0),r.addEventListener(`change`,()=>{n(r.files)}),r.click()}))}async function Se({multiple:e=!1,accept:t=``}){let n=await xe({multiple:e,accept:t});return n?(n instanceof File&&(n=[n]),await Promise.all(Array.from(n).map(e=>new Promise((t,n)=>{let r=new FileReader;r.readAsText(e),r.onload=r=>{r.target?.result?.constructor==String?t(r.target.result):n(`cannot read save file ${e.name}`)}}).then(e=>JSON.parse(e),e=>{throw Error(e)})))):null}var Ce;(function(e){e.isSupported=!!document.fullscreenEnabled;function t(){return document.fullscreenElement!==null}e.isOn=t;async function n(){return t()?i():r()}e.toggle=n;async function r(){return document.documentElement.requestFullscreen().catch(e=>{console.error(`Error attempting to enable full-screen mode: ${e.message} (${e.name})`)})}e.setOn=r;async function i(){return document.exitFullscreen().catch(e=>{console.error(`Error attempting to disable full-screen mode: ${e.message} (${e.name})`)})}e.setOff=i})(Ce||={});function we(e,t){let n=e.constructor==Array?e.entries():Object.entries(e);for(let[r,i]of n)if(i)switch(i.constructor){case String:i.startsWith(`./`)?e[r]=t+i.substring(1):i.startsWith(`../`)&&(e[r]=t+`/`+i);break;case Object:we(i,t);break;case Array:we(i,t)}return e}function Te(e){return e.toString().padStart(2,`0`)}function Ee(...e){return t=>{e.forEach(e=>{`current`in e?e.current=t:e instanceof Function&&e(t)})}}var De=()=>{let[e,t]=(0,h.useState)(Ce.isOn());return T(e=>{t(Ce.isOn())},document,`fullscreenchange`),e},Oe=({hideDelay:e=5e3}={})=>{let[t,n]=(0,h.useState)(!0);return(0,h.useEffect)(()=>{let t,r=()=>{n(!1)},i=()=>{n(!0),clearTimeout(t),t=setTimeout(r,e)};return i(),window.addEventListener(`mousemove`,i),()=>{clearTimeout(t),window.removeEventListener(`mousemove`,i)}},[e]),t},P={installPWAEvent:void 0};window.addEventListener(`beforeinstallprompt`,e=>{P.installPWAEvent=e});async function ke(){P.installPWAEvent&&(await P.installPWAEvent.prompt()).outcome==`accepted`&&(P.installPWAEvent=void 0)}function Ae(){let[e]=c(P,`installPWAEvent`,e=>e!=null);return{canInstallPWA:e,installPWA:ke}}function je(e,t){let n=p(),r=(0,h.useRef)(t),i=new URLSearchParams(n).get(e);i!==null&&(r.current=i);let a=(0,h.useCallback)(t=>{r.current=t;let n=new URLSearchParams(window.location.search);n.set(e,String(t));let i=`${window.location.pathname}?${n.toString()}`;history.replaceState(null,``,i),window.dispatchEvent(new PopStateEvent(`popstate`))},[e]);return[r.current,a]}function Me(e){let t=(0,h.useRef)(void 0);t.current||=e();let[n,r]=(0,h.useState)(t.current);return[n,()=>r(t.current=e())]}function Ne(e){(0,h.useEffect)(()=>{if(!e||!navigator.wakeLock)return;let t=!1,n=!1,r=null,i=async()=>{if(!(r||n||document.visibilityState!==`visible`)){n=!0;try{if(r=await navigator.wakeLock.request(`screen`),t){r.release(),r=null;return}r.addEventListener(`release`,()=>{r=null})}catch{}finally{n=!1}}},a=()=>{document.visibilityState===`visible`&&i()};return i(),document.addEventListener(`visibilitychange`,a),()=>{t=!0,document.removeEventListener(`visibilitychange`,a),r&&=(r.release(),null)}},[e])}function F(e,t,n){return Math.min(Math.max(e,n),t)}function Pe(e){if(e==null)return[-1/0,1/0];if(e.match(/^-?[\d.]+$/)){let t=parseFloat(e);return[t,t]}let t=e.match(/^(\*|-?[\d.]+)\s?-\s?(\*|-?[\d.]+)$/);if(t)return[t[1]==`*`?-1/0:parseFloat(t[1]),t[2]==`*`?-1/0:parseFloat(t[2])];throw Error(`Unsupported nav-x or nav-y format "${e}"`)}function Fe(e){return e?.split(`,`).map(parseFloat)??void 0}function Ie(e,t){return e<=0&&0<=t?0:e==-1/0?t:e}function Le(e){return!e.checkVisibility({opacityProperty:!0,visibilityProperty:!0})||e.hasAttribute(`inert`)?!1:e instanceof HTMLElement?e.offsetParent!=null&&e.closest(`[inert]`)==null:e instanceof SVGElement&&e.ownerSVGElement?e.ownerSVGElement.checkVisibility():!1}function Re(e){return e.hasAttribute(`nav-root`)||e===document.body}function ze(e,t=!1){return e!=null&&(e instanceof HTMLElement?!e.disabled:!0)&&(e.hasAttribute(`nav-x`)||e.hasAttribute(`nav-y`)||!t&&e.hasAttribute(`nav-auto`))}var Be=class e{elmt;direction;grid;gridTemp;absolute;center;constructor(e,t){if(this.elmt=e,Re(e)||t==`in`){let n=e.getClientRects()[0];if(t==`in`)t=`down`;else if(!t)throw Error(`cannot use <body> as a target`);this.absolute={left:-1/0,top:-1/0,right:n.left,bottom:n.top},this.grid={left:1e-9,top:1e-9,right:-1e-9,bottom:-1e-9},this.center=[n.left,n.top],this.gridTemp=[0,0]}else{let n=e.getClientRects()[0];this.absolute=n;let r=e.getAttribute(`nav-x`),i=e.getAttribute(`nav-y`);if(r||i){let e=Pe(r),t=Pe(i);this.grid={left:e[0],right:e[1],top:t[0],bottom:t[1]}}else this.grid=void 0;t?(this.center=[(this.absolute.left+this.absolute.right)/2,(this.absolute.top+this.absolute.bottom)/2],this.grid&&(this.gridTemp=Fe(e.getAttribute(`nav-temp-grid`))??[Ie(this.grid.left,this.grid.right),Ie(this.grid.top,this.grid.bottom)])):(this.center=void 0,this.gridTemp=void 0)}this.direction=t}getGridDistance(e){let t=this.grid,n=e.grid;if(t.left>t.right&&n.left<=0&&n.right>=0&&n.top<=0&&n.right>=0)return[1e-9,1e-9];let r;switch(this.direction){case`up`:r=t.top-n.bottom;break;case`down`:r=n.top-t.bottom;break;case`left`:r=t.left-n.right;break;case`right`:r=n.left-t.right}if(r<0)return null;switch(this.direction){case`up`:case`down`:let e=this.gridTemp[0];return[r,Math.abs(e-F(n.left,n.right,e))];case`left`:case`right`:let t=this.gridTemp[1];return[r,Math.abs(t-F(n.top,n.bottom,t))]}}getAbsoluteDistance(e){let t,n,r=this.absolute,i=e.absolute;if(r.top==-1/0)return[i.top-r.bottom+i.left-r.right,0,0];switch(this.direction){case`up`:t=r.top-i.bottom,n=r.bottom-r.top;break;case`down`:t=i.top-r.bottom,n=r.bottom-r.top;break;case`left`:t=r.left-i.right,n=r.right-r.left;break;case`right`:t=i.left-r.right,n=r.right-r.left}if(t<0||t==0&&n==0)return null;switch(this.direction){case`up`:case`down`:let e=F(i.left,i.right,this.center[0]);return[t,i.right<r.left?r.left-i.right:i.left>r.right?i.left-r.right:0,Math.abs(this.center[0]-e)];case`left`:case`right`:let n=F(i.top,i.bottom,this.center[1]);return[t,i.bottom<r.top?r.top-i.bottom:i.top>r.bottom?i.top-r.bottom:0,Math.abs(this.center[1]-n)]}}searchBestTarget(t){let n=[1/0,0],r=1/0,i=2,a=0,o=null;for(let s of t){if(s==this.elmt)continue;let t=new e(s);if(this.grid&&t.grid){let e=this.getGridDistance(t);e&&e[0]>0&&(e[0]<n[0]||e[0]==n[0]&&e[1]<n[1])&&(n=e,o=t)}else if(n[0]==1/0){let e=this.getAbsoluteDistance(t);if(e){let n=Math.atan2(e[1],e[0]);n<i?(i=n,r=e[0],a=e[2],o=t):n==i&&(e[0]<r?(r=e[0],a=e[2],o=t):e[0]==r&&e[2]<a&&(a=e[2],o=t))}}}let s=null;if(n[0]<1/0){let e=null,t=null,{left:n,top:r,right:i,bottom:a}=o.grid;n!=i&&(e=F(n,i,this.gridTemp[0])),r!=a&&(t=F(r,a,this.gridTemp[1])),(e!=null||t!=null)&&(s=[e??n,t??r])}return[o?.elmt??null,s]}};function Ve(e){let t=e;for(;t&&t!==document.body;){if(Re(t))return t;t=t.parentElement}let n=document.querySelectorAll(`[nav-root]`);for(let e=n.length-1;e>=0;e--)if(Le(n[e]))return n[e];return document.body}function He(e){let t=e;for(;t&&!ze(t)&&!Re(t);)t=t.parentElement;return t&&ze(t)?t:null}function Ue(e){let t=[...e?.children??[]],n=[],r;for(;r=t.pop();)ze(r)&&Le(r)?n.push(r):t.push(...r.children);return n}var We=`keyboard-navigating`,Ge=!1;function Ke(){document.body.classList.remove(We),window.removeEventListener(`mousemove`,Ke),Ge=!1}function qe(){document.body.classList.add(We),Ge||(Ge=!0,window.addEventListener(`mousemove`,Ke))}function Je(e,t){switch(qe(),e.getAttribute(`nav-scroll`)){case null:e.focus();break;case`none`:e.focus({preventScroll:!0});break;case`smooth`:e.focus({preventScroll:!0}),e.scrollIntoView({behavior:`smooth`,block:`nearest`});break;default:throw Error(`Unexpected nav-scroll value "${e.getAttribute(`nav-scroll`)}"`)}t&&(e.setAttribute(`nav-temp-grid`,t.map(e=>Math.abs(e)>2e-9?e:0).join(`,`)),e.addEventListener(`blur`,e.removeAttribute.bind(e,`nav-temp-grid`),{once:!0,passive:!0}))}function Ye(e,t){let n=document.activeElement;ze(n)||(n=Ve(n));let r=null,i=null,a=n.getAttribute(`nav-${e}`);if(a){let e=n;for(r=e.querySelector(a);!r&&e!=document.body;)e=e?.parentElement??document.body,r=e.querySelector(a)}else if(e==`out`){let e=He(n.parentElement);e&&e!=document.body&&(r=e)}else{let t=e==`in`?n:Ve(n),a=new Be(n,e),o=Ue(t);[r,i]=a.searchBestTarget(o)}if(r)return![`in`,`out`].includes(e)&&i!=null?Je(r,i):Je(r),!0;if(e==`in`&&n instanceof HTMLButtonElement){if(t&&t.eventPhase==Event.BUBBLING_PHASE)switch(t.type){case`keydown`:case`keypress`:if([`Space`,`Enter`].includes(t.key))return!0;break;case`mouseup`:case`click`:return!0}return n.click(),!0}return!1}var Xe=Symbol(`Action`),Ze=Symbol(`filter size`);function Qe(e){if(e instanceof HTMLElement&&e.isContentEditable)return!0;if(e instanceof HTMLInputElement){if(/text|email|number|password|search|tel|url/.test(e.type))return!(e.disabled||e.readOnly)}else if(e instanceof HTMLTextAreaElement)return!(e.disabled||e.readOnly);return!1}var $e=class e{static IF=Symbol(`condition function to trigger action`);static ARGS=Symbol(`additional parameters on callback`);_eventsMap;_callback;_hideTextEdit;constructor(e,t={}){this._eventsMap=new Map,this._callback=e,this.handleEvent=this.handleEvent.bind(this);let{hideTextEdit:n=!0}=t;this._hideTextEdit=n}get usedEvents(){return this._eventsMap.keys()}get hideTextEdit(){return this._hideTextEdit}set hideTextEdit(e){this._hideTextEdit=e}addAction(e,t){let n=Object.keys(t).length,r={[Xe]:e,[Ze]:n,...t};[`keydown`,`keyup`,`keypress`].includes(r.type)&&`key`in r&&(r.key=r.key.toLowerCase());let i=this._eventsMap.get(t.type);i?i.push(r):this._eventsMap.set(t.type,[r])}clearActions(){this._eventsMap.clear()}handleEvent(t){let n;if(!(this._hideTextEdit&&t.type===`contextmenu`&&Qe(t.target))){if(t instanceof KeyboardEvent){if(this._hideTextEdit&&Qe(t.target))return;let e=t.key.toLowerCase();n=this._eventsMap.get(t.type)?.filter(n=>{let{key:r,...i}=n;return r!=null&&r!=e?!1:le(t,i,!1)})}else n=this._eventsMap.get(t.type)?.filter(e=>le(t,e,!1)).sort((e,t)=>t[Ze]-e[Ze]);if(n&&n.length!=0)for(let r of n){let n=r[Xe],i=r[e.ARGS]??[];if((r[e.IF]?.(n,t,...i)??!0)&&this._callback(n,t,...i)){t.preventDefault(),t.stopImmediatePropagation();break}}}}dispatchAction(e,t=void 0,...n){this._callback(e,t,...n)}enable(e,t=this.usedEvents,n){for(let r of t)e.addEventListener(r,this.handleEvent,n)}disable(e,t=this.usedEvents,n){for(let r of t)e.removeEventListener(r,this.handleEvent,n)}};function et(e,t,n,r,i=!0,a=[]){let o=(0,h.useRef)(void 0);(0,h.useEffect)(()=>{let n=typeof e==`function`?e():e;o.current??=new $e(t,typeof r==`object`?r:{});for(let[e,t]of Object.entries(n))for(let n of t)o.current.addAction(e,n);return()=>{o.current?.clearActions()}},[e,r,...a]),(0,h.useEffect)(()=>{if(!i)return;if(`current`in n){let e=n.current;if(!e)return;n=e}let e=o.current.usedEvents;return o.current.enable(n,e,r),o.current.disable.bind(o.current,n,e,r)},[n,e,r,i])}var I=new Map;function tt(e){for(;e&&e!=document.body&&!I.has(e);)e=e.parentNode;e==document&&(e=document.body);let t=I.get(e??document.body);return t?(t(),!0):!1}function nt(e,t,...n){switch(e){case`nav`:let t=Ye(n[0]);return!t&&n[0]==`out`?tt(document.activeElement):t;case`none`:return!0;default:throw Error(`Unknown action ${e}`)}}var rt=e=>et(e,nt,document,{capture:!0});function it(e,t=(0,h.useRef)(null)){return(0,h.useCallback)(n=>{n?I.set(n,e):t.current&&I.delete(t.current),t.current=n},[e,t])}var at=e=>{(0,h.useEffect)(()=>(I.set(document.body,e),()=>{I.delete(document.body)}),[e])},ot=({children:e,className:t,variant:n=`default`,active:r=!1,audio:i,hoverSound:a,clickSound:o,...c})=>{let{to:l,href:u}=c,d=(0,S.default)(x.btn,`btn`,{[x.btnVariantDefault]:n==="default",[x.btnVariantSelect]:n===`select`,[x.btnVariantUnderlineLeft]:n===`underline-left`,[x.active]:r},t);return(a||o)&&(c=w(i,c,{hoverSound:a,clickSound:o})),l?(0,g.jsx)(s,{role:`button`,...c,className:d,href:l,children:e}):u?(0,g.jsx)(`a`,{role:`button`,...c,className:d,href:u,children:e}):(0,g.jsx)(`button`,{type:`button`,className:d,...c,children:e})},st={modal:`_modal_1h62p_1`,popIn:`_popIn_1h62p_1`,fadeIn:`_fadeIn_1h62p_1`,isClosing:`_isClosing_1h62p_57`,fadeOut:`_fadeOut_1h62p_1`,prompt:`_prompt_1h62p_87`,"keyboard-navigating":`_keyboard-navigating_1h62p_107`,body:`_body_1h62p_110`,buttons:`_buttons_1h62p_116`,separator:`_separator_1h62p_122`},ct=({show:e,onRequestClose:t,children:n,shouldCloseOnEsc:r=!0,...i})=>{let{render:a,setRef:o,ref:s}=lt(e,st.isClosing);(0,h.useEffect)(()=>{if(!r||!e)return;let n=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),t?.())};return document.addEventListener(`keydown`,n),()=>document.removeEventListener(`keydown`,n)},[e,r,t]);let c=e=>{let n=s.current;if(!n)return;let{clientX:r,clientY:i}=e;if(r==0&&i==0&&e.target instanceof HTMLElement&&n.contains(e.target))return;let a=n.getBoundingClientRect();e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom||t?.()},l=t?Ee(o,it(t)):o;return a?(0,m.createPortal)((0,g.jsx)(`dialog`,{...i,ref:l,className:`${st.modal} modal ${i.className||``}`,onCancel:e=>{e.preventDefault(),t?.()},onClick:c,"nav-root":1,children:n}),document.body):null},lt=(e,t)=>{let[n,r]=(0,h.useState)(e),i=(0,h.useRef)(null),a=(0,h.useCallback)(e=>{i.current=e},[]);return(0,h.useEffect)(()=>{e&&r(!0)},[e]),(0,h.useEffect)(()=>{let n=i.current;n&&(e&&!n.open?(n.showModal(),n.querySelector(`[data-autofocus]`)?.focus()):!e&&n.open&&(n.classList.add(t),n.onanimationend=()=>{n.close(),n.classList.remove(t),r(!1)}))},[e,n,t]),{render:n,setRef:a,ref:i}};function ut(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=ut(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function L(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=ut(e))&&(r&&(r+=` `),r+=t);return r}var dt=e=>typeof e==`number`&&!isNaN(e),R=e=>typeof e==`string`,z=e=>typeof e==`function`,ft=e=>R(e)||dt(e),pt=e=>R(e)||z(e)?e:null,mt=(e,t)=>e===!1||dt(e)&&e>0?e:t,ht=e=>(0,h.isValidElement)(e)||R(e)||z(e)||dt(e);function gt(e,t,n=300){let{scrollHeight:r,style:i}=e;requestAnimationFrame(()=>{i.minHeight=`initial`,i.height=r+`px`,i.transition=`all ${n}ms`,requestAnimationFrame(()=>{i.height=`0`,i.padding=`0`,i.margin=`0`,setTimeout(t,n)})})}function _t({enter:e,exit:t,appendPosition:n=!1,collapse:r=!0,collapseDuration:i=300}){return function({children:a,position:o,preventExitTransition:s,done:c,nodeRef:l,isIn:u,playToast:d}){let f=n?`${e}--${o}`:e,p=n?`${t}--${o}`:t,m=(0,h.useRef)(0);return(0,h.useLayoutEffect)(()=>{let e=l.current,t=f.split(` `),n=r=>{r.target===l.current&&(d(),e.removeEventListener(`animationend`,n),e.removeEventListener(`animationcancel`,n),m.current===0&&r.type!==`animationcancel`&&e.classList.remove(...t))};e.classList.add(...t),e.addEventListener(`animationend`,n),e.addEventListener(`animationcancel`,n)},[]),(0,h.useEffect)(()=>{let e=l.current,t=()=>{e.removeEventListener(`animationend`,t),r?gt(e,c,i):c()};u||(s?t():(m.current=1,e.className+=` ${p}`,e.addEventListener(`animationend`,t)))},[u]),h.createElement(h.Fragment,null,a)}}function vt(e,t){return{content:yt(e.content,e.props),containerId:e.props.containerId,id:e.props.toastId,theme:e.props.theme,type:e.props.type,data:e.props.data||{},isLoading:e.props.isLoading,icon:e.props.icon,reason:e.removalReason,status:t}}function yt(e,t,n=!1){return(0,h.isValidElement)(e)&&!R(e.type)?(0,h.cloneElement)(e,{closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:n}):z(e)?e({closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:n}):e}function bt({closeToast:e,theme:t,ariaLabel:n=`close`}){return h.createElement(`button`,{className:`Toastify__close-button Toastify__close-button--${t}`,type:`button`,onClick:t=>{t.stopPropagation(),e(!0)},"aria-label":n},h.createElement(`svg`,{"aria-hidden":`true`,viewBox:`0 0 14 16`},h.createElement(`path`,{fillRule:`evenodd`,d:`M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z`})))}function xt({delay:e,isRunning:t,closeToast:n,type:r=`default`,hide:i,className:a,controlledProgress:o,progress:s,rtl:c,isIn:l,theme:u}){let d=i||o&&s===0,f={animationDuration:`${e}ms`,animationPlayState:t?`running`:`paused`};o&&(f.transform=`scaleX(${s})`);let p=L(`Toastify__progress-bar`,o?`Toastify__progress-bar--controlled`:`Toastify__progress-bar--animated`,`Toastify__progress-bar-theme--${u}`,`Toastify__progress-bar--${r}`,{"Toastify__progress-bar--rtl":c}),m=z(a)?a({rtl:c,type:r,defaultClassName:p}):L(p,a),g={[o&&s>=1?`onTransitionEnd`:`onAnimationEnd`]:o&&s<1?null:()=>{l&&n()}};return h.createElement(`div`,{className:`Toastify__progress-bar--wrp`,"data-hidden":d},h.createElement(`div`,{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${u} Toastify__progress-bar--${r}`}),h.createElement(`div`,{role:`progressbar`,"aria-hidden":d?`true`:`false`,"aria-label":`notification timer`,"aria-valuenow":o?Math.round(s*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:m,style:f,...g}))}var St=1,Ct=()=>`${St++}`;function wt(e,t,n){let r=1,i=0,a=[],o=[],s=t,c=new Map,l=new Set,u=e=>(l.add(e),()=>l.delete(e)),d=()=>{o=Array.from(c.values()),l.forEach(e=>e())},f=({containerId:t,toastId:n,updateId:r})=>{let i=t?t!==e:e!==1,a=c.has(n)&&r==null;return i||a},p=(e,t)=>{c.forEach(n=>{var r;t!=null&&t!==n.props.toastId||(r=n.toggle)==null||r.call(n,e)})},m=e=>{var t,r;e.isActive&&((t=e.props)==null||(r=t.onClose)==null||r.call(t,e.removalReason),e.isActive=!1,n(vt(e,`removed`)))},h=e=>{if(e==null)c.forEach(m);else{let t=c.get(e);t&&m(t)}d()},g=()=>{i-=a.length,a=[]},_=e=>{var t,r;let{toastId:i,updateId:a}=e.props,o=a==null;e.staleId&&c.delete(e.staleId),e.isActive=!0,c.set(i,e),d(),n(vt(e,o?`added`:`updated`)),o&&((t=(r=e.props).onOpen)==null||t.call(r))};return{id:e,props:s,observe:u,toggle:p,removeToast:h,toasts:c,clearQueue:g,buildToast:(e,t)=>{if(f(t))return;let{toastId:n,updateId:o,data:l,staleId:u,delay:p}=t,m=o==null;m&&i++;let g={...s,style:s.toastStyle,key:r++,...Object.fromEntries(Object.entries(t).filter(([e,t])=>t!=null)),toastId:n,updateId:o,data:l,isIn:!1,className:pt(t.className||s.toastClassName),progressClassName:pt(t.progressClassName||s.progressClassName),autoClose:!t.isLoading&&mt(t.autoClose,s.autoClose),closeToast(e){let t=c.get(n);t&&(t.removalReason=e,h(n))},deleteToast(){c.get(n)!=null&&(c.delete(n),i--,i<0&&(i=0),a.length>0?_(a.shift()):d())}};g.closeButton=s.closeButton,t.closeButton===!1||ht(t.closeButton)?g.closeButton=t.closeButton:t.closeButton===!0&&(g.closeButton=!ht(s.closeButton)||s.closeButton);let v={content:e,props:g,staleId:u};s.limit&&s.limit>0&&i>s.limit&&m?a.push(v):dt(p)?setTimeout(()=>{_(v)},p):_(v)},setProps(e){s=e},setToggle:(e,t)=>{let n=c.get(e);n&&(n.toggle=t)},isToastActive:e=>c.get(e)?.isActive,getSnapshot:()=>o}}var B=new Map,Tt=[],Et=new Set,Dt=e=>Et.forEach(t=>t(e)),Ot=()=>B.size>0;function kt(){Tt.forEach(e=>Pt(e.content,e.options)),Tt=[]}var At=(e,{containerId:t})=>B.get(t||1)?.toasts.get(e);function jt(e,t){var n;if(t)return!!((n=B.get(t))!=null&&n.isToastActive(e));let r=!1;return B.forEach(t=>{t.isToastActive(e)&&(r=!0)}),r}function Mt(e){if(!Ot())Tt=Tt.filter(t=>e!=null&&t.options.toastId!==e);else if(e==null||ft(e))B.forEach(t=>{t.removeToast(e)});else if(e&&(`containerId`in e||`id`in e)){let t=B.get(e.containerId);t?t.removeToast(e.id):B.forEach(t=>{t.removeToast(e.id)})}}var Nt=(e={})=>{B.forEach(t=>{t.props.limit&&(!e.containerId||t.id===e.containerId)&&t.clearQueue()})};function Pt(e,t){ht(e)&&(Ot()||Tt.push({content:e,options:t}),B.forEach(n=>{n.buildToast(e,t)}))}function Ft(e){var t;(t=B.get(e.containerId||1))==null||t.setToggle(e.id,e.fn)}function It(e,t){B.forEach(n=>{t!=null&&t!=null&&t.containerId&&t?.containerId!==n.id||n.toggle(e,t?.id)})}function Lt(e){let t=e.containerId||1;return{subscribe(n){let r=wt(t,e,Dt);B.set(t,r);let i=r.observe(n);return kt(),()=>{i(),B.delete(t)}},setProps(e){var n;(n=B.get(t))==null||n.setProps(e)},getSnapshot(){return B.get(t)?.getSnapshot()}}}function Rt(e){return Et.add(e),()=>{Et.delete(e)}}function zt(e){return e&&(R(e.toastId)||dt(e.toastId))?e.toastId:Ct()}function Bt(e,t){return Pt(e,t),t.toastId}function Vt(e,t){return{...t,type:t&&t.type||e,toastId:zt(t)}}function Ht(e){return(t,n)=>Bt(t,Vt(e,n))}function V(e,t){return Bt(e,Vt(`default`,t))}V.loading=(e,t)=>Bt(e,Vt(`default`,{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...t}));function Ut(e,{pending:t,error:n,success:r},i){let a;t&&(a=R(t)?V.loading(t,i):V.loading(t.render,{...i,...t}));let o={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},s=(e,t,n)=>{if(t==null){V.dismiss(a);return}let r={type:e,...o,...i,data:n},s=R(t)?{render:t}:t;return a?V.update(a,{...r,...s}):V(s.render,{...r,...s}),n},c=z(e)?e():e;return c.then(e=>s(`success`,r,e)).catch(e=>s(`error`,n,e)),c}V.promise=Ut,V.success=Ht(`success`),V.info=Ht(`info`),V.error=Ht(`error`),V.warning=Ht(`warning`),V.warn=V.warning,V.dark=(e,t)=>Bt(e,Vt(`default`,{theme:`dark`,...t}));function Wt(e){Mt(e)}V.dismiss=Wt,V.clearWaitingQueue=Nt,V.isActive=jt,V.update=(e,t={})=>{let n=At(e,t);if(n){let{props:r,content:i}=n,a={delay:100,...r,...t,toastId:t.toastId||e,updateId:Ct()};a.toastId!==e&&(a.staleId=e);let o=a.render||i;delete a.render,Bt(o,a)}},V.done=e=>{V.update(e,{progress:1})},V.onChange=Rt,V.play=e=>It(!0,e),V.pause=e=>It(!1,e);function Gt(e){let{subscribe:t,getSnapshot:n,setProps:r}=(0,h.useRef)(Lt(e)).current;r(e);let i=(0,h.useSyncExternalStore)(t,n,n)?.slice();function a(t){if(!i)return[];let n=new Map;return e.newestOnTop&&i.reverse(),i.forEach(e=>{let{position:t}=e.props;n.has(t)||n.set(t,[]),n.get(t).push(e)}),Array.from(n,e=>t(e[0],e[1]))}return{getToastToRender:a,isToastActive:jt,count:i?.length}}function Kt(e){let[t,n]=(0,h.useState)(!1),[r,i]=(0,h.useState)(!1),a=(0,h.useRef)(null),o=(0,h.useRef)({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:s,pauseOnHover:c,closeToast:l,onClick:u,closeOnClick:d}=e;Ft({id:e.toastId,containerId:e.containerId,fn:n}),(0,h.useEffect)(()=>{if(e.pauseOnFocusLoss)return f(),()=>{p()}},[e.pauseOnFocusLoss]);function f(){document.hasFocus()||v(),window.addEventListener(`focus`,_),window.addEventListener(`blur`,v)}function p(){window.removeEventListener(`focus`,_),window.removeEventListener(`blur`,v)}function m(t){if(e.draggable===!0||e.draggable===t.pointerType){y();let n=a.current;o.canCloseOnClick=!0,o.canDrag=!0,n.style.transition=`none`,e.draggableDirection===`x`?(o.start=t.clientX,o.removalDistance=n.offsetWidth*(e.draggablePercent/100)):(o.start=t.clientY,o.removalDistance=n.offsetHeight*(e.draggablePercent===80?e.draggablePercent*1.5:e.draggablePercent)/100)}}function g(t){let{top:n,bottom:r,left:i,right:o}=a.current.getBoundingClientRect();t.pointerType===`mouse`&&e.pauseOnHover&&t.clientX>=i&&t.clientX<=o&&t.clientY>=n&&t.clientY<=r?v():_()}function _(){n(!0)}function v(){n(!1)}function y(){o.didMove=!1,document.addEventListener(`pointermove`,x),document.addEventListener(`pointerup`,S)}function b(){document.removeEventListener(`pointermove`,x),document.removeEventListener(`pointerup`,S)}function x(n){let r=a.current;if(o.canDrag&&r){o.didMove=!0,t&&v(),e.draggableDirection===`x`?o.delta=n.clientX-o.start:o.delta=n.clientY-o.start,o.start!==n.clientX&&(o.canCloseOnClick=!1);let i=e.draggableDirection===`x`?`${o.delta}px, var(--y)`:`0, calc(${o.delta}px + var(--y))`;r.style.transform=`translate3d(${i},0)`,r.style.opacity=`${1-Math.abs(o.delta/o.removalDistance)}`}}function S(){b();let t=a.current;if(o.canDrag&&o.didMove&&t){if(o.canDrag=!1,Math.abs(o.delta)>o.removalDistance){i(!0),e.closeToast(!0),e.collapseAll();return}t.style.transition=`transform 0.2s, opacity 0.2s`,t.style.removeProperty(`transform`),t.style.removeProperty(`opacity`)}}let C={onPointerDown:m,onPointerUp:g};return s&&c&&(C.onMouseEnter=v,e.stacked||(C.onMouseLeave=_)),d&&(C.onClick=e=>{u&&u(e),o.canCloseOnClick&&l(!0)}),{playToast:_,pauseToast:v,isRunning:t,preventExitTransition:r,toastRef:a,eventHandlers:C}}var qt=typeof window<`u`?h.useLayoutEffect:h.useEffect,Jt=({theme:e,type:t,isLoading:n,...r})=>h.createElement(`svg`,{viewBox:`0 0 24 24`,width:`100%`,height:`100%`,fill:e===`colored`?`currentColor`:`var(--toastify-icon-color-${t})`,...r});function Yt(e){return h.createElement(Jt,e,h.createElement(`path`,{d:`M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z`}))}function Xt(e){return h.createElement(Jt,e,h.createElement(`path`,{d:`M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z`}))}function Zt(e){return h.createElement(Jt,e,h.createElement(`path`,{d:`M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z`}))}function Qt(e){return h.createElement(Jt,e,h.createElement(`path`,{d:`M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z`}))}function $t(){return h.createElement(`div`,{className:`Toastify__spinner`})}var en={info:Xt,warning:Yt,success:Zt,error:Qt,spinner:$t},tn=e=>e in en;function nn({theme:e,type:t,isLoading:n,icon:r}){let i=null,a={theme:e,type:t};return r===!1||(z(r)?i=r({...a,isLoading:n}):(0,h.isValidElement)(r)?i=(0,h.cloneElement)(r,a):n?i=en.spinner():tn(t)&&(i=en[t](a))),i}var rn=(e,t=!1)=>({enter:`Toastify--animate Toastify__${e}-enter`,exit:`Toastify--animate Toastify__${e}-exit`,appendPosition:t}),an=({children:e,isIn:t,done:n,playToast:r})=>((0,h.useLayoutEffect)(()=>{r()},[]),(0,h.useEffect)(()=>{t||n()},[t]),h.createElement(h.Fragment,null,e)),on=_t(rn(`bounce`,!0)),sn=_t(rn(`slide`,!0));_t(rn(`zoom`)),_t(rn(`flip`));var cn=e=>{let{isRunning:t,preventExitTransition:n,toastRef:r,eventHandlers:i,playToast:a}=Kt(e),{closeButton:o,children:s,autoClose:c,onClick:l,type:u,hideProgressBar:d,closeToast:f,transition:p,position:m,className:g,style:_,progressClassName:v,updateId:y,role:b,progress:x,rtl:S,toastId:C,deleteToast:w,isIn:T,isLoading:ee,closeOnClick:E,theme:D,ariaLabel:O}=e,te=L(`Toastify__toast`,`Toastify__toast-theme--${D}`,`Toastify__toast--${u}`,{"Toastify__toast--rtl":S},{"Toastify__toast--close-on-click":E}),ne=z(g)?g({rtl:S,position:m,type:u,defaultClassName:te}):L(te,g),re=nn(e),ie=p||an,k=!!x||!c,ae={closeToast:f,type:u,theme:D},A=null;return o===!1||(A=z(o)?o(ae):(0,h.isValidElement)(o)?(0,h.cloneElement)(o,ae):bt(ae)),h.createElement(ie,{isIn:T,done:w,position:m,preventExitTransition:n,nodeRef:r,playToast:a},h.createElement(`div`,{id:C,tabIndex:0,onClick:l,"data-in":T,className:ne,...i,style:_,ref:r,...T&&{role:b,"aria-label":O}},re!=null&&h.createElement(`div`,{className:L(`Toastify__toast-icon`,{"Toastify--animate-icon Toastify__zoom-enter":!ee})},re),yt(s,e,!t),A,!e.customProgressBar&&h.createElement(xt,{...y&&!k?{key:`p-${y}`}:{},rtl:S,theme:D,delay:c,isRunning:t,isIn:T,closeToast:f,hide:d,type:u,className:v,controlledProgress:k,progress:x||0})))},ln={position:`top-right`,transition:on,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:`touch`,draggablePercent:80,draggableDirection:`x`,role:`alert`,theme:`light`,"aria-label":`Notifications Alt+T`,hotKeys:e=>e.altKey&&e.code===`KeyT`};function un(e){let t={...ln,...e},n=e.stacked,[r,i]=(0,h.useState)(!0),a=(0,h.useRef)(null),{getToastToRender:o,isToastActive:s,count:c}=Gt(t),{className:l,style:u,rtl:d,containerId:f,hotKeys:p}=t;function m(e){let t=L(`Toastify__toast-container`,`Toastify__toast-container--${e}`,{"Toastify__toast-container--rtl":d});return z(l)?l({position:e,rtl:d,defaultClassName:t}):L(t,pt(l))}function g(){n&&(i(!0),V.play())}return qt(()=>{if(n){let e=a.current.querySelectorAll(`[data-in="true"]`),n=t.position?.includes(`top`),i=0,o=0;Array.from(e).reverse().forEach((e,t)=>{let a=e;a.classList.add(`Toastify__toast--stacked`),t>0&&(a.dataset.collapsed=`${r}`),a.dataset.pos||(a.dataset.pos=n?`top`:`bot`);let s=i*(r?.2:1)+(r?0:12*t),c=Math.max(.5,1-(r?o:0));a.style.setProperty(`--y`,`${n?s:s*-1}px`),a.style.setProperty(`--g`,`12`),a.style.setProperty(`--s`,`${c}`),i+=a.offsetHeight,o+=.025})}},[r,c,n]),(0,h.useEffect)(()=>{function e(e){let t=a.current;if(p(e)){var n;t==null||(n=t.querySelector(`[tabIndex="0"]`))==null||n.focus(),i(!1),V.pause()}e.key===`Escape`&&(document.activeElement===t||t!=null&&t.contains(document.activeElement))&&(i(!0),V.play())}return document.addEventListener(`keydown`,e),()=>{document.removeEventListener(`keydown`,e)}},[p]),h.createElement(`section`,{ref:a,className:`Toastify`,id:f,onMouseEnter:()=>{n&&(i(!1),V.pause())},onMouseLeave:g,"aria-live":`polite`,"aria-atomic":`false`,"aria-relevant":`additions text`,"aria-label":t[`aria-label`]},o((e,t)=>{let r=t.length?{...u}:{...u,pointerEvents:`none`};return h.createElement(`div`,{tabIndex:-1,className:m(e),"data-stacked":n,style:r,key:`c-${e}`},t.map(({content:e,props:t})=>h.createElement(cn,{...t,stacked:n,collapseAll:g,isIn:s(t.toastId,t.containerId),key:`t-${t.key}`},e)))}))}var dn=`:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--auto {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar-theme--auto {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button--auto {
  color: #000;
  opacity: 0.3;
}

@media (prefers-color-scheme: dark) {
  .Toastify__toast-theme--auto {
    background: var(--toastify-color-dark);
    color: var(--toastify-text-color-dark);
  }

  .Toastify__progress-bar-theme--auto {
    background: var(--toastify-color-progress-dark);
  }

  .Toastify__close-button--auto {
    color: #fff;
    opacity: 0.7;
  }
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`,fn=new Map,pn=(e,t,n=!1)=>{qt(()=>{if(!e||typeof document>`u`)return;let r=document,i=fn.get(r);if(i){t&&i.setAttribute(`nonce`,t);return}let a=r.createElement(`style`);a.textContent=e,t&&a.setAttribute(`nonce`,t),n?r.head.appendChild(a):r.head.prepend(a),fn.set(r,a)},[t])};function mn(e){return pn(dn,e.nonce,e.appendStyleSheet),h.createElement(un,e)}var hn=new TextDecoder(`shift_jis`);function gn(e){if(e.length<6)throw Error(`Invalid NSA header.`);let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint16(0),r=t.getUint32(2);if(r<6||r>e.length)throw Error(`Invalid NSA data offset.`);let i=[],a=6;for(let o=0;o<n;o++){let n=e.indexOf(0,a);if(n<a||n>=r||n+14>r)throw Error(`Invalid NSA entry ${o+1}.`);let s=hn.decode(e.subarray(a,n));if(!s)throw Error(`NSA entry ${o+1} has no filename.`);a=n+1;let c=e[a++],l=t.getUint32(a);a+=4;let u=t.getUint32(a);a+=4;let d=t.getUint32(a);a+=4,i.push({filename:s,compression:c,offset:r+l,size:u,originalSize:d})}return i}function _n(e){let t=0;return n=>{if(t+n>e.length*8)throw Error(`Unexpected end of compressed data.`);let r=0;for(let i=0;i<n;i++,t++)r=r<<1|e[t>>3]>>7-(t&7)&1;return r}}function vn(e,t){let n=_n(e),r=new Uint8Array(t),i=new Uint8Array(256),a=0,o=239;for(;a<t;){if(n(1)){let e=n(8);r[a++]=e,i[o]=e,o=o+1&255;continue}let e=n(8),s=n(4)+2;for(let n=0;n<s&&a<t;n++){let t=i[e+n&255];r[a++]=t,i[o]=t,o=o+1&255}}return r}function yn(e,t){if(e.length<4)throw Error(`Invalid SPB header.`);let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=n.getUint16(0),i=n.getUint16(2),a=Math.ceil(r*3/4)*4,o=54+a*i;if(!r||!i||o!==t)throw Error(`Invalid SPB dimensions.`);let s=new Uint8Array(o),c=new DataView(s.buffer);s.set([66,77]),c.setUint32(2,o,!0),c.setUint32(10,54,!0),c.setUint32(14,40,!0),c.setInt32(18,r,!0),c.setInt32(22,i,!0),c.setUint16(26,1,!0),c.setUint16(28,24,!0),c.setUint32(34,o-54,!0);let l=_n(e.subarray(4)),u=r*i;for(let e=0;e<3;e++){let t=new Uint8Array(u+3),n=0,o=l(8);for(t[n++]=o;n<u;){let e=l(3);if(e===0){t.fill(o,n,n+4),n+=4;continue}let r=e===7?l(1)+1:e+2;for(let e=0;e<4;e++){let e=l(r);o=o+(e&1?(e>>1)+1:-(e>>1))&255,t[n++]=o}}for(let n=0;n<i;n++)for(let o=0;o<r;o++){let c=n&1?r-o-1:o;s[54+(i-n-1)*a+c*3+e]=t[n*r+o]}}return s}function bn(e,t){if(t.offset>e.length||t.size>e.length-t.offset)throw Error(`Entry exceeds archive size.`);let n=e.subarray(t.offset,t.offset+t.size);if(t.compression===0){if(t.size!==t.originalSize)throw Error(`Stored size does not match original size.`);return n}if(t.compression===1)return yn(n,t.originalSize);if(t.compression===2)return vn(n,t.originalSize);throw Error(`Unsupported NSA compression type ${t.compression}.`)}var xn=`kt-imported-images`,Sn=`images`;function Cn(){return new Promise((e,t)=>{let n=indexedDB.open(xn,1);n.onupgradeneeded=()=>n.result.createObjectStore(Sn),n.onerror=()=>t(n.error),n.onsuccess=()=>e(n.result)})}async function wn(){let e=await Cn();try{return await new Promise((t,n)=>{let r=e.transaction(Sn,`readonly`),i=r.objectStore(Sn),a=i.getAllKeys(),o=i.getAll();r.oncomplete=()=>t(Object.fromEntries(a.result.map((e,t)=>[String(e),o.result[t]]))),r.onabort=()=>n(r.error??Error(`Image read aborted.`))})}finally{e.close()}}async function Tn(e){let t=await Cn();try{await new Promise((n,r)=>{let i=t.transaction(Sn,`readwrite`);i.oncomplete=()=>n(),i.onabort=()=>r(i.error??Error(`Image import aborted.`));try{let t=i.objectStore(Sn);t.clear();for(let[n,r]of Object.entries(e))t.put(r,n)}catch(e){i.abort(),r(e)}})}finally{t.close()}}var En=new Set(Array.from({length:9},(e,t)=>`event/ren_h0${t+1}`)),Dn={urls:{}},On=[];function kn(e){On.push(...Object.values(Dn.urls)),Dn.urls=e}function An(){On.forEach(e=>URL.revokeObjectURL(e)),On.length=0}async function jn(){let e={};try{let t=await wn();for(let[n,r]of Object.entries(t))e[n]=URL.createObjectURL(r);kn(e)}catch(t){Object.values(e).forEach(e=>URL.revokeObjectURL(e)),console.error(`Could not load imported images.`,t)}}function Mn(e){let t={};for(let n of gn(e)){let r=n.filename.replaceAll(`\\`,`/`).toLowerCase().match(/^image\/(.+)\.[^/.]+$/)?.[1];r&&En.has(r)&&(t[r]=new Blob([new Uint8Array(bn(e,n))]))}if(Object.keys(t).length!==En.size)throw Error(`Missing required images.`);return t}async function Nn(e){let t=Mn(new Uint8Array(await e.arrayBuffer())),n={};try{for(let[e,r]of Object.entries(t)){let t=new Image;t.src=n[e]=URL.createObjectURL(r),await t.decode()}await Tn(t)}catch(e){throw Object.values(n).forEach(e=>URL.revokeObjectURL(e)),e}kn(n)}async function Pn(){await Tn({}),kn({})}var Fn={translation:{name:``,desc:``,url:``,vndb:``},disclaimer:[`Loading language…`],title:{start:``,resume:``,load:``,config:``,extra:``,about:{port:``,project:``,feedback:``,data:``},install:``,share:``,copied:``},extra:{gallery:``,scenes:``,"summer-fes":``,dreams:``,help:``,"help-lesson":``,"help-bonus":``,"daily-messages":``,"daily-messages-random":`Messages`,"daily-messages-dates":`Special days`},config:{on:``,off:``,reset:``,default:``,"tab-game":``,"tab-audio":``,"tab-controls":``,"tab-advanced":``,"volume-master":``,"volume-track":``,"volume-se":``,"volume-title-track":``,"volume-system-se":``,"track-source":``,"track-sources":{original:``,tsukibako:``},"track-source-help":[``],"auto-mute":``,ratio:``,"ratio-auto":``,"ratio-4-3":``,"ratio-16-9":``,"text-speed":``,"text-speed-test":``,"auto-play-delay-text":``,"auto-play-delay-page":``,"adult-title":``,"adult-blur":``,"adult-blur-help":[``],"adult-warn":``,fullscreen:``,"daily-message":``,language:``,"show-locked-content":``,"show-locked-content-help":[``],"smooth-flashes":``,"smooth-flashes-low":``,"smooth-flashes-high":``,"smooth-flashes-help":[``],"game-font":``,"game-font-help":[``],"display-badges":``,data:``,"data-export":``,"data-import":``,"data-erase":``,"data-erase-warning":``,"data-erase-confirm":``,"len-images":``,controls:{next:``,graphics:``,back:``,bg_move:``,auto_play:``,page_nav:``,history:``,flowchart:``,load:``,save:``,q_save:``,q_load:``,config:``,_hold:``,"_layer-text":``,"_layer-graphics":``,"_layer-menu":``}},saves:{"title-load":``,"title-save":``,create:``,empty:``,import:``,export:``,delete:``,"delete-warning":``,"overwrite-warning":``,"quick-save":``,"local-storage-warning":``,"local-storage-last-export":``,"progress-discard":`Discard progress?`,"progress-new":``,"progress-start-hint":``,"progress-save-hint":``},game:{"skip-viewed":``,"skip-hcontent":``,"skip-prompt":``,"toast-qsave":``,"toast-qload":``,"toast-load-success":``,"toast-load-fail":``,"toast-save-fail":``,"toast-autoplay-stop":``},menu:{graphics:``,history:``,save:``,load:``,config:``,"auto-play":``,ffw:``,title:``,"q-save":``,"q-load":``,"copy-scene-url":``},history:{"load-warning":``,load:``,skipped:``},characters:{aki:``,ark:``,cel:``,his:``,koha:``,seo:``,ren:``,yume:``},yes:``,no:``,ok:``,back:``,close:``,"hint-confirm":`Confirm`,"hint-navigate":`Navigate`,later:``,"operation-failed":``,"operation-successful":``,"scripts-dir":`./jp/scenes/`,images:{"word-subtitles":{},words:{fin:"#ffffff$c`[center][noline][color=black][font=serif]Fin`",end:"#ffffff$b`[right][noline][color=black][font=serif]END`",ganba_02:"#ed9dba$c`[center][size=1.5em][color=#c6004b][font=cursive][shadow=white,0.15em]/beginning`",ganba_03:"#003d84$c`[center][noline][color=white][font=cursive]/the examiner speaks`",hana_01:"#f6d4d3$c`[right][noline][color=#51003e][font=cursive]Flower of Thanatos`",kanwa_01:"#000000$c`[center][noline][color=white]A STORY FOR THE EVENING`",kanwa_02:"#000000$t`[left][noline][color=white][font=serif][i][class=kanwa-line kanwa-line-to-right]1/7 In the Beginning`",kanwa_03:"#000000$b`[right][noline][color=white][font=serif][i][class=kanwa-line kanwa-line-from-left]2/7 January 9th`",kanwa_04:"#000000$b`[right][noline][color=white][font=serif][i][class=kanwa-line kanwa-line-from-left]3/7 January 10th`",kanwa_05:"#000000$b`[right][noline][color=white][font=serif][i][class=kanwa-line kanwa-line-from-left]4/7 January 11th`",kanwa_06:"#000000$b`[right][noline][color=white][font=serif][i][class=kanwa-line kanwa-line-from-left]5/7 January 12th`",kanwa_07:"#000000$b`[right][noline][color=white][font=serif][i][class=kanwa-line kanwa-line-from-left]6/7 January 13th`",kishin_01:"#000000$c`[right][noline][color=#81001c][font=cursive]Red Demon God`",kishin_02:"#000000$c`[right][noline][color=#81001c][font=cursive]/ Prologue`",kishin_03:"#000000$b`[right][noline][color=#81001c][font=cursive]/ Introduction, Development, Turn`",kishin_04:"#000000$b`[right][noline][color=#81001c][font=cursive]/ Conclusion`",moon_01:"#000000$t`[left][size=1.5em][color=white][font=serif][shadow=#720007,0.15em]Crimson Moon`",moon_02:"#000000$c`[center][size=1.5em][color=white][font=serif][shadow=#720007,0.15em]/1`",moon_03:"#000000$c`[center][size=1.5em][color=white][font=serif][shadow=#720007,0.15em]/2`",moon_04:"#000000$c`[center][size=1.5em][color=white][font=serif][shadow=#720007,0.15em]/3`",moon_05:"#000000$c`[center][size=1.5em][color=white][font=serif][shadow=#720007,0.15em]/4`",sos_02:"#000000$t`[left][size=1.5em][color=white][font=serif][shadow=#222732,0.15em]/1`",sos_03:"#000000$t`[left][size=1.5em][color=white][font=serif][shadow=#222732,0.15em]/2`",sos_04:"#000000$c`[center][size=1.5em][color=white][font=serif][shadow=#222732,0.15em]/`",sos_05:"#000000$b`[right][size=1.5em][color=white][font=serif][shadow=#222732,0.15em]/3`",sos_06:"#000000$b`[right][size=1.5em][color=white][font=serif][shadow=#222732,0.15em]/4`",ssb_01:"#000000$c`[center][color=black]The Tohno Family Con Game`"},dir:{"":`./jp/`}},audio:{tracks:{original:[`./jp/CD_original/track%`],tsukibako:[`./jp/CD_tsukibako/track%`]},waves:[`./jp/wave/%`]},choices:[],"daily-messages":{random:[],dates:{}},scenario:{scenes:{s528:`Good luck, Ciel-sensei`,s529:`A Story for the Evening`,s530:`Crimson Moon`,s531:`Red Demon God`,s532:`Nanako-chan SOS!`,s533:`Imogirisou`,s534:`Flower of Thanatos`,s535:`Hisui-chan, Inversion Inpulse!`,s536:`The Tohno Family Con Game`,s537:`Dawn`,s543:`Drinking, Dreaming Moon`}},credits:[{center:`[center][font=serif][i]Credits`},{bottom:[``,`[right]Credits`,`[left][size=80%]Credits`]},{top:[`[left=12]Credits`]},{bottom:`[right][font=serif][noline][color=black][copy/] 2000 TYPE-MOON All right reserved.`,delay:21500,bg:`#ffffff`}]},In=class{#e;#t;constructor(e,t,n=!1){this.#e=t?sessionStorage:localStorage,this.#t=e,n&&document.addEventListener(`visibilitychange`,()=>{document.visibilityState==`hidden`&&this.saveToStorage()})}saveToStorage(){let e=this.serializeToStorage();e==null?this.deleteStorage():this.#e.setItem(this.#t,e)}restoreFromStorage(){let e=this.#e.getItem(this.#t);e!==null&&this.deserializeFromStorage(e)}deleteStorage(){this.#e.removeItem(this.#t)}storageExists(){return this.#e.getItem(this.#t)!==null}},Ln=class e extends In{#e;#t;listAttributes(t=!1){if(t||!this.#t){let t=[],n=this;for(;n.constructor!=e;){let e=Object.keys(n);for(let r of e){let e=Object.getOwnPropertyDescriptor(n,r);!(e.get||e.set)&&e.writable&&!(e.value instanceof Function)&&t.push(r)}n=Object.getPrototypeOf(n)}this.#t=t}return this.#t}setDiffReference(e){this.#e=M({},e)}setAsDiffReference(){this.setDiffReference(Object.fromEntries(this.listAttributes().map(e=>[e,this[e]])))}getReference(){return this.#e}getDiff(){let e=this.convertToJSONObject();return this.#e&&(e=de(e,this.#e)),e}restore(e){this.#e&&(e=N(e,this.#e)),M(this,e)}convertToJSONObject(){let e=this.listAttributes().map(e=>[e,this[e]]);return Object.fromEntries(e)}serializeToStorage(){return JSON.stringify(this.getDiff())}deserializeFromStorage(e){this.restore(JSON.parse(e))}},Rn=class extends In{_val;_stringify;_parse;constructor(e,t,n,r,i){super(e,t,i!=null),this._stringify=n,this._parse=r,this._val=void 0}set(e){this._val=e,this.saveToStorage(),this._val=void 0}get(){this.restoreFromStorage();let e=this._val;return this._val=void 0,e}serializeToStorage(){return this._stringify(this._val)}deserializeFromStorage(e){this._val=this._parse(e)}},zn=`/kagetsu-tohya/static/`,Bn=function(e){return e.unconstrained=``,e.fourByThree=`4/3`,e.sixteenByNine=`16/9`,e}({}),Vn=[250,200,175,150,125,100,90,80,70,60,50,45,40,35,30,25,20,18,16,14,12,10,8,6,5,4,3,2,1,0],Hn=`Ubuntu`,Un=class e extends Ln{textSpeed=20;autoClickDelay=600;nextPageDelay=2500;fastForwardDelay=5;enableSceneSkip=!0;gameFont=Hn;fixedRatio=Bn.unconstrained;smoothFlashes=0;eroBlur=!0;eroSkip=`ask`;volume={master:6,track:8,se:8,titleTrack:8,systemSE:6};autoMute=!0;unlockEverything=!1;flowchartBadges=!0;historyLength=20;savedHistoryLength=10;lastFullExport={date:Date.now(),hash:0};localStorageWarningDelay=2592e5;completedScenes=[];#e=0;#t;constructor(t,n=!0,r=0){super(t,!1,n),this.#t=r,this.constructor==e&&this.init()}init(){this.setAsDiffReference(),this.restoreFromStorage();let e=this.postPoneSave.bind(this);for(let t of this.listAttributes())typeof this[t]==`object`?l(this,t,e):r(this,t,e)}viewedScene(e){return this.completedScenes.includes(e)}saveToStorage(){this.completedScenes.sort(),super.saveToStorage(),this.#e!=0&&(clearTimeout(this.#e),this.#e=0)}postPoneSave(){this.#e==0&&(this.#e=setTimeout(this.saveToStorage.bind(this),this.#t))}},Wn={"scene-names":JSON.parse(`{"s1":"[Awakening]","s2":"Morning of Beginning - What do I do today?","s3":"Morning: Unchanging breakfast table.","s4":"School: Arcueid's apartment.","s5":"School: Ciel-senpai's apartment.","s8":"School - Morning: Arcueid's apartment.","s9":"School - Morning: Ciel-senpai's apartment - This is the famous curry jazz band!","s10":"School - Morning: With Akiha.","s11":"School - Morning: Preparations.","s12":"School - Morning: The Inui Family.","s13":"School - Morning: The Inui Family, Part II.","s15":"School - Morning.","s16":"School - Morning: Tea Ceremony Club room.","s17":"School - Morning: Class - Secret mission: Make the sign.","s19":"School - Morning: Courtyard - Shiki and the black cat.","s20":"School - Morning: Inner Courtyard - No one.","s22":"School - Lunch time: Choices.","s24":"School - Lunch time: Tea room - Scene with Arcueid.","s25":"School - Lunch time: Tea room - Scene with Ciel-senpai.","s26":"School - Lunch time: Ominous Krokakaunta! Clash of Dehurikashiel!","s27":"School - Lunch time: Cafeteria - The news.","s29":"School - Lunch time: To the courtyard.","s32":"School - Lunch time: Courtyard, black cat's rumba.","s34":"School - Lunch time: Courtyard - No one.","s36":"School - Fifth period: A free moment.","s37":"School - Fifth period: A free moment 2.","s38":"School - Fifth period: A free moment 3.","s39":"School - Before the fifth period.","s40":"School - Fifth Period: To the end of the world.","s42":"School - After.","s43":"School - After.","s44":"School - After: Tea Ceremony Club room.","s47":"School - After: Lingering in class and meeting Arihiko.","s48":"School - After: Lingering around and meeting Ms. Ciel.","s49":"School - After: Lingering around and cultural festival preparations.","s50":"School - After: Going home with Akiha.","s51":"School - After: Going home.","s52":"School - After: Going home and meeting Arihiko.","s53":"Evening's downfall - Someone's homesickness.","s54":"Mansion after school - Room, Tokie-san.","s55":"Mansion after school - Helping Hisui.","s56":"Mansion after school - Kohaku-san's room| No answer?","s57":"Mansion after school - Crime game with Kohaku-san.","s58":"Mansion after school - Shiki goes back to his room.","s60":"Mansion after school - Akiha's room - The cultural festival, tea kettles and other monsters.","s61":"Mansion after school - Akiha's room - A Story for the Evening prelude.","s62":"Mansion after school - Dinner.","s64":"Mansion after school - After dinner - A moment 1.","s65":"Mansion after school - After dinner - A moment 2: Tohno battle.","s66":"Mansion after school - After dinner - A moment 3.","s68":"Night - Choices.","s69":"Night - Choices.","s70":"Night - Choices.","s71":"Night - Choices.","s75":"Night - Killer 1.","s76":"Night - Killer 2.","s77":"Night - Killer 3.","s78":"Night - Imagining the end of the world 1.","s79":"Night - Imagining the end of the world 2.","s80":"Night - Imagining the end of the world 3.","s81":"Night - Something forgotten 1.","s82":"Night - Something forgotten 2.","s83":"Night - Something forgotten 3.","s84":"Night - Cat monster extermination! Dungeon of dream and adventure's costume.","s85":"Night - Cat of the moon.","s86":"Morning - A day at the mansion.","s88":"Mansion - Breakfast 1.","s89":"Mansion - Breakfast 2: Each one's taste in wine.","s91":"Mansion - Morning choices.","s93":"Mansion - Morning - Room: No one.","s94":"Mansion - Morning - Room: Dream of a black grave.","s96":"Whirlwind of death.","s97":"Mansion - Morning - Nanaya's forest: Kohaku-san's thieving cat story.","s98":"Mansion - Morning - Akiha's room!","s99":"Mansion - Morning - Akiha's room: Not risking a scholar's reputation.","s100":"Mansion - Morning - Invasion! Akiha's room!","s101":"Mansion - Morning - Helping Hisui: Shiki becomes a beastly sexual harasser.","s102":"Mansion - Morning - Kohaku's room: Cat, Gabuki and Kohaku-san.","s105":"Mansion - Morning - Courtyard: The weather and the black cat.","s106":"Mansion - Morning - In the detached building.","s107":"Detached house: Overwhelmed by sleep.","s108":"Detached house: Key 1 acquired!","s110":"Mansion - Noon - Free moment 1.","s111":"Mansion - Noon - Free moment 2.","s112":"Mansion - Noon - Free moment 3.","s113":"Mansion - Lunch.","s115":"Mansion - Afternoon - Napping in the room.","s116":"Mansion - Afternoon - Imogirisou preview.","s118":"Mansion - Afternoon - Akiha's room: Rise, people of the nation!","s119":"Mansion - Afternoon - Akiha's room: Tactical retreat.","s120":"Mansion - Afternoon - Akiha's room: Appearance of the ultimate foe! Broomstick Girl Magical Amber!","s123":"Mansion - Afternoon - Hisui surveillance.","s124":"Mansion - Afternoon - Hisui found.","s126":"Mansion - Afternoon - Kohaku-san's favor: The hardest obstacle of the main story, the unopenable safe!","s127":"Mansion - Afternoon - Safe unopened.","s128":"Mansion - Afternoon - Safe, one left.","s129":"Mansion - Afteroon - Safe opened.","s130":"Mansion - Afternoon - Heavy attack! Maid Arc and Arc Hisui: Tohno family's day of big battle!","s132":"Mansion - Afternoon - Detached house: Afternoon's Hisui - A girl's days gone by.","s133":"Mansion - Afternoon - Detached house: Imogirisou preview.","s135":"Mansion - Afternoon - Makihisa's room: To hell.","s136":"Escape from hell! Key 2 acquired!","s137":"End of hell, sympathy for the loser. The answers will be taught by Mr. Jidukryu!","s139":"Mansion - Dinner - End of the world.","s140":"Mansion - Sunset - Which cooking?","s142":"Mansion - After dinner 1.","s143":"Mansion - After dinner 2: Trump battle.","s144":"Mansion - After dinner 3: Exorcist Ciel.","s145":"Mansion - Sunset - Travel destination decided.","s147":"Eating out - Messian: As usual.","s148":"Eating out - Messian: After a battle.","s149":"Eating out - Chinese food: Arihiko and the sunflower.","s151":"Eating out - Barbecue: Nanaya Shiki.","s152":"Eating out - Barbecue: Red demon.","s153":"Mansion - Courtyard: Without anyone.","s155":"Mansion - In the streets: What to do?","s156":"Mansion - In the streets: What to do?","s157":"Streets - Morning - To Arcueid's room.","s158":"Streets - Morning - Arcueid's room.","s159":"Streets - Morning - Arcueid's room: Crimson nightmare.","s160":"Streets - Morning - Ahnenerbe.","s161":"Streets - Morning - Ahnenerbe: Tea with Akira-chan.","s162":"Streets - Morning - Parting with Akira-chan.","s163":"Streets - Morning - Lunch with Akira-chan: Prohibiton against obesity.","s164":"Streets - Afternoon - Akira-chan and the mysterious boy in the park.","s165":"Streets - Afternoon - Akira-chan and the girl in black.","s167":"Streets - Morning - Strolling in the park: A girl in a black coat.","s168":"Streets - Morning - Park: Nekomimi Len.","s169":"Streets - Morning - Park: No one.","s171":"Streets - Morning - Three times Inui.","s172":"Streets - Morning - Doctor Jinan.","s173":"Streets - Morning - To Ciel-senpai's room.","s174":"Streets - Morning - Ciel-senpai's room.","s175":"Streets - Morning - Studying with Ciel-senpai.","s176":"Streets - Morning - Ciel-senpai's room: Ciel-senpai's rage and waking!","s177":"Streets - Afternoon - From the curry store: Shiki-kun alone on the streets.","s178":"Streets - Afternoon - Date with Ciel-senpai: Black nightmare.","s179":"Streets - Morning - The girl in the crowd.","s180":"Streets - Noon - What to do?","s181":"Streets - Noon - Going back to the mansion.","s183":"Streets - Park at noon - Free moment 1.","s184":"Streets - Park at noon - Free moment 2.","s185":"Streets - Park at noon - Free moment 3.","s187":"Streets - Afternoon - Main street: Nanaya's shadow.","s188":"Streets - Afternoon - Main street: The girl who runs in the winter.","s189":"Streets - Afternoon - Main street: No one.","s191":"Streets - Afternoon - Intersection: Nanaya's shadow.","s192":"Streets - Afternoon - Intersection: Start of conversation.","s193":"Streets - Returning home: Right before dinner","s194":"Evening - Streets: What to do?","s196":"Streets - Evening - Arcueid's room: Arc's lesson on familiars.","s197":"Streets - Evening - Arcueid's room: Spying.","s198":"Streets - Evening - Arcueid's room: Shiki-kun decides to go back quietly.","s199":"Streets - Evening - Arcueid's room: Shiki-kun investigates the bed.","s200":"Streets - Evening - Arcueid's room: Shiki-kun investigates the closet.","s202":"Streets - Evening - Arcueid's room: A date.","s203":"Streets - Evening - Arcueid's room: Talking about the black cat.","s204":"Streets - Evening - Arcueid's room: Talking about yesterday.","s205":"Streets - Evening - Arcueid's room: Talking about the killer.","s206":"Streets - Evening - Arcueid's room. A date.","s208":"Streets - Evening - Ciel-senpai's room: A lesson on familiars at Ciel's place.","s209":"Streets - Evening - Ciel-senpai's room: Investigating.","s210":"Streets - Evening - Ciel-senpai's room: Shiki-kun quietly goes back.","s211":"Streets - Evening - Ciel-senpai's room: Shiki-kun does this and that for a while.","s212":"Streets - Sunset - Ciel-senpai's room: Shiki-kun wanders around looking for the closet. Appearance of Executioner Ciel.","s214":"Streets - Sunset - Ciel-senpai's room: A date.","s215":"Streets - Sunset - Ciel-senpai's room: Talking about the killer.","s216":"Streets - Sunset - Ciel-senpai's room: Talking about school.","s217":"Streets - Sunset - Ciel-senpai's room: Talking about yesterday.","s218":"Streets - Sunset - Ciel-senpai's room: A date.","s220":"Streets - Evening - Alleyway: Flower of requiem.","s221":"Streets - Evening - Alleyway: The justification.","s223":"School - Morning - Festival decision: What's our class doing?","s224":"Festival - Morning - Tea house! Decided!","s225":"Festival - Morning - Costume rental shop! Decided!","s226":"Festival - Morning - Theater! Decided!","s227":"Festival - Start: Where to go?","s228":"Festival - Morning - Freshman hallway: Cat Akiha and the monster samurai.","s229":"Festival - Morning - Junior hallway: Go to hell! Akira vs. Akiha!","s230":"Festival - Morning - Senior hallway: Curry man!","s231":"Festival - Noon - What to do?","s234":"Festival - Afternoon - Tea house: Moe Moe Cake Len-chan.","s235":"Festival - Afternoon - Tea house battle.","s236":"Festival - Afternoon - Costume rental shop: Hooray for China! I want to eat Peking duck with Kohaku-san!","s237":"Festival - Afternoon - Theater: The movies are all messed up, so don't take them literally.","s242":"Festival - Afternoon - Loitering around the school: Hisui and the Love Love Plum Sandwich.","s243":"Festival - Afternoon - Loitering around the school: Revived demon. Run, Shiki! It's time for Joe Grass's uprising!","s244":"Festival - Finale.","s245":"Night - Choices.","s246":"Night - Choices.","s247":"Night - Choices.","s248":"Night - Choices.","s250":"Night - A visitor.","s251":"The five main characters of Tsukihime!","s253":"Mansion - Afternoon - Opening the safe: Akiha's picture.","s254":"Mansion - Afternoon - Opening the safe: Hisui's picture.","s255":"Mansion - Afternoon - Opening the safe: | Why's it Arcueid|?","s256":"Owner of the Dream.","s258":"Thanatos = Eros.","s259":"Night - Imagining the end of the world 4.","s260":"School - Lunchtime - What to do?","s300":"School - Lunchtime - Courtyard: Lunch with Akiha, talking about monster cats etc.","s301":"School - On the way: The girl in the crowd.","s302":"School - On the way: Chaos.","s303":"Mansion - Dinner.","s305":"Night - Fight. Nightmare.","s306":"Night - Bye bye, angel.","s307":"Garden of light, end of the dream.","s308":"Garden of light, end of the dream.","s400":"School - Homeroom - Today's lesson plan?","s401":"School - Homeroom - Today's lesson plan?","s402":"School - Homeroom - Today's lesson plan?","s403":"Magus' dream I.","s404":"Magus' dream II.","s405":"The truth.","s501":"Athletic festival: The battle between the lion and the anaconda!","s505":"Battle to the Death 1.","s506":"Monster's arm.","s507":"Battle to the death 2.","s508":"Monster's arm.","s509":"Destruction of battle to the death.","s510":"Monster's arm.","s511":"Garden of light, embrace of the moon.","s512":"Garden of light, end of the dream.","s515":"School - Morning - Arcueid's room: Shiki-kun goes to school.","s516":"School - Morning - Ciel-senpai's room: Shiki-kun goes to school.","s517":"Streets - Morning - Arcueid's room: Shiki-kun goes out to the streets.","s518":"School - Before the fifth period: Going to class.","s519":"Cat cat Cat CAT!!!!","s520":"Twilight OP 1","s521":"Twilight OP 2","s522":"Twilight OP 3","s523":"Twilight EP","s524":"Twilight Help 1 - Header","s525":"Twilight Help 2 - Header","s526":"Twilight Help 3 - Header","s527":"Twilight Help 4 - Header","s528":"Ten Nights of Dream: Good luck, Ciel-sensei","s529":"Ten Nights of Dream: A Story for the Evening","s530":"Ten Nights of Dream: Crimson Moon","s531":"Ten Nights of Dream: Red Demon God","s532":"Ten Nights of Dream: Nanako-chan SOS!","s533":"Ten Nights of Dream: Imogirisou","s534":"Ten Nights of Dream: Flower of Thanatos - Header","s535":"Ten Nights of Dream: Hisui-chan, Inversion Impulse!","s536":"Ten Nights of Dream: The Tohno Family Con Game","s537":"Ten Nights of Dream: Dawn","s538":"Summer Festival: Arcueid","s539":"Summer Festival: Ciel","s540":"Summer Festival: Akiha","s541":"Summer Festival: Hisui","s542":"Summer Festival: Kohaku","s543":"Drinking, Dreaming Moon","s544":"Ten Nights of Dream: Flower of Thanatos - Kohaku [H]","s545":"Ten Nights of Dream: Flower of Thanatos - Hisui [H]","s546":"Ten Nights of Dream: Flower of Thanatos - Both [H]","s547":"Twilight Help 5 - Header","s548":"Twilight Help 1 - Expert","s549":"Twilight Help 1 - Beginner","s550":"Twilight Help 2 - Expert","s551":"Twilight Help 2 - Beginner","s552":"Twilight Help 3 - Expert","s553":"Twilight Help 3 - Beginner","s554":"Twilight Help 4 - Making a contract","s555":"Twilight Help 4 - Getting to the epilogue","s556":"Twilight Help 5 - About the Ten Nights","quiz1":"Quiz 1: Summer festival","quiz2":"Quiz 2: Tsukihime","quiz3":"Quiz 3: Common knowledge"}`),"scene-points":{reset:[`kissa`,`kashiisyo`,`eigakan`,`onemu`,`syashin`,`celroom`,`arkroom`,`bunka`,`aki`,`ark`,`cel`,`seo`,`answer`],flags:{1:[`s179`,`s301`],2:[`s519`],3:[`s188`],4:[`s85`],5:[`s305`],6:[`s306`],7:[`s509`],8:[`s308`,`s511`,`s512`],A:[`s40`,`s47`,`s139`,`s151`],B:[`s403`],C:[`s82`],D:[`s404`],E:[`s76`,`s79`],F:[`s139`,`s151`,`s187`,`s191`],G:[`s159`,`s178`],H:[`s221`],I:[`s196`,`s208`],K:[`s192`],L:[`s83`],M:[`s64`],N:[`s175`,`s216`],O:[`s60`,`s144`],P:[`s54`],Q:[`s57`],Z:[`s84`],bunka:[`s17`],kissa:[`s160`,`s224`],onemu:[`s93`,`s94`],syashin:[`s101`],celroom:[`s173`],arkroom:[`s157`],kashiisyo:[`s225`],eigakan:[`s226`],quiz1:[`quiz1`],quiz2:[`quiz2`],quiz3:[`quiz3`],finish:[`s523`]},points:{seo:{s161:1,s164:1},ark:{s4:1,s8:1,s158:1},cel:{s5:1,s9:1,s176:1},aki:{s10:1},ren:{s19:1,s32:1,s94:1,s105:1,s165:1,s167:1,s168:2,s234:3,s256:2,s301:1},nana:{s47:1,s52:1,s149:1,s171:1},his:{s55:1,s124:1},kagi:{s108:1,s136:1},kaibyo:{s102:1,s300:1}}},"scene-graphs":{s520:{bg:`bg/ima_05`},s521:{bg:`bg/bg_24a`,c:`tachi/ark_nt10`},s522:{bg:`bg/bg_24a`},s523:{bg:`bg/bg_51`},s1:{bg:`bg/bg_40a`,c:`tachi/his_t04`},s403:{bg:`bg/ima_26`},s404:{bg:`event/ren_e07`},s405:{bg:`bg/bg_51`},s519:{bg:`bg/bg_36a`,c:`tachi/aki_t04b`},s2:{bg:`bg/bg_40a`,c:`tachi/his_t01`},s3:{bg:`bg/bg_34a`,c:`tachi/aki_t03b`},s4:{bg:`bg/bg_14a`,c:`tachi/ark_nt06`},s5:{bg:`bg/bg_18a`,c:`tachi/cel_t04`},s11:{bg:`bg/bg_33a`},s12:{bg:`bg/bg_84`,c:`tachi/ichi_t01`},s13:{bg:`event/yume_e13`},s8:{bg:`event/yume_e11a`},s9:{bg:`event/yume_e03`},s301:{bg:`event/ren_e01`},s515:{bg:`bg/bg_15a`,c:`tachi/ark_t11`},s516:{bg:`bg/bg_18a`},s10:{bg:`bg/bg_22a`,c:`tachi/aki_t09`},s302:{bg:`bg/bg_25a`},s15:{bg:`bg/bg_03a`},s16:{bg:`bg/bg_11a`},s17:{bg:`bg/bg_06a`,c:`tachi/ari_t02`},s19:{bg:`bg/bg_04`,c:`tachi/ren_t12`},s20:{bg:`bg/bg_04`},s260:{bg:`bg/bg_06a`,c:`tachi/ari_t02`},s401:{bg:`bg/bg_06a`},s22:{bg:`bg/bg_06a`,c:`tachi/ari_t01`},s501:{bg:`event/yume_e18a`},s25:{bg:`bg/bg_09a`,c:`tachi/cel_t12`},s27:{bg:`bg/bg_50`},s29:{bg:`bg/bg_06a`},s24:{bg:`bg/bg_11a`},s26:{bg:`bg/bg_09a`,l:`tachi/ark_t30`,r:`tachi/ciel_nt01a`},s32:{bg:`bg/bg_04`,c:`tachi/ren_t13`},s34:{bg:`bg/bg_04`},s300:{bg:`bg/bg_04`,l:`tachi/aki_t04a`,r:`tachi/ari_t05`},s36:{bg:`bg/bg_10a`},s37:{bg:`event/ren_e05`},s38:{bg:`bg/bg_10a`},s39:{bg:`bg/bg_10a`},s40:{bg:`bg/ima_23`},s518:{bg:`bg/bg_10a`},s43:{bg:`bg/bg_06a`},s44:{bg:`bg/bg_09a`},s48:{bg:`bg/bg_06a`,c:`tachi/tiel_t01`},s51:{bg:`bg/bg_06a`},s194:{bg:`bg/bg_01a`},s47:{bg:`bg/bg_23b`,c:`tachi/ari_t04`},s49:{bg:`bg/bg_01b`},s220:{bg:`bg/bg_31c`},s197:{bg:`bg/bg_14a`},s202:{bg:`bg/bg_15a`,c:`tachi/ark_nt04`},s209:{bg:`bg/bg_16c`},s214:{bg:`bg/bg_18a`,c:`tachi/cel_t12`},s50:{bg:`bg/bg_10a`,c:`tachi/aki_t04a`},s52:{bg:`bg/bg_23a`,c:`tachi/ari_t04`},s221:{bg:`bg/bg_31c`,c:`tachi/nanaya_t01`},s196:{bg:`bg/bg_15d`,c:`tachi/ark_t02`},s208:{bg:`bg/bg_18g`,c:`tachi/cel_t07a`},s215:{bg:`bg/bg_18a`,c:`tachi/cel_t09`},s53:{bg:`bg/bg_32b`,c:`tachi/his_t17`},s198:{bg:`bg/bg_14a`},s200:{bg:`bg/ima_13b`,c:`tachi/kemo_t04`},s216:{bg:`bg/bg_18a`,c:`tachi/cel_t01a`},s217:{bg:`bg/bg_18a`,c:`tachi/cel_t11`},s54:{bg:`bg/bg_40b`,c:`tachi/toki_t01`},s61:{bg:`bg/bg_36b`,c:`tachi/aki_t21b`},s56:{bg:`bg/bg_46b`},s199:{bg:`bg/bg_15a`},s205:{bg:`bg/bg_15a`,c:`tachi/ark_t16`},s210:{bg:`bg/bg_16c`},s212:{bg:`bg/bg_18b`,c:`tachi/ciel_nt02`},s60:{bg:`bg/bg_36b`,c:`tachi/aki_t02b`},s55:{bg:`bg/bg_35`,c:`tachi/his_t28`},s58:{bg:`bg/bg_46b`},s57:{bg:`event/yume_e19`},s203:{bg:`bg/bg_15a`,c:`tachi/ark_t11`},s204:{bg:`bg/bg_15a`,c:`tachi/ark_t07`},s211:{bg:`bg/bg_18g`},s62:{bg:`#000000`},s64:{bg:`bg/bg_34b`,l:`tachi/koha_t05b`,r:`tachi/aki_t16b`},s65:{bg:`bg/bg_34b`,l:`tachi/aki_t10b`,r:`tachi/his_t01b`},s66:{bg:`bg/bg_34b`,l:`tachi/his_t07`,r:`tachi/aki_t01b`},s223:{bg:`bg/bg_06a`,c:`tachi/ari_t02`},s224:{bg:`bg/bg_06a`,c:`tachi/ari_t08`},s225:{bg:`bg/bg_06a`,c:`tachi/ari_t02`},s226:{bg:`bg/bg_06a`},s227:{bg:`bg/bg_10a`},s228:{bg:`bg/bg_87`,c:`tachi/aki_nt03`},s229:{bg:`bg/bg_01a`,c:`tachi/seo_t01`},s230:{bg:`bg/bg_10a`,c:`tachi/cel_t03`},s231:{bg:`bg/bg_06a`},s234:{bg:`event/ren_e08`},s236:{bg:`bg/bg_10a`,c:`tachi/koha_nt04`},s242:{bg:`event/yume_e04`},s235:{bg:`bg/bg_06a`},s237:{bg:`bg/ima_22`},s243:{bg:`bg/bg_10a`,c:`tachi/ari_t07`},s244:{bg:`bg/ima_26`},s86:{bg:`bg/bg_40a`,c:`tachi/his_t16`},s88:{bg:`bg/bg_34a`,l:`tachi/aki_t08b`,r:`tachi/koha_t02b`},s89:{bg:`bg/bg_34a`,l:`tachi/koha_t08`,c:`tachi/his_t08`,r:`tachi/aki_t11b`},s91:{bg:`bg/bg_34a`,c:`tachi/aki_t09b`},s97:{bg:`bg/bg_80`},s93:{bg:`bg/bg_34a`},s101:{bg:`event/yume_e07a`},s105:{bg:`bg/bg_42a`,c:`tachi/ren_t13`},s106:{bg:`bg/bg_44a`},s96:{bg:`bg/bg_80`,c:`tachi/kouma_t01`},s94:{bg:`bg/bg_51`,c:`tachi/ren_t12`},s98:{bg:`bg/bg_36a`},s102:{bg:`bg/bg_46a`,c:`tachi/koha_nt05`},s153:{bg:`bg/bg_42a`},s506:{bg:`bg/bg_80`,c:`tachi/kouma_t02`,monochrome:`#ff0000`},s505:{bg:`bg/bg_81a`},s100:{bg:`event/yume_e02`},s307:{bg:`event/ren_e04`},s308:{bg:`bg/bg_61`,c:`tachi/ren_t08`},s508:{bg:`#000000`,c:`tachi/kouma_t03`},s507:{bg:`bg/bg_81a`,c:`tachi/kouma_t03`},s99:{bg:`bg/bg_36a`},s512:{bg:`bg/bg_51`,c:`tachi/ren_t12`},s107:{bg:`bg/bg_44a`},s509:{bg:`bg/bg_81a`,c:`tachi/kouma_t02`},s510:{bg:`bg/ima_12b`},s511:{bg:`event/ren_h07`},s108:{bg:`bg/bg_44a`},s110:{bg:`bg/ima_05`},s111:{bg:`bg/ima_05`},s112:{bg:`bg/ima_05`},s113:{bg:`bg/bg_40a`},s132:{bg:`event/yume_e05`},s115:{bg:`bg/bg_40a`},s118:{bg:`bg/bg_46a`},s123:{bg:`bg/bg_33a`},s126:{bg:`bg/bg_69`,c:`tachi/koha_t14`},s135:{bg:`#000000`,c:`tachi/koha_nt01`},s133:{bg:`bg/bg_36b`,l:`tachi/fake_t02`,r:`tachi/aki_t15a`},s116:{bg:`bg/bg_42c`,l:`tachi/his_t01c`,r:`tachi/koha_t01c`},s130:{bg:`bg/bg_33a`,c:`tachi/ark_nt07`},s124:{bg:`bg/bg_35`,c:`tachi/his_t02`},s128:{bg:`bg/bg_69`,c:`tachi/koha_t09b`},quiz1:{bg:`#000000`,c:`tachi/koha_nt02`},quiz2:{bg:`#000000`,c:`tachi/koha_nt02`},s120:{bg:`event/yume_e14`},s119:{bg:`bg/bg_46a`},s127:{bg:`bg/bg_69`,c:`tachi/koha_t15`},s129:{bg:`bg/bg_69`,c:`tachi/koha_t13`},quiz3:{bg:`#000000`,c:`tachi/koha_nt02`},s253:{bg:`event/yume_e09a`},s254:{bg:`event/yume_e09b`},s255:{bg:`event/yume_e09c`},s136:{bg:`#000000`,c:`tachi/koha_nt01`},s137:{bg:`event/yume_e14`},s139:{bg:`bg/bg_91b`,c:`tachi/nanaya_t01`},s140:{bg:`bg/ima_07`},s303:{bg:`#000000`},s145:{bg:`bg/ima_07`},s142:{bg:`bg/bg_34b`,l:`tachi/aki_t24`,c:`tachi/his_t25`,r:`tachi/koha_t09`},s144:{bg:`event/cel_e04`},s147:{bg:`bg/bg_90`},s149:{bg:`event/yume_e08`},s152:{bg:`bg/bg_91a`,c:`tachi/kouma_t01`,monochrome:`#ff0000`},s143:{bg:`bg/bg_34b`,c:`tachi/aki_t05b`},s148:{bg:`event/yume_e17z`},s151:{bg:`bg/bg_91b`,c:`tachi/nanaya_t01`},s156:{bg:`bg/bg_48a`},s172:{bg:`bg/bg_68`,c:`tachi/jinan_t01`},s168:{bg:`event/ren_e02b`},s160:{bg:`bg/bg_48a`},s157:{bg:`bg/bg_48a`},s173:{bg:`bg/bg_48a`},s167:{bg:`event/ren_e02a`},s169:{bg:`bg/bg_29a`},s179:{bg:`event/ren_e01`},s161:{bg:`bg/bg_96`,c:`tachi/seo_t01`},s171:{bg:`bg/bg_84`,c:`tachi/ari_t10`},s158:{bg:`bg/bg_15a`,c:`tachi/ark_nt06`},s174:{bg:`bg/bg_18a`,c:`tachi/cel_t04`},s162:{bg:`bg/bg_27a`,l:`tachi/souka_t05`,r:`tachi/seo_t01`},s163:{bg:`bg/bg_27a`,c:`tachi/seo_t06`},s517:{bg:`bg/bg_12a`},s176:{bg:`event/yume_e17`},s164:{bg:`bg/bg_29a`,l:`tachi/seo_t05`,r:`tachi/souka_t05`},s165:{bg:`bg/bg_28a`,l:`tachi/ren_t03`,r:`tachi/seo_t01`},s159:{bg:`event/yume_e10`},s175:{bg:`bg/bg_18a`,c:`tachi/cel_t12`},s177:{bg:`bg/bg_25a`},s178:{bg:`bg/bg_31b`,c:`tachi/yami_t01`},s180:{bg:`bg/ima_05`},s181:{bg:`bg/ima_05`},s184:{bg:`bg/bg_28a`},s183:{bg:`bg/bg_28a`},s185:{bg:`bg/bg_28a`},s192:{bg:`bg/bg_24b`},s187:{bg:`bg/bg_31a`,c:`tachi/nanaya_t01`},s188:{bg:`event/ren_e06`},s189:{bg:`bg/bg_25a`},s191:{bg:`bg/bg_31a`,c:`tachi/nanaya_t01`},s193:{bg:`bg/bg_32b`},s248:{bg:`bg/bg_40d`},s305:{bg:`event/ren_e03`},s306:{bg:`event/ren_e09`},s75:{bg:`bg/bg_31b`,monochrome:`#ff0000`},s77:{bg:`event/yume_e20`},s79:{bg:`bg/ima_23`},s259:{bg:`bg/bg_40d`},s82:{bg:`bg/bg_40d`},s84:{bg:`bg/bg_54c`,c:`bg/bg_54c`},s250:{bg:`bg/bg_40d`},s76:{bg:`event/yume_e06a`},s78:{bg:`#000000`,c:`tachi/ren_t12`},s80:{bg:`event/ren_e01`,monochrome:`#0000ff`},s81:{bg:`#000000`,c:`tachi/ren_t12`},s83:{bg:`bg/bg_40d`},s85:{bg:`bg/bg_31b`,c:`tachi/ren_t06`},s251:{bg:`bg/bg_40d`},s256:{bg:`bg/bg_40d`,c:`tachi/ren_t08`},s258:{bg:`bg/bg_40d`}}},H=`0.0.1`,Gn=`ktweb`,Kn=`ktfull`,qn={flags:[],points:{},pointScenes:[],count:0,lastSave:0},Jn={GITHUB_URL:`https://github.com/loicfrance/tsukiweb-kt`,GITHUB_STARS:`https://img.shields.io/github/stars/loicfrance/tsukiweb-kt`,FEEDBACK_URL:`https://forms.gle/wExp7XAF7d6oW4m89`,GAME_VNDB:`https://vndb.org/r346`},Yn=Wn;function U(e){return!!(/^\*?s\d+$/.test(e)||/^\*?quiz\d(_\d+)?$/.test(e))}function Xn(e){return Y.scenario.scenes[e]??Yn[`scene-names`][e]}function Zn(e){return Yn[`scene-graphs`][e]??{bg:`#000000`}}function Qn(e,t){return e.startsWith(`%`)?t.readVariable(e):parseInt(e)}var $n=/\s*([=!<>&|]{1,2}|[()+-])\s*/g;function er(e){let t=[],n,r=0;for(;(n=$n.exec(e))!=null;)n.index>r&&t.push(e.substring(r,n.index).trim()),t.push(n[0].trim()),r=$n.lastIndex;return r<e.length&&t.push(e.substring(r)),t}function tr(e,t){let n;if(e.length==0)return 0;let r=e.shift();if(r.match($n)){if(r==`!`)n=+!Qn(e.shift(),t);else if(r==`(`)n=tr(e,t);else throw Error(`invalid expression ${e.join(` `)}`)}else n=Qn(r,t);for(;e.length>0;){let r=e.shift();if(r.match($n)){if(r==`(`)n=tr(e,t);else if(r==`)`)return n;else if(r==`&&`){if(n==0)return 0}else if(r==`||`){if(n!=0)return 1}else{let i=Qn(e.shift(),t);switch(r){case`>`:n=+(n>i);break;case`>=`:n=+(n>=i);break;case`<`:n=+(n<i);break;case`<=`:n=+(n<=i);break;case`==`:n=+(n==i);break;case`!=`:n=n==i?0:1;break;default:throw Error(`Unknown operator ${r}`)}}}else n=Qn(r,t)}return n}function nr(e,t){return tr(er(e),t)!=0}var rr=nr;function ir(e){let t=e.search(/\d|\s|$/);return{cmd:e.substring(0,t),arg:e.substring(t)}}function ar(e){let t=[],n=0;for(;e.charCodeAt(n)==32;)n++;for(e=` `.repeat(n)+e.substring(n);e.length>0;)switch(n=e.search(/@|!\w|$/),n>0&&t.push({cmd:"`",arg:e.substring(0,n)}),e=e.substring(n),e.charAt(0)){case`@`:t.push({cmd:`@`,arg:``}),e=e.substring(1);break;case`!`:let n=e.substring(2).search(/\D|$/)+2,r=ir(e.substring(0,n));t.push(r),e=e.substring(n)}return t}function or(e){let t=[];switch(e.charAt(0)){case`!`:t.push(ir(e));break;case`\\`:t.push({cmd:`\\`,arg:``});break;case"`":t.push(...ar(e.substring(1)+`
`));break;default:let n=e.search(/\s|$/);t.push({cmd:e.substring(0,n),arg:e.substring(n+1)})}return t}var sr=class{time;timestamp;callback;timeout;loop;constructor(e,t,n=!1){this.time=e,this.timeout=0,this.timestamp=0,this.loop=n,this.callback=t}get delay(){return this.time}set delay(e){this.time=e,this.started&&(this.pause(),this.start())}get started(){return this.timeout!=0}start(){this.timestamp=Date.now(),this.cancel(),this.timeout=this.loop?setInterval(this.callback,this.time):setTimeout(this.callback,this.time)}stop(){this.timeout&&(this.loop?clearInterval(this.timeout):clearTimeout(this.timeout))}pause(){if(this.timeout){if(this.loop)clearInterval(this.timeout);else{clearTimeout(this.timeout);let e=Date.now()-this.timestamp;this.time-=e}}}cancel(){this.timeout&&=(this.loop?clearInterval(this.timeout):clearTimeout(this.timeout),0)}skip(){this.timeout&&(this.loop||(clearTimeout(this.timeout),this.timeout=0),queueMicrotask(this.callback))}};function cr(e){return new Promise(t=>setTimeout(t,e))}var lr=class{_script;_onFinish;_stopped=!1;_started=!1;_pauseRequested=!1;_resume=void 0;_label;_blockPages;_pageIndex;_lineIndex;_currCmd=null;set pageIndex(e){this._pageIndex=e}get label(){return this._label}get pageIndex(){return this._pageIndex}get lineIndex(){return this._lineIndex}get pages(){return this._blockPages}get loaded(){return this._blockPages.length>0}get paused(){return this._pauseRequested||this._resume!=null}constructor(e,t,n=0,r,i){this._script=e,this._label=t,this._pageIndex=n,this._lineIndex=-1,this._blockPages=[],this._onFinish=i,this._script.fetchLines(t).then(e=>{let n=[[]];for(let[r,i]of e.entries())n[n.length-1].push(i),this._script.isLinePageBreak(i,r,e,t)&&n.push([]);n[n.length-1].length==0&&n.pop(),this._blockPages=n,r()})}next(){this._currCmd?.next()}start(){this._started||(this._started=!0,this._processBlock())}stop(){this._stopped=!0}skip(e){this._lineIndex+=e}pause(){this._pauseRequested=!0}resume(){this._pauseRequested&&=!1,this._resume?.()}onAutoPlayChange(){(this._script.autoPlay||this._script.fastForwarding)&&this._makeAutoPlay()}_makeAutoPlay(){let e=this._currCmd;if(!e)return;let t=this._script.fastForwarding?this._script.ffwDelay:e.autoPlayDelay;if(t==null)return;let n=e.next.bind(e),r=new sr(t,()=>{this._script.autoPlay&&n()});r.start(),e.next=()=>{r.cancel(),n()}}async _processLine(e){let t=or(e);for(let n=0;n<t.length&&!this._stopped;n++){let{cmd:r=``,arg:i=``,handler:a=this._script.getCommand(r)}=t[n];if(a)await new Promise(e=>{let o=a(i,r,this._script,e);Array.isArray(o)?(t.splice(n+1,0,...o),this._currCmd=null,e()):o?this._script.fastForwarding&&this._script.ffwDelay==0?e():(this._currCmd=o,this._script.autoPlay&&this._makeAutoPlay()):e()}),this._currCmd=null;else if(a===void 0){let{_label:t,_lineIndex:n}=this;console.error(`unknown command ${t}:${n}: ${e}`)}this._pauseRequested&&(this._pauseRequested=!1,await new Promise(e=>{this._resume=e}),this._resume=void 0)}}async _processBlock(){if(this._blockPages.length==0)throw Error(`block not loaded`);let{_label:e,_blockPages:t,_pageIndex:n}=this;for(await this._script.dispatchEvent(`blockStart`,e,n,t),this._lineIndex=0;this._pageIndex<t.length;){let n=t[this._pageIndex];for(await this._script.dispatchEvent(`pageStart`,this._pageIndex,t,e);this._lineIndex>=0&&this._lineIndex<n.length&&!this._stopped;){let r=this._lineIndex,i=n[r];console.debug(`${e}:${this._pageIndex}|${r}: ${i}`),this._script.ffwStopCondition?.(i,r,this._pageIndex,t,this._label,this._script)&&this._script.ffw(null),await this._processLine(i),this._lineIndex==r&&this._lineIndex++}if(this._stopped)break;this._lineIndex>0?(await this._script.dispatchEvent(`pageEnd`,this._pageIndex,t,e),this._lineIndex-=n.length,this._pageIndex++):(this._pageIndex--,this._lineIndex+=t[this._pageIndex].length)}this._stopped?this._onFinish(!1):(this._onFinish(!0),await this._script.dispatchEvent(`blockEnd`,e)),this._started=!1}},ur=class{_listeners=new Map;addEventListener(e,t){let n=this._listeners.get(e);return n||(n=[],this._listeners.set(e,n)),n.push(t),t}removeEventListener(e,t){let n=this._listeners.get(e);if(!n)return!1;let r=n.indexOf(t);return r<0?!1:(n.splice(r,1),!0)}clearEventListeners(e){e==null?this._listeners.clear():this._listeners.get(e)?.splice(0)}async dispatchEvent(e,...t){let n=this._listeners.get(e);if(n)for(let e of n)await e(...t)}},dr={if:fr,gosub:pr,goto:pr,wait:mr,delay:mr,"!w":mr,skip:(e,t,n)=>{n.skip(parseInt(e))},mov:_r,add:_r,sub:_r,inc:gr,dec:gr};function fr(e,t,n){let r,i;if(e.startsWith(`(`)){let t=e.indexOf(`)`,1);if(t<0)throw Error(`Ill-formed 'if' condition: ${e}`);r=e.substring(1,t),i=e.substring(t+1).trim()}else{let t=e.search(/ [a-z]/);if(t==-1)throw Error(`no separation between condition and command: "if ${e}"`);r=e.substring(0,t),i=e.substring(t+1)}if(rr(r,n))return or(i)}function pr(e,t,n){n.setNextLabel(e.substring(1)),n.skipCurrentBlock()}function mr(e,t,n,r){let i=new sr(e.startsWith(`%`)?n.readVariable(e):parseInt(e),r);return i.start(),{next:i.skip.bind(i)}}function hr(e,t){switch(e.charAt(0)){case`%`:return t.readVariable(e);case`$`:return t.readVariable(e);case`"`:return e.substring(1,e.length-1);default:return parseInt(e)}}function gr(e,t,n){if(!e.startsWith(`%`))throw Error(`Unsupported command ${t} on argument ${e}`);let r=n.readVariable(e);switch(t){case`inc`:n.writeVariable(e,r+1);break;case`dec`:n.writeVariable(e,r-1);break;default:throw Error(`Unexpected command ${t}`)}}function _r(e,t,n){let[r,i]=e.split(`,`),a=hr(i,n);switch(t){case`mov`:n.writeVariable(r,a);break;case`add`:n.writeVariable(r,n.readVariable(r)+a);break;case`sub`:if(r.startsWith(`$`))throw Error(`Cannot subtract string variable ${e}`);n.writeVariable(r,n.readVariable(r)-a);break;default:throw Error(`Unexpected command ${t}`)}}var vr=class extends ur{_uid;_history;_blockPlayer=null;_started=!1;_stopped=!1;_nextLabel;_initLabel;_initPage;_commands;_blockSkipped=!1;_singleScene;_extra;_ffwStopCondition=void 0;_ffwDelay=0;_autoPlay=!1;_flags;_points;_textPrefix;_text=``;_audio;_graphics;get uid(){return this._uid}get history(){return this._history}get currentBlock(){return this._blockPlayer}get currentLabel(){return this._blockPlayer?.label??this._nextLabel}get currentPage(){return this._blockPlayer?.pageIndex??-1}get paused(){return this._blockPlayer?.paused??!1}get singleScene(){return this._singleScene}get extra(){return this._extra}get fastForwarding(){return this._ffwStopCondition!=null}get ffwStopCondition(){return this._ffwStopCondition}set ffwStopCondition(e){this._ffwStopCondition=e}get ffwDelay(){return this._ffwDelay}set ffwDelay(e){this._ffwDelay=e}get autoPlay(){return this._autoPlay||this.fastForwarding}set autoPlay(e){this.ffw(null),this._autoPlay!=e&&(this._autoPlay=e,e?(this.dispatchEvent(`autoPlayStart`),this._blockPlayer?.onAutoPlayChange()):this.dispatchEvent(`autoPlayStop`))}get flags(){return this._flags}set flags(e){this._flags.clear();for(let t of e)this._flags.add(t)}get points(){return this._points}set points(e){for(let[t,n]of Object.entries(e))this._points.set(t,n)}get audio(){return this._audio}set audio(e){M(this._audio,e,{extend:!1})}get graphics(){return this._graphics}set graphics(e){M(this._graphics,e,{extend:!1})}get textPrefix(){return this._textPrefix}set textPrefix(e){this._textPrefix=e}get text(){return this._text}set text(e){this._text=e,this._history.onTextChange(this)}constructor(e,t){super(),this._uid=Date.now(),this._history=e,e.script=this,this.addEventListener(`pageStart`,()=>{e.onPageStart(this.pageContext())}),this.addEventListener(`beforeBlock`,t=>{e.onBlockStart({...this.blockContext(),label:t})});let{graphics:n,audio:r,label:i,flags:a,points:o}=t;this._commands=new Map,this._flags=new Set(a),this._points=new Map(Object.entries(o??{})),this._nextLabel=i??null,this._initLabel=i??null,{page:this._initPage=0,singleScene:this._singleScene=!1,extra:this._extra=!1,textPrefix:this._textPrefix=``}=t,this._graphics={bg:``,l:``,c:``,r:``,monochrome:``,bgAlign:void 0,...n??{}},this._audio={track:``,looped_se:``,...r??{}},M(this._audio,t.audio??{}),this.setCommands(dr)}skip(e){this._blockPlayer?.skip(e)}setNextLabel(e){e.startsWith(`*`)&&(e=e.substring(1)),this._nextLabel=e}next(){this._blockPlayer?.next()}pause(){this._blockPlayer?.pause()}resume(){this._blockPlayer?.resume()}start(){!this._started&&this._initPage>=0&&(this._started=!0,this._runLoop())}stop(){this._stopped||(this._stopped=!0,this._blockPlayer?.stop())}skipCurrentBlock(){this._blockPlayer?(this._blockPlayer.stop(),this._blockPlayer.next()):this._blockSkipped=!0}skipPages(e,t=!0){if(!this._blockPlayer)return;let n=this._blockPlayer.pageIndex+e;t||this._history.disable();let r=this._ffwStopCondition,i=this._ffwDelay,a=this.currentLabel;this.ffw((e,o,s,c,l)=>s<n&&l==a?!1:(t||this._history.enable(),r&&!r(e,o,s,c,l,this)?(this.ffw(r,i),!1):!0),0)}ffw(e,t=0){this._ffwStopCondition?(this.ffwStopCondition=e??void 0,this.ffwDelay=t,e||(this.dispatchEvent(`ffwStop`),d(this,`autoPlay`),d(this,`fastForwarding`))):e&&(this._autoPlay&&(this._autoPlay=!1,this.dispatchEvent(`autoPlayStop`)),this.ffwStopCondition=e,this.ffwDelay=t,this.dispatchEvent(`ffwStart`)),e&&this.next()}pageContext(){if(!this.currentBlock)throw Error(`no active block`);return{page:this.currentBlock.pageIndex,label:this.currentLabel,graphics:{...this.graphics},audio:this.audio,textPrefix:this.textPrefix,text:this.text,...this.pageContent()}}blockContext(){let e=this.currentLabel;if(!e)throw Error(`no label`);return{label:e,flags:[...this.flags],points:Object.fromEntries(this.points.entries()),singleScene:this._singleScene,extra:this._extra,choice:-1,...this.blockContent()}}static defaultPageContext(){return{page:0,graphics:{bg:``,l:``,c:``,r:``,monochrome:``},audio:{track:null,looped_se:null},textPrefix:``,text:``}}static defaultBlockContext(){return{flags:[],singleScene:!1,extra:!1,points:{},choice:-1}}setCommand(e,t){this._commands.set(e,t)}setCommands(e){for(let[t,n]of Object.entries(e))this.setCommand(t,n)}getCommand(e){return this._commands.get(e)}clearFlags(){this._flags.clear()}hasFlag(e){return this._flags.has(e)}setFlag(e){this._flags.add(e)}deleteFlag(e){this._flags.delete(e)}clearPoints(){this._points.clear()}setPoints(e,t){this._points.set(e,t)}getPoints(e){return this._points.get(e)??0}addPoints(e,t){this._points.set(e,this.getPoints(e)+t)}isLinePageBreak(e,t,n,r){return e.startsWith(`\\`)}async dispatchEvent(e,...t){switch(await super.dispatchEvent(e,...t),e){case`autoPlayStart`:case`autoPlayStop`:d(this,`autoPlay`);break;case`pageStart`:let[e,n,r]=t;this.preloadPages(n.slice(e,e+2)),this.text=``}}preloadPages(e){let t=new Set;for(let n of e)for(let e of n)if(!e.startsWith("`"))for(let n of e.matchAll(/"([^"]*)"/g))t.add(n[1]);t.size>0&&this.preloadAssets(t)}async _runLoop(){for(;this._nextLabel!=null;){let e=this._nextLabel,t;if(e==this._initLabel?(t=this._initPage,this._initPage=0):t=0,this._blockPlayer=null,this._blockSkipped=!1,await this.dispatchEvent(`beforeBlock`,e,t),this._stopped||!this._blockSkipped&&e==this._nextLabel&&(await new Promise(n=>{this._blockPlayer=new lr(this,e,t,()=>{this._stopped?n():this._blockPlayer?.start()},n)}),this._stopped)||(await this.dispatchEvent(`afterBlock`,e),this._stopped))break;this._nextLabel==e&&(this._nextLabel=this.nextLabel(e))}this._blockPlayer=null,await this.dispatchEvent(`finish`,this._nextLabel==null),this._started=!1}},yr=/\[(?<tag>\/?\w*)(=(?<arg>([^\/\]]|\/(?!\]))+))?(?<leaf>\/)?\]/g,W=(e,t,n,r)=>(0,h.createElement)(e,{...r??{},key:r?.key},t),br=(e,t,n,r)=>{let i=e,{key:a,...o}=r;return t.length==0?(0,h.createElement)(i,{...r,key:a}):o&&Object.getOwnPropertyNames(o).length>0?(0,h.createElement)(`span`,{...r,key:a},(0,g.jsx)(i,{}),t):(0,g.jsxs)(h.Fragment,{children:[(0,g.jsx)(i,{}),t]},a)},G=(e,t,n,r)=>{let i=e,{style:a,...o}=r||{};return n={...n,...a||{}},(0,h.createElement)(i,{...o??{},style:n,key:r?.key},t)},xr=(e,t,n,r)=>G(`span`,t,{textAlign:e,display:`inline-block`,width:n?`${n}em`:`100%`},r),Sr={"":(e,t,n,r)=>W(`span`,t,e,r),br,wbr:br,sup:W,sub:W,b:W,i:W,s:W,center:xr,left:xr,right:xr,url:(e,t,n,r)=>(n||=me(t),n?.startsWith(`'`)&&n.endsWith(`'`)&&(n=n.substring(1,n.length-1)),n.lastIndexOf(`.`)>n.lastIndexOf(`/`)||n.startsWith(`http`)?(0,h.createElement)(`a`,{href:n,target:`_blank`,...r||{},rel:`noreferrer`,key:r?.key},t):(0,h.createElement)(s,{href:n,...r||{},key:r?.key},t)),line:(e,t,n,r)=>{let i=parseInt(n||`1`),{key:a,className:o,...s}=r??{},c=`dash`;return o&&(c+=o),(0,g.jsxs)(h.Fragment,{children:[W(`span`,[`–`.repeat(i)],``,{className:c,...s}),t]},a)},ruby:(e,t,n,r)=>(0,g.jsxs)(`ruby`,{...r,children:[t,(0,g.jsx)(`rp`,{children:`(`}),(0,g.jsx)(`rt`,{children:n}),(0,g.jsx)(`rp`,{children:`)`})]}),u:(e,t,n,r)=>G(`span`,t,{textDecoration:`underline`},r),size:(e,t,n,r)=>G(`span`,t,{fontSize:n},r),font:(e,t,n,r)=>G(`span`,t,{fontFamily:n},r),color:(e,t,n,r)=>G(`span`,t,{color:n},r),opacity:(e,t,n,r)=>G(`span`,t,{opacity:n},r),shadow:(e,t,n=``,r)=>{let[i,a]=n.split(`,`).map(e=>e.trim()),o=`calc(${a} / 5)`,s=`calc(${a} / -5)`;return G(`span`,t,{textShadow:[`${o} 0 0 ${i}`,`${s} 0 0 ${i}`,`0 ${o} 0 ${i}`,`0 ${s} 0 ${i}`,`${o} ${o} 0 ${i}`,`${o} ${s} 0 ${i}`,`${s} ${o} 0 ${i}`,`${s} ${s} 0 ${i}`,`0 0 ${a} ${i}`,`0 0 ${a} ${i}`,`0 0 calc(${a} + ${a}) ${i}`,`0 0 calc(${a} + ${a}) ${i}`,`0 0 calc(${a} + ${a}) ${i}`].join(`, `)},r)},noline:(e,t,n,r)=>G(`span`,t,{textShadow:`none`},r),hide:(e,t,n,r)=>G(`span`,t,{visibility:`hidden`},r),copy:(e,t,n,r)=>(0,h.createElement)(`span`,{...r,key:r?.key},`©`,t),class:(e,t,n,r)=>(0,h.createElement)(`span`,{className:n,...r,key:r?.key},t)};function Cr({tag:e,arg:t,content:n},r,i){let a=r[e];if(!a)throw Error(`Unknown bbcode tag ${e}`);return a(e,n.map((e,t)=>e.constructor==String?(0,g.jsx)(h.Fragment,{children:e},t):Cr(e,r,{key:t})),t,i)}function wr(e){let t=[{tag:``,arg:``,content:[]}],n=0;e=e.replaceAll(`
`,`[br/]`);let r;for(;(r=yr.exec(e))!==null;){let{tag:i,arg:a,leaf:o}=r.groups??{},s=t[t.length-1];if(r.index!=n){let t=e.substring(n,r.index);s.content.push(t)}if(n=yr.lastIndex,i.startsWith(`/`)){if(i.length>1&&i.substring(1)!=s?.tag||t.length==1)throw Error(`Unmatched [${i}] in "${e}"`);t.pop()}else{a&&(a.startsWith(`"`)&&a.endsWith(`"`)||a.startsWith(`'`)&&a.endsWith(`'`))&&(a=a.substring(1,a.length-1));let e={tag:i,arg:a,content:[]};s.content.push(e),o||t.push(e)}}return n<e.length&&t[t.length-1].content.push(e.substring(n)),t.length>1&&t[0].content.length==1?t[1]:t[0]}function Tr(e){let t=Array.from(e.matchAll(/\[\w+(=(\/?[^\]\/]+)+)?\]/g)).length,n=Array.from(e.matchAll(/\[\/\w*\]/g)).length;return t==n?e:e+`[/]`.repeat(t-n)}function Er(e,t,n=Sr){return Cr(wr(e),n,t)}function Dr(e){if(e.tag==`hide`||e.tag==`br`)return` `;let t=e.content.reduce((e,t)=>t.constructor==String?e+t:e+Dr(t),``);return e.tag==`line`?`-`.repeat(parseInt(e.arg||`1`))+t:t}function Or(e){return e?Dr(wr(e)):``}function kr(e){return e.split(/([-―─]{2,})/).map((e,t)=>t%2?(0,g.jsx)(`span`,{className:`dash`,children:`–`.repeat(e.length)},t):e)}function Ar(e,t){let n=[e.props.children].flat(),r=n.at(-1);return(0,h.isValidElement)(r)&&r.props.style?.display==`inline-block`?n[n.length-1]=Ar(r,t):n.push(t),(0,h.cloneElement)(e,void 0,n)}var jr=(0,h.memo)(({text:e,dict:t=Sr,rootPrefix:n,rootSuffix:r,...i})=>{let a=Er(e,i,t);return(n||r)&&(a=Ar((0,h.cloneElement)(a,void 0,[n,...a.props.children]),(0,g.jsx)(h.Fragment,{children:r},`suffix`))),a}),Mr=`tw-u`,Nr=`tw-v`,Pr=new Set([`line`,`copy`,`ruby`]),Fr=new Set([`br`,`wbr`]),Ir=`Intl`in window&&`Segmenter`in Intl?new Intl.Segmenter(void 0,{granularity:`grapheme`}):{segment(e){return e.split(``).map(e=>({segment:e}))}};function Lr(e,t){return Array.from(Ir.segment(e),({segment:e},n)=>(0,g.jsx)(`span`,{className:Mr,ref:t.unitRef(t.count++),children:e},n))}function Rr(e,t,n,r=!1){let{tag:i,arg:a,content:o}=e,s=t.dict[i];if(!s)throw Error(`Unknown bbcode tag ${i}`);let c=!r&&(Pr.has(i)||o.length==0&&!Fr.has(i)),l=c?t.count++:-1,u=o.map((e,n)=>e.constructor==String?(0,g.jsx)(h.Fragment,{children:Lr(e,t)},n):Rr(e,t,{key:n}));if(!c)return s(i,u,a,n);let{key:d,...f}=n??{};return(0,g.jsx)(`span`,{className:Mr,ref:t.unitRef(l),children:s(i,u,a,f)},d)}var zr=100,Br=(0,h.memo)(({text:e,dict:t=Sr,charDelay:n,rootPrefix:r,rootSuffix:i,restartOnAppend:a=!1,paused:o=!1,onFinish:s,...c})=>{let l=(0,h.useRef)([]),u=(0,h.useRef)(0),d=(0,h.useRef)([]),f=(0,h.useRef)(0),p=(0,h.useRef)(``),m=(0,h.useRef)(!0),_=(0,h.useRef)(n),v=(0,h.useRef)(0),y=(0,h.useRef)(0),b=(0,h.useCallback)(()=>{v.current&&=(clearTimeout(v.current),0)},[]),x=(0,h.useCallback)(()=>{b(),m.current||(m.current=!0,s?.())},[s,b]),S=(0,h.useRef)(x);(0,h.useEffect)(()=>{S.current=x},[x]);let C=(0,h.useCallback)(e=>(d.current[e]??=t=>{if(t)return l.current[e]=t,t.classList.toggle(Nr,e<f.current),()=>{l.current[e]==t&&(l.current[e]=void 0)}},d.current[e]),[]),w=(0,h.useCallback)(e=>{let t=Math.min(f.current+e,u.current);for(let e=f.current;e<t;e++)l.current[e]?.classList.add(Nr);return f.current=t,t>=u.current},[]),T=(0,h.useCallback)(()=>{if(v.current||document.hidden)return;let e=performance.now(),t=()=>{let n=performance.now();y.current+=Math.min(Math.max(n-e,0),zr),e=n;let r=Math.floor(y.current/_.current);if(r>0&&(y.current-=r*_.current,w(r)))return v.current=0,S.current();v.current=window.setTimeout(t,_.current-y.current)};v.current=window.setTimeout(t,_.current-y.current)},[w]);(0,h.useEffect)(()=>b,[b]);let ee=(0,h.useRef)(o);ee.current=o,(0,h.useEffect)(()=>{let e=()=>{document.hidden?b():!ee.current&&!m.current&&_.current!=0&&T()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[T,b]);let E=(0,h.useMemo)(()=>{let t=wr(e);return t.tag==``?t:{tag:``,arg:``,content:[t]}},[e]),D={dict:t,unitRef:C,count:0},O=Rr(E,D,c,!0),te=D.count;return(0,h.useLayoutEffect)(()=>{u.current=te,l.current.length=te}),(0,h.useLayoutEffect)(()=>{if(e==p.current)return;let t=!a&&p.current!=``&&e.startsWith(p.current);p.current=e,m.current=!1;let r=t?Math.min(f.current,u.current):0;for(let e=0;e<u.current;e++)l.current[e]?.classList.toggle(Nr,e<r);f.current=r,n==0?(w(1/0),x()):w(0)?x():o||T()},[e]),(0,h.useEffect)(()=>{_.current=n,n==0?m.current||(w(1/0),x()):o?b():m.current||T()},[n,o,x,w,T,b]),(r||i)&&(r=(0,g.jsx)(h.Fragment,{children:r},`prefix`),O=Ar((0,h.cloneElement)(O,void 0,[r,...O.props.children]),(0,g.jsx)(h.Fragment,{children:i},`suffix`))),O}),Vr=class{_value;_expirationTime;constructor(e,t){this._value=e,this._expirationTime=Date.now()+t}deref(){return Date.now()<this._expirationTime?this._value:void 0}},Hr=class{_map;_providers;_urlCacheDuration;constructor(e=18e5){this._map=new Map,this._providers=new Map,this._urlCacheDuration=e}_getAsset(e,t,n=!1){if(n)this._map.delete(t);else{let e=this._map.get(t);if(e){let t=e.value;if(t instanceof Promise||t.deref())return e}}let r;if(e){let n=this._providers.get(e);if(!n)throw Error(`Unregistered provider ${e}`);if(r=n(t),r===void 0)throw Error(`provider ${e} did not recognize asset id ${t.toString()}`)}else{for(let e of this._providers.values())if(r=e(t),r!==void 0)break;if(r===void 0)throw Error(`No provider recognized asset id ${t.toString()}`)}if(r===null)return this._map.set(t,null),null;let i;if(r===null)i=null;else if(r.value instanceof Promise)i={id:t,...r},r.value.then(e=>{i.value=typeof e==`object`?new WeakRef(e):new Vr(e,this._urlCacheDuration)});else{let e=typeof r.value==`object`?new WeakRef(r.value):new Vr(r.value,this._urlCacheDuration);i={id:t,url:r.url,value:e}}return this._map.set(t,i),i}setProvider(e,t){this._providers.set(e,t)}has(e){let t=this._map.get(e);if(!t)return!1;let n=t.value;return!!(n instanceof Promise||n.deref())}load(e,t,n=!1){this._getAsset(e,t,n)}async get(e,t,n=!1){let r=this._getAsset(e,t,n);return r===null?r:(r.value instanceof Promise&&await r.value,r.value.deref())}getUrl(e,t){let n=this._getAsset(e,t);if(!n)throw Error(`asset id ${t} has no url`);return n.url}clear(){this._map.clear()}};function Ur(e){return/^\w+:\/\//.test(e)?e:zn+e.replace(/^\.\//,``)}function Wr(e){let t=e.charAt(0);return t!=`#`&&t!=`$`}var Gr={isSupported:null,async testSupport(){return this.isSupported===null&&(this.isSupported=await new Promise(e=>{let t=new Image;t.onload=()=>e(!0),t.onerror=()=>e(!1),t.src=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=`})),this.isSupported}},Kr=`avif`;(async()=>{Kr===`avif`&&(await Gr.testSupport()||(Kr=`webp`))})();var qr=[`ganba_01`,`ganba_04`,`sos_01`,`ssa_01`,`ssc_01`,`sss_01`],Jr=new Set([`ren`,`yume`].flatMap(e=>Array.from({length:9},(t,n)=>`event/${e}_h${String(n+1).padStart(2,`0`)}`)));function Yr(e){return Jr.has(e)}var Xr=`https://ktweb.holofield.fr`.replace(/\/+$/,``),Zr=new Hr;r(Dn,`urls`,()=>Zr.clear());var Qr=new Set(qr);function $r(e){let{center:t,top:n,bottom:r,bg:i=`#000000`}=e,[a,o]=t?[t,`c`]:n?[n,`t`]:r?[r,`b`]:[null,``];return a&&=(Array.isArray(a)&&(a=a.map(Tr).join(`
`)),`$${o}\`${a}\``),`${i}${a??``}`}function ei(e,t){return/^\w+:\/\//.test(e)?e:`${Xr}/${t}/${e.replace(/^\.?\//,``)}`}function ti(){return Ur(`${Y[`scripts-dir`]}`)}function ni(e){return`${ei(`flowchart-spritesheets/${e}.${Kr}`,`res`)}?v=${H}`}function ri(e){return ei(`chars/${e}.webp`,`res`)}function ii(e,t){return ei(`${(typeof e==`string`?e:e[0]).replace(`%`,t)}.webm`,`static`)}function ai(e,t=J.trackSource){return ii(Y.audio.tracks[t],e)}function oi(e){return ii(Y.audio.waves,e)}function si(e,t=`src`){e.startsWith(`"`)&&e.endsWith(`"`)&&(e=e.substring(1,e.length-1));let n=Dn.urls[e];if(typeof n==`string`)return n;if(Yr(e))return`#000000`;let[r,i]=he(e,`/`);if(r===`word`&&i&&Object.hasOwn(Y.images.words,i))return Y.images.words[i];if(!i)throw Error(`Unimplemented image format ${e}`);let a=Y.images.dir;return ei(`${a[e]??a[``]??`./jp/`}${t===`thumb`?`images_thumb`:`images`}/${e}.${Kr}`,`static`)}function ci(e){if(e.startsWith(`word/`)&&(e=e.substring(5)),Qr.has(e)){let t=Y.images[`word-subtitles`][e],n=t?`$b\`${Tr(`[center]${t}`)}\``:``;return`"word/${e}"${n}`}let t=Y.images.words[e];if(!t)throw Error(`unknown word-image ${e}`);return t}function li(){return Y.credits.map(({delay:e=5600,...t})=>[$r(t),e])}async function ui(e){if(await Zi(),/^s\d+a?$/.test(e))e=`s${e.substring(1).padStart(3,`0`)}`;else if(e==`ending`)return mi(!0);let t=`${ti()}/${e}.txt?v=${H}`,n=await fetch(t).then(e=>e.ok?e.text():void 0,e=>void 0);if(n==null)throw Error(`Cannot load file ${t}`);return n?.trim().split(/\r?\n/)}var di=null;async function fi(e){await Zi();let t=di||=await fetch(`${zn}logic.txt?v=${H}`).then(e=>e.text());if(!t)throw Error(`Failed to load logic file`);let n=t.search(RegExp(`^\\*${e}\\b`,`m`));if(n==-1)return[];n=t.indexOf(`
`,n+1)+1;let r=t.indexOf(`
*`,n),i,a;r>=0?i=t.substring(r+1,t.indexOf(`
`,r+1)):(i=`*endofplay`,r=t.length),a=t.substring(n,r).split(/\r?\n/);let o=a.at(-1);return o.startsWith(`select`)||o.startsWith(`goto`)||a.push(`goto ${i}`),a}async function pi(e){return U(e)?ui(e):e==`endofplay`?[`skip 0`]:fi(e)}function mi(e=!1){return[`play "*10"`,`bg #000000,crossfade,400`,...li().map(([e,t])=>{let n=`delay ${t}`;return e?[`bg ${e},crossfade,800`,n]:n}).flat(),`bg #000000,crossfade,1500`,...e?[`goto *endofplay`]:[]]}var hi={click:gi,eroskip:_i,gosub:vi,rngsel:yi};function gi(e,t,n,r){return e.length>0?{next:r,autoPlayDelay:parseInt(e)}:{next:r}}function _i(e,t,n,r){switch(J.eroSkip){case`no`:return;case`ask`:return n.onEroSkipPrompt?(n.onEroSkipPrompt(+e).then(t=>{t&&n.skipPages(+e,!1),r()}),{next:()=>{}}):void 0}}function vi(e){return e.substring(1)==`ending`?mi(!1).flatMap(or):[{cmd:`goto`,arg:e}]}function yi(e){let t=e.split(`,`),n=t.filter(e=>!Bi(e));n.length>0&&(t=n);let r=Math.floor(Math.random()*n.length);return[{cmd:`goto`,arg:t[r]}]}var bi=class e extends vr{_tempVariables=new Map;_deathCount;_canSave=!1;_pointScenes;onEroSkipPrompt;constructor(t){let n=t.empty?{...e.defaultBlockContext(),...e.defaultPageContext()}:t.getPageContext();super(t,n),this.setCommands(hi),this.addEventListener(`afterBlock`,e=>{U(e)&&!J.completedScenes.includes(e)&&J.completedScenes.push(e)}),this._deathCount=n.deathCount??0,this._pointScenes=new Set(n.pointScenes??[]),this.addEventListener(`finish`,()=>{!this.singleScene&&!this.extra&&(this._canSave=!0)})}viewedScene(e){return Bi(e)||this.history.hasScene(e)}get deathCount(){return this._deathCount}get canSaveProgress(){return this._canSave}get pointScenes(){return Array.from(this._pointScenes)}onProgressSaved(){this._canSave=!1}hasPointFromScene(e){return this._pointScenes.has(e)}isLinePageBreak(e,t,n,r){return!!(super.isLinePageBreak(e,t,n,r)||e.startsWith(`prompt`))}pageContent(){return{points:{answer:this.getPoints(`answer`)}}}blockContent(){return{deathCount:this._deathCount,pointScenes:this.pointScenes}}static defaultBlockContext(){return{...vr.defaultBlockContext(),deathCount:0,pointScenes:[]}}writeVariable(e,t){let n;if(n=e.match(/^%flg_?([\dA-Za-z]+)$/))t==0?this.deleteFlag(n[1]):this.setFlag(n[1]);else if(n=e.match(/^%(\w+)_point$/)){let e=this.history.lastScene.label,r=n[1];Yn[`scene-points`].reset.includes(r)?this.setPoints(r,t):this.hasPointFromScene(e)||(this._pointScenes.add(e),this.setPoints(r,t))}else if([`%answer`,`%2100`].includes(e))this._tempVariables.set(e,t);else throw Error(`Unknown or read-only variable ${e}`)}readVariable(e){let t;if(t=e.match(/^%flg_?([\dA-Za-z]+)$/))return+!!this.hasFlag(t[1]);if(t=e.match(/^%(\w+)_point$/))return this.getPoints(t[1]);if(this._tempVariables.has(e))return this._tempVariables.get(e);switch(e){case`%answer`:return 0;case`%smooth`:return J.smoothFlashes;default:throw Error(`Unknown variable ${e}`)}}fetchLines(e){return pi(e)}nextLabel(e){return/^s\d+a?$/.test(e)||/^quiz\d$/.test(e)?`${e}_end`:null}preloadAssets(e){for(let t of e)/^(?:bg|tachi|event|word)\//.test(t)&&Zr.load(`graph`,t)}},xi=class{_items;_limit;_limitBehaviour;constructor(e=0,t=`shift`){switch(this._items=[],this._limit=e,t){case`shift`:this._limitBehaviour=0;break;case`discard`:this._limitBehaviour=1;break;case`error`:this._limitBehaviour=2;break;default:throw Error(`Unexpected value for onLimitReached: ${t}`)}}get length(){return this._items.length}get empty(){return this._items.length===0}get full(){return this._limit>0&&this.length==this._limit}get limit(){return this._limit}set limit(e){this._limit=e;let t=this.length;if(e>0&&e<t)switch(this._limitBehaviour){case 1:this.trimHead(t-e);break;case 0:this.trimHead(t-e);break;case 2:throw Error(`current item count exceeds new limit`)}}trimHead(e){this._items.splice(this._items.length-e)}trimTail(e){this._items.splice(0,e)}popHead(){return this._items.pop()}popTail(){return this._items.shift()}get(e){return this._items.at(e)}indexOf(e,t=0){return t<0&&(t=this._items.length+t),this._items.indexOf(e,t)}lastIndexOf(e,t=this._items.length-1){return t<0&&(t=this._items.length+t),this._items.lastIndexOf(e,t)}find(e,t=0,n){let r=this.findIndex(e,t,n);return r>=0?this._items[r]:void 0}findIndex(e,t=0,n){t<0&&(t=this._items.length+t);let r=this._items.slice(t).findIndex((n,r)=>e(n,r+t,this),n);return r>=0?r+t:r}findLast(e,t=this.length-1,n){let r=this.findLastIndex(e,t,n);return r>=0?this._items[r]:void 0}findLastIndex(e,t=this.length-1,n){return t<0&&(t=this._items.length+t),this._items.slice(0,t+1).findLastIndex((t,n)=>e(t,n,this),n)}all(){return this._items}clear(){this._items.splice(0)}slice(e=0,t=this._items.length){let n=this._items.length;return e<0&&(e=Math.max(0,n+e)),t<0&&(t=Math.max(0,n+t)),e>n?[]:(t>n&&(t=n),this._items.slice(e,t))}splice(e,t=this._items.length){let n=this._items.length;return e<0&&(e=Math.max(0,n+e)),t<0&&(t=Math.max(0,n+t)),e>n?[]:(t>n&&(t=n),this._items.splice(e,t))}push(...e){for(let t of e)if(this.full)switch(this._limitBehaviour){case 1:break;case 0:this.trimTail(1),this._items.push(t);break;case 2:throw Error(`Unable to push element to the queue (limit reached)`)}else this._items.push(t);return this}[Symbol.iterator](){return this._items[Symbol.iterator]()}},Si=class extends xi{get head(){if(this.empty)throw Error(`Cannot retrieve head element of an empty queue`);return this.get(-1)}get tail(){if(this.empty)throw Error(`Cannot retrieve tail element of an empty queue`);return this.get(0)}pop(){if(this.empty)throw Error(`The queue is empty`);return this.popTail()}},Ci=class extends Si{_defaultValue;constructor(e,t=0,n=`shift`){super(t,n),this._defaultValue=e??{}}get default(){return this._defaultValue}exportJSON(e=0,t=this.length){return Array.from(this.all().slice(e,t),(n,r)=>r==0||r==t-e-1?this.diff(n,this._defaultValue):this.diff(n,this.get(r-1)))}importJSON(e){this.clear();let t=Array(e.length);e.forEach((n,r)=>{t[r]=r==0||r==e.length-1?this.merge(n,this._defaultValue):this.merge(n,t[r-1])}),this.push(...t)}diff(e,t){return de(e,t)}merge(e,t){return N(e,t)}},wi=class extends Ci{diff(e,t){return super.diff(e,{...t,type:`text`})}merge(e,t){return super.merge(e,{...t,type:`text`})}},Ti=class extends Ci{},Ei=class extends In{constructor({limit:e,storageId:t,restore:n=!1,defaultPage:r,defaultBlock:i}){super(t,!0,!0),this.pages=new wi(r,e),this.scenes=new Ti(i),this.pageContext=null,n&&this.restoreFromStorage(),this._script=void 0}pages;scenes;pageContext;_script;_enabled=!0;get lastPage(){return this.pages.head}get allPages(){return this.pages.slice()}get pagesLength(){return this.pages.length}get lastScene(){return this.scenes.head}get pagesLimit(){return this.pages.limit}set pagesLimit(e){this.pages.limit=e}get empty(){return this.scenes.empty}get script(){return this._script}set script(e){this._script=e}get enabled(){return this._enabled}set enabled(e){e?this._enabled||this.enable():this._enabled&&this.disable()}sceneIndex(e){return this.scenes.findLastIndex(t=>t.label==e)}sceneContext(e){return this.scenes.findLast(t=>t.label==e)}hasScene(e){return this.sceneIndex(e)>=0}clear(){this.pages.clear(),this.scenes.clear()}onPageStart(e){if(this.pageContext=e,this.pages.length>0){let t=this.lastPage;t.page==e.page&&t.label==e.label&&this.pages.splice(-1)}}onBlockStart(e){if(!this._enabled)return;let{label:t}=e;this.isScene(t)&&(t==this.lastScene.label&&this.scenes.pop(),this.scenes.push(e))}onSceneSkip(e){this._enabled&&(this.onPageStart({...this.pages.default,label:e,page:0}),this.setPage({type:`skip`,label:e,page:0}))}onTextChange(e){if(!this._enabled||e.text.length==0)return;let t=e.text.replace(/^\[\r\n]*/,``);if(this.pages.length>0){let n=this.lastPage;n.page==e.currentBlock?.pageIndex&&n.label==e.currentBlock.label?n.text=t:this.setPage({type:`text`,text:t})}else this.pageContext==null&&e.currentBlock?this.onPageStart(e.pageContext()):this.setPage({type:`text`})}onChoice(e){let t=this.lastScene;t&&(t.choice=e)}enable(){this._enabled=!0}disable(){this._enabled=!1}setPage(e){if(this.pageContext){let t=N(e,this.pageContext);this.pages.push(t),this.pageContext=null}else throw Error(`Page context already used`)}getSceneIndexAtPage(e){let t=this.pages.get(e).label;return!this.isScene(t)&&(t=this.pages.findLast(e=>this.isScene(e.label),e)?.label,!t)?(t=this.pages.find(e=>this.isScene(e.label),e)?.label,t?this.scenes.findLastIndex(e=>e.label==t)-1:this.scenes.length-1):this.scenes.findLastIndex(e=>e.label==t)}export(e=this.pagesLength-1,t=this.pages.length){e<0&&(e=this.pages.length+e);let n=this.getSceneIndexAtPage(e),r=Math.max(0,e+1-t),i=this.pages.exportJSON(r,e+1);return{scenes:this.scenes.exportJSON(0,n+1),pages:i}}import(e){if(this.clear(),e.scenes.length==0){if(e.pages.length==0)throw console.error(e),Error(`no page and no scene in imported history`);{let t=e.pages.at(-1).label;this.scenes.importJSON([{label:t}]),this.pages.importJSON(e.pages)}}else e.pages.length==0?this.scenes.importJSON(e.scenes):(this.scenes.importJSON(e.scenes),this.pages.importJSON(e.pages))}getMergedContext(e=-1){let t,n;if(e==-1||e==this.pages.length-1)t=this.pages.get(-1)??this.pages.default,n=this.scenes.length-1;else{if(t=this.pages.get(e),!t)throw Error(`no page in history at index ${e}`);n=this.getSceneIndexAtPage(e)}if(n<0)throw Error(`Unable to retrieve scene for page ${t} from history`);let r=this.scenes.get(n);return N({...t},r)}rollbackToPage(e){this.import(this.export(e))}rollbackToScene(e){let t=this.pages.findIndex(t=>t.label==e&&t.page==0);t>=0?this.rollbackToPage(t):this.import({scenes:this.scenes.exportJSON(0,this.sceneIndex(e)+1),pages:[]})}serializeToStorage(){return JSON.stringify({pages:this.pages.slice(),scenes:this.scenes.slice()})}deserializeFromStorage(e){let{pages:t,scenes:n}=JSON.parse(e);this.clear();for(let e of t)this.pages.push(e);for(let e of n)this.scenes.push(e)}},K=new class extends Ei{constructor({limit:e=J.historyLength,storageId:t=`kt_history`,restore:n=!1}={}){super({limit:e,storageId:t,restore:n,defaultPage:bi.defaultPageContext(),defaultBlock:bi.defaultBlockContext()})}isScene=U;onChoicePrompt(e,t){this.setPage({type:`choice`,text:e,choices:t,selected:-1})}onChoiceSelected(e){let t=this.lastPage;if(t.type!=`choice`)throw Error(`current page is not of type 'choice'`);t.selected=e,U(t.label)||super.onChoice(e)}onPhase(){this.setPage({type:`phase`})}onPageStart(e){let{label:t}=e;(U(t)||t.endsWith(`_end`)&&e.page==0)&&super.onPageStart(e)}createSaveState(e=this.pagesLength,t=Math.max(J.savedHistoryLength,1)){let n=e==this.pagesLength;n&&e--;let r=super.export(e,t),i=n&&this.script?de({graphics:this.script.graphics},r.pages.at(-1)):{};return{...r,...i,date:Date.now(),version:H}}loadSaveState=super.import;getPageContext=super.getMergedContext;onPageLoad=super.rollbackToPage;onSceneLoad=super.rollbackToScene}({limit:20,storageId:`kt_history`,restore:!0});window.h=K;var Di=class extends In{_saveStates;_changeListeners;constructor(e){super(e,!1),this._saveStates=new Map,this._changeListeners=new Set,this.restoreFromStorage()}_notifyListeners(){for(let e of this._changeListeners)e()}import(e){let t=e.saveStates;this.add(...t)}serializeToStorage(){return JSON.stringify({version:this.app_version,saveStates:Array.from(this._saveStates.values())})}deserializeFromStorage(e){let t=JSON.parse(e);this.import(t)}fileName(e){let t=new Date(e.date);t.setTime(t.getTime()+t.getTimezoneOffset()*6e4),t.setMilliseconds(0);let n=t.toISOString().replace(`:`,`-`).replace(`T`,`_`).replace(`.000Z`,``);return e.name&&(n+=`_${e.name}`),`${n}.${this.save_ext}`}addListener(e){this._changeListeners.add(e)}removeListener(e){this._changeListeners.delete(e)}get savesCount(){return this._saveStates.size}listSaves(){return Array.from(this._saveStates.values())}get(e){return this._saveStates.get(e)}getLastSave(){return this.listSaves().reduce((e,t)=>e.date>t.date?e:t)}exportSave(e){let t=this.get(e);if(!t)return;let n=JSON.stringify({id:e,...t}),r=this.fileName(t);be(n,r,`application/${r.substring(r.indexOf(`.`)+1)}+json`)}clear(){this._saveStates.clear(),this.deleteStorage(),this._notifyListeners()}add(...e){let t;for(let n of e)t=n.id??n.date,this._saveStates.set(t,n);this.saveToStorage(),this._notifyListeners()}remove(e){this._saveStates.delete(e),this.saveToStorage(),this._notifyListeners()}async importSaveFile(e){e instanceof File&&(e=await new Promise(t=>{let n=new FileReader;n.readAsText(e),n.onload=n=>{if(n.target?.result?.constructor==String)t(n.target.result);else throw Error(`Cannot read save file ${e.name}`)}}));let t=JSON.parse(e);if(Object.hasOwn(t,`saveStates`)||Object.hasOwn(t,`settings`))throw Error(`file contains multiple saves.`);await this.add({...t,date:Date.now()})}async importSaveFiles(e){await Promise.all(Array.from(e,this.importSaveFile.bind(this)))}},q=new class extends Di{get app_version(){return H}get save_ext(){return Gn}import(e){return Array.isArray(e)&&(e={version:`0.3.6`,saveStates:e.map(([e,t])=>e==t.date?t:{id:e,...t})}),e.version=H,super.import(e)}async add(...e){let t=await Promise.all(e.map(async e=>{let t;if(Array.isArray(e)?([t,e]=e,t!=e.date&&(e={id:t,...e})):t=e.id??e.date,!Object.hasOwn(e,`pages`))throw Error(`Ill-formed save`);return e}));return super.add(...t)}}(`kt_savestates`),Oi=!1;function ki(e){K.loadSaveState({scenes:[{label:`f520`,flags:Array.from(e.flags),points:structuredClone(e.points),deathCount:e.count,pointScenes:Array.from(e.pointScenes)}],pages:[]}),Oi=!0,o.screen=a.WINDOW}function Ai(){let e=Oi;return Oi=!1,e}async function ji(){let e=K.pagesLength?K.createSaveState():q.getLastSave();e&&(K.loadSaveState(e),o.screen=a.WINDOW)}function Mi(e,{singleScene:t=!1,extra:n=!1,viewedOnly:r=!0}){if(r&&!Bi(e)&&!J.unlockEverything){console.warn(`Can't play "${e}" because it has not been viewed yet.`);return}K.clear();let i={label:e,...t?{singleScene:!0}:{},...n?{extra:!0}:{}};K.loadSaveState({scenes:[i],pages:[]}),o.screen=a.WINDOW}function Ni(e,t){return e.id==0?-1:t.id==0?1:(t.date??0)-(e.date??0)}var Pi=new class extends In{_progresses;constructor(){super(`kt_progresses`,!1),this._progresses=[],this.restoreFromStorage()}get list(){return this._progresses}serializeToStorage(){return JSON.stringify(this._progresses)}deserializeFromStorage(e){this._progresses.splice(0,this._progresses.length,...JSON.parse(e))}delete(e,t=!0){let n=this._progresses.indexOf(e);n>=0&&(this._progresses.splice(n,1),t&&this.saveToStorage())}replace(e,t){this.delete(e,!1),this.add(t,!0)}add(e,t=!0){this._progresses.push(e),this._progresses.sort((e,t)=>t.lastSave-e.lastSave),t&&this.saveToStorage()}getEmpty(){return qn}},Fi=Symbol(`restore`),J=new class e extends Un{language=`en-mao`;trackSource=`tsukibako`;titleMusic=`"*8"`;dailyMessage=!0;readDailyMessages=[];eventImages=[];quiz=[];getDiff(){let e=super.getDiff();return e.language=this.language,e}[Fi](e){this.restore(e)}restore(e){if(e.progresses){let t=e.progresses;for(let[e,n]of t.entries())Pi.add(n,e==t.length-1)}super.restore(e)}constructor(){super(`kt_settings`,!1),this.constructor==e&&this.init()}};async function Ii(){let e=new TextEncoder().encode(JSON.stringify({eventImages:J.eventImages,completedScenes:J.completedScenes,saves:q.listSaves()})),t=await window.crypto.subtle.digest(`SHA-1`,e),n=new Uint32Array(t).at(-1);if(n==null)throw Error(`Empty hash`);return n}var Li=()=>{let{lastFullExport:e,...t}=J,n={version:H,settings:J.getDiff(),saveStates:q.listSaves(),progresses:Pi.list},r=new Date,i=r.getFullYear(),a=r.getMonth()+1,o=r.getDate(),s=r.getHours(),c=r.getMinutes(),l=[i,a,o].map(Te).join(`-`),u=[s,c].map(Te).join(`-`);be(JSON.stringify(n),`${l}_${u}.${Kn}`,`application/${Kn}+json`);let d=r.getTime();J.lastFullExport.date=d,Ii().then(e=>{J.lastFullExport.date==d&&(J.lastFullExport.hash=e)})},Ri=async e=>{if(!(`settings`in e)){await q.importSaveFile(JSON.stringify(e));return}e.version||=`0.3.6`,J[Fi](e.settings),e.saveStates!=null&&(q.clear(),await q.add(...e.saveStates));let t=Date.now();J.lastFullExport.date=t,Ii().then(e=>{J.lastFullExport.date==t&&(J.lastFullExport.hash=e)})},zi=async(e=`.${Kn}`)=>{try{let t=(await Se({accept:e}))?.[0];return t?(await Ri(t),V(Y.game[`toast-load-success`],{toastId:`loaded-data`,type:`success`}),!0):!1}catch(e){return console.error(e),V(Y.game[`toast-load-fail`],{toastId:`failed-data`,type:`error`}),!1}},Bi=J.viewedScene.bind(J);window.settings=J;var Vi=/^\P{L}+/u,Hi=([,e],[,t])=>e[`display-name`].replace(Vi,``).localeCompare(t[`display-name`].replace(Vi,``));function Ui(e,t=navigator.languages){let n=Object.entries(e),r=[];for(let e of t){let t=n.findIndex(([,t])=>t.locale==e);if(t==-1){let r=e.split(`-`)[0]+`-`;t=n.findIndex(([,e])=>e.locale.startsWith(r))}t!=-1&&r.push(...n.splice(t,1))}return r.push(...n.sort(Hi)),r}function Wi(e,t=navigator.languages){return Ui(e,t)[0]?.[0]}function Gi(e,t,{appVersion:n,assetsPath:a,optionalPaths:o=[],storagePrefix:s=``}){let c=new Rn(`${s}languages`,!1,JSON.stringify,JSON.parse),l=new Rn(`${s}strings`,!0,JSON.stringify,JSON.parse),u=c.get()||{},d=M(M({},e),l.get()??{});d.id=``;let f={ready:!1},p=new Set(o),m=(0,h.createContext)(void 0),g=``;function _(e,t,n=``){for(let[r,i]of Object.entries(t)){let t=n?`${n}.${r}`:r;if(!p.has(t)){if(!Object.hasOwn(e,r))return console.debug(`missing key: ${t}`),!1;if(typeof i==`object`&&i&&!Array.isArray(i)){let n=e[r];if(typeof n!=`object`||!_(n,i,t))return!1}}}return!0}function v(e){let t=[],n=e;for(;n;){if(!Object.hasOwn(u,n)||t.includes(n)){console.warn(`translation "${t.at(-1)}" has an invalid fallback "${n}"`);break}t.push(n),n=u[n].fallback}return t}async function y(e){let{dir:t,"last-update":r}=u[e],i=t.startsWith(`./`)?a+t.substring(2):t,[o,s]=await Promise.all([`lang`,`game`].map(e=>ye(`${i}/${e}.json?v=${n}-${r}`).then(e=>we(e,t))));return M(o,s)}async function b(t){let n={},r=``;for(let i of v(t))if(n=M(await y(i),n),u[i][`last-update`]>r&&(r=u[i][`last-update`]),_(n,e))break;let i=M(M({},e),n);return i.id=t,i.lastUpdate=r,i}function x(){return Wi(u,[...navigator.languages,`en`])}async function S(e){let n=Object.hasOwn(u,e)?e:x();if(t.language=n,n!==g){g=n,f.ready=!1;try{let e=await b(n);if(g!==n)return;M(d,e,{clean:!0}),l.set(d)}catch(e){if(g!==n)return;console.error(`unable to load translation "${n}"`,e),g=d.id,d.id&&(t.language=d.id)}f.ready=!0}}function C(){return f.ready}async function w(){if(!C())return new Promise(e=>{r(f,`ready`,e,{once:!0})})}function T(e){return r(f,`ready`,e),()=>i(f,`ready`,e)}function ee({children:e}){let t=(0,h.useSyncExternalStore)(T,()=>f.ready?d.id:null);return(0,h.createElement)(m.Provider,{value:t},e)}function E(){if((0,h.useContext)(m)===void 0)throw Error(`useStrings must be used within StringsProvider`);return d}function D(){return u[t.language]?.locale??`en-US`}async function O(){try{let e=await ye(`${a}languages.json?v=${n}`,{cache:`no-cache`});for(let e of Object.keys(u))delete u[e];Object.assign(u,e),c.set(u)}catch(e){console.error(`unable to fetch the list of translations`,e)}Object.keys(u).length===0?f.ready=!0:(r(t,`language`,S),await S(t.language))}return O(),{languages:u,strings:d,StringsProvider:ee,useStrings:E,getLocale:D,isLanguageLoaded:C,waitLanguageLoad:w}}var{languages:Ki,strings:Y,StringsProvider:qi,useStrings:Ji,getLocale:Yi,isLanguageLoaded:Xi,waitLanguageLoad:Zi}=Gi(Fn,J,{appVersion:H,assetsPath:zn,optionalPaths:[`images.words`,`images.word-subtitles`,`images.dir`,`audio`],storagePrefix:`kt_`});window.strings=Y;var Qi=function(e){return e[e.HIDDEN=0]=`HIDDEN`,e[e.UNSEEN=1]=`UNSEEN`,e[e.DISABLED=2]=`DISABLED`,e[e.ENABLED=3]=`ENABLED`,e}({}),X=7,$i=`-${X/2} -${X/2} ${X} ${X}`,ea=`#202020`,ta=`var(--flag-background)`,na=`#ff3b3b`,ra={x:.15,y:-.55,scale:.95},ia=`translate(${ra.x},${ra.y}) scale(${ra.scale})`,Z=3.2,aa={x:.44,y:.53},oa=1.15;function sa(e){let t=2*e*oa;return{x:-t/2,y:e-t,size:t}}var Q={pointPlus:`m1.75,0.425l0,2.4m-1.2,-1.2l2.4,0`,pointMinus:`m0.55,1.625l2.4,0`,pointArc:`M0 ${Z}a${Z} ${Z} 0 11${Z}-${Z}`,flag:`M-2.9-2.6q3-1.2 6 0v5q-3-1.2-6 0z`,flagPole:`M-3.2,-3.2 V3.2`,strike:`M-3.2,-3.2 L3.2,3.2`,link:`M0-.4v.8zm.4.5v.5c0 .22-.18.4-.4.4-.22 0-.4-.18-.4-.4
v-.5m.8-.2v-.5c0-.22-.18-.4-.4-.4-.22 0-.4.18-.4.4v.5`},ca=({children:e,persists:t=!1,viewBox:n=$i,...r})=>(0,g.jsxs)(`svg`,{className:`badge`,viewBox:n,height:`1em`,overflow:`visible`,...r,children:[e,t&&(0,g.jsx)(pa,{transform:`translate(2.5,-1.9) scale(1.3)`})]}),la=({children:e,...t})=>(0,g.jsx)(`text`,{y:`1.6`,fill:`white`,strokeWidth:`.7`,paintOrder:`stroke`,textAnchor:`middle`,...t,children:e}),ua=({neg:e=!1,...t})=>(0,g.jsxs)(`g`,{...t,children:[(0,g.jsx)(`path`,{d:Q.flagPole,fill:`none`}),(0,g.jsx)(`path`,{d:Q.flag,fill:ta}),e&&(0,g.jsx)(`path`,{d:Q.strike,stroke:`#ff3b3b`,strokeWidth:`1`})]}),da=e=>(0,g.jsx)(`path`,{d:Q.pointPlus,stroke:`var(--regard-plus-color, #00ff00)`,fill:`none`,...e}),fa=e=>(0,g.jsx)(`path`,{d:Q.pointMinus,stroke:`var(--regard-minus-color, #ff0000)`,fill:`none`,...e}),pa=e=>(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(`filter`,{id:`link-shadow`,filterUnits:`userSpaceOnUse`,x:`-1`,y:`-1.5`,width:`2`,height:`3.5`,colorInterpolationFilters:`sRGB`,children:[(0,g.jsx)(`feDropShadow`,{dx:`-.1`,dy:`.15`,stdDeviation:`.05`,floodColor:`black`}),(0,g.jsx)(`feDropShadow`,{dx:`+.1`,dy:`.15`,stdDeviation:`.05`,floodColor:`black`})]}),(0,g.jsx)(`path`,{d:Q.link,stroke:`white`,fill:`none`,strokeWidth:`.3`,strokeLinecap:`butt`,filter:`url(#link-shadow)`,...e})]}),ma=({open:e=!1,fill:t=ea,...n})=>{let r={cx:0,cy:0,r:Z,fill:t};return e?(0,g.jsxs)(`g`,{...n,children:[(0,g.jsx)(`circle`,{...r,stroke:`none`}),(0,g.jsx)(`path`,{d:Q.pointArc,fill:`none`})]}):(0,g.jsx)(`circle`,{...r})},ha=({img:e,r:t=Z,shape:n=(0,g.jsx)(`circle`,{r:t-.3})})=>{let r=`head-clip${(0,h.useId)().replace(/[^\w-]/g,``)}`,{x:i,y:a,size:o}=sa(t);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(`clipPath`,{id:r,children:[n,(0,g.jsx)(`rect`,{x:-2*t,y:-4*t,width:4*t,height:4*t})]}),(0,g.jsx)(`image`,{href:e,x:i,y:a,width:o,height:o,clipPath:`url(#${r})`})]})},ga=({icon:e,negative:t,children:n,...r})=>(0,g.jsxs)(ca,{...r,children:[(0,g.jsx)(ua,{neg:t}),(0,g.jsx)(`g`,{transform:ia,children:typeof e==`string`?(0,g.jsx)(la,{stroke:ta,children:e}):e}),n]}),_a=({icon:e,value:t=0,fill:n,children:r,...i})=>{let a;if(t==0)a=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(ma,{fill:n}),typeof e==`string`?(0,g.jsx)(la,{children:e}):e]});else{let r=Math.abs(t);if(r>1){let e=X*r;i={viewBox:`-${e-X/2} -${X/2} ${e} ${X}`,...i}}let o=`translate(${aa.x},${aa.y})`;a=[...Array(r)].map((r,i)=>(0,g.jsxs)(`g`,{transform:`translate(-${i*X},0)`,children:[(0,g.jsx)(ma,{open:!0,fill:n}),typeof e==`string`?(0,g.jsx)(la,{children:e}):e,t>0?(0,g.jsx)(da,{transform:o}):(0,g.jsx)(fa,{transform:o})]},i))}return(0,g.jsxs)(ca,{...i,children:[a,r]})},va=({img:e,children:t,...n})=>(0,g.jsx)(_a,{icon:e&&(0,g.jsx)(ha,{img:e}),...n,children:t}),ya=3*.8,ba=3,xa={x:-1,scale:.75},Sa=1.4,$={x:2.5,y:-2.3,radius:1.75,background:`#160807`,glass:`#fff3d0`,sand:`#f2a629`,frame:`M3.3-1.2H1.7M3.3-3.4H1.7`,glassPath:`M3.1-3.4c0 1-.5.9-.5 1.1s.5.2.5 1.1H1.9c0-.9.5-.9.5-1.1s-.5-.1-.5-1.1Z`,sandPath:`M2.5-2l.6.8H1.9ZM2-2.9q.1.4.5.6.4-.2.5-.6Z`},Ca=e=>(0,g.jsxs)(`g`,{...e,children:[(0,g.jsx)(`circle`,{cx:$.x,cy:$.y,r:$.radius,fill:$.background,stroke:`white`,strokeWidth:`.3`}),(0,g.jsx)(`path`,{d:$.sandPath,fill:$.sand,stroke:`none`}),(0,g.jsx)(`path`,{d:$.glassPath,fill:`none`,stroke:$.glass,strokeWidth:`.2`,strokeLinejoin:`round`}),(0,g.jsx)(`path`,{d:$.frame,fill:`none`,stroke:$.glass,strokeWidth:`.28`,strokeLinecap:`round`})]}),wa={...Q,select:`M-4.6,0 -2,-2.5 2,-2.5 4.6,0 2,2.5 -2,2.5Z`,cond:`M0,${ya*1.5} ${-ba},${ya} ${-ba},${-ya} ${ba},${-ya} ${ba},${ya}Z`,icons:{kashiisyo:`M0 .16l1.34 1.01h-2.69m3.5.05L.22-.23v-.2
      a.78.78 90 00-.04-1.51.78.78 90 00-.97.76h.45c0-.18.15-.34.34-.34
      s.34.15.34.34c0 .19-.15.34-.34.34-.12 0-.22.1-.22.22v.39l-1.93 1.45
      c-.18.13-.08.4.14.4h4.03c.22 0 .3-.27.14-.4m-3.5-.05L0 .16`,eigakan:`M1.79-1.54v2.69c0 .21-.17.38-.38.38h-2.82
      c-.21 0-.38-.17-.38-.38l0-2.3c0-.21.17-.38.38-.38h.19l.38.77h.58l-.38-.77
      h.38l.38.77h.58l-.38-.77h.38l.38.77h.58l-.38-.77Z`,kissa:`M-.2 1.2c.8 0 1.44-.6 1.44-1.4v-.2h.1
      c.39 0 .7-.31.7-.7s-.36-.7-.74-.7m-.5.4v.6h-2v-.6zm.5.6h-.1v-.6h.1
      c.17 0 .3.13.3.3s-.13.3-.3.3m-2.9 2.2h3.2v.4h-3.2zm2.9-3.2h-2.5
      c-.22 0-.4.18-.4.4v1.14c0 .86.6 1.46 1.4 1.46`,bunka:`M-1-.5v-.6q0-.17.12-.28t.28-.12h.4v.4h.4v-.4h.2v.8h.4
      v-.8h.2v1h-2zm1 2.4q.17 0 .28-.12t.12-.28v-.8h.6q.17 0 .28-.12t.12-.28
      v-2.2h-2q-.33 0-.56.23t-.24.57v1.4q0 .16.12.28t.28.12h.6v.8q0 .16.12.28
      t.28.12`,syashin:`M-1.5 1.5q-.17 0-.28-.12t-.12-.28v-2.2q0-.17.12-.28
      t.28-.12h3q.17 0 .28.12t.12.28v2.2q0 .17-.12.28t-.28.12h-3.6zm.1-.6h2.8
      l-.9-1.2-.7.9-.5-.6-.7.9z`,onemu:`M-1.98 1.35v-2.7h.36v1.8h1.44v-1.44h1.44q.3 0 .51.21
      t.21.51v1.62h-.36v-.54h-3.06v.54zm.7-1.24q-.16-.15-.16-.38t.16-.38
      q.15-.16.38-.16t.38.16q.16.16.16.38t-.16.38q-.16.16-.38.16t-.38-.16z`,kagi:`M-.2-.3c-.18-.38-.12-.9.2-1.22.4-.4 1.05-.38 1.45.02
      s.41 1.06.01 1.46c-.32.32-.82.37-1.2.19l-.73.73.45.45-.49.49-.45-.45
      -.3.3-.45-.45 1.52-1.52zm1.16-.22c.13-.13.13-.35 0-.49s-.35-.13-.49
      0-.13.35 0 .49.35.13.49 0z`,quiz:`M-.7.8h2v.8h-2zm-.4.4c0 .22-.18.4-.4.4
      s-.4-.18-.4-.4.18-.4.4-.4.4.18.4.4m.4-2.8h2v.8h-2zm-.4.4c0 .22-.18.4-.4.4
      s-.4-.18-.4-.4.18-.4.4-.4.4.18.4.4m.4.8h2v.8h-2zm-.4.4c0 .22-.18.4-.4.4
      s-.4-.18-.4-.4.18-.4.4-.4.4.18.4.4`,kaibyo:`M0-1.67c-.24.01-.48.05-.71.13-.32-.25-.88-.45-1.17
      -.44 0 0-.02.11 0 .17-.04 0-.11.02-.14.04.01.07.03.13.06.2-.15.6.04 1.02
      .06 1.07-.43.8-.6 1.56-.6 1.65.12-.01.24-.04.33-.11-.02.37.1.7.11.7.1-.06
      .19-.13.27-.21.01.21.08.43.1.42.05-.01.39-.15.46-.23.04.11.23.44.31.44.03
      0 .2-.27.22-.3.04.13.13.36.18.4.07 0 .29-.16.44-.26.07.07.24.26.3.26.03 0
      .2-.23.24-.28.11.09.37.28.42.26.03-.02.07-.31.1-.44.02.03.24.34.29.33.04 0
      .21-.45.23-.66.11.15.31.4.45.45.04-.14.07-.62.1-.92.06.08.22.27.32.29-.01
      -.67-.33-1.62-.52-1.91.14-.43.12-.6.02-.97.04-.05.05-.11.06-.17-.04-.03
      -.12-.05-.14-.07 0-.03-.01-.18-.03-.19-.03-.01-.76.17-1.18.43-.01 0-.02 0
      -.04-.01.33-.38.54-.41.66-.45-.2-.07-.64-.13-.88.4-.01 0-.03 0-.06-.01-.06
      -.25.03-.46.14-.67-.26.01-.47.41-.4.66zm-.57.46c.01.06-.67.74-.99.87.07
      -.19.05-.25.12-.39-.08-.01-.31-.09-.33-.18.05-.06.18-.13.25-.18-.1-.06-.16
      -.13-.26-.29.09-.02.19-.03.29-.05-.06-.1-.14-.24-.14-.38.21-.03 1 .48 1.04
      .58zm2.18-.51c-.02.04-.06.13-.12.25.02.01.2.02.25.04 0 .02-.09.18-.2.26
      -.19-.19-.4-.28-.68-.29.22-.23.36-.28.74-.27zm-1.32 2.54c0 .21-.39.49-.7.5
      -.33.02-.74-.18-.74-.51 0-.33.44-.45.51-.45-.22.44.02.9.1.89.19-.01.26-.59
      .08-.91.27-.04.75.11.75.48zm1.29-.05c-.01.42-.56.53-.83.47.17-.07.22-.64
      .11-.84.38-.09.72.1.72.37zm-.91-.3c-.11.19-.15.49.02.75-.14-.06-.31-.25-.3
      -.39.03-.21.19-.32.28-.36zm.06.8c.12.08-.07.55-.37.19-.16.3-.7.15-.51-.13
      -.06.32.44.3.5.05.14.21.33.19.38-.11z`,celroom:`M-.6-.45a1.1 1.1 90 10.1.5A.65.65 90 01.5.05
      a1.1 1.1 90 10.1-.5A1.1 1.1 90 00-.6-.45Z`,arkroom:`M-.35-2A2.01 2.01 90 002 .35 2.01 2.01 90 11-.35-2Z`,finish:`M-.41-2.11q.41-.59.82 0l.39.57q.15.23.42.31l.66.2q.68.19.25.77
      l-.42.55q-.17.21-.16.48l.02.7q.01.72-.66.47l-.65-.23q-.26-.09-.51 0
      l-.66.23q-.67.25-.66-.47l.03-.7q0-.27-.17-.48l-.42-.55q-.43-.58.25-.77
      l.66-.2q.27-.08.42-.31z`}},Ta=[`ark`,`cel`,`his`,`aki`,`ren`,`seo`,`nana`],Ea=e=>e.length==1||e.startsWith(`quiz`)||e==`finish`,Da=e=>![`ark`,`cel`,`aki`,`seo`].includes(e),Oa=(0,g.jsxs)(`defs`,{children:[Ta.map(e=>(0,g.jsxs)(`linearGradient`,{id:`${e}_grad`,x1:`0`,x2:`1`,y1:`1`,y2:`0`,children:[(0,g.jsx)(`stop`,{offset:`0`,stopColor:`color-mix(in oklch, var(--color-${e}) 80%, white)`}),(0,g.jsx)(`stop`,{offset:`1`,stopColor:`color-mix(in oklch, var(--color-${e}) 80%, black)`})]},e)),Object.entries(wa.icons).map(([e,t])=>(0,g.jsx)(`path`,{id:`${e}-icon`,d:t,fill:`white`,stroke:`none`},e)),[1,2,3].map(e=>(0,g.jsxs)(`g`,{id:`quiz${e}-icon`,children:[(0,g.jsx)(`use`,{href:`#quiz-icon`,transform:`translate(${xa.x},0) scale(${xa.scale})`}),(0,g.jsx)(`text`,{x:Sa,y:`1.6`,stroke:`none`,fill:`white`,fontSize:4,textAnchor:`middle`,children:e})]},e))]}),ka=128,Aa=8,ja=3,Ma=4/3,Na=.12,Pa=.7,Fa=1.4,Ia=.55,La=8;function Ra(e,t,n,r){let i=e.slice(),a=(t,n,a,o)=>{for(let s=0;s<n;s++){let n=s*a;for(let a=0;a<4;a++){let s=0;for(let e=-r;e<=r;e++)s+=i[n+Math.min(t-1,Math.max(0,e))*o+a];for(let c=0;c<t;c++)e[n+c*o+a]=s/(2*r+1),s+=i[n+Math.min(t-1,c+r+1)*o+a]-i[n+Math.max(0,c-r)*o+a]}}};a(t,n,t*4,4),i.set(e),a(n,t,4,t*4)}function za(e,t){for(let n=0;n<e.length;n+=4){let r=e[n],i=e[n+1],a=e[n+2],o=.2126*r+.7152*i+.0722*a;e[n]=o+(r-o)*t,e[n+1]=o+(i-o)*t,e[n+2]=o+(a-o)*t}}function Ba(e,t){let{clientWidth:n,clientHeight:r}=e;if(!n||!r||!t.complete||!t.naturalWidth)return;let i=ka/Math.max(n,r),a=e.width=Math.max(1,Math.round(n*i)),o=e.height=Math.max(1,Math.round(r*i)),s=Math.min(a,o*Ma),c=Math.min(o,a/Ma),l=(a-s)/2,u=(o-c)/2,d=t.naturalWidth,f=t.naturalHeight,p=Math.min(d,f*Ma),m=Math.min(f,d/Ma),h=(d-p)/2,g=(f-m)/2,_=e.getContext(`2d`,{willReadFrequently:!0});if(_.clearRect(0,0,a,o),_.drawImage(t,h,g,p,m,l,u,s,c),l>0){let e=Math.min(p*Na,l*p/s);_.save(),_.scale(-1,1),_.drawImage(t,h,g,e,m,-l,u,l,c),_.drawImage(t,h+p-e,g,e,m,-a,u,l,c),_.restore()}if(u>0){let e=Math.min(m*Na,u*m/c);_.save(),_.scale(1,-1),_.drawImage(t,h,g,p,e,l,-u,s,u),_.drawImage(t,h,g+m-e,p,e,l,-o,s,u),_.restore()}try{let e=_.getImageData(0,0,a,o);for(let t=0;t<ja;t++)Ra(e.data,a,o,Aa);za(e.data,Fa),_.putImageData(e,0,0)}catch{}let v=Math.min(s,c)*Pa,y=(e,t,n,r)=>{let i=_.createLinearGradient(e,t,e+n*v,t+r*v);for(let e=0;e<=La;e++){let t=e/La;i.addColorStop(t,`rgb(0 0 0 / ${1-Ia*(1-t)**3})`)}_.fillStyle=i,_.fillRect(n<0?0:e,r<0?0:t,n?l:a,r?u:o)};l>0&&(y(l,0,-1,0),y(l+s,0,1,0)),u>0&&(y(0,u,0,-1),y(0,u+c,0,1))}var Va=(0,h.memo)(({source:e,image:t})=>{let n=(0,h.useRef)(null);return(0,h.useLayoutEffect)(()=>{let t=n.current,r=e.current;if(!t||!r)return;let i=()=>Ba(t,r);i(),r.addEventListener(`load`,i);let a=new ResizeObserver(i);return a.observe(t),()=>{r.removeEventListener(`load`,i),a.disconnect()}},[e,t]),(0,g.jsx)(`canvas`,{ref:n,className:`ambient`,"aria-hidden":!0})}),Ha=({pos:e,image:t,getUrl:n,blur:r=!1,framed:i=!1,lazy:a=!1,effectProps:o,props:s={}})=>{let c=(0,h.useRef)(null);t||=e==`bg`?`#000000`:`#00000000`,t.startsWith(`"`)&&(t=t.replaceAll(`"`,``));let l=t.startsWith(`#`),u;[t,u]=he(t,`$`);let d,f,p=!1,m=e!=`bg`&&!l;if(l){let{style:e,...n}=s;s={...n,style:{background:t,...e??{}}}}else{let e=n(t),s=`[[sprite:${t}]]`,l=typeof r==`function`?r(t):r;p=typeof i==`function`?i(t):i,d=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`img`,{ref:c,src:e,alt:s,draggable:!1,className:(0,S.default)({blur:l}),...m?o:{},...a?{loading:`lazy`,decoding:`async`}:{}}),p&&(0,g.jsx)(Va,{source:c,image:t})]})}if(u){let{vAlign:e,str:t}=u.match(/^(?<vAlign>[tcb])?`(?<str>[^`]*)`/)?.groups??{};f=(0,g.jsx)(`div`,{className:`text`,"vertical-align":e??`c`,children:Er(t??`[color=red][u]/!\\ Ill-formed text`)})}return(0,g.jsxs)(`div`,{...s,...m?{}:o,className:(0,S.default)(e,{framed:p},s.className),children:[d,f]})},Ua=(0,h.memo)(({pos:e,image:t,resolution:n=`src`,fadeTime:r=0,effect:i,phase:a,toImg:o,onFinish:s,style:c,...l})=>{let{imageSrc:u,cg:d}=y(),f=e=>u(e,n),p=e===`bg`&&d.shouldFrame||!1,m=r>0&&i!=null&&a!=null,_=(0,h.useMemo)(()=>{if(m)return{"data-effect":i.kind,"data-dir":i.dir,"data-phase":a,onAnimationEnd:e=>{e.stopPropagation(),s?.()}}},[m,i,a,s]),v=m&&e!==`bg`&&i.kind==`crossfade`&&a==`out`&&o&&Wr(t)&&Wr(o);return!t&&e!==`bg`?null:(0,g.jsxs)(g.Fragment,{children:[v&&(0,g.jsx)(Ha,{pos:e,image:t,getUrl:f,blur:d.shouldBlur,props:{"data-crossfade-mask":``,style:{"--from-image":`url(${u(t)})`,"--to-image":`url(${u(o)})`}}}),(0,g.jsx)(Ha,{pos:e,image:t,getUrl:f,blur:d.shouldBlur,framed:p,effectProps:_,props:{...l,style:m?{"--transition-time":`${r}ms`,...c}:c}})]})}),Wa=(0,h.memo)(({image:e,bgAlign:t})=>(0,g.jsx)(Ua,{pos:`bg`,image:e,"bg-align":t},e)),Ga={shutter:`shutter`,cartain:`shutter`,scroll:`scroll`,maskcross:`scroll`};function Ka(e){let t=e.match(/^([lrtb])([a-z]+)$/),n=t&&Ga[t[2]];if(n)return{kind:n,dir:t[1]};switch(e){case`ccircle`:return{kind:`fade`};case`lcircle`:return{kind:`circle`};case`lexpl`:return{kind:`explosion`};default:return{kind:`crossfade`}}}function qa(e,t,n,r=!0){let i=n?.to[e];return!n||i==null||r&&i==t?{img:t,prev:void 0}:{img:i,prev:t,duration:n.duration,effect:Ka(n.effect),onAnimationEnd:n.onFinish}}var Ja=(0,h.memo)(({image:e,transition:t,bgAlign:n})=>{let{img:r,prev:i,duration:a,effect:o,onAnimationEnd:s}=qa(`bg`,e,t,!1);return i===void 0||r==i&&t?.to.bgAlign&&o.kind==`scroll`?null:(0,g.jsx)(Ua,{pos:`bg`,image:r,fadeTime:a,effect:o,phase:`in`,onFinish:s,"bg-align":t?.to.bgAlign??n,...Object.hasOwn(t?.to??{},`c`)?{}:{className:`bg-transition`}},`${i}-${r}`)}),Ya=[`bg`,`l`,`c`,`r`],Xa=[`l`,`c`,`r`],Za=[`top`,`center`,`bottom`];function Qa(e,t,n){let r=[],i={...n};return e.monochrome&&(r.push(`monochrome`),i[`--monochrome-color`]=e.monochrome),{className:[t,...r].filter(Boolean).join(` `)||void 0,style:i}}function $a(e){return{className:`rocket`,style:{"--rocket-my":`${e.my}px`,"--rocket-magnify":e.magnify,"--rocket-duration":`${e.time}ms`,"--rocket-opacity":e.opacity/255},onAnimationEnd:e.onAnimationEnd}}var eo=(0,h.memo)(({images:e,spriteAttrs:t,resolution:n=`src`,lazy:r=!1,...i})=>{let{imageSrc:a,cg:o}=y(),{style:s,className:c,...l}=i,u=(0,h.useCallback)(e=>a(e,n),[a,n]),d=Qa({monochrome:e.monochrome},c,s);return(0,g.jsx)(`div`,{className:[`graphics`,d.className].filter(Boolean).join(` `),style:d.style,...l,children:Ya.map(n=>e[n]&&(0,g.jsx)(Ha,{pos:n,image:e[n]??``,...typeof t==`function`?t(n):t?.[n]??{},getUrl:u,blur:o.shouldBlur(e[n]??``),lazy:r},n))})}),to=(0,h.memo)(({pos:e,image:t,transition:n,rocket:r,topLayer:i=!1})=>{let{img:a,prev:o,duration:s,effect:c,onAnimationEnd:l}=qa(e,t,n),u=r?$a(r):void 0,d=i?`top-layer`:void 0,f=e=>u&&r?.image==e?{className:(0,S.default)(d,u.className),style:u.style,onAnimationEnd:u.onAnimationEnd}:{className:d};return o==null?(0,g.jsx)(g.Fragment,{children:(0,g.jsx)(Ua,{pos:e,image:a,...f(a)},a)}):(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(Ua,{pos:e,image:o,effect:c,phase:`out`,fadeTime:s,toImg:a,onFinish:a?void 0:l,...f(o)},o),(0,g.jsx)(Ua,{pos:e,image:a,effect:c,phase:`in`,fadeTime:s,onFinish:l,...f(a)},a)]})});export{ri as $,le as $t,Ki as A,mn as At,Bi as B,Ne as Bt,va as C,Bn as Ct,qi as D,jn as Dt,Qi as E,Dn as Et,Ii as F,rt as Ft,ki as G,De as Gt,Ni as H,je as Ht,Li as I,at as It,K as J,Ce as Jt,Mi as K,M as Kt,zi as L,it as Lt,Ji as M,ct as Mt,Zi as N,st as Nt,Yi as O,An as Ot,Ui as P,ot as Pt,ai as Q,ve as Qt,Ri as R,$e as Rt,_a as S,Vn as St,sa as T,Nn as Tt,Ai as U,Ae as Ut,Pi as V,Me as Vt,ji as W,Oe as Wt,Zr as X,N as Xt,bi as Y,_e as Yt,oi as Z,Ee as Zt,ra as _,H as _t,Ja as a,ee as an,jr as at,Z as b,Yn as bt,Oa as c,C as cn,kr as ct,Ca as d,y as dn,rr as dt,pe as en,si as et,xa as f,er as ft,ta as g,Jn as gt,Da as h,U as ht,Xa as i,E as in,Br as it,Y as j,sn as jt,Xi as k,V as kt,wa as l,b as ln,sr as lt,Ea as m,Xn as mt,eo as n,ce as nn,ci as nt,Wa as o,T as on,Er as ot,Sa as p,Zn as pt,q,fe as qt,Za as r,re as rn,Wr as rt,Va as s,w as sn,Or as st,to as t,he as tn,ni as tt,$ as u,v as un,cr as ut,ga as v,Kn as vt,na as w,Pn as wt,aa as x,Hn as xt,ea as y,Gn as yt,J as z,et as zt};