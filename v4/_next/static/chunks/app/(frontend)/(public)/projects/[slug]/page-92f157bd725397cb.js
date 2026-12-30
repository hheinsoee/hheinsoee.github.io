(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[4332],{4763:(e,a,t)=>{"use strict";t.r(a),t.d(a,{Mermaid:()=>i,default:()=>l});var r=t(42517),n=t(34065),o=t(29129),s=t(6920);function i(e){let{chart:a,animated:t=!0}=e,i=(0,n.useRef)(null),[l,d]=(0,n.useState)(""),{theme:f}=(0,s.D)();return((0,n.useEffect)(()=>{(async()=>{if(a&&f)try{var e;let t=(e="dark"===f,{theme:"base",themeVariables:{background:e?"#00000000":"#ffffff00",primaryColor:e?"#1e3a5f":"#e0f2fe",primaryTextColor:e?"#f8fafc":"#0f172a",primaryBorderColor:e?"#3b82f6":"#0ea5e9",secondaryColor:e?"#1f2937":"#f1f5f9",secondaryTextColor:e?"#f8fafc":"#0f172a",secondaryBorderColor:e?"#4b5563":"#cbd5e1",tertiaryColor:e?"#374151":"#e2e8f0",tertiaryTextColor:e?"#f8fafc":"#0f172a",tertiaryBorderColor:e?"#6b7280":"#94a3b8",lineColor:e?"#6b7280":"#64748b",textColor:e?"#f8fafc":"#0f172a",mainBkg:e?"#0a0a0a00":"#ffffff00",nodeBorder:e?"#3b82f6":"#0ea5e9",nodeTextColor:e?"#f8fafc":"#0f172a",noteBkgColor:e?"#1e3a5f":"#fef3c7",noteTextColor:e?"#f8fafc":"#0f172a",noteBorderColor:e?"#3b82f6":"#f59e0b",fontFamily:"ui-sans-serif, system-ui, sans-serif",fontSize:"14px"}});o.Ay.initialize({startOnLoad:!1,securityLevel:"loose",...t});let r=`mermaid-${Math.random().toString(36).slice(2,9)}`,{svg:n}=await o.Ay.render(r,a.trim());d(n.replace(/max-width:\s*[0-9.]+px/g,"max-width: 100%"))}catch(e){console.error("Mermaid rendering error:",e)}})()},[a,f]),(0,n.useEffect)(()=>{if(l&&t&&i.current){let e,a,t,r=i.current.querySelector("svg");r&&((e=document.createElementNS("http://www.w3.org/2000/svg","style")).textContent=`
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
  `,r.insertBefore(e,r.firstChild),a=r.querySelectorAll(".messageLine0, .messageLine1"),t=r.querySelectorAll(".messageText"),a.forEach((e,a)=>{e.style.animationDelay=`${.25+.12*a}s`}),t.forEach((e,a)=>{e.style.animationDelay=`${.3+.12*a}s`}))}},[l,t]),l)?(0,r.jsx)("div",{ref:i,className:"my-4 mb-16 overflow-x-auto [&>svg]:h-auto [&>svg]:w-full",dangerouslySetInnerHTML:{__html:l}}):(0,r.jsx)("div",{className:"my-4 p-4 bg-muted rounded-lg text-muted-foreground text-sm animate-pulse",children:"Loading diagram..."})}let l=i},20531:(e,a,t)=>{"use strict";t.d(a,{TableOfContents:()=>s});var r=t(42517),n=t(34065),o=t(14497);function s(e){let{items:a,title:t="On this page"}=e,[s,i]=(0,n.useState)("");return((0,n.useEffect)(()=>{if(0===a.length)return;let e=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&i(e.target.id)})},{rootMargin:"-80px 0px -80% 0px",threshold:0});return a.forEach(a=>{let t=document.getElementById(a.id);t&&e.observe(t)}),()=>e.disconnect()},[a]),0===a.length)?null:(0,r.jsxs)("nav",{className:"sticky top-24",children:[(0,r.jsx)("h4",{className:"text-sm font-semibold mb-4 text-foreground",children:t}),(0,r.jsx)("ul",{className:"space-y-2 text-sm",children:a.map(e=>(0,r.jsx)("li",{style:{paddingLeft:`${(e.level-2)*12}px`},children:(0,r.jsx)("a",{href:`#${e.id}`,onClick:a=>((e,a)=>{e.preventDefault();let t=document.getElementById(a);if(t){let e=t.getBoundingClientRect().top+window.scrollY-100;window.scrollTo({top:e,behavior:"smooth"}),i(a),history.pushState(null,"",`#${a}`)}})(a,e.id),className:(0,o.cn)("block py-1 transition-colors border-l-2 pl-3 -ml-px",s===e.id?"border-primary text-foreground font-medium":"border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground"),children:e.text})},e.id))})]})}},41460:(e,a,t)=>{"use strict";t.r(a),t.d(a,{StackChip:()=>d,StackChips:()=>f,default:()=>m});var r=t(42517),n=t(34065),o=t(36786),s=t(79454),i=t(14497),l=t(6920);function d(e){let{name:a,showLogo:t=!0,iconOnly:d=!1,className:f}=e,m=s.I3.find(e=>e.name.toLowerCase()===a.toLowerCase()),{theme:c}=(0,l.D)(),[u,h]=(0,n.useState)(!1);(0,n.useEffect)(()=>{h(!0)},[]);let p=u&&"dark"===c&&m?.darkImage?m.darkImage:m?.image;return d&&p?(0,r.jsxs)("span",{title:a,className:(0,i.cn)("inline-flex items-center",f),children:[(0,r.jsx)(o.A,{src:p,alt:"",width:16,height:16,className:(0,i.cn)("h-4 w-auto max-w-7 object-contain",m?.logoClassName)}),(0,r.jsx)("span",{className:"sr-only",children:a})]}):(0,r.jsxs)("span",{title:a,className:(0,i.cn)("inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:border-foreground/40",f),children:[t&&p&&(0,r.jsx)(o.A,{src:p,alt:"",width:16,height:14,className:(0,i.cn)("h-3.5 w-auto max-w-6 object-contain",m?.logoClassName)}),a]})}function f(e){let{stacks:a,showLogo:t=!0,iconOnly:n=!1,className:o,chipClassName:s}=e;return 0===a.length?null:(0,r.jsx)("div",{className:(0,i.cn)("flex flex-wrap gap-2",o),children:a.map(e=>(0,r.jsx)(d,{name:e,showLogo:t,iconOnly:n,className:s},e))})}let m=d},41504:(e,a,t)=>{"use strict";t.d(a,{ProjectContentTabs:()=>s});var r=t(42517),n=t(34065),o=t(14497);function s(e){let{slug:a,content:t,readme:s,hasContent:i,hasReadme:l}=e,d=[...i?[{id:"slug",label:a}]:[],...l?[{id:"readme",label:"README.md"}]:[]],[f,m]=(0,n.useState)(d[0]?.id||"slug");return d.length<=1?(0,r.jsx)(r.Fragment,{children:i?t:s}):(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{className:"flex gap-1 border-b border-border mb-6",children:d.map(e=>(0,r.jsxs)("button",{onClick:()=>m(e.id),className:(0,o.cn)("relative px-4 py-2 text-sm font-medium transition-colors","hover:text-foreground",f===e.id?"text-foreground":"text-muted-foreground"),children:[e.label,f===e.id&&(0,r.jsx)("span",{className:"z-10 absolute bottom-0 left-0 right-0 -mb-px flex h-8 items-end overflow-hidden pointer-events-none",children:(0,r.jsxs)("span",{className:"flex -mb-px h-[2px] w-full",children:[(0,r.jsx)("span",{className:"w-full flex-none blur-sm [background-image:linear-gradient(90deg,transparent_0%,hsl(var(--primary))_40%,hsl(var(--primary)/0.4)_100%)]"}),(0,r.jsx)("span",{className:"-ml-[100%] w-full flex-none blur-[1px] [background-image:linear-gradient(90deg,transparent_0%,hsl(var(--primary))_40%,hsl(var(--primary)/0.4)_100%)]"})]})})]},e.id))}),"slug"===f&&t,"readme"===f&&s]})}},76658:(e,a,t)=>{Promise.resolve().then(t.t.bind(t,33886,23)),Promise.resolve().then(t.t.bind(t,50243,23)),Promise.resolve().then(t.bind(t,60950)),Promise.resolve().then(t.bind(t,67387)),Promise.resolve().then(t.bind(t,4763)),Promise.resolve().then(t.bind(t,41504)),Promise.resolve().then(t.bind(t,41460)),Promise.resolve().then(t.bind(t,20531))}},e=>{e.O(0,[5894,9760,3886,243,5961,5911,4835,3356,5818,7358],()=>e(e.s=76658)),_N_E=e.O()}]);