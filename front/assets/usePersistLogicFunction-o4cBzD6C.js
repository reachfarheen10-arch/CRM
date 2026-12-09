import{o as m}from"./rolldown-runtime-CfSZB2vO.js";import{t as L}from"./react-DlfctsU9.js";import{n as r,t as O}from"./useMetadataErrorHandler-Bejbw7pP.js";import{o as f}from"./feedback-BbFLvKry-D-Zi1gFz.js";import{t as a}from"./CombinedGraphQLErrors-UqINZdyX.js";import{t as c}from"./dist-DWL0ern5.js";import{t as n}from"./lib-CuATppgP.js";import{t as u}from"./useMutation-CH0sFZUM.js";import{t as l}from"./getOperationName-Ddz1PZ_Z.js";var s=m(L(),1),p=n`
  fragment LogicFunctionFields on LogicFunction {
    id
    name
    description
    runtime
    timeoutSeconds
    executionMode
    sourceHandlerPath
    handlerName
    cronTriggerSettings
    databaseEventTriggerSettings
    httpRouteTriggerSettings
    toolTriggerSettings
    workflowActionTriggerSettings
    applicationId
    universalIdentifier
    createdAt
    updatedAt
  }
`,T=n`
  query GetLogicFunctionSourceCode($input: LogicFunctionIdInput!) {
    getLogicFunctionSourceCode(input: $input)
  }
`,_=n`
  ${p}
  mutation CreateOneLogicFunction($input: CreateLogicFunctionFromSourceInput!) {
    createOneLogicFunction(input: $input) {
      ...LogicFunctionFields
    }
  }
`,C=n`
  ${p}
  mutation DeleteOneLogicFunction($input: LogicFunctionIdInput!) {
    deleteOneLogicFunction(input: $input) {
      ...LogicFunctionFields
    }
  }
`,E=n`
  mutation UpdateOneLogicFunction($input: UpdateLogicFunctionFromSourceInput!) {
    updateOneLogicFunction(input: $input)
  }
`,N=n`
  ${p}
  query FindManyLogicFunctions {
    findManyLogicFunctions {
      ...LogicFunctionFields
    }
  }
`,A=()=>{const{handleMetadataError:e}=O(),{enqueueToast:i}=f(),[g]=u(_),[d]=u(C),[F]=u(E);return{createLogicFunction:(0,s.useCallback)(async o=>{try{return{status:"successful",response:await g({variables:o,awaitRefetchQueries:!0,refetchQueries:[l(N)??""]})}}catch(t){return a.is(t)?e(t,{primaryMetadataName:"logicFunction",operationType:r.CREATE}):i({status:"error",children:c._({id:"XyOToQ"})}),{status:"failed",error:t}}},[g,e,i]),updateLogicFunction:(0,s.useCallback)(async o=>{try{return{status:"successful",response:await F({variables:o})}}catch(t){return a.is(t)?e(t,{primaryMetadataName:"logicFunction",operationType:r.UPDATE}):i({status:"error",children:c._({id:"XyOToQ"})}),{status:"failed",error:t}}},[F,e,i]),deleteLogicFunction:(0,s.useCallback)(async o=>{try{return{status:"successful",response:await d({variables:o,awaitRefetchQueries:!0,refetchQueries:[l(T)??""]})}}catch(t){return a.is(t)?e(t,{primaryMetadataName:"logicFunction",operationType:r.DELETE}):i({status:"error",children:c._({id:"XyOToQ"})}),{status:"failed",error:t}}},[d,e,i])}};export{T as n,p as r,A as t};
