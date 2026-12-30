(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[5342,9977],{4763:(e,t,a)=>{"use strict";a.r(t),a.d(t,{Mermaid:()=>i,default:()=>l});var o=a(42517),r=a(34065),n=a(29129),s=a(6920);function i(e){let{chart:t,animated:a=!0}=e,i=(0,r.useRef)(null),[l,d]=(0,r.useState)(""),{theme:f}=(0,s.D)();return((0,r.useEffect)(()=>{(async()=>{if(t&&f)try{var e;let a=(e="dark"===f,{theme:"base",themeVariables:{background:e?"#00000000":"#ffffff00",primaryColor:e?"#1e3a5f":"#e0f2fe",primaryTextColor:e?"#f8fafc":"#0f172a",primaryBorderColor:e?"#3b82f6":"#0ea5e9",secondaryColor:e?"#1f2937":"#f1f5f9",secondaryTextColor:e?"#f8fafc":"#0f172a",secondaryBorderColor:e?"#4b5563":"#cbd5e1",tertiaryColor:e?"#374151":"#e2e8f0",tertiaryTextColor:e?"#f8fafc":"#0f172a",tertiaryBorderColor:e?"#6b7280":"#94a3b8",lineColor:e?"#6b7280":"#64748b",textColor:e?"#f8fafc":"#0f172a",mainBkg:e?"#0a0a0a00":"#ffffff00",nodeBorder:e?"#3b82f6":"#0ea5e9",nodeTextColor:e?"#f8fafc":"#0f172a",noteBkgColor:e?"#1e3a5f":"#fef3c7",noteTextColor:e?"#f8fafc":"#0f172a",noteBorderColor:e?"#3b82f6":"#f59e0b",fontFamily:"ui-sans-serif, system-ui, sans-serif",fontSize:"14px"}});n.Ay.initialize({startOnLoad:!1,securityLevel:"loose",...a});let o=`mermaid-${Math.random().toString(36).slice(2,9)}`,{svg:r}=await n.Ay.render(o,t.trim());d(r.replace(/max-width:\s*[0-9.]+px/g,"max-width: 100%"))}catch(e){console.error("Mermaid rendering error:",e)}})()},[t,f]),(0,r.useEffect)(()=>{if(l&&a&&i.current){let e,t,a,o=i.current.querySelector("svg");o&&((e=document.createElementNS("http://www.w3.org/2000/svg","style")).textContent=`
    @keyframes fadeSlideIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes drawLine {
      from { stroke-dashoffset: 500; }
      to { stroke-dashoffset: 0; }
    }
    .node rect, .node polygon, .node circle, .node ellipse {
      animation: fadeSlideIn 0.4s ease-out backwards;
    }
    .node:nth-of-type(1) * { animation-delay: 0.1s; }
    .node:nth-of-type(2) * { animation-delay: 0.2s; }
    .node:nth-of-type(3) * { animation-delay: 0.3s; }
    .node:nth-of-type(4) * { animation-delay: 0.4s; }
    .node:nth-of-type(5) * { animation-delay: 0.5s; }
    .node:nth-of-type(6) * { animation-delay: 0.6s; }
    .edgePath path {
      stroke-dasharray: 500;
      animation: drawLine 0.8s ease-out forwards;
      animation-delay: 0.3s;
    }
    .edgeLabel {
      animation: fadeSlideIn 0.3s ease-out backwards;
      animation-delay: 0.6s;
    }
    .actor-line { stroke-dasharray: 300; animation: drawLine 0.6s ease-out forwards; }
    .actor { animation: fadeSlideIn 0.3s ease-out backwards; }
    .actor:nth-of-type(1) { animation-delay: 0.05s; }
    .actor:nth-of-type(2) { animation-delay: 0.1s; }
    .actor:nth-of-type(3) { animation-delay: 0.15s; }
    .actor:nth-of-type(4) { animation-delay: 0.2s; }
    .messageLine0, .messageLine1 {
      stroke-dasharray: 300;
      animation: drawLine 0.4s ease-out forwards;
    }
    .messageText { animation: fadeSlideIn 0.2s ease-out backwards; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
      }
    }
  `,o.insertBefore(e,o.firstChild),t=o.querySelectorAll(".messageLine0, .messageLine1"),a=o.querySelectorAll(".messageText"),t.forEach((e,t)=>{e.style.animationDelay=`${.25+.12*t}s`}),a.forEach((e,t)=>{e.style.animationDelay=`${.3+.12*t}s`}))}},[l,a]),l)?(0,o.jsx)("div",{ref:i,className:"my-4 mb-16 overflow-x-auto [&>svg]:h-auto [&>svg]:w-full",dangerouslySetInnerHTML:{__html:l}}):(0,o.jsx)("div",{className:"my-4 p-4 bg-muted rounded-lg text-muted-foreground text-sm animate-pulse",children:"Loading diagram..."})}let l=i},6920:(e,t,a)=>{"use strict";a.d(t,{N:()=>d,D:()=>f});var o=a(42517),r=a(34065),n=a(61994);let s="site-theme",i="dark",l=(0,r.createContext)({setTheme:()=>null,theme:void 0}),d=e=>{let{children:t}=e,[a,d]=(0,r.useState)(n.A?document.documentElement.getAttribute("data-theme"):void 0),f=(0,r.useCallback)(e=>{let t="dark"===e?"#000000":"#ffffff";document.querySelectorAll('meta[name="theme-color"]').forEach(e=>{e.setAttribute("content",t)})},[]),m=(0,r.useCallback)(e=>{null===e?(window.localStorage.removeItem(s),document.documentElement.setAttribute("data-theme",i),d(i),f(i)):(d(e),window.localStorage.setItem(s,e),document.documentElement.setAttribute("data-theme",e),f(e))},[f]);return(0,r.useEffect)(()=>{let e=i,t=window.localStorage.getItem(s);t&&["dark","light"].includes(t)&&(e=t),document.documentElement.setAttribute("data-theme",e),d(e),f(e)},[f]),(0,o.jsx)(l,{value:{setTheme:m,theme:a},children:t})},f=()=>(0,r.use)(l)},14511:(e,t,a)=>{"use strict";function o(e){let{src:t,width:a}=e;return!t.startsWith("/")||t.startsWith("//")||t.startsWith("/v4/")?t:`/v4${t}?w=${a}`}a.r(t),a.d(t,{default:()=>o})},61994:(e,t,a)=>{"use strict";a.d(t,{A:()=>o});let o=!!window.document&&!!window.document.createElement},64280:(e,t,a)=>{"use strict";a.d(t,{PrintLink:()=>r});var o=a(42517);let r=(0,a(34065).memo)(function(){return(0,o.jsx)("button",{onClick:()=>window.print(),className:"inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer",children:"\uD83D\uDCC4 Download PDF"})})},74984:(e,t,a)=>{Promise.resolve().then(a.t.bind(a,33886,23)),Promise.resolve().then(a.t.bind(a,50243,23)),Promise.resolve().then(a.bind(a,60950)),Promise.resolve().then(a.bind(a,67387)),Promise.resolve().then(a.t.bind(a,82485,23)),Promise.resolve().then(a.bind(a,64280)),Promise.resolve().then(a.bind(a,4763))},82485:e=>{e.exports={style:{fontFamily:"'Noto Sans JP', 'Noto Sans JP Fallback'",fontStyle:"normal"},className:"__className_106aee"}}},e=>{e.O(0,[2804,5894,9760,3886,243,5911,3356,5818,7358],()=>e(e.s=74984)),_N_E=e.O()}]);