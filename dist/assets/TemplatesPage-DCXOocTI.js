import{a as x,j as e,w as p,n as j,R as d,x as v,o as T,y as k,v as N}from"./index-C4Ydmbvh.js";import{u,a as c}from"./router-uSNfHMPy.js";import{C}from"./Card-75uswbBo.js";import{B as y}from"./Badge-DRlA3Oym.js";import{L as D,E}from"./LoadingSpinner-BECUvfr7.js";import{C as L}from"./ConfirmDialog-Di59f8ZM.js";import"./vendor-B6ANiGi9.js";import"./dates-B1o3jNg4.js";import"./icons-BY4i5VQ4.js";import"./Button-SR7ZF0PH.js";import"./index-DGytE2fl.js";function w({template:t,onDelete:a,onDuplicate:n}){const r=u(),{t:s}=x();return e.jsxs(C,{padding:"md",className:"flex flex-col gap-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("h3",{className:"text-base font-semibold text-slate-900 dark:text-white truncate",children:t.name}),e.jsxs(y,{variant:"purple",size:"sm",className:"shrink-0",children:[e.jsx(p,{className:"text-sm mr-1 inline-block"}),t.items.length===1?s("itemsCountSingle"):s("itemsCountPlural",{count:t.items.length})]})]}),t.description?e.jsx("p",{className:"text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed",children:t.description}):e.jsx("p",{className:"text-sm text-slate-400 dark:text-slate-600 italic",children:s("noDescription")}),e.jsxs("div",{className:"flex items-center gap-1.5 pt-2 border-t border-slate-50 dark:border-slate-700/50 mt-1",children:[e.jsxs("button",{onClick:()=>r(d.templateEdit(t.id)),"aria-label":`Edit ${t.name}`,className:`
            flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium
            text-primary-600 dark:text-primary-400
            bg-primary-50 dark:bg-primary-900/20
            rounded-xl
            hover:bg-primary-100 dark:hover:bg-primary-900/40
            active:scale-95 transition-all duration-150
          `,children:[e.jsx(j,{className:"text-sm"}),s("edit")]}),e.jsxs("button",{onClick:()=>n(t.id),"aria-label":`Duplicate ${t.name}`,className:`
            flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium
            text-purple-600 dark:text-purple-400
            bg-purple-50 dark:bg-purple-900/20
            rounded-xl
            hover:bg-purple-100 dark:hover:bg-purple-900/40
            active:scale-95 transition-all duration-150
          `,children:[e.jsx(v,{className:"text-xs"}),s("duplicate")]}),e.jsxs("button",{onClick:()=>a(t),"aria-label":`Delete ${t.name}`,className:`
            flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium
            text-danger-600 dark:text-danger-400
            bg-danger-50 dark:bg-red-900/20
            rounded-xl
            hover:bg-danger-100 dark:hover:bg-red-900/40
            active:scale-95 transition-all duration-150
            ml-auto
          `,children:[e.jsx(T,{className:"text-sm"}),s("delete")]})]})]})}function I(){const t=u(),{t:a}=x(),{templates:n,isLoading:r,deleteTemplate:s,duplicateTemplate:g}=k(),[l,o]=c.useState(null),[f,m]=c.useState(!1),h=()=>{l&&(m(!0),s(l.id),m(!1),o(null))},b=i=>{g(i)};return r?e.jsx(D,{centered:!0,size:"lg",label:a("loadingTemplates")}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex flex-col gap-4 pb-20 animate-fade-in",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsx("p",{className:"text-sm text-slate-500 dark:text-slate-400",children:n.length===0?a("noTemplates"):a("templateCount",{count:n.length})})}),n.length===0?e.jsx(E,{icon:e.jsx(p,{className:"text-5xl text-slate-300 dark:text-slate-600"}),title:a("noTemplates"),description:a("createTemplateDesc"),actionLabel:a("createTemplate"),onAction:()=>t(d.TEMPLATE_ADD)}):e.jsx("div",{className:"grid grid-cols-1 gap-3.5",children:n.map(i=>e.jsx(w,{template:i,onDelete:o,onDuplicate:b},i.id))})]}),e.jsx("button",{onClick:()=>t(d.TEMPLATE_ADD),"aria-label":"Create new template",className:`
          fixed right-5 z-40
          bottom-[calc(4.5rem+env(safe-area-inset-bottom)+1rem)]
          w-14 h-14
          bg-primary-600 hover:bg-primary-700
          text-white
          rounded-2xl
          shadow-float
          flex items-center justify-center
          active:scale-90
          transition-all duration-200
          animate-scale-in
        `,children:e.jsx(N,{className:"text-3xl"})}),e.jsx(L,{isOpen:l!==null,onClose:()=>o(null),onConfirm:h,isLoading:f,title:a("deleteTemplateTitle"),message:l?a("deleteTemplateMsg",{name:l.name}):"",confirmLabel:a("deleteTemplateTitle"),variant:"danger"})]})}export{I as default};
