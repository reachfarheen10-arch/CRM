import{o as C}from"./rolldown-runtime-CfSZB2vO.js";import{t as G}from"./jsx-runtime-BReZaPw_.js";import{t as b}from"./react-DlfctsU9.js";import{t as P}from"./do-not-translate-DGdWRfxh.js";import{n as S,t as r}from"./SettingsPath-B4IrK00i.js";import{o as I}from"./feedback-BbFLvKry-D-Zi1gFz.js";import{r as R}from"./dist-mxzO8mrt.js";import{t as W}from"./useQuery-CZtEdkul.js";import{n as $}from"./lib-CuATppgP.js";import{t as H}from"./useMutation-CH0sFZUM.js";import{t as d}from"./SettingsTextInput-DGwb5E3D.js";import{t as B}from"./useApolloCoreClient-BoujqcAE.js";import{t as q}from"./useNavigateSettings-ZERaW9Mp.js";import{t as M}from"./downloadFile-FaarmNQk.js";import{t as U}from"./SettingsPageContainer-B_iNK416.js";import{t as F}from"./SettingsSkeletonLoader-ATwy_xpl.js";import{t as Q}from"./SaveAndCancelButtons-C3kVkIhj.js";import{t as V}from"./SettingsPageLayout-FL_f65rJ.js";import{i}from"./layout-DMOIjnoN-_uq6SrA7.js";import{i as k,n as z,r as X,t as Y}from"./getDpaPreview-BP3vTSUD.js";var t=G(),n=C(b(),1),Z=$`
  mutation GenerateSignedDpa($input: GenerateSignedDpaInput!) {
    generateSignedDpa(input: $input) {
      downloadUrl
      agreement {
        id
        type
        templateVersion
        region
        processorEntity
        customerLegalEntityName
        signatoryName
        signatoryTitle
        acceptedByEmail
        acceptedAt
        createdAt
      }
    }
  }
`,Se=()=>{const{i18n:e,_:J}=R(),c=q(),{enqueueToast:p}=I(),u=B(),[o,h]=(0,n.useState)(""),[s,v]=(0,n.useState)(""),[l,E]=(0,n.useState)(""),[g,f]=(0,n.useState)(!1),{data:N,loading:x}=W(Y,{client:u}),[j]=H(Z,{client:u,refetchQueries:[{query:z}],awaitRefetchQueries:!0}),a=N?.dpaPreview,_=o.trim()!==""&&s.trim()!==""&&l.trim()!==""&&!a?.notice&&!g,D=async()=>{if(!_)return;f(!0);const y=o.trim(),w=s.trim(),L=l.trim();try{const{data:T}=await j({variables:{input:{customerLegalEntityName:y,signatoryName:w,signatoryTitle:L}}}),m=T?.generateSignedDpa;if(!m)throw new Error(P("No result returned"));const A=y.replace(/[/\\:*?"<>|]+/g,"-");await M(m.downloadUrl,`Twenty-DPA-${m.agreement.templateVersion}-${A}.pdf`),p({status:"success",children:e._({id:"Z2Wg9g"})}),c(r.LegalDpa)}catch{p({status:"error",children:e._({id:"NonvA5"})})}finally{f(!1)}};return x?(0,t.jsx)(F,{}):(0,t.jsx)(V,{title:e._({id:"H3rta9"}),links:[{children:e._({id:"pmUArF"}),href:S(r.General)},{children:e._({id:"vifyyw"}),href:S(r.LegalDpa)},{children:e._({id:"ziAjHi"})}],actionButton:(0,t.jsx)(Q,{isSaveDisabled:!_,isLoading:g,onCancel:()=>c(r.LegalDpa),onSave:D}),children:(0,t.jsxs)(U,{children:[a?.notice&&(0,t.jsx)(i.Root,{children:(0,t.jsx)(X,{text:a.notice})}),(0,t.jsxs)(i.Root,{children:[(0,t.jsx)(i.Header,{title:e._({id:"mmGBWT"}),description:e._({id:"Ya1wb4"})}),(0,t.jsx)(d,{instanceId:"dpa-legal-entity-name",label:e._({id:"nc/jNe"}),placeholder:e._({id:"BXMLsb"}),value:o,onChange:h,fullWidth:!0}),(0,t.jsx)(d,{instanceId:"dpa-signatory-name",label:e._({id:"3yzHpm"}),placeholder:e._({id:"A1CyH/"}),value:s,onChange:v,fullWidth:!0}),(0,t.jsx)(d,{instanceId:"dpa-signatory-title",label:e._({id:"a6TaW9"}),placeholder:e._({id:"Gpb1xF"}),value:l,onChange:E,fullWidth:!0})]}),a&&(0,t.jsxs)(i.Root,{children:[(0,t.jsx)(i.Header,{title:e._({id:"rdUucN"}),description:e._({id:"21Xjwu"})}),(0,t.jsx)(k,{document:a})]})]})})};export{Se as SettingsLegalDpaNew};
