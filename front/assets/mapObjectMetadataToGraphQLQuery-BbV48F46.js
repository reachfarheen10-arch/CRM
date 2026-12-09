import{t as b}from"./build-r_V6AMlN.js";import{t as i}from"./isDefined-FM3yQ4TQ.js";import{t as u}from"./do-not-translate-DGdWRfxh.js";import{t as a}from"./FieldMetadataType-X9PSqFFk.js";import{t as g}from"./canAccessThroughAllRecordsOrRlsPermission-Bvn_nizt.js";import{t as h}from"./capitalize-B7GXOKKC.js";import{a as $,i as v,o as A}from"./useObjectMetadataItem-Dg7c5xaU.js";import{t as O}from"./RelationType-DhXiPNEF.js";import{L}from"./schema-BZZCbC5Y.js";import{t as c}from"./getObjectPermissionsForObject-CxkzUtxH.js";var I=b(),w=e=>i(e)&&e!==!0&&(0,I.isNonEmptyString)(e.relationFieldName),P=({relationRecordKey:e,aggregateGqlFieldName:t})=>`${e}${h(t)}`,C=({recordNode:e})=>{const{id:t,__typename:n}=e;return{...Object.fromEntries(Object.entries(e).flatMap(([m,l])=>{if(!i(l)||Array.isArray(l)||typeof l!="object")return[[m,l]];if(!i(l.edges))return[[m,C({recordNode:l})]];const{edges:d,pageInfo:f,__typename:s,...p}=l;return[[m,F({recordConnection:l})],...Object.entries(p).map(([r,o])=>[P({relationRecordKey:m,aggregateGqlFieldName:r}),o])]})),...i(t)?{id:t}:{},...i(n)?{__typename:n}:{}}},F=({recordConnection:e})=>e?.edges?.map(t=>C({recordNode:t.node})),S=e=>e.type===a.MORPH_RELATION?(e.morphRelations??[]).map(t=>v({fieldName:e.name,relationType:t.type,targetObjectMetadataNameSingular:t.targetObjectMetadata.nameSingular,targetObjectMetadataNamePlural:t.targetObjectMetadata.namePlural})):[$({name:e.name})],Y=e=>[a.UUID,a.TEXT,a.DATE_TIME,a.DATE,a.NUMBER,a.NUMERIC,a.BOOLEAN,a.RATING,a.SELECT,a.MULTI_SELECT,a.POSITION,a.RAW_JSON,a.ARRAY].includes(e),E=({objectMetadataItems:e,gqlField:t,fieldMetadata:n,relationRecordGqlFields:m,relationConnectionGqlFieldNames:l=[],computeReferences:d=!1,objectPermissionsByObjectMetadataId:f})=>{const s=n.type;if(Y(s))return t;if(s===a.MORPH_RELATION&&(n.settings?.relationType===O.ONE_TO_MANY||n.settings?.relationType===O.MANY_TO_ONE)){let p="";for(const r of n.morphRelations??[]){const o=A({fieldName:n.name,relationType:n.settings?.relationType,targetObjectMetadataNameSingular:r.targetObjectMetadata.nameSingular,targetObjectMetadataNamePlural:r.targetObjectMetadata.namePlural}),N=e.find(y=>y.id===r.targetObjectMetadata.id);if(i(N)){if(i(f)&&i(N.id)){if(!i(r.targetObjectMetadata.id))throw new Error(u(`Target object metadata id not found with field metadata ${n.name}`));if(!g({objectRecordsPermissions:c(f,r.targetObjectMetadata.id),operationType:"read"}))continue}if(n.settings?.relationType===O.ONE_TO_MANY){if(t!==o)continue;p+=u(`${o}
{
  edges {
    node ${T({objectMetadataItems:e,objectMetadataItem:N,recordGqlFields:m,computeReferences:d,isRootLevel:!1,objectPermissionsByObjectMetadataId:f})}
  }
}`)}if(n.settings?.relationType===O.MANY_TO_ONE){if(t===`${o}Id`){p+=`${t}
    `;continue}if(t!==o)continue;p+=`${o}
${T({objectMetadataItems:e,objectMetadataItem:N,recordGqlFields:m,computeReferences:d,isRootLevel:!1,objectPermissionsByObjectMetadataId:f})}`}}}return`${p}`}if(s===a.RELATION&&n.relation?.type===O.MANY_TO_ONE){const p=e.find(r=>r.id===n.relation?.targetObjectMetadata.id);if(!i(p))return"";if(i(f)&&i(p.id)){if(!i(n.relation?.targetObjectMetadata.id))throw new Error(u(`Target object metadata id not found with field metadata ${n.name}`));if(!g({objectRecordsPermissions:c(f,n.relation?.targetObjectMetadata.id),operationType:"read"}))return""}return t===$({name:n.name})?`${t}`:`${t}
${T({objectMetadataItems:e,objectMetadataItem:p,recordGqlFields:m,computeReferences:d,isRootLevel:!1,objectPermissionsByObjectMetadataId:f})}`}if(s===a.RELATION&&n.relation?.type===O.ONE_TO_MANY){const p=e.find(r=>r.id===n.relation?.targetObjectMetadata.id);if(!i(p))return"";if(i(f)&&i(p.id)){if(!i(n.relation?.targetObjectMetadata.id))throw new Error(u(`Target object metadata id not found with field metadata ${n.name}`));if(!g({objectRecordsPermissions:c(f,n.relation?.targetObjectMetadata.id),operationType:"read"}))return""}return u(`${t}
{
  ${l.map(r=>`${r}
  `).join("")}edges {
    node ${T({objectMetadataItems:e,objectMetadataItem:p,recordGqlFields:m,computeReferences:d,isRootLevel:!1,objectPermissionsByObjectMetadataId:f})}
  }
}`)}return s===a.LINKS?u(`${t}
{
  primaryLinkUrl
  primaryLinkLabel
  secondaryLinks {
    label
    url
  }
}`):s===a.CURRENCY?u(`${t}
{
  amountMicros
  currencyCode
}
    `):s===a.FULL_NAME?u(`${t}
{
  firstName
  lastName
}`):s===a.ADDRESS?u(`${t}
{
  addressStreet1
  addressStreet2
  addressCity
  addressState
  addressCountry
  addressPostcode
  addressLat
  addressLng
}`):s===a.ACTOR?u(`${t}
{
    source
    workspaceMemberId
    name
    context {
      provider
      applicationId
    }
}`):s===a.EMAILS?u(`${t}
{
  primaryEmail
  additionalEmails
}`):s===a.PHONES?u(`${t}
    {
      primaryPhoneNumber
      primaryPhoneCountryCode
      primaryPhoneCallingCode
      additionalPhones {
        number
        callingCode
        countryCode
      }
    }`):s===a.FILES?u(`${t}
    {
      fileId
      label
      extension
      url
    }`):s===a.RICH_TEXT?u(`${t}
{
  blocknote
  markdown
  tiptap
  files {
    fileId
    label
    extension
    url
  }
}`):""},R=e=>e.type===L.MORPH_RELATION,_=e=>e.type===L.RELATION,M=({gqlField:e,fieldMetadata:t,recordGqlFields:n})=>{const m=(_(t)||R(t))&&S(t).includes(e);return!!(!i(n)&&!_(t)&&!R(t)||!i(n)&&m||i(n?.[e]))},j=e=>i(e)&&typeof e=="object"&&e!==null&&!Array.isArray(e)&&!w(e),T=({objectMetadataItems:e,objectMetadataItem:t,recordGqlFields:n,computeReferences:m=!1,isRootLevel:l=!0,objectPermissionsByObjectMetadataId:d,readableRelationsWithArguments:f=[]})=>{if(!l&&i(d)&&i(t.id)&&!g({objectRecordsPermissions:c(d,t.id),operationType:"read"}))return"";const s=(t?.readableFields.filter(r=>r.isActive).filter(r=>r.type===a.RELATION?r.relation?.type===O.MANY_TO_ONE:r.type===a.MORPH_RELATION?r.settings?.relationType===O.MANY_TO_ONE:!1)).flatMap(r=>S(r).map(o=>({gqlField:o,fieldMetadata:r}))),p=[...t.readableFields.filter(r=>r.isActive).flatMap(r=>r.type!==a.MORPH_RELATION?[{gqlField:r.name,fieldMetadata:r}]:i(r.morphRelations)?r.morphRelations.map(o=>({gqlField:A({fieldName:r.name,relationType:o.type,targetObjectMetadataNameSingular:o.targetObjectMetadata.nameSingular,targetObjectMetadataNamePlural:o.targetObjectMetadata.namePlural}),fieldMetadata:r})):[]),...s].sort((r,o)=>r.gqlField.localeCompare(o.gqlField)).filter(r=>M({gqlField:r.gqlField,fieldMetadata:r.fieldMetadata,recordGqlFields:n}));return!l&&m?u(`{
      __ref
    }`):u(`{
__typename
${p.map(r=>{const o=n?.[r.gqlField],N=j(o)?o:void 0;return E({objectMetadataItems:e,gqlField:r.gqlField,fieldMetadata:r.fieldMetadata,relationRecordGqlFields:N,computeReferences:m,objectPermissionsByObjectMetadataId:d})}).concat(f.map(({fieldMetadataItem:r,recordGqlFields:o,selectionHead:N,connectionGqlFieldNames:y})=>E({objectMetadataItems:e,gqlField:N,fieldMetadata:r,relationRecordGqlFields:o,relationConnectionGqlFieldNames:y,computeReferences:m,objectPermissionsByObjectMetadataId:d}))).filter(r=>r!=="").join(`
`)}
}`)};export{S as a,P as c,R as i,w as l,j as n,F as o,_ as r,C as s,T as t};
