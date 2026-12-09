import{t as n}from"./jsx-runtime-BReZaPw_.js";import{t as a}from"./dist-a3bb9WNX.js";import{r as d}from"./feedback-BbFLvKry-D-Zi1gFz.js";import{r as p}from"./dist-mxzO8mrt.js";import{n as l}from"./lib-CuATppgP.js";var e=n(),o=a("div")({name:"StyledDocument",class:"s6fh7ms",propsAsIs:!1}),c=a("h1")({name:"StyledTitle",class:"s1y1fhs",propsAsIs:!1}),m=a("div")({name:"StyledLastUpdated",class:"s1varq34",propsAsIs:!1}),u=a("h2")({name:"StyledHeading",class:"s9lqrqx",propsAsIs:!1}),y=a("p")({name:"StyledParagraph",class:"s7n1jt2",propsAsIs:!1}),v=a("div")({name:"StyledSignatureField",class:"sc11bfg",propsAsIs:!1}),g=a("div")({name:"StyledSignatureLabel",class:"scectfi",propsAsIs:!1}),S=a("div")({name:"StyledSignatureValue",class:"s1wqux1q",propsAsIs:!1}),E=({document:s})=>{const{i18n:i,_:f}=p();return(0,e.jsxs)(o,{tabIndex:0,role:"region","aria-label":s.title,children:[(0,e.jsx)(c,{children:s.title}),(0,e.jsx)(m,{children:i._({id:"oIDTlg",values:{0:s.lastUpdatedLabel}})}),s.blocks.map((t,r)=>t.kind==="heading"?(0,e.jsx)(u,{children:t.text},r):t.kind==="signatureField"?(0,e.jsxs)(v,{children:[(0,e.jsx)(g,{children:t.label}),(0,e.jsx)(S,{children:t.value})]},r):(0,e.jsx)(y,{children:t.text},r))]})},I=({text:s})=>(0,e.jsx)(d,{layout:"compact",status:"warning",fullWidth:!0,children:s}),D=l`
  query GetDpaAgreements {
    dpaAgreements {
      id
      type
      templateVersion
      region
      processorEntity
      customerLegalEntityName
      signatoryName
      signatoryTitle
      acceptedByEmail
      acceptedAt
      createdAt
      downloadUrl
    }
  }
`,q=l`
  query GetDpaPreview {
    dpaPreview {
      title
      lastUpdatedLabel
      templateVersion
      region
      processorEntity
      sccSectionActive
      notice
      blocks {
        kind
        text
        label
        value
      }
    }
  }
`;export{E as i,D as n,I as r,q as t};
