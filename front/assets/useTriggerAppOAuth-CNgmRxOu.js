import{kd as l,h0 as u,gs as d,jz as C,iU as A,g1 as g,lM as h,hH as P,fV as T,i8 as f}from"./index-__lNJZis.js";const k=l`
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
`,_=t=>{const{data:n,loading:a,refetch:e}=u(k,{skip:!t,variables:{applicationId:t??""},fetchPolicy:"cache-first"});return{connectionProviders:n?.applicationConnectionProviders??[],loading:a,refetch:e}},y=()=>{const t=d(),{data:n,loading:a,refetch:e}=u(C,{client:t,fetchPolicy:"cache-and-network"});return{accounts:(n?.myConnectedAccounts??[]).filter(o=>o.provider===A.APP),loading:a,refetch:e}},N=()=>{const[t]=g(h),{redirect:n}=P();return{triggerAppOAuth:T.useCallback(async({applicationId:e,providerName:s,visibility:o,reconnectingConnectedAccountId:r,redirectLocation:c})=>{const p=(await t()).data?.generateTransientToken.transientToken.token;if(!p)return;const i=new URLSearchParams({applicationId:e,providerName:s,transientToken:p,visibility:o});r&&i.set("reconnectingConnectedAccountId",r),c&&i.set("redirectLocation",c),n(`${f}/apps/oauth/authorize?${i.toString()}`)},[t,n])}};export{_ as a,y as b,N as u};
