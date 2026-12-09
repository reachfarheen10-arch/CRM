const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/get-function-input-schema-BlRvSifT.js","assets/rolldown-runtime-CfSZB2vO.js","assets/isDefined-FM3yQ4TQ.js","assets/build-r_V6AMlN.js","assets/__vite-browser-external-CeMMn4vR.js","assets/path-BCcafrmq.js"])))=>i.map(i=>d[i]);
import{n,t as s}from"./preload-helper-BbykFyZV.js";import{t as p}from"./build-r_V6AMlN.js";import{t as c}from"./isDefined-FM3yQ4TQ.js";import{G as u}from"./schema-BZZCbC5Y.js";import{t as l}from"./lib-CuATppgP.js";import{t as m}from"./createAtomFamilyState-DjaxFuBa.js";var a=p(),y={type:"object",properties:{}},o=t=>{let e={type:"unknown"};switch(t.type){case"string":e.type="string";break;case"number":case"integer":e.type="number";break;case"boolean":e.type="boolean";break;case"array":e.type="array",t.items&&(e.items=o(t.items));break;case"object":e.type="object",t.properties&&(e.properties=Object.fromEntries(Object.entries(t.properties).map(([r,i])=>[r,o(i)])));break;case"record":e.type="record";break;case"records":e.type="records";break;default:e.type="unknown"}return Array.isArray(t.enum)&&(e.enum=t.enum.filter(r=>typeof r=="string")),t.multiline===!0&&(e.multiline=!0),(0,a.isNonEmptyString)(t.label)&&(e.label=t.label),(0,a.isNonEmptyString)(t.objectUniversalIdentifier)&&(e.objectUniversalIdentifier=t.objectUniversalIdentifier),(0,a.isNonEmptyString)(t.optionsLogicFunctionUniversalIdentifier)&&(e.optionsLogicFunctionUniversalIdentifier=t.optionsLogicFunctionUniversalIdentifier),e},_=t=>[o(t)];n();var v=async t=>{let{getFunctionInputSchema:e}=await s(async()=>{const{getFunctionInputSchema:i}=await import("./get-function-input-schema-BlRvSifT.js");return{getFunctionInputSchema:i}},__vite__mapDeps([0,1,2,3,4,5])),r=e(t)[0];return r?.type==="object"&&c(r.properties)?{type:"object",properties:r.properties}:y},L=l`
  mutation ExecuteOneLogicFunction($input: ExecuteOneLogicFunctionInput!) {
    executeOneLogicFunction(input: $input) {
      data
      logs
      duration
      status
      error
    }
  }
`,b={data:"",logs:"",status:u.IDLE},U=m({key:"logicFunctionTestDataFamilyState",defaultValue:{language:"plaintext",input:{},shouldInitInput:!0,output:b}});export{y as a,_ as i,L as n,v as r,U as t};
