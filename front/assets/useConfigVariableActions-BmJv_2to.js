import{t as y}from"./isDefined-FM3yQ4TQ.js";import{t as p}from"./lib-CuATppgP.js";import{t as i}from"./useMutation-CH0sFZUM.js";import{t as C}from"./useClientConfig-DB15ICna.js";import{t as g}from"./useApolloAdminClient-DLcZpzIY.js";import{M as u,i as D,r as m}from"./graphql-Cx9zAuvO.js";var r=p`
  query GetDatabaseConfigVariable($key: String!) {
    getDatabaseConfigVariable(key: $key) {
      name
      description
      value
      isSensitive
      isEnvOnly
      type
      options
      source
    }
  }
`,q=a=>{const t=g(),{refetch:n}=C(),[o]=i(u,{client:t}),[l]=i(m,{client:t}),[f]=i(D,{client:t}),c=async(e,b)=>{if(e===null||typeof e=="string"&&e===""||Array.isArray(e)&&e.length===0){await s();return}b?await o({variables:{key:a,value:e},refetchQueries:[{query:r,variables:{key:a}}]}):await l({variables:{key:a,value:e},refetchQueries:[{query:r,variables:{key:a}}]}),await n()},s=async e=>{y(e)&&e.preventDefault(),await f({variables:{key:a},refetchQueries:[{query:r,variables:{key:a}}]}),await n()};return{handleUpdateVariable:c,handleDeleteVariable:s}};export{r as n,q as t};
