"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6001],{3027:function(e,r,t){t.d(r,{Z:function(){return E}});var n=t(20791),a=t(13428),o=t(2265),i=t(57042),l=t(95600),s=t(33449),c=t(28702),u=t(51424),d=t(72261),p=t(29872),m=t(87927),h=t(35843),f=t(26520),b=t(25702);function g(e){return(0,b.Z)("MuiDialog",e)}let v=(0,f.Z)("MuiDialog",["root","scrollPaper","scrollBody","container","paper","paperScrollPaper","paperScrollBody","paperWidthFalse","paperWidthXs","paperWidthSm","paperWidthMd","paperWidthLg","paperWidthXl","paperFullWidth","paperFullScreen"]),Z=o.createContext({});var x=t(39350),k=t(41101),w=t(57437);let y=["aria-describedby","aria-labelledby","BackdropComponent","BackdropProps","children","className","disableEscapeKeyDown","fullScreen","fullWidth","maxWidth","onBackdropClick","onClose","open","PaperComponent","PaperProps","scroll","TransitionComponent","transitionDuration","TransitionProps"],C=(0,h.ZP)(x.Z,{name:"MuiDialog",slot:"Backdrop",overrides:(e,r)=>r.backdrop})({zIndex:-1}),S=e=>{let{classes:r,scroll:t,maxWidth:n,fullWidth:a,fullScreen:o}=e,i={root:["root"],container:["container",`scroll${(0,c.Z)(t)}`],paper:["paper",`paperScroll${(0,c.Z)(t)}`,`paperWidth${(0,c.Z)(String(n))}`,a&&"paperFullWidth",o&&"paperFullScreen"]};return(0,l.Z)(i,g,r)},P=(0,h.ZP)(u.Z,{name:"MuiDialog",slot:"Root",overridesResolver:(e,r)=>r.root})({"@media print":{position:"absolute !important"}}),M=(0,h.ZP)("div",{name:"MuiDialog",slot:"Container",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.container,r[`scroll${(0,c.Z)(t.scroll)}`]]}})(({ownerState:e})=>(0,a.Z)({height:"100%","@media print":{height:"auto"},outline:0},"paper"===e.scroll&&{display:"flex",justifyContent:"center",alignItems:"center"},"body"===e.scroll&&{overflowY:"auto",overflowX:"hidden",textAlign:"center","&:after":{content:'""',display:"inline-block",verticalAlign:"middle",height:"100%",width:"0"}})),$=(0,h.ZP)(p.Z,{name:"MuiDialog",slot:"Paper",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.paper,r[`scrollPaper${(0,c.Z)(t.scroll)}`],r[`paperWidth${(0,c.Z)(String(t.maxWidth))}`],t.fullWidth&&r.paperFullWidth,t.fullScreen&&r.paperFullScreen]}})(({theme:e,ownerState:r})=>(0,a.Z)({margin:32,position:"relative",overflowY:"auto","@media print":{overflowY:"visible",boxShadow:"none"}},"paper"===r.scroll&&{display:"flex",flexDirection:"column",maxHeight:"calc(100% - 64px)"},"body"===r.scroll&&{display:"inline-block",verticalAlign:"middle",textAlign:"left"},!r.maxWidth&&{maxWidth:"calc(100% - 64px)"},"xs"===r.maxWidth&&{maxWidth:"px"===e.breakpoints.unit?Math.max(e.breakpoints.values.xs,444):`max(${e.breakpoints.values.xs}${e.breakpoints.unit}, 444px)`,[`&.${v.paperScrollBody}`]:{[e.breakpoints.down(Math.max(e.breakpoints.values.xs,444)+64)]:{maxWidth:"calc(100% - 64px)"}}},r.maxWidth&&"xs"!==r.maxWidth&&{maxWidth:`${e.breakpoints.values[r.maxWidth]}${e.breakpoints.unit}`,[`&.${v.paperScrollBody}`]:{[e.breakpoints.down(e.breakpoints.values[r.maxWidth]+64)]:{maxWidth:"calc(100% - 64px)"}}},r.fullWidth&&{width:"calc(100% - 64px)"},r.fullScreen&&{margin:0,width:"100%",maxWidth:"100%",height:"100%",maxHeight:"none",borderRadius:0,[`&.${v.paperScrollBody}`]:{margin:0,maxWidth:"100%"}})),R=o.forwardRef(function(e,r){let t=(0,m.Z)({props:e,name:"MuiDialog"}),l=(0,k.Z)(),c={enter:l.transitions.duration.enteringScreen,exit:l.transitions.duration.leavingScreen},{"aria-describedby":u,"aria-labelledby":h,BackdropComponent:f,BackdropProps:b,children:g,className:v,disableEscapeKeyDown:x=!1,fullScreen:R=!1,fullWidth:E=!1,maxWidth:W="sm",onBackdropClick:L,onClose:B,open:j,PaperComponent:O=p.Z,PaperProps:T={},scroll:D="paper",TransitionComponent:F=d.Z,transitionDuration:N=c,TransitionProps:I}=t,z=(0,n.Z)(t,y),A=(0,a.Z)({},t,{disableEscapeKeyDown:x,fullScreen:R,fullWidth:E,maxWidth:W,scroll:D}),X=S(A),q=o.useRef(),_=(0,s.Z)(h),H=o.useMemo(()=>({titleId:_}),[_]);return(0,w.jsx)(P,(0,a.Z)({className:(0,i.Z)(X.root,v),closeAfterTransition:!0,components:{Backdrop:C},componentsProps:{backdrop:(0,a.Z)({transitionDuration:N,as:f},b)},disableEscapeKeyDown:x,onClose:B,open:j,ref:r,onClick:e=>{q.current&&(q.current=null,L&&L(e),B&&B(e,"backdropClick"))},ownerState:A},z,{children:(0,w.jsx)(F,(0,a.Z)({appear:!0,in:j,timeout:N,role:"presentation"},I,{children:(0,w.jsx)(M,{className:(0,i.Z)(X.container),onMouseDown:e=>{q.current=e.target===e.currentTarget},ownerState:A,children:(0,w.jsx)($,(0,a.Z)({as:O,elevation:24,role:"dialog","aria-describedby":u,"aria-labelledby":_},T,{className:(0,i.Z)(X.paper,T.className),ownerState:A,children:(0,w.jsx)(Z.Provider,{value:H,children:g})}))})}))}))});var E=R},40471:function(e,r,t){t.d(r,{Z:function(){return T}});var n=t(20791),a=t(13428),o=t(2265),i=t(57042),l=t(95600),s=t(99538),c=t(31155),u=t(28702),d=t(41101),p=t(35843),m=t(87927),h=t(26520),f=t(25702);function b(e){return(0,f.Z)("MuiLinearProgress",e)}(0,h.Z)("MuiLinearProgress",["root","colorPrimary","colorSecondary","determinate","indeterminate","buffer","query","dashed","dashedColorPrimary","dashedColorSecondary","bar","barColorPrimary","barColorSecondary","bar1Indeterminate","bar1Determinate","bar1Buffer","bar2Indeterminate","bar2Buffer"]);var g=t(57437);let v=["className","color","value","valueBuffer","variant"],Z=e=>e,x,k,w,y,C,S,P=(0,s.F4)(x||(x=Z`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`)),M=(0,s.F4)(k||(k=Z`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`)),$=(0,s.F4)(w||(w=Z`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`)),R=e=>{let{classes:r,variant:t,color:n}=e,a={root:["root",`color${(0,u.Z)(n)}`,t],dashed:["dashed",`dashedColor${(0,u.Z)(n)}`],bar1:["bar",`barColor${(0,u.Z)(n)}`,("indeterminate"===t||"query"===t)&&"bar1Indeterminate","determinate"===t&&"bar1Determinate","buffer"===t&&"bar1Buffer"],bar2:["bar","buffer"!==t&&`barColor${(0,u.Z)(n)}`,"buffer"===t&&`color${(0,u.Z)(n)}`,("indeterminate"===t||"query"===t)&&"bar2Indeterminate","buffer"===t&&"bar2Buffer"]};return(0,l.Z)(a,b,r)},E=(e,r)=>"inherit"===r?"currentColor":e.vars?e.vars.palette.LinearProgress[`${r}Bg`]:"light"===e.palette.mode?(0,c.$n)(e.palette[r].main,.62):(0,c._j)(e.palette[r].main,.5),W=(0,p.ZP)("span",{name:"MuiLinearProgress",slot:"Root",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.root,r[`color${(0,u.Z)(t.color)}`],r[t.variant]]}})(({ownerState:e,theme:r})=>(0,a.Z)({position:"relative",overflow:"hidden",display:"block",height:4,zIndex:0,"@media print":{colorAdjust:"exact"},backgroundColor:E(r,e.color)},"inherit"===e.color&&"buffer"!==e.variant&&{backgroundColor:"none","&::before":{content:'""',position:"absolute",left:0,top:0,right:0,bottom:0,backgroundColor:"currentColor",opacity:.3}},"buffer"===e.variant&&{backgroundColor:"transparent"},"query"===e.variant&&{transform:"rotate(180deg)"})),L=(0,p.ZP)("span",{name:"MuiLinearProgress",slot:"Dashed",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.dashed,r[`dashedColor${(0,u.Z)(t.color)}`]]}})(({ownerState:e,theme:r})=>{let t=E(r,e.color);return(0,a.Z)({position:"absolute",marginTop:0,height:"100%",width:"100%"},"inherit"===e.color&&{opacity:.3},{backgroundImage:`radial-gradient(${t} 0%, ${t} 16%, transparent 42%)`,backgroundSize:"10px 10px",backgroundPosition:"0 -23px"})},(0,s.iv)(y||(y=Z`
    animation: ${0} 3s infinite linear;
  `),$)),B=(0,p.ZP)("span",{name:"MuiLinearProgress",slot:"Bar1",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.bar,r[`barColor${(0,u.Z)(t.color)}`],("indeterminate"===t.variant||"query"===t.variant)&&r.bar1Indeterminate,"determinate"===t.variant&&r.bar1Determinate,"buffer"===t.variant&&r.bar1Buffer]}})(({ownerState:e,theme:r})=>(0,a.Z)({width:"100%",position:"absolute",left:0,bottom:0,top:0,transition:"transform 0.2s linear",transformOrigin:"left",backgroundColor:"inherit"===e.color?"currentColor":(r.vars||r).palette[e.color].main},"determinate"===e.variant&&{transition:"transform .4s linear"},"buffer"===e.variant&&{zIndex:1,transition:"transform .4s linear"}),({ownerState:e})=>("indeterminate"===e.variant||"query"===e.variant)&&(0,s.iv)(C||(C=Z`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    `),P)),j=(0,p.ZP)("span",{name:"MuiLinearProgress",slot:"Bar2",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.bar,r[`barColor${(0,u.Z)(t.color)}`],("indeterminate"===t.variant||"query"===t.variant)&&r.bar2Indeterminate,"buffer"===t.variant&&r.bar2Buffer]}})(({ownerState:e,theme:r})=>(0,a.Z)({width:"100%",position:"absolute",left:0,bottom:0,top:0,transition:"transform 0.2s linear",transformOrigin:"left"},"buffer"!==e.variant&&{backgroundColor:"inherit"===e.color?"currentColor":(r.vars||r).palette[e.color].main},"inherit"===e.color&&{opacity:.3},"buffer"===e.variant&&{backgroundColor:E(r,e.color),transition:"transform .4s linear"}),({ownerState:e})=>("indeterminate"===e.variant||"query"===e.variant)&&(0,s.iv)(S||(S=Z`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
    `),M)),O=o.forwardRef(function(e,r){let t=(0,m.Z)({props:e,name:"MuiLinearProgress"}),{className:o,color:l="primary",value:s,valueBuffer:c,variant:u="indeterminate"}=t,p=(0,n.Z)(t,v),h=(0,a.Z)({},t,{color:l,variant:u}),f=R(h),b=(0,d.Z)(),Z={},x={bar1:{},bar2:{}};if(("determinate"===u||"buffer"===u)&&void 0!==s){Z["aria-valuenow"]=Math.round(s),Z["aria-valuemin"]=0,Z["aria-valuemax"]=100;let e=s-100;"rtl"===b.direction&&(e=-e),x.bar1.transform=`translateX(${e}%)`}if("buffer"===u&&void 0!==c){let e=(c||0)-100;"rtl"===b.direction&&(e=-e),x.bar2.transform=`translateX(${e}%)`}return(0,g.jsxs)(W,(0,a.Z)({className:(0,i.Z)(f.root,o),ownerState:h,role:"progressbar"},Z,{ref:r},p,{children:["buffer"===u?(0,g.jsx)(L,{className:f.dashed,ownerState:h}):null,(0,g.jsx)(B,{className:f.bar1,ownerState:h,style:x.bar1}),"determinate"===u?null:(0,g.jsx)(j,{className:f.bar2,ownerState:h,style:x.bar2})]}))});var T=O},11898:function(e,r,t){t.d(r,{Z:function(){return M}});var n=t(20791),a=t(13428),o=t(2265),i=t(57042),l=t(99538),s=t(95600),c=t(31155),u=t(35843),d=t(87927),p=t(26520),m=t(25702);function h(e){return(0,m.Z)("MuiSkeleton",e)}(0,p.Z)("MuiSkeleton",["root","text","rectangular","rounded","circular","pulse","wave","withChildren","fitContent","heightAuto"]);var f=t(57437);let b=["animation","className","component","height","style","variant","width"],g=e=>e,v,Z,x,k,w=e=>{let{classes:r,variant:t,animation:n,hasChildren:a,width:o,height:i}=e;return(0,s.Z)({root:["root",t,n,a&&"withChildren",a&&!o&&"fitContent",a&&!i&&"heightAuto"]},h,r)},y=(0,l.F4)(v||(v=g`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)),C=(0,l.F4)(Z||(Z=g`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`)),S=(0,u.ZP)("span",{name:"MuiSkeleton",slot:"Root",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.root,r[t.variant],!1!==t.animation&&r[t.animation],t.hasChildren&&r.withChildren,t.hasChildren&&!t.width&&r.fitContent,t.hasChildren&&!t.height&&r.heightAuto]}})(({theme:e,ownerState:r})=>{let t=String(e.shape.borderRadius).match(/[\d.\-+]*\s*(.*)/)[1]||"px",n=parseFloat(e.shape.borderRadius);return(0,a.Z)({display:"block",backgroundColor:e.vars?e.vars.palette.Skeleton.bg:(0,c.Fq)(e.palette.text.primary,"light"===e.palette.mode?.11:.13),height:"1.2em"},"text"===r.variant&&{marginTop:0,marginBottom:0,height:"auto",transformOrigin:"0 55%",transform:"scale(1, 0.60)",borderRadius:`${n}${t}/${Math.round(n/.6*10)/10}${t}`,"&:empty:before":{content:'"\\00a0"'}},"circular"===r.variant&&{borderRadius:"50%"},"rounded"===r.variant&&{borderRadius:(e.vars||e).shape.borderRadius},r.hasChildren&&{"& > *":{visibility:"hidden"}},r.hasChildren&&!r.width&&{maxWidth:"fit-content"},r.hasChildren&&!r.height&&{height:"auto"})},({ownerState:e})=>"pulse"===e.animation&&(0,l.iv)(x||(x=g`
      animation: ${0} 1.5s ease-in-out 0.5s infinite;
    `),y),({ownerState:e,theme:r})=>"wave"===e.animation&&(0,l.iv)(k||(k=g`
      position: relative;
      overflow: hidden;

      /* Fix bug in Safari https://bugs.webkit.org/show_bug.cgi?id=68196 */
      -webkit-mask-image: -webkit-radial-gradient(white, black);

      &::after {
        animation: ${0} 1.6s linear 0.5s infinite;
        background: linear-gradient(
          90deg,
          transparent,
          ${0},
          transparent
        );
        content: '';
        position: absolute;
        transform: translateX(-100%); /* Avoid flash during server-side hydration */
        bottom: 0;
        left: 0;
        right: 0;
        top: 0;
      }
    `),C,(r.vars||r).palette.action.hover)),P=o.forwardRef(function(e,r){let t=(0,d.Z)({props:e,name:"MuiSkeleton"}),{animation:o="pulse",className:l,component:s="span",height:c,style:u,variant:p="text",width:m}=t,h=(0,n.Z)(t,b),g=(0,a.Z)({},t,{animation:o,component:s,variant:p,hasChildren:!!h.children}),v=w(g);return(0,f.jsx)(S,(0,a.Z)({as:s,ref:r,className:(0,i.Z)(v.root,l),ownerState:g},h,{style:(0,a.Z)({width:m,height:c},u)}))});var M=P},11486:function(e,r,t){t.d(r,{Z:function(){return F}});var n=t(20791),a=t(13428),o=t(2265),i=t(95600),l=t(74564),s=t(95137),c=t(78136),u=t(96278),d=t(57437);function p(e){return e.substring(2).toLowerCase()}function m(e){let{children:r,disableReactTree:t=!1,mouseEvent:n="onClick",onClickAway:a,touchEvent:i="onTouchEnd"}=e,l=o.useRef(!1),m=o.useRef(null),h=o.useRef(!1),f=o.useRef(!1);o.useEffect(()=>(setTimeout(()=>{h.current=!0},0),()=>{h.current=!1}),[]);let b=(0,s.Z)(r.ref,m),g=(0,c.Z)(e=>{let r=f.current;f.current=!1;let n=(0,u.Z)(m.current);if(h.current&&m.current&&(!("clientX"in e)||!(n.documentElement.clientWidth<e.clientX)&&!(n.documentElement.clientHeight<e.clientY))){if(l.current){l.current=!1;return}(e.composedPath?e.composedPath().indexOf(m.current)>-1:!n.documentElement.contains(e.target)||m.current.contains(e.target))||!t&&r||a(e)}}),v=e=>t=>{f.current=!0;let n=r.props[e];n&&n(t)},Z={ref:b};return!1!==i&&(Z[i]=v(i)),o.useEffect(()=>{if(!1!==i){let e=p(i),r=(0,u.Z)(m.current),t=()=>{l.current=!0};return r.addEventListener(e,g),r.addEventListener("touchmove",t),()=>{r.removeEventListener(e,g),r.removeEventListener("touchmove",t)}}},[g,i]),!1!==n&&(Z[n]=v(n)),o.useEffect(()=>{if(!1!==n){let e=p(n),r=(0,u.Z)(m.current);return r.addEventListener(e,g),()=>{r.removeEventListener(e,g)}}},[g,n]),(0,d.jsx)(o.Fragment,{children:o.cloneElement(r,Z)})}var h=t(69125),f=t(35843),b=t(41101),g=t(87927),v=t(28702),Z=t(56176),x=t(57042),k=t(31155),w=t(29872),y=t(26520),C=t(25702);function S(e){return(0,C.Z)("MuiSnackbarContent",e)}(0,y.Z)("MuiSnackbarContent",["root","message","action"]);let P=["action","className","message","role"],M=e=>{let{classes:r}=e;return(0,i.Z)({root:["root"],action:["action"],message:["message"]},S,r)},$=(0,f.ZP)(w.Z,{name:"MuiSnackbarContent",slot:"Root",overridesResolver:(e,r)=>r.root})(({theme:e})=>{let r="light"===e.palette.mode?.8:.98,t=(0,k._4)(e.palette.background.default,r);return(0,a.Z)({},e.typography.body2,{color:e.vars?e.vars.palette.SnackbarContent.color:e.palette.getContrastText(t),backgroundColor:e.vars?e.vars.palette.SnackbarContent.bg:t,display:"flex",alignItems:"center",flexWrap:"wrap",padding:"6px 16px",borderRadius:(e.vars||e).shape.borderRadius,flexGrow:1,[e.breakpoints.up("sm")]:{flexGrow:"initial",minWidth:288}})}),R=(0,f.ZP)("div",{name:"MuiSnackbarContent",slot:"Message",overridesResolver:(e,r)=>r.message})({padding:"8px 0"}),E=(0,f.ZP)("div",{name:"MuiSnackbarContent",slot:"Action",overridesResolver:(e,r)=>r.action})({display:"flex",alignItems:"center",marginLeft:"auto",paddingLeft:16,marginRight:-8}),W=o.forwardRef(function(e,r){let t=(0,g.Z)({props:e,name:"MuiSnackbarContent"}),{action:o,className:i,message:l,role:s="alert"}=t,c=(0,n.Z)(t,P),u=M(t);return(0,d.jsxs)($,(0,a.Z)({role:s,square:!0,elevation:6,className:(0,x.Z)(u.root,i),ownerState:t,ref:r},c,{children:[(0,d.jsx)(R,{className:u.message,ownerState:t,children:l}),o?(0,d.jsx)(E,{className:u.action,ownerState:t,children:o}):null]}))});function L(e){return(0,C.Z)("MuiSnackbar",e)}(0,y.Z)("MuiSnackbar",["root","anchorOriginTopCenter","anchorOriginBottomCenter","anchorOriginTopRight","anchorOriginBottomRight","anchorOriginTopLeft","anchorOriginBottomLeft"]);let B=["onEnter","onExited"],j=["action","anchorOrigin","autoHideDuration","children","className","ClickAwayListenerProps","ContentProps","disableWindowBlurListener","message","onBlur","onClose","onFocus","onMouseEnter","onMouseLeave","open","resumeHideDuration","TransitionComponent","transitionDuration","TransitionProps"],O=e=>{let{classes:r,anchorOrigin:t}=e,n={root:["root",`anchorOrigin${(0,v.Z)(t.vertical)}${(0,v.Z)(t.horizontal)}`]};return(0,i.Z)(n,L,r)},T=(0,f.ZP)("div",{name:"MuiSnackbar",slot:"Root",overridesResolver:(e,r)=>{let{ownerState:t}=e;return[r.root,r[`anchorOrigin${(0,v.Z)(t.anchorOrigin.vertical)}${(0,v.Z)(t.anchorOrigin.horizontal)}`]]}})(({theme:e,ownerState:r})=>(0,a.Z)({zIndex:(e.vars||e).zIndex.snackbar,position:"fixed",display:"flex",left:8,right:8,justifyContent:"center",alignItems:"center"},"top"===r.anchorOrigin.vertical?{top:8}:{bottom:8},"left"===r.anchorOrigin.horizontal&&{justifyContent:"flex-start"},"right"===r.anchorOrigin.horizontal&&{justifyContent:"flex-end"},{[e.breakpoints.up("sm")]:(0,a.Z)({},"top"===r.anchorOrigin.vertical?{top:24}:{bottom:24},"center"===r.anchorOrigin.horizontal&&{left:"50%",right:"auto",transform:"translateX(-50%)"},"left"===r.anchorOrigin.horizontal&&{left:24,right:"auto"},"right"===r.anchorOrigin.horizontal&&{right:24,left:"auto"})})),D=o.forwardRef(function(e,r){let t=(0,g.Z)({props:e,name:"MuiSnackbar"}),i=(0,b.Z)(),s={enter:i.transitions.duration.enteringScreen,exit:i.transitions.duration.leavingScreen},{action:u,anchorOrigin:{vertical:p,horizontal:f}={vertical:"bottom",horizontal:"left"},autoHideDuration:v=null,children:x,className:k,ClickAwayListenerProps:w,ContentProps:y,disableWindowBlurListener:C=!1,message:S,open:P,TransitionComponent:M=Z.Z,transitionDuration:$=s,TransitionProps:{onEnter:R,onExited:E}={}}=t,L=(0,n.Z)(t.TransitionProps,B),D=(0,n.Z)(t,j),F=(0,a.Z)({},t,{anchorOrigin:{vertical:p,horizontal:f},autoHideDuration:v,disableWindowBlurListener:C,TransitionComponent:M,transitionDuration:$}),N=O(F),{getRootProps:I,onClickAway:z}=function(e){let{autoHideDuration:r=null,disableWindowBlurListener:t=!1,onClose:n,open:i,resumeHideDuration:l}=e,s=o.useRef();o.useEffect(()=>{if(i)return document.addEventListener("keydown",e),()=>{document.removeEventListener("keydown",e)};function e(e){e.defaultPrevented||"Escape"!==e.key&&"Esc"!==e.key||null==n||n(e,"escapeKeyDown")}},[i,n]);let u=(0,c.Z)((e,r)=>{null==n||n(e,r)}),d=(0,c.Z)(e=>{n&&null!=e&&(clearTimeout(s.current),s.current=setTimeout(()=>{u(null,"timeout")},e))});o.useEffect(()=>(i&&d(r),()=>{clearTimeout(s.current)}),[i,r,d]);let p=()=>{clearTimeout(s.current)},m=o.useCallback(()=>{null!=r&&d(null!=l?l:.5*r)},[r,l,d]),f=e=>r=>{let t=e.onBlur;null==t||t(r),m()},b=e=>r=>{let t=e.onFocus;null==t||t(r),p()},g=e=>r=>{let t=e.onMouseEnter;null==t||t(r),p()},v=e=>r=>{let t=e.onMouseLeave;null==t||t(r),m()};return o.useEffect(()=>{if(!t&&i)return window.addEventListener("focus",m),window.addEventListener("blur",p),()=>{window.removeEventListener("focus",m),window.removeEventListener("blur",p)}},[t,m,i]),{getRootProps:(r={})=>{let t=(0,h._)(e),n=(0,a.Z)({},t,r);return(0,a.Z)({role:"presentation"},n,{onBlur:f(n),onFocus:b(n),onMouseEnter:g(n),onMouseLeave:v(n)})},onClickAway:e=>{null==n||n(e,"clickaway")}}}((0,a.Z)({},F)),[A,X]=o.useState(!0),q=(0,l.y)({elementType:T,getSlotProps:I,externalForwardedProps:D,ownerState:F,additionalProps:{ref:r},className:[N.root,k]});return!P&&A?null:(0,d.jsx)(m,(0,a.Z)({onClickAway:z},w,{children:(0,d.jsx)(T,(0,a.Z)({},q,{children:(0,d.jsx)(M,(0,a.Z)({appear:!0,in:P,timeout:$,direction:"top"===p?"down":"up",onEnter:(e,r)=>{X(!1),R&&R(e,r)},onExited:e=>{X(!0),E&&E(e)}},L,{children:x||(0,d.jsx)(W,(0,a.Z)({message:S,action:u},y))}))}))}))});var F=D}}]);