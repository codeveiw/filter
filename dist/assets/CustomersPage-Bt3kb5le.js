import{a as g,j as e,i as B,k as T,l as A,n as F,o as E,b as L,e as R,f as O,R as h,p as C,q as N,r as K,s as P,u as z,t as I,M as $}from"./index-DwXckJft.js";import{u as w,a as x}from"./router-uSNfHMPy.js";import{A as _,S as U}from"./StatusBadge-DXOMObGV.js";import{B as D}from"./Badge-B21ik5mj.js";import{f as W,a as q}from"./formatUtils-BWsTBkR2.js";import{r as H}from"./index-DGytE2fl.js";import{B as y}from"./Button-Bo5AemQD.js";import{L as Y,E as G}from"./LoadingSpinner-6W9sRPcy.js";import{C as J}from"./ConfirmDialog-Dsg6KI-K.js";import{F as Q}from"./FloatingActionButton-DgSio8Dr.js";import"./vendor-B6ANiGi9.js";import"./dates-B1o3jNg4.js";import"./icons-BY4i5VQ4.js";import"./serviceCategories-CBGnlr-x.js";function V(a,t){const s=R(a.nextMaintenanceDate);return s<0?{text:t("daysOverdue",{count:Math.abs(s)}),urgent:!0}:s===0?{text:t("dueTodayLabel"),urgent:!0}:s<=7?{text:t("inDays",{count:s}),urgent:!1}:{text:O(a.nextMaintenanceDate),urgent:!1}}function X({customer:a,onDelete:t}){const s=w(),{t:l}=g(),{text:n,urgent:r}=V(a,l),c=()=>{s(h.customerDetail(a.id))},i=o=>{o.stopPropagation(),s(h.customerEdit(a.id))},d=o=>{o.stopPropagation(),t(a)};return e.jsxs("div",{role:"button",tabIndex:0,onClick:c,onKeyDown:o=>o.key==="Enter"&&c(),className:`
        bg-white dark:bg-slate-800
        rounded-3xl shadow-card
        overflow-hidden
        active:scale-[0.98] transition-transform duration-150
        cursor-pointer
        select-none
      `,children:[e.jsxs("div",{className:"flex items-start gap-3 p-4 pb-3",children:[e.jsx(_,{name:a.name,size:"lg"}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("p",{className:"text-base font-semibold text-slate-900 dark:text-white leading-tight truncate",children:a.name}),e.jsx(U,{status:a.status,size:"sm"})]}),e.jsx("div",{className:"mt-1",children:e.jsx(D,{variant:"default",size:"sm",children:W(a.serviceCategory,a.customCategory)})})]})]}),e.jsxs("div",{className:"px-4 pb-3 flex flex-col gap-1.5",children:[e.jsx(b,{icon:e.jsx(B,{}),text:q(a.phone)}),e.jsx(b,{icon:e.jsx(T,{}),text:a.address,truncate:!0}),e.jsx(b,{icon:e.jsx(A,{}),text:`${l("nextService")}: ${n}`,accent:r?"danger":void 0})]}),e.jsxs("div",{className:`
        flex items-center justify-between
        px-4 py-2.5
        border-t border-slate-50 dark:border-slate-700/50
      `,children:[e.jsxs("div",{className:"flex gap-1",children:[e.jsxs("button",{onClick:i,"aria-label":`${l("edit")} ${a.name}`,className:`
              flex items-center gap-1.5 px-3 py-1.5
              text-xs font-medium
              text-primary-600 dark:text-primary-400
              bg-primary-50 dark:bg-primary-900/20
              rounded-xl
              hover:bg-primary-100 dark:hover:bg-primary-900/40
              active:scale-95 transition-all duration-150
            `,children:[e.jsx(F,{className:"text-sm"}),l("edit")]}),e.jsxs("button",{onClick:d,"aria-label":`${l("delete")} ${a.name}`,className:`
              flex items-center gap-1.5 px-3 py-1.5
              text-xs font-medium
              text-danger-600 dark:text-danger-400
              bg-danger-50 dark:bg-red-900/20
              rounded-xl
              hover:bg-danger-100 dark:hover:bg-red-900/40
              active:scale-95 transition-all duration-150
            `,children:[e.jsx(E,{className:"text-sm"}),l("delete")]})]}),e.jsxs("span",{className:"flex items-center gap-0.5 text-xs text-slate-400 dark:text-slate-500",children:[l("details")," ",e.jsx(L,{className:"rtl:rotate-180"})]})]})]})}function b({icon:a,text:t,truncate:s=!1,accent:l}){return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:`text-base shrink-0 ${l==="danger"?"text-danger-500":"text-slate-400 dark:text-slate-500"}`,children:a}),e.jsx("span",{className:["text-sm",s?"truncate":"",l==="danger"?"text-danger-600 dark:text-danger-400 font-medium":"text-slate-600 dark:text-slate-300"].join(" "),children:t})]})}function Z({isOpen:a,onClose:t,title:s,children:l,showHandle:n=!0}){const r=x.useRef(null);return x.useEffect(()=>(a?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[a]),a?H.createPortal(e.jsxs("div",{className:"fixed inset-0 z-50 flex flex-col justify-end",children:[e.jsx("div",{className:"absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm animate-fade-in",onClick:t,"aria-hidden":"true"}),e.jsxs("div",{ref:r,role:"dialog","aria-modal":"true","aria-label":s,className:`
          relative z-10
          bg-white dark:bg-slate-800
          rounded-t-3xl
          shadow-float
          animate-slide-up
          max-h-[85vh]
          flex flex-col
          overflow-hidden
        `,style:{paddingBottom:"env(safe-area-inset-bottom)"},children:[n&&e.jsx("div",{className:"flex justify-center pt-3 pb-1",children:e.jsx("div",{className:"w-10 h-1 rounded-full bg-slate-200 dark:bg-slate-700"})}),s&&e.jsxs("div",{className:"flex items-center justify-between px-5 py-3 border-b border-slate-100 dark:border-slate-700",children:[e.jsx("h2",{className:"text-base font-semibold text-slate-900 dark:text-white",children:s}),e.jsx("button",{onClick:t,"aria-label":"Close drawer",className:`
                w-8 h-8 rounded-xl flex items-center justify-center
                text-slate-400 hover:text-slate-600
                dark:text-slate-500 dark:hover:text-slate-300
                hover:bg-slate-100 dark:hover:bg-slate-700
                transition-colors duration-150 active:scale-90
              `,children:e.jsx(C,{className:"text-xl"})})]}),e.jsx("div",{className:"overflow-y-auto flex-1 px-5 py-4",children:l})]})]}),document.body):null}const ee=[{value:"all",labelKey:"allCustomers"},{value:"active",labelKey:"active"},{value:"upcoming",labelKey:"upcoming7Days"},{value:"due_today",labelKey:"dueToday"},{value:"overdue",labelKey:"overdue"}],te=[{value:"nextMaintenanceDate",labelKey:"sortByDate"},{value:"name",labelKey:"nameAz"},{value:"createdAt",labelKey:"dateAdded"}];function ae({isOpen:a,onClose:t,filters:s,onFilters:l,onReset:n}){const{t:r}=g(),c=s.status!=="all"||s.sortBy!=="nextMaintenanceDate";return e.jsx(Z,{isOpen:a,onClose:t,title:r("filterAndSort"),showHandle:!0,children:e.jsxs("div",{className:"flex flex-col gap-6 pb-2",children:[e.jsxs("div",{children:[e.jsx(k,{icon:e.jsx(N,{}),label:r("filterByStatus")}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-2",children:ee.map(i=>e.jsx(m,{label:r(i.labelKey),isActive:s.status===i.value,onClick:()=>l({status:i.value})},i.value))})]}),e.jsxs("div",{children:[e.jsx(k,{icon:e.jsx(K,{}),label:r("sortBy")}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-2",children:te.map(i=>e.jsx(m,{label:r(i.labelKey),isActive:s.sortBy===i.value,onClick:()=>l({sortBy:i.value})},i.value))}),e.jsxs("div",{className:"flex gap-2 mt-2",children:[e.jsx(m,{label:r("ascending"),isActive:s.sortDirection==="asc",onClick:()=>l({sortDirection:"asc"})}),e.jsx(m,{label:r("descending"),isActive:s.sortDirection==="desc",onClick:()=>l({sortDirection:"desc"})})]})]}),e.jsxs("div",{className:"flex gap-2",children:[c&&e.jsx(y,{variant:"outline",fullWidth:!0,onClick:n,children:r("resetFilters")}),e.jsx(y,{variant:"primary",fullWidth:!0,onClick:t,children:r("apply")})]})]})})}function k({icon:a,label:t}){return e.jsxs("div",{className:"flex items-center gap-1.5 font-sans",children:[e.jsx("span",{className:"text-slate-400 dark:text-slate-500",children:a}),e.jsx("span",{className:"text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400",children:t})]})}function m({label:a,isActive:t,onClick:s}){return e.jsx("button",{onClick:s,className:["px-3.5 py-2 rounded-2xl text-sm font-medium transition-all duration-150 active:scale-95",t?"bg-primary-600 text-white shadow-card":"bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"].join(" "),children:a})}function se({value:a,onChange:t,placeholder:s="Search…",className:l="",autoFocus:n=!1}){const r=x.useRef(null),c=d=>{t(d.target.value)},i=()=>{var d;t(""),(d=r.current)==null||d.focus()};return e.jsxs("div",{className:["relative flex items-center","bg-white dark:bg-slate-800","border border-slate-200 dark:border-slate-700","rounded-2xl","focus-within:ring-2 focus-within:ring-primary-500/30","focus-within:border-primary-500 dark:focus-within:border-primary-400","transition-all duration-150",l].join(" "),children:[e.jsx(P,{className:"absolute left-3 text-xl text-slate-400 dark:text-slate-500 pointer-events-none"}),e.jsx("input",{ref:r,type:"search",value:a,onChange:c,placeholder:s,autoFocus:n,autoComplete:"off",autoCorrect:"off",spellCheck:!1,className:`
          w-full h-11 pl-10 pr-10
          bg-transparent text-sm
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          outline-none rounded-2xl
          [&::-webkit-search-cancel-button]:hidden
        `}),a&&e.jsx("button",{type:"button",onClick:i,"aria-label":"Clear search",className:`
            absolute right-2
            w-7 h-7 rounded-xl
            flex items-center justify-center
            text-slate-400 dark:text-slate-500
            hover:text-slate-600 dark:hover:text-slate-300
            hover:bg-slate-100 dark:hover:bg-slate-700
            transition-colors duration-150
            active:scale-90
          `,children:e.jsx(C,{className:"text-lg"})})]})}function pe(){const a=w(),{t}=g(),{filteredCustomers:s,isLoading:l,filters:n,setFilters:r,deleteCustomer:c}=z(),[i,d]=x.useState(!1),[o,f]=x.useState(null),[M,p]=x.useState(!1),v=[n.status!=="all",n.sortBy!=="nextMaintenanceDate"].filter(Boolean).length,S=async()=>{o&&(p(!0),c(o.id),p(!1),f(null))},j=()=>{r({status:"all",sortBy:"nextMaintenanceDate",sortDirection:"asc"})};return l?e.jsx(Y,{centered:!0,size:"lg",label:t("loadingCustomers")}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex flex-col gap-4 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex gap-2 items-center",children:[e.jsx("div",{className:"flex-1",children:e.jsx(se,{value:n.search,onChange:u=>r({search:u}),placeholder:t("searchPlaceholder")})}),e.jsx("button",{onClick:()=>a(h.CUSTOMER_TABLE),"aria-label":"Table view",className:`
              flex items-center justify-center
              w-11 h-11 rounded-2xl shrink-0
              bg-white dark:bg-slate-800
              border border-slate-200 dark:border-slate-700
              text-slate-600 dark:text-slate-300
              shadow-card
              active:scale-90 transition-all duration-150
            `,children:e.jsx(I,{className:"text-xl"})}),e.jsxs("button",{onClick:()=>d(!0),"aria-label":"Open filters",className:`
              relative flex items-center justify-center
              w-11 h-11 rounded-2xl shrink-0
              bg-white dark:bg-slate-800
              border border-slate-200 dark:border-slate-700
              text-slate-600 dark:text-slate-300
              shadow-card
              active:scale-90 transition-all duration-150
            `,children:[e.jsx(N,{className:"text-xl"}),v>0&&e.jsx("span",{className:"absolute -top-1 -right-1 w-4 h-4 bg-primary-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center",children:v})]})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("p",{className:"text-sm text-slate-500 dark:text-slate-400",children:s.length===0?t("noCustomersFound"):t("customerCount",{count:s.length})}),n.status!=="all"&&e.jsx(D,{variant:"primary",size:"sm",children:t(n.status)})]}),s.length===0?e.jsx(G,{icon:e.jsx($,{className:"text-5xl text-slate-300 dark:text-slate-600"}),title:n.search||n.status!=="all"?t("noMatchingCustomers"):t("noCustomersYet"),description:n.search||n.status!=="all"?t("tryAdjusting"):t("addFirstCustomer"),actionLabel:n.search||n.status!=="all"?t("resetFilters"):t("addCustomer"),onAction:n.search||n.status!=="all"?j:()=>a(h.CUSTOMER_ADD)}):e.jsx("div",{className:"flex flex-col gap-3",children:s.map(u=>e.jsx(X,{customer:u,onDelete:f},u.id))})]}),e.jsx(Q,{}),e.jsx(ae,{isOpen:i,onClose:()=>d(!1),filters:n,onFilters:r,onReset:j}),e.jsx(J,{isOpen:o!==null,onClose:()=>f(null),onConfirm:S,isLoading:M,title:t("deleteCustomerConfirmTitle"),message:o?t("deleteCustomerConfirmMsg",{name:o.name}):"",confirmLabel:t("deleteCustomerBtn"),variant:"danger"})]})}export{pe as default};
