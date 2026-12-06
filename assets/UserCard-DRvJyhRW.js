import{M as S,k as e,X as N,Y as R,r as o,W as E}from"./index-CyPrlYjZ.js";import{D as L,a as T,X as $,b as B,c as A,d as U,H as z}from"./dialog-BL3WGglw.js";function I({open:t,onOpenChange:a}){const c=S(),l=()=>{a(!1),c(R.REGISTER)};return e.jsx(L,{open:t,onOpenChange:a,children:e.jsxs(T,{showCloseButton:!1,className:"sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col gap-13 items-center text-center py-20 px-15",children:[e.jsx("button",{type:"button",onClick:()=>a(!1),"aria-label":"Закрыть",className:"absolute top-2 right-2 flex size-7 items-center justify-center rounded-[min(var(--radius-md),12px)] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",children:e.jsx($,{className:"size-4"})}),e.jsxs("div",{className:"flex flex-col gap-8",children:[e.jsxs(B,{children:[e.jsx(A,{className:"text-h2",children:"Вы не авторизованы"}),e.jsx(U,{className:"text-body",children:"Войдите в аккаунт или зарегистрируйтесь, чтобы добавлять понравившиеся карточки в избранное!"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(N,{variant:"outline",className:"h-[48px] p-5",onClick:l,children:"Войти"}),e.jsx(N,{variant:"default",className:"h-[48px] p-5",onClick:l,children:"Регистрация"})]})]})]})})}const O=({user:t,onLearnMore:a,className:c="",onLike:l,"data-testid":b})=>{const[d,h]=o.useState(!1),[n,g]=o.useState(t.isLiked||!1),[v,p]=o.useState(!1),[x,y]=o.useState(t.likeCount||0),r=t.skillCanTeach??null,m=t.subcategoriesWantToLearn??[],C=m.slice(0,2),f=m.length-2,k=s=>{s.stopPropagation(),a&&t.skillCanTeach&&a(t.skillCanTeach.id,t.id)},w=async s=>{if(s.stopPropagation(),!d){if(!E()){p(!0);return}h(!0);try{const i=!n,D=i?x+1:x-1;g(i),y(D),l&&await l(t.id,i)}catch(i){g(!n),console.error("Ошибка лайка:",i)}finally{h(!1)}}},j=s=>s&&s.color||"#6B7280",u=`
    inline-block truncate rounded-full
    px-3 py-1.5 text-xs font-normal leading-4
    text-[#253017]
  `;return e.jsxs("div",{"data-testid":b,className:`
        w-[324px] rounded-2xl border border-gray-200 bg-white p-5
        shadow-sm hover:shadow-md transition-all duration-200
        flex flex-col
       ${c}
      `,children:[e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("img",{src:t.avatarUrl||"/default-avatar.png",alt:t.name,className:"h-14 w-14 self-center rounded-full object-cover flex-shrink-0",loading:"lazy"}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("button",{onClick:w,disabled:d,className:`
              flex w-full justify-end items-center gap-1.5 px-2 rounded-lg
              transition-all duration-200
              active:scale-95
              ${n?"text-red-500":"text-gray-400 hover:text-red-500"}
              ${d?"opacity-50 pointer-events-none":""}
            `,"aria-label":n?"Убрать лайк":"Поставить лайк",children:[e.jsx(z,{className:`
                size-5 transition-all duration-200
                ${n?"fill-red-500":""}
              `}),e.jsx("span",{className:"text-sm font-medium tabular-nums text-gray-700",children:x})]}),e.jsx("h3",{className:"text-lg font-semibold text-gray-900 truncate",children:t.name}),e.jsxs("p",{className:"text-sm text-gray-500 truncate",children:[t.location,", ",t.age]})]})]}),e.jsx("div",{className:"text-sm leading-[170%] text-[#111827] mt-4",children:t.aboutMe}),e.jsxs("div",{className:"mt-4",children:[e.jsx("p",{className:"py-2 text-sm font-medium text-[#253017]",children:"Может научить:"}),e.jsx("span",{className:`${u} max-w-full`,style:{backgroundColor:j(r)},children:(r==null?void 0:r.name)||"Не указано"})]}),e.jsxs("div",{className:"mt-3 flex-1",children:[e.jsx("p",{className:"pb-2 text-sm font-medium text-[#253017]",children:"Хочет научиться:"}),e.jsxs("div",{className:"mt-1 flex items-center gap-2",children:[C.map(s=>e.jsx("span",{className:`${u} min-w-0`,style:{backgroundColor:j(s)},title:s.name,children:s.name},s.id)),f>0&&e.jsxs("span",{className:`${u} shrink-0 bg-blue-100`,children:["+",f]}),m.length===0&&e.jsx("span",{className:"text-sm text-gray-400",children:"Не указано"})]})]}),a&&e.jsx("button",{onClick:k,className:`\r
            mt-4 w-full rounded-lg text-gray-900\r
            bg-[#ABD27A] hover:bg-[#DEEBC5]\r
            px-4 py-2.5 text-sm font-medium\r
            transition-colors\r
          `,children:"Подробнее"}),e.jsx(I,{open:v,onOpenChange:p})]})};export{I as R,O as U};
