import{j as e,a2 as n,J as l}from"./index-DwXckJft.js";import{B as x}from"./Button-Bo5AemQD.js";function d({title:s="Something went wrong",message:a="An unexpected error occurred. Please try again.",onRetry:t,retryLabel:r="Try Again"}){return e.jsxs("div",{className:"flex flex-col items-center justify-center py-16 px-8 text-center animate-fade-in",children:[e.jsx("div",{className:`
        w-20 h-20 rounded-3xl
        bg-danger-50 dark:bg-red-900/20
        flex items-center justify-center
        mb-5
      `,children:e.jsx(n,{className:"text-4xl text-danger-500"})}),e.jsx("h3",{className:"text-base font-semibold text-slate-800 dark:text-slate-100",children:s}),e.jsx("p",{className:"mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs",children:a}),t&&e.jsx("div",{className:"mt-6",children:e.jsx(x,{variant:"secondary",leftIcon:e.jsx(l,{className:"text-lg"}),onClick:t,children:r})})]})}export{d as E};
