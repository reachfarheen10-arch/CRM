import{t as a}from"./useQuery-CZtEdkul.js";import{t as o}from"./lib-CuATppgP.js";var r=o`
  fragment ApplicationConnectionProviderFragment on ApplicationConnectionProvider {
    id
    applicationId
    type
    name
    displayName
    scope
    logoUrl
    hasConnectionCheck
    oauth {
      scopes
      isClientCredentialsConfigured
    }
  }
`,c=o`
  ${r}
  query ApplicationConnectionProviders($applicationId: UUID!) {
    applicationConnectionProviders(applicationId: $applicationId) {
      ...ApplicationConnectionProviderFragment
    }
  }
`,l=i=>{const{data:n,loading:e,refetch:t}=a(c,{skip:!i,variables:{applicationId:i??""},fetchPolicy:"cache-first"});return{connectionProviders:n?.applicationConnectionProviders??[],loading:e,refetch:t}};export{l as t};
