import{m1 as p,gd as s,gK as u,gR as A,gS as f,gP as d,gl as n,m2 as S,hV as i,kd as y,gU as j,h0 as _,he as C,gh as T,gi as I,gm as M,gn as k,gj as h,gk as m}from"./index-gPsczmTJ.js";import{A as b}from"./AiAdminPath-BSySZ5fr.js";import{u as P}from"./useApolloAdminClient-C3FeiYRo.js";const v=i("div")({name:"StyledMessagesContainer",class:"sj1j6u0",propsAsIs:!1}),L=()=>({isUser:e})=>e?"flex-end":"flex-start",R=i("div")({name:"StyledMessageBubble",class:"sycb02g",propsAsIs:!1,vars:{"sycb02g-0":[L()]}}),w=()=>({isUser:e})=>e?d.background.tertiary:"transparent",E=()=>({isUser:e})=>e?d.font.color.secondary:d.font.color.primary,U=()=>({isUser:e})=>e?500:400,D=()=>({isUser:e})=>e?`0 ${d.spacing[2]}`:"0",N=()=>({isUser:e})=>e?"pre-wrap":"normal",$=()=>({isUser:e})=>e?"fit-content":"100%",x=i("div")({name:"StyledMessageContent",class:"s3lggd9",propsAsIs:!1,vars:{"s3lggd9-0":[w()],"s3lggd9-1":[E()],"s3lggd9-2":[U()],"s3lggd9-3":[D()],"s3lggd9-4":[N()],"s3lggd9-5":[$()]}}),z=i("span")({name:"StyledRoleLabel",class:"skse7t4",propsAsIs:!1}),G=i("span")({name:"StyledTimestamp",class:"s15re5tp",propsAsIs:!1}),H=({messages:e})=>{const o=e.filter(a=>a.role!==p.SYSTEM);return o.length===0?s.jsx(u,{rounded:!0,children:s.jsx(A,{gridTemplateColumns:"1fr",children:s.jsx(f,{color:d.font.color.tertiary,align:"center",children:n._({id:"IohPnt"})})})}):s.jsx(v,{children:o.map(a=>{const l=a.role===p.USER,r=a.parts.filter(t=>t.type==="text"&&t.textContent!==null).map(t=>t.textContent).join(`
`),c=a.parts.filter(t=>t.type==="tool-call"&&t.toolName!==null);return r.length===0&&c.length===0?null:s.jsxs(R,{isUser:l,children:[s.jsx(z,{children:a.role}),r.length>0&&s.jsx(x,{isUser:l,children:l?r:s.jsx(S,{text:r})}),c.map((t,g)=>s.jsx(x,{isUser:!1,children:n._({id:"tfaidv",values:{0:t.toolName}})},g)),s.jsx(G,{children:new Date(a.createdAt).toLocaleString()})]},a.id)})})},q=y`
  query GetAdminChatThreadMessages($threadId: UUID!) {
    getAdminChatThreadMessages(threadId: $threadId) {
      thread {
        id
        title
        totalInputTokens
        totalOutputTokens
        conversationSize
        createdAt
        updatedAt
      }
      messages {
        id
        role
        parts {
          type
          textContent
          toolName
        }
        createdAt
      }
    }
  }
`,W=()=>{const{workspaceId:e,threadId:o}=j(),a=P(),{data:l,loading:r}=_(q,{client:a,variables:{threadId:o},skip:!o}),c=l?.getAdminChatThreadMessages?.thread,t=l?.getAdminChatThreadMessages?.messages??[],g=c?.title||n._({id:"wja8aL"});return r?s.jsx(C,{}):s.jsx(T,{links:[{children:n._({id:"/IX/7x"}),href:h(m.AdminPanel)},{children:n._({id:"05jO4l"}),href:b},{children:n._({id:"pmUArF"}),href:h(m.AdminPanelWorkspaceDetail,{workspaceId:e??""})},{children:g}],children:s.jsx(I,{children:s.jsxs(M,{children:[s.jsx(k,{title:g,description:n._({id:"eKz2ln"})}),s.jsx(H,{messages:t})]})})})};export{W as SettingsAdminWorkspaceChatThread};
