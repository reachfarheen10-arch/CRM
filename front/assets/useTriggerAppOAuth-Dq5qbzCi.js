import{kc as l,h0 as u,gs as d,jy as C,iT as A,g1 as T,lM as g,hH as h,fV as P,i8 as f}from"./index-BoTd0sqO.js";const k=l`
  query ApplicationConnectionProviders($applicationId: UUID!) {
    applicationConnectionProviders(applicationId: $applicationId) {
      id
      applicationId
      type
      name
      displayName
      oauth {
        scopes
        isClientCredentialsConfigured
      }
    }
  }
`,I=t=>{const{data:n,loading:a,refetch:e}=u(k,{skip:!t,variables:{applicationId:t??""},fetchPolicy:"cache-first"});return{connectionProviders:n?.applicationConnectionProviders??[],loading:a,refetch:e}},_=()=>{const t=d(),{data:n,loading:a,refetch:e}=u(C,{client:t,fetchPolicy:"cache-and-network"});return{accounts:(n?.myConnectedAccounts??[]).filter(o=>o.provider===A.APP),loading:a,refetch:e}},N=()=>{const[t]=T(g),{redirect:n}=h();return{triggerAppOAuth:P.useCallback(async({applicationId:e,providerName:s,visibility:o,reconnectingConnectedAccountId:r,redirectLocation:c})=>{const p=(await t()).data?.generateTransientToken.transientToken.token;if(!p)return;const i=new URLSearchParams({applicationId:e,providerName:s,transientToken:p,visibility:o});r&&i.set("reconnectingConnectedAccountId",r),c&&i.set("redirectLocation",c),n(`${f}/apps/oauth/authorize?${i.toString()}`)},[t,n])}};export{I as a,_ as b,N as u};
