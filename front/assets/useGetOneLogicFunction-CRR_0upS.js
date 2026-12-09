import{t as u}from"./useQuery-CZtEdkul.js";import{t as c}from"./lib-CuATppgP.js";import{r}from"./usePersistLogicFunction-o4cBzD6C.js";var e=c`
  ${r}
  query FindOneLogicFunction($input: LogicFunctionIdInput!) {
    findOneLogicFunction(input: $input) {
      ...LogicFunctionFields
      canRunOnDemand
    }
  }
`,g=({id:n,skip:i})=>{const{data:o,loading:t}=u(e,{variables:{input:{id:n}},skip:i});return{logicFunction:o?.findOneLogicFunction||null,loading:t}};export{g as t};
