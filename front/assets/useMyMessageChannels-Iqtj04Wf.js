import{t as r}from"./isDefined-FM3yQ4TQ.js";import{t as c}from"./useApolloClient-DKsjH9gH.js";import{t as i}from"./useQuery-CZtEdkul.js";import{t as d}from"./lib-CuATppgP.js";var l=d`
  query MyMessageChannels($connectedAccountId: UUID) {
    myMessageChannels(connectedAccountId: $connectedAccountId) {
      id
      handle
      displayName
      visibility
      type
      isContactAutoCreationEnabled
      contactAutoCreationPolicy
      messageFolderImportPolicy
      excludeNonProfessionalEmails
      excludeGroupEmails
      isSyncEnabled
      canStartConversation
      messagingProviderUniversalIdentifier
      syncStatus
      syncStage
      syncStageStartedAt
      importProgress
      connectedAccountId
      connectedAccount {
        id
        handle
      }
      createdAt
      updatedAt
    }
  }
`,p=(e,{skip:a=!1}={})=>{const{data:t,loading:n,error:s,refetch:o}=i(l,{client:c(),variables:e?{connectedAccountId:e}:void 0,skip:a});return{channels:t?.myMessageChannels??[],loading:n,error:s,refetch:o,hasLoaded:r(t)}};export{l as n,p as t};
