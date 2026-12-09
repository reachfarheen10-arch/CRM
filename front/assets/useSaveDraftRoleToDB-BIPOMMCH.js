import{t as d}from"./isDefined-FM3yQ4TQ.js";import{t as H}from"./isNonEmptyArray-D0NLP5he.js";import{t as X}from"./do-not-translate-DGdWRfxh.js";import{t as T}from"./isDeeplyEqual-CIVAXVtL.js";import{Ba as Z,Er as ee,J as se,La as ae,Ra as te,_a as oe,d as ie,u as re,za as ne}from"./graphql-Bk6CDqrY.js";import{t as ce}from"./useApolloClient-DKsjH9gH.js";import{t as R}from"./lib-CuATppgP.js";import{t as g}from"./useMutation-CH0sFZUM.js";import{t as le}from"./sortByProperty-DGEpi7xv.js";import{t as S}from"./useAtomFamilyStateValue-4s1Fjdya.js";import{t as f}from"./useSetAtomFamilyState-DRvce429.js";import{a as w}from"./getObjectDisabledOperations-DJrkDQxJ.js";import{t as de}from"./getDirtyFields-DSNGki3t.js";import{t as U}from"./settingsPersistedRoleFamilyState-DK2Qq-DU.js";import{a as me}from"./useSettingsRolePermissionFlagConfig-DX6ladLc.js";import{t as b}from"./getOperationName-Ddz1PZ_Z.js";var F=s=>(s??[]).toSorted(le("id")),pe=(s,r)=>{const e=de(s,r);if(!d(r))return e;const i={permissionFlags:T(s.permissionFlags?.map(({flag:c})=>c).sort()??[],r.permissionFlags?.map(({flag:c})=>c).sort()??[]),rowLevelPermissionPredicates:T(F(s.rowLevelPermissionPredicates),F(r.rowLevelPermissionPredicates)),rowLevelPermissionPredicateGroups:T(F(s.rowLevelPermissionPredicateGroups),F(r.rowLevelPermissionPredicateGroups)),rowLevelPermissionRules:T(F(s.rowLevelPermissionRules),F(r.rowLevelPermissionRules))};return Object.fromEntries(Object.entries(e).filter(([c])=>!i[c]))},B=R`
  fragment RowLevelPermissionPredicateFragment on RowLevelPermissionPredicate {
    id
    fieldMetadataId
    relationFieldMetadataId
    objectMetadataId
    operand
    subFieldName
    workspaceMemberFieldMetadataId
    workspaceMemberSubFieldName
    rowLevelPermissionPredicateGroupId
    positionInRowLevelPermissionPredicateGroup
    rowLevelPermissionRuleId
    roleId
    value
  }
`,C=R`
  fragment RowLevelPermissionPredicateGroupFragment on RowLevelPermissionPredicateGroup {
    id
    parentRowLevelPermissionPredicateGroupId
    logicalOperator
    positionInRowLevelPermissionPredicateGroup
    rowLevelPermissionRuleId
    canReadRecords
    canUpdateRecords
    canSoftDeleteRecords
    canDestroyRecords
    roleId
    objectMetadataId
  }
`,ue=R`
  ${B}
  ${C}
  mutation UpsertRowLevelPermissionRules(
    $input: UpsertRowLevelPermissionRulesInput!
  ) {
    upsertRowLevelPermissionRules(input: $input) {
      rules {
        id
        objectMetadataId
        canCreateRecords
        canReadRecords
        canUpdateRecords
        canSoftDeleteRecords
        canDestroyRecords
      }
      predicates {
        ...RowLevelPermissionPredicateFragment
      }
      predicateGroups {
        ...RowLevelPermissionPredicateGroupFragment
      }
    }
  }
`,Re=()=>g(ue),Ae=({rules:s,predicates:r,predicateGroups:e})=>{const i=a=>({id:a.id,fieldMetadataId:a.fieldMetadataId,relationFieldMetadataId:a.relationFieldMetadataId,operand:a.operand,value:a.value,subFieldName:a.subFieldName,workspaceMemberFieldMetadataId:a.workspaceMemberFieldMetadataId,workspaceMemberSubFieldName:a.workspaceMemberSubFieldName,position:a.positionInRowLevelPermissionPredicateGroup}),c=a=>({id:a.id,logicalOperator:a.logicalOperator,position:a.positionInRowLevelPermissionPredicateGroup,predicates:r.filter(({rowLevelPermissionPredicateGroupId:l})=>l===a.id).map(i),predicateGroups:e.filter(({parentRowLevelPermissionPredicateGroupId:l})=>l===a.id).map(c)});return s.filter(a=>r.some(({rowLevelPermissionRuleId:l})=>l===a.id)).map(a=>({id:a.id,canReadRecords:a.canReadRecords,canCreateRecords:a.canCreateRecords,canUpdateRecords:a.canUpdateRecords,canSoftDeleteRecords:a.canSoftDeleteRecords,canDestroyRecords:a.canDestroyRecords,predicates:r.filter(l=>l.rowLevelPermissionRuleId===a.id&&!d(l.rowLevelPermissionPredicateGroupId)).map(i),predicateGroups:e.filter(l=>l.rowLevelPermissionRuleId===a.id&&!d(l.parentRowLevelPermissionPredicateGroupId)).map(c)}))},Pe=R`
  fragment AgentFields on Agent {
    id
    universalIdentifier
    name
    label
    description
    icon
    avatarColor
    avatarShape
    prompt
    modelId
    responseFormat
    roleId
    isSystem
    isActive
    modelConfiguration
    triggers
    applicationId
    createdAt
    updatedAt
  }
`,ge=R`
  fragment ApiKeyForRoleFragment on ApiKeyForRole {
    id
    name
    expiresAt
    revokedAt
  }
`,be=R`
  fragment FieldPermissionFragment on FieldPermission {
    objectMetadataId
    fieldMetadataId
    canReadFieldValue
    canUpdateFieldValue
    id
    roleId
    rowLevelPermissionPredicateGroupId
  }
`,ve=R`
  fragment ObjectPermissionFragment on ObjectPermission {
    objectMetadataId
    canReadObjectRecords
    canUpdateObjectRecords
    canSoftDeleteObjectRecords
    canDestroyObjectRecords
    unreadableFields
    uneditableFields
  }
`,Fe=R`
  fragment RolePermissionFlagFragment on RolePermissionFlag {
    id
    flag
    roleId
  }
`,we=R`
  fragment RoleFragment on Role {
    id
    label
    description
    icon
    canUpdateAllSettings
    canAccessAllTools
    canAccessAllAgentChatChannels
    isEditable
    # TODO(@charlesBochet): temporary Admin record permissions exception, remove once the workspace owns Admin's record permissions
    areRecordPermissionsEditable
    canReadAllObjectRecords
    canUpdateAllObjectRecords
    canSoftDeleteAllObjectRecords
    canDestroyAllObjectRecords
    canBeAssignedToUsers
    canBeAssignedToAgents
    canBeAssignedToApiKeys
    applicationId
    universalIdentifier
  }
`,fe=R`
  fragment PartialWorkspaceMemberQueryFragment on WorkspaceMember {
    id
    name {
      firstName
      lastName
    }
    avatarUrl
    userEmail
    userId
    userWorkspaceId
  }
`,v=R`
  ${fe}
  ${we}
  ${Pe}
  ${ge}
  ${Fe}
  ${ve}
  ${be}
  ${B}
  ${C}
  query GetRoles {
    getPermissionFlags {
      id
      applicationId
      key
      label
      description
      icon
      permissionType
    }
    getRoles {
      ...RoleFragment
      workspaceMembers {
        ...PartialWorkspaceMemberQueryFragment
      }
      agents {
        ...AgentFields
      }
      apiKeys {
        ...ApiKeyForRoleFragment
      }
      permissionFlags {
        ...RolePermissionFlagFragment
      }
      objectPermissions {
        ...ObjectPermissionFragment
      }
      fieldPermissions {
        ...FieldPermissionFragment
      }
      rowLevelPermissionFieldPermissions {
        ...FieldPermissionFragment
      }
      rowLevelPermissionPredicates {
        ...RowLevelPermissionPredicateFragment
      }
      rowLevelPermissionPredicateGroups {
        ...RowLevelPermissionPredicateGroupFragment
      }
      rowLevelPermissionRules {
        id
        objectMetadataId
        canCreateRecords
        canReadRecords
        canUpdateRecords
        canSoftDeleteRecords
        canDestroyRecords
      }
    }
  }
`,ye=s=>{const r=S(w,s),e=f(w,s),[i]=g(re);return{addAgentToRoleAndUpdateState:async({agentId:m})=>{const{data:n}=await i({variables:{agentId:m,roleId:s},awaitRefetchQueries:!0,refetchQueries:["GetRoles"]});return n?.assignRoleToAgent},updateAgentRoleDraftState:({agent:m})=>{e({...r,agents:[...r.agents,m]})},addAgentsToRole:async({roleId:m,agentIds:n})=>{await Promise.all(n.map(u=>i({variables:{roleId:m,agentId:u}})))}}},Ie=s=>{const r=S(w,s),e=f(w,s),[i]=g(ie);return{addApiKeyToRoleAndUpdateState:async({apiKeyId:m})=>{const{data:n}=await i({variables:{apiKeyId:m,roleId:s},awaitRefetchQueries:!0,refetchQueries:["GetRoles"]});return n?.assignRoleToApiKey},updateApiKeyRoleDraftState:({apiKey:m})=>{e({...r,apiKeys:[...r.apiKeys,m]})},addApiKeysToRole:async({roleId:m,apiKeyIds:n})=>{await Promise.all(n.map(u=>i({variables:{roleId:m,apiKeyId:u}})))}}},Me=s=>{const r=f(U,s),e=S(w,s),i=f(w,s),[c]=g(ae);return{addWorkspaceMemberToRoleAndUpdateState:async({workspaceMemberId:n})=>{const{data:u}=await c({variables:{workspaceMemberId:n,roleId:s}});if(u?.updateWorkspaceMemberRole!==void 0){const A=u.updateWorkspaceMemberRole,L=[...e.workspaceMembers,{id:A.id,name:A.name,colorScheme:A.colorScheme,userEmail:A.userEmail,userId:A.userId}],y={...e,workspaceMembers:L};r(y),i(y)}return u?.updateWorkspaceMemberRole},updateWorkspaceMemberRoleDraftState:({workspaceMember:n})=>{i({...e,workspaceMembers:[...e.workspaceMembers,{id:n.id,name:n.name,userEmail:n.userEmail,userId:n.userId,avatarUrl:n.avatarUrl}]})},addWorkspaceMembersToRole:async({roleId:n,workspaceMemberIds:u})=>{await Promise.all(u.map(A=>c({variables:{roleId:n,workspaceMemberId:A}})))}}},Oe=({fieldPermissions:s,predicateGroups:r})=>{const e=new Set(r.map(({id:i})=>i));return s.filter(({rowLevelPermissionPredicateGroupId:i})=>d(i)&&e.has(i))},K=({dirtyFieldPermissions:s,persistedFieldPermissions:r})=>s.filter(e=>{const i=r.find(({fieldMetadataId:c,rowLevelPermissionPredicateGroupId:a})=>c===e.fieldMetadataId&&(a??null)===(e.rowLevelPermissionPredicateGroupId??null));return d(i)?e.canReadFieldValue!==i.canReadFieldValue||e.canUpdateFieldValue!==i.canUpdateFieldValue:me(e)}),Te=["label","description","icon","canUpdateAllSettings","canAccessAllTools","canAccessAllAgentChatChannels","canReadAllObjectRecords","canUpdateAllObjectRecords","canSoftDeleteAllObjectRecords","canDestroyAllObjectRecords","canBeAssignedToUsers","canBeAssignedToAgents","canBeAssignedToApiKeys"],$e=({roleId:s,isCreateMode:r,draftRole:e,onSuccess:i})=>{const[c]=g(se),[a]=g(oe),[l]=g(Z),[m]=g(ne),[n]=g(te),[u]=Re(),{addWorkspaceMembersToRole:A}=Me(s),{addAgentsToRole:L}=ye(s),{addApiKeysToRole:y}=Ie(s),I=S(U,s),N=ce(),W=f(U,s),Q=async()=>{const{data:t}=await N.query({query:ee,fetchPolicy:"network-only"}),o=t?.getRoles.find(P=>P.id===s);if(!d(o))throw new Error(X("Saved role not found"));return W(o),o},p=pe(e,I),j=K({dirtyFieldPermissions:p.fieldPermissions??[],persistedFieldPermissions:I?.fieldPermissions??[]}),E=Oe({fieldPermissions:K({dirtyFieldPermissions:p.rowLevelPermissionFieldPermissions??[],persistedFieldPermissions:I?.rowLevelPermissionFieldPermissions??[]}),predicateGroups:e.rowLevelPermissionPredicateGroups??[]}),M=async({targetRoleId:t,fieldPermissions:o})=>{H(o)&&await n({variables:{upsertFieldPermissionsInput:{roleId:t,fieldPermissions:o.map(P=>({objectMetadataId:P.objectMetadataId,fieldMetadataId:P.fieldMetadataId,rowLevelPermissionPredicateGroupId:P.rowLevelPermissionPredicateGroupId,canReadFieldValue:P.canReadFieldValue,canUpdateFieldValue:P.canUpdateFieldValue}))}},refetchQueries:[b(v)??""]})},V=async()=>{const{data:t}=await c({variables:{createRoleInput:{id:s,label:e.label,description:e.description,icon:e.icon,canUpdateAllSettings:e.canUpdateAllSettings,canAccessAllTools:e.canAccessAllTools,canAccessAllAgentChatChannels:e.canAccessAllAgentChatChannels,canReadAllObjectRecords:e.canReadAllObjectRecords,canUpdateAllObjectRecords:e.canUpdateAllObjectRecords,canSoftDeleteAllObjectRecords:e.canSoftDeleteAllObjectRecords,canDestroyAllObjectRecords:e.canDestroyAllObjectRecords,canBeAssignedToUsers:e.canBeAssignedToUsers,canBeAssignedToAgents:e.canBeAssignedToAgents,canBeAssignedToApiKeys:e.canBeAssignedToApiKeys}},refetchQueries:[b(v)??""]});if(!t)return;const o=t.createOneRole.id;return await q(o),await x(o),o},G=d(p.objectPermissions),h=d(p.rowLevelPermissionRules)||d(p.rowLevelPermissionPredicates)||d(p.rowLevelPermissionPredicateGroups),_=async t=>{await m({variables:{upsertObjectPermissionsInput:{roleId:t,objectPermissions:(e.objectPermissions??[]).map(o=>({objectMetadataId:o.objectMetadataId,canReadObjectRecords:o.canReadObjectRecords,canUpdateObjectRecords:o.canUpdateObjectRecords,canSoftDeleteObjectRecords:o.canSoftDeleteObjectRecords,canDestroyObjectRecords:o.canDestroyObjectRecords}))}},refetchQueries:[b(v)??""]})},$=async()=>(d(p.permissionFlags)&&await l({variables:{upsertPermissionFlagsInput:{roleId:s,permissionFlagKeys:e.permissionFlags?.map(t=>t.flag)??[]}},refetchQueries:[b(v)??""]}),Te.some(t=>t in p)&&await a({variables:{updateRoleInput:{id:s,update:{label:e.label,description:e.description,icon:e.icon,canUpdateAllSettings:e.canUpdateAllSettings,canAccessAllTools:e.canAccessAllTools,canAccessAllAgentChatChannels:e.canAccessAllAgentChatChannels,canReadAllObjectRecords:e.canReadAllObjectRecords,canUpdateAllObjectRecords:e.canUpdateAllObjectRecords,canSoftDeleteAllObjectRecords:e.canSoftDeleteAllObjectRecords,canDestroyAllObjectRecords:e.canDestroyAllObjectRecords,canBeAssignedToUsers:e.canBeAssignedToUsers,canBeAssignedToAgents:e.canBeAssignedToAgents,canBeAssignedToApiKeys:e.canBeAssignedToApiKeys}}},refetchQueries:[b(v)??""]}),G&&await _(s),await M({targetRoleId:s,fieldPermissions:j}),h&&await k(s),await M({targetRoleId:s,fieldPermissions:E}),s),k=async t=>{const o=e.rowLevelPermissionRules??[],P=e.rowLevelPermissionPredicates??[],Y=e.rowLevelPermissionPredicateGroups??[],J=new Set([...o,...I?.rowLevelPermissionRules??[]].map(({objectMetadataId:O})=>O));for(const O of J){const D=z=>z.objectMetadataId===O;await u({variables:{input:{roleId:t,objectMetadataId:O,rules:Ae({rules:o.filter(D),predicates:P.filter(D),predicateGroups:Y.filter(D)})}},refetchQueries:[b(v)??""],awaitRefetchQueries:!0})}},q=async t=>{d(p.permissionFlags)&&await l({variables:{upsertPermissionFlagsInput:{roleId:t,permissionFlagKeys:e.permissionFlags?.map(o=>o.flag)??[]}},refetchQueries:[b(v)??""]}),G&&await _(t),await M({targetRoleId:t,fieldPermissions:j}),h&&await k(t),await M({targetRoleId:t,fieldPermissions:E})},x=async t=>{d(p.workspaceMembers)&&e.canBeAssignedToUsers&&await A({roleId:t,workspaceMemberIds:e.workspaceMembers.map(o=>o.id)}),d(p.agents)&&e.canBeAssignedToAgents&&await L({roleId:t,agentIds:e.agents.map(o=>o.id)}),d(p.apiKeys)&&e.canBeAssignedToApiKeys&&await y({roleId:t,apiKeyIds:e.apiKeys.map(o=>o.id)})};return{saveDraftRoleToDB:async()=>{const t=r?await V():await $();if(d(t))return d(i)&&await i(t),Q()}}};export{pe as a,ye as i,Me as n,Ie as r,$e as t};
