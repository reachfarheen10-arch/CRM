import{kd as g,gd as t,mE as a,hV as C,g1 as A,gn as d,gl as n,gK as b,x}from"./index-CeWG3IpC.js";import{a as j,S as l}from"./SettingsAccountsVisibilityIcon-cCu1TeU3.js";import{S}from"./SettingsOptionCardContentToggle-CYYXvoWq.js";import{S as c}from"./index-_Jxw3boj.js";const v=g`
  mutation UpdateCalendarChannel($input: UpdateCalendarChannelInput!) {
    updateCalendarChannel(input: $input) {
      id
      visibility
      isContactAutoCreationEnabled
      contactAutoCreationPolicy
    }
  }
`,r=C("div")({name:"StyledCardMediaContainer",class:"s13a7ob6",propsAsIs:!1}),y=[{title:{id:"wqF3jl"},description:{id:"MHLapp"},value:a.SHARE_EVERYTHING,cardMedia:t.jsx(r,{children:t.jsx(l,{subject:"active",body:"active"})})},{title:{id:"6GBt0m"},description:{id:"zii2Qj"},value:a.METADATA,cardMedia:t.jsx(r,{children:t.jsx(l,{subject:"active",body:"inactive"})})}],h=({onChange:i,value:s=a.SHARE_EVERYTHING})=>t.jsx(j,{name:"event-visibility",options:y,value:s,onChange:i}),m=C("div")({name:"StyledDetailsContainer",class:"sxvfjl",propsAsIs:!1}),R=({calendarChannel:i})=>{const[s]=A(v),o=e=>{s({variables:{input:{id:i.id,update:e}}})},p=e=>{o({visibility:e})},u=e=>{o({isContactAutoCreationEnabled:e})};return t.jsxs(m,{children:[t.jsxs(c,{children:[t.jsx(d,{title:n._({id:"poC90w"}),description:n._({id:"bQkkFU"})}),t.jsx(h,{value:i.visibility,onChange:p})]}),t.jsxs(c,{children:[t.jsx(d,{title:n._({id:"Y2y0mC"}),description:n._({id:"YRT7ZW"})}),t.jsx(b,{rounded:!0,children:t.jsx(S,{Icon:x,title:n._({id:"2zJkmL"}),description:n._({id:"lgw3U4"}),checked:i.isContactAutoCreationEnabled,onChange:()=>{u(!i.isContactAutoCreationEnabled)}})})]})]})};export{R as S};
