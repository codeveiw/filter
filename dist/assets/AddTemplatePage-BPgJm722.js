import{a as p,y as u,R as x,j as e,T as f,N as n}from"./index-DwXckJft.js";import{u as g,a as h}from"./router-uSNfHMPy.js";import{u as v,T as b}from"./TemplateForm-DDXTchuD.js";import{B as j}from"./Button-Bo5AemQD.js";import"./vendor-B6ANiGi9.js";import"./dates-B1o3jNg4.js";import"./icons-BY4i5VQ4.js";import"./forms-DUqNt1dE.js";import"./DatePicker-BNL2_SPH.js";import"./index-DGytE2fl.js";function w(){const o=g(),{t:a}=p(),{addTemplate:m}=u(),t=v(),[s,r]=h.useState(!1),{handleSubmit:c,formState:{isDirty:i}}=t,l=c(d=>{r(!0);try{m(d),o(x.TEMPLATES,{replace:!0})}finally{r(!1)}});return e.jsxs("div",{className:"min-h-screen bg-slate-50 dark:bg-slate-900 pb-10",children:[e.jsx(f,{title:a("createTemplate"),showBack:!0,rightAction:e.jsx("button",{onClick:l,disabled:!i||s,"aria-label":a("save"),className:`
              flex items-center justify-center
              w-9 h-9 rounded-xl
              text-primary-600 dark:text-primary-400
              hover:bg-primary-50 dark:hover:bg-slate-700
              disabled:opacity-40
              active:scale-90 transition-all duration-150
            `,children:e.jsx(n,{className:"text-2xl"})})}),e.jsx("form",{onSubmit:l,noValidate:!0,children:e.jsxs("div",{className:"px-4 py-5",children:[e.jsx(b,{form:t}),e.jsx("div",{className:"mt-6",children:e.jsx(j,{type:"submit",variant:"primary",fullWidth:!0,size:"lg",isLoading:s,disabled:!i,leftIcon:e.jsx(n,{className:"text-xl"}),children:a("save")})})]})})]})}export{w as default};
