import{o as L}from"./rolldown-runtime-CfSZB2vO.js";import{t as E}from"./react-DlfctsU9.js";import{t as c}from"./isDefined-FM3yQ4TQ.js";import{i as I,t as S}from"./useAtomStateValue-C-r9D9dQ.js";import{Q as _,n as y}from"./graphql-D3bJf0Xq.js";import{t as b}from"./useQuery-CZtEdkul.js";import{t as f}from"./lib-CuATppgP.js";import{n as C}from"./esm-Bz07PXga.js";var G={proPlanInHours:2,defaultInDays:3,minInDays:1,maxInDays:1095},N=["blue","iris","violet","purple","plum","pink","crimson","red","tomato","orange","grass","green","jade","turquoise","cyan"],M=e=>N.some(n=>n===e),j=e=>c(e.requiredDataResidencyRegion)||e.isZeroDataRetentionRequired,u=L(E(),1);y();var q=I({key:"sseClientState",defaultValue:null}),R=f`
  subscription EventLogsLive(
    $table: EventLogTable!
    $fieldFilters: [EventLogFieldFilterInput!]
  ) {
    eventLogsLive(table: $table, fieldFilters: $fieldFilters) {
      event
      timestamp
      userId
      properties
      recordId
      objectMetadataId
    }
  }
`,V=_(R),U=({table:e,fieldFilters:n,enabled:t})=>{const r=S(q),[v,s]=(0,u.useState)([]),i=JSON.stringify({table:e,fieldFilters:n});return(0,u.useEffect)(()=>{s([])},[i]),(0,u.useEffect)(()=>{t||s([])},[t]),(0,u.useEffect)(()=>{if(!t||!c(r))return;const l=r.subscribe({query:V,variables:JSON.parse(i)},{next:o=>{const a=o.data?.eventLogsLive;c(a)&&a.length>0&&s(g=>[...a,...g])},error:o=>C(o),complete:()=>{}});return()=>l()},[t,r,i]),{liveRecords:v,clearLiveRecords:()=>s([])}},$=f`
  query EventLogs($input: EventLogQueryInput!) {
    eventLogs(input: $input) {
      records {
        event
        timestamp
        userId
        properties
        recordId
        objectMetadataId
      }
      totalCount
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
`,A=(e,n)=>{const{data:t,loading:r,error:v,fetchMore:s,refetch:i}=b($,{variables:{input:e},fetchPolicy:"network-only",skip:n?.skip}),d=t?.eventLogs.records??[],l=t?.eventLogs.totalCount??0,o=t?.eventLogs.pageInfo.endCursor,a=t?.eventLogs.pageInfo.hasNextPage??!1;return{records:d,totalCount:l,hasNextPage:a,loading:r,error:v,loadMore:()=>{!a||r||!o||s({variables:{input:{...e,after:o}},updateQuery:(m,{fetchMoreResult:p})=>c(p)?{eventLogs:{...p.eventLogs,records:[...m.eventLogs.records,...p.eventLogs.records]}}:m})},refetch:i}};export{M as a,j as i,U as n,N as o,q as r,G as s,A as t};
