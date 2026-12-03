import{kd as m,g1 as C,jz as E,kR as _,g4 as S,gp as G,g0 as x,fV as u,io as y,gk as l,gd as e,gh as N,gi as A,gm as f,gn as v,ht as j,gq as k,gj as d}from"./index-DziBA_iI.js";const b=m`
  mutation CreateEmailGroupChannel($input: CreateEmailGroupChannelInput!) {
    createEmailGroupChannel(input: $input) {
      messageChannel {
        id
        handle
        visibility
        type
        isSyncEnabled
        excludeGroupEmails
        contactAutoCreationPolicy
      }
      forwardingAddress
    }
  }
`,L=()=>{const[a,{loading:r,error:n}]=C(b,{refetchQueries:[{query:E},{query:_}]});return{createEmailGroupChannel:s=>a({variables:{input:{handle:s}}}),loading:r,error:n}},H=()=>{const{i18n:a,_:r}=S(),n=G(),{enqueueErrorSnackBar:o}=x(),{createEmailGroupChannel:s,loading:t}=L(),[i,g]=u.useState(""),p=y().safeParse(i).success&&!t,h=u.useCallback(async()=>{try{const c=(await s(i)).data?.createEmailGroupChannel.messageChannel.id;c&&n(l.EmailGroupChannelDetail,{messageChannelId:c})}catch{o({message:a._({id:"L9UnOU"})})}},[s,i,n,o,r]);return e.jsx(N,{title:a._({id:"VJZNJt"}),links:[{children:a._({id:"pmUArF"}),href:d(l.General)},{children:a._({id:"O3oNi5"}),href:d(l.WorkspaceEmail)},{children:a._({id:"VJZNJt"})}],actionButton:e.jsx(k,{isSaveDisabled:!p,isCancelDisabled:t,isLoading:t,onCancel:()=>n(l.WorkspaceEmail),onSave:h}),children:e.jsx(A,{children:e.jsxs(f,{children:[e.jsx(v,{title:a._({id:"hzKQCy"}),description:a._({id:"Z4WP0F"})}),e.jsx(j,{instanceId:"email-group-source",label:a._({id:"5f1fxa"}),placeholder:"support@mycompany.com",value:i,onChange:g,disabled:t})]})})})};export{H as SettingsAccountsNewEmailGroupChannel};
