import{o as g}from"./rolldown-runtime-CfSZB2vO.js";import{t as S}from"./jsx-runtime-BReZaPw_.js";import{t as y}from"./react-DlfctsU9.js";import{d as G}from"./schemas-ByXsgAQb.js";import{n as E,t as s}from"./SettingsPath-B4IrK00i.js";import{o as v}from"./feedback-BbFLvKry-D-Zi1gFz.js";import{s as N}from"./PageCardLayout-DLH_hPQa.js";import{r as x}from"./dist-mxzO8mrt.js";import{t as A}from"./getToastOptionsFromError-46Cj7uoA.js";import{t as I}from"./lib-CuATppgP.js";import{t as b}from"./useMutation-CH0sFZUM.js";import{t as h}from"./SettingsTextInput-DGwb5E3D.js";import{n as T}from"./useMyMessageChannels-Iqtj04Wf.js";import{t as M}from"./useNavigateSettings-ZERaW9Mp.js";import{t as j}from"./SettingsPageContainer-B_iNK416.js";import{t as L}from"./SaveAndCancelButtons-C3kVkIhj.js";import{t as q}from"./SettingsPageLayout-FL_f65rJ.js";import{i as m}from"./layout-DMOIjnoN-_uq6SrA7.js";import{t as D}from"./SettingsCommunicationPage-bLFtU9t8.js";import{t as O}from"./getAllEmailingDomains-DTbbUvI_.js";var a=S(),c=g(y(),1),P=I`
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
`,H=()=>{const{enqueueToast:e}=v(),[d,{loading:i,error:o}]=b(P,{refetchQueries:[{query:N},{query:T},{query:O}]});return{createEmailGroupChannel:(r,l)=>d({variables:{input:{handle:r,displayName:l}},onError:n=>{e(A({error:n}))}}),loading:i,error:o}},ie=()=>{const{i18n:e,_:d}=x(),i=M(),{createEmailGroupChannel:o,loading:t}=H(),[r,l]=(0,c.useState)(""),[n,f]=(0,c.useState)(""),p=G().safeParse(r).success&&!t,u=(0,c.useCallback)(async()=>{const _=n.trim(),C=(await o(r,_.length>0?_:void 0)).data?.createEmailGroupChannel.messageChannel.id;C&&i(s.EmailGroupChannelDetail,{messageChannelId:C})},[o,n,r,i]);return(0,a.jsx)(q,{title:e._({id:"papEbS"}),links:[{children:e._({id:"pmUArF"}),href:E(s.General)},{children:e._(D.label),href:E(s.WorkspaceCommunications)},{children:e._({id:"papEbS"})}],actionButton:(0,a.jsx)(L,{isSaveDisabled:!p,isCancelDisabled:t,isLoading:t,onCancel:()=>i(s.WorkspaceCommunications),onSave:u}),children:(0,a.jsxs)(j,{children:[(0,a.jsxs)(m.Root,{children:[(0,a.jsx)(m.Header,{title:e._({id:"hzKQCy"}),description:e._({id:"yWLbEI"})}),(0,a.jsx)(h,{instanceId:"email-group-source",label:e._({id:"5f1fxa"}),placeholder:"support@mycompany.com",value:r,onChange:l,onInputEnter:()=>{p&&u()},disabled:t})]}),(0,a.jsxs)(m.Root,{children:[(0,a.jsx)(m.Header,{title:e._({id:"0gS7M5"}),description:e._({id:"+/y8+6"})}),(0,a.jsx)(h,{instanceId:"email-group-display-name",label:e._({id:"0gS7M5"}),placeholder:e._({id:"yYneQW"}),value:n,maxLength:255,onChange:f,onInputEnter:()=>{p&&u()},disabled:t})]})]})})};export{ie as SettingsAccountsNewEmailGroupChannel};
