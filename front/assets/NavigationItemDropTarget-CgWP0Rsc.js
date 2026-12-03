import{hC as m,n3 as f,gd as g,hV as D,gP as t,fV as I,n4 as b,fW as v,hD as _}from"./index-DLTTkkIG.js";import{g as x,c as S}from"./getDndKitDropTargetId-CaK7GrsR.js";import{N as O}from"./openNavigationMenuItemFolderIdsState-ifKkn-e7.js";const T=()=>({$empty:r})=>r?`min-height: ${t.spacing[2]};`:"",$=D("div")({name:"StyledSlotWrapper",class:"s4u41xg",propsAsIs:!1,vars:{"s4u41xg-0":[T()]}}),N=1,h=4,P=({droppableId:r,index:o,children:s,disabled:e=!1,collisionPriority:a=N})=>{const n=x(r,o),i={droppableId:r,index:o},{ref:p}=m({id:n,disabled:e,collisionPriority:a,collisionDetector:f,data:i}),d=s==null||Array.isArray(s)&&s.length===0;return g.jsx($,{ref:p,$empty:d,children:s})},F=r=>{const{sourceDroppableId:o}=I.useContext(b);return v(o)?o===_?!r:S({navigationMenuItemSection:"workspace",droppableId:o})!==r:!1},y=()=>({$compact:r})=>r?0:t.spacing[2],R=()=>({$highlightPosition:r})=>r==="top"?`
      top: 0;
      border-radius: 0 0 ${t.border.radius.sm}
        ${t.border.radius.sm};
      `:`
      bottom: 0;
      border-radius: ${t.border.radius.sm}
        ${t.border.radius.sm} 0 0;
      `,A=D("div")({name:"StyledDropTarget",class:"snnr98n",propsAsIs:!1,vars:{"snnr98n-0":[y()],"snnr98n-1":[R()]}}),W=({folderId:r,index:o,sectionId:s,children:e,compact:a=!1,dropTargetIdOverride:n,highlightPosition:i="bottom"})=>{const{activeDropTargetId:p,forbiddenDropTargetId:d}=I.useContext(O),c=n??`${s}-${r??"orphan"}-${o}`,l=p===c,u=d===c;return g.jsx(A,{$compact:a,$highlightPosition:i,"data-drag-over":l&&!u?"true":void 0,"data-drop-forbidden":u?"true":void 0,children:e})};export{h as F,W as N,P as a,F as u};
