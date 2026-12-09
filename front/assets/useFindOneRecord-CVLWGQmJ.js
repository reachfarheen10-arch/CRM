import{o as R}from"./rolldown-runtime-CfSZB2vO.js";import{t as b}from"./react-DlfctsU9.js";import{t as F}from"./isDefined-FM3yQ4TQ.js";import{t as j}from"./canAccessThroughAllRecordsOrRlsPermission-Bvn_nizt.js";import{t as I}from"./capitalize-B7GXOKKC.js";import{t as d}from"./useObjectMetadataItem-Dg7c5xaU.js";import{t as y}from"./objectMetadataItemsSelector-AkvZtF8r.js";import{s as M,t as _}from"./mapObjectMetadataToGraphQLQuery-BbV48F46.js";import{t as L}from"./useAtomStateValue-C-r9D9dQ.js";import{F as h}from"./schema-BZZCbC5Y.js";import{t as v}from"./useQuery-CZtEdkul.js";import{n as E}from"./lib-CuATppgP.js";import{t as q}from"./useApolloCoreClient-BoujqcAE.js";import{t as A}from"./useIsFeatureEnabled-CMOS9qqG.js";import{t as C}from"./useObjectPermissionsForObject-VWjrJTn3.js";import{t as G}from"./useObjectPermissions-BAGio2OK.js";import{t as P}from"./useGenerateDepthRecordGqlFieldsFromObject-DLZVtOG_.js";var m=R(b(),1),Q=({objectNameSingular:e,recordGqlFields:r,withSoftDeleted:t=!1})=>{const{objectMetadataItem:o}=d({objectNameSingular:e}),a=L(y),{objectPermissionsByObjectMetadataId:s}=G();return{findOneRecordQuery:(0,m.useMemo)(()=>E`
      query FindOne${I(o.nameSingular)}($objectRecordId: UUID!) {
        ${o.nameSingular}(filter: {
        ${t?`
          or: [
            { deletedAt: { is: NULL } },
            { deletedAt: { is: NOT_NULL } }
          ],
        `:""}
          id: {
            eq: $objectRecordId
          }
        })${_({objectMetadataItems:a,objectMetadataItem:o,recordGqlFields:r,objectPermissionsByObjectMetadataId:s})}
      },
  `,[o,a,r,t,s])}},$=e=>!e.isSystem,S=e=>{const r=C(e.id),t=A(h.IS_RECORD_LEVEL_SHARING_ENABLED);return j({objectRecordsPermissions:r,operationType:"read"})||t&&$(e)},w=({objectNameSingular:e,objectRecordId:r="",recordGqlFields:t,skip:o,withSoftDeleted:a=!1})=>{const{objectMetadataItem:s}=d({objectNameSingular:e}),{recordGqlFields:c}=P({objectNameSingular:e,depth:1}),n=q(),{findOneRecordQuery:p}=Q({objectNameSingular:e,recordGqlFields:t??c,withSoftDeleted:a}),l=S(s),{data:i,loading:u,error:f,refetch:O}=v(p,{skip:!F(s)||!r||o||!l,variables:{objectRecordId:r},client:n});return{record:(0,m.useMemo)(()=>i?.[e]?M({recordNode:i?.[e]}):void 0,[i,e]),loading:u,error:f,refetch:O}};export{Q as n,w as t};
