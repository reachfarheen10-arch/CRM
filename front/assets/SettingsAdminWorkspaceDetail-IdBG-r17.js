import{kd as D,g4 as ue,nG as pe,h0 as N,gd as e,jB as se,gm as k,gn as b,cf as me,en as Q,fW as i,nH as Y,nI as o,ef as ne,$ as ge,q as Ie,eT as he,eS as z,ev as K,jD as J,nJ as w,F as re,fb as Ae,hV as B,de as Se,jY as F,gc as xe,fR as ie,gU as _e,hj as je,hk as fe,fP as L,fQ as ke,np as be,nK as Te,g0 as ye,g1 as Ce,nL as Ee,nM as Pe,av as ve,cW as Ue,bA as we,gl as r,he as Fe,gh as Le,gi as Re,hm as Ne,gQ as M,gR as _,jC as A,gS as g,gP as R,gE as De,gT as Be,gL as $e,db as We,gj as O,gk as G,lr as Ke,gK as Me}from"./index-gPsczmTJ.js";import{A as Oe}from"./AiAdminPath-BSySZ5fr.js";import{u as le}from"./useApolloAdminClient-C3FeiYRo.js";import{S as X}from"./SettingsTableCard-BDqGmPf1.js";import{P as Ge}from"./PlansTags-B7ZFg5Hu.js";import{u as qe,S as He}from"./useHandleImpersonate-DeQ0qszl.js";import{S as Z}from"./TableBody-g_TIcQPS.js";import"./getUpgradeHealthStatusBadge-DSv2B3jj.js";const Ve=D`
  query WorkspaceBillingAdminPanel($workspaceId: UUID!) {
    workspaceBillingAdminPanel(workspaceId: $workspaceId) {
      stripeCustomerId
      creditBalance
      subscription {
        stripeSubscriptionId
        status
        interval
        currency
        planKey
        currentPeriodStart
        currentPeriodEnd
        trialStart
        trialEnd
        cancelAt
        canceledAt
        cancelAtPeriodEnd
        items {
          productName
          productKey
          stripePriceId
          quantity
          unitAmount
          includedCredits
        }
      }
    }
  }
`,Qe="https://dashboard.stripe.com",Ye="BASE_PRODUCT",ze="RESOURCE_CREDIT",q="—",H=B("div")({name:"StyledContainer",class:"s1hgnhrg",propsAsIs:!1}),Je=B("a")({name:"StyledExternalLink",class:"s19t4op2",propsAsIs:!1}),Xe=B("span")({name:"StyledMono",class:"spfurqs",propsAsIs:!1}),Ze=B("div")({name:"StyledItemValue",class:"spsfm74",propsAsIs:!1}),ea={[o.Active]:"green",[o.Trialing]:"blue",[o.PastDue]:"orange",[o.Canceled]:"red",[o.Unpaid]:"red",[o.Paused]:"gray",[o.Incomplete]:"gray",[o.IncompleteExpired]:"gray"},aa={[o.Active]:"Active",[o.Trialing]:"Trialing",[o.PastDue]:"Past Due",[o.Canceled]:"Canceled",[o.Unpaid]:"Unpaid",[o.Paused]:"Paused",[o.Incomplete]:"Incomplete",[o.IncompleteExpired]:"Incomplete Expired"},ta=(t,a)=>{const j=a.toUpperCase();try{return new Intl.NumberFormat("en-US",{style:"currency",currency:j}).format(t/100)}catch{return`${(t/100).toFixed(2)} ${j}`}},sa=t=>t===F.PRO?F.PRO:t===F.ENTERPRISE?F.ENTERPRISE:null,ee=({path:t,id:a})=>e.jsxs(Je,{href:`${Qe}/${t}/${a}`,target:"_blank",rel:"noopener noreferrer",children:[e.jsx(Xe,{children:a}),e.jsx(Se,{size:12})]}),na=({workspaceId:t})=>{const{i18n:a,_:j}=ue(),{formatNumber:p}=pe(),f=le(),{data:y,loading:I}=N(Ve,{client:f,variables:{workspaceId:t},skip:!t});if(I)return e.jsx(H,{children:e.jsx(se,{rowCount:6})});const C=y?.workspaceBillingAdminPanel??null;if(!C)return e.jsx(H,{children:e.jsx(k,{children:e.jsx(b,{title:a._({id:"R+w/Va"}),description:a._({id:"8whThc"})})})});const{stripeCustomerId:E,creditBalance:T,subscription:n}=C,$=[{Icon:me,label:a._({id:"zHJ27S"}),value:i(E)?e.jsx(ee,{path:"customers",id:E}):q},{Icon:Q,label:a._({id:"3hkXRB"}),value:i(T)?`${p(T,{abbreviate:!0,decimals:2})} ${a._({id:"UQ4Hjl"})}`:q}],P=n?.interval===Y.Month?a._({id:"+8Nek/"}):n?.interval===Y.Year?a._({id:"zkWmBh"}):null,v=(l,m)=>`${w(l)} → ${w(m)}`,U=i(n?.planKey)?sa(n.planKey):null,d=n?.status===o.Trialing,h=l=>{const m=[];return i(l.quantity)&&m.push(`${p(l.quantity)} ${a._({id:"MpFIca"})}`),i(l.includedCredits)&&m.push(`${p(l.includedCredits,{abbreviate:!0,decimals:2})} ${a._({id:"5oMPMN"})}`),i(l.unitAmount)&&i(n)&&m.push(ta(l.unitAmount,n.currency)),m.length>0?m.join(" · "):q},W=n?[{Icon:ne,label:a._({id:"Yiplcx"}),value:e.jsx(ee,{path:"subscriptions",id:n.stripeSubscriptionId})},{Icon:ge,label:a._({id:"uAQUqI"}),value:e.jsx(J,{color:ea[n.status],text:aa[n.status]})},...i(U)?[{Icon:Ie,label:a._({id:"GdgCoi"}),value:e.jsx(Ge,{plan:U,isTrialPeriod:d})}]:[],...i(P)?[{Icon:he,label:a._({id:"nJGwRf"}),value:P}]:[],{Icon:z,label:a._({id:"nSK0mT"}),value:v(n.currentPeriodStart,n.currentPeriodEnd)},...i(n.trialStart)&&i(n.trialEnd)?[{Icon:z,label:a._({id:"67waeA"}),value:v(n.trialStart,n.trialEnd)}]:[],...n.cancelAtPeriodEnd?[{Icon:K,label:a._({id:"2CAby/"}),value:a._({id:"l75CjT"})}]:[],...i(n.cancelAt)?[{Icon:K,label:a._({id:"zbbpgB"}),value:w(n.cancelAt)}]:[],...i(n.canceledAt)?[{Icon:K,label:a._({id:"dC0BTo"}),value:w(n.canceledAt)}]:[],...n.items.map(l=>({Icon:l.productKey===Ye?re:l.productKey===ze?Q:Ae,label:l.productName||a._({id:"a3Hy65"}),value:e.jsxs(Ze,{children:[e.jsx("span",{children:h(l)}),i(l.productKey)&&e.jsx(J,{color:"gray",text:l.productKey})]})}))]:[];return e.jsxs(H,{children:[e.jsxs(k,{children:[e.jsx(b,{title:a._({id:"876pfE"}),description:a._({id:"Zk8585"})}),e.jsx(X,{rounded:!0,items:$,gridAutoColumns:"3fr 8fr"})]}),e.jsxs(k,{children:[e.jsx(b,{title:a._({id:"WVzGc2"}),description:n?a._({id:"C6vAhD"}):a._({id:"glQp+P"})}),n&&e.jsx(X,{rounded:!0,items:W,gridAutoColumns:"3fr 8fr"})]})]})},ra=D`
  query GetAdminWorkspaceChatThreads($workspaceId: UUID!) {
    getAdminWorkspaceChatThreads(workspaceId: $workspaceId) {
      id
      title
      totalInputTokens
      totalOutputTokens
      conversationSize
      createdAt
      updatedAt
    }
  }
`,ia=D`
  fragment UserInfoFragment on UserInfo {
    id
    email
    firstName
    lastName
    createdAt
  }
`,ae=D`
  ${ia}
  query WorkspaceLookupAdminPanel($workspaceId: UUID!) {
    workspaceLookupAdminPanel(workspaceId: $workspaceId) {
      user {
        ...UserInfoFragment
      }
      workspaces {
        id
        name
        allowImpersonation
        logo
        totalUsers
        activationStatus
        createdAt
        workspaceUrls {
          customUrl
          subdomainUrl
        }
        users {
          id
          email
          firstName
          lastName
          avatarUrl
        }
        featureFlags {
          key
          value
        }
      }
    }
  }
`,la=()=>{const[t,a]=xe(ie);return{updateFeatureFlagState:(p,f,y)=>{i(t)&&t.id===p&&a({...t,featureFlags:t.featureFlags?.map(I=>I.key===f?{...I,value:y}:I)})}}},te="settings-admin-workspace-detail-tabs",c={INFO:"info",BILLING:"billing",MEMBERS:"members",FEATURE_FLAGS:"feature-flags",CHATS:"chats"},ha=()=>{const{workspaceId:t}=_e(),a=le(),j=je(fe,te),p=L(ke),f=L(ie),I=L(be)?.isBillingEnabled??!1,C=L(Te),{enqueueErrorSnackBar:E}=ye(),{updateFeatureFlagState:T}=la(),{handleImpersonate:n,impersonatingUserId:$}=qe(),[P]=Ce(Ee,{client:a,refetchQueries:[{query:ae,variables:{workspaceId:t}}]}),{data:v,loading:U}=N(ae,{client:a,variables:{workspaceId:t},skip:!t}),d=v?.workspaceLookupAdminPanel?.workspaces?.[0],h=j||c.INFO,{data:W,loading:l}=N(ra,{client:a,variables:{workspaceId:t},skip:!t||!d?.allowImpersonation||h!==c.CHATS}),{data:m}=N(Pe,{client:a,variables:{workspaceIds:t?[t]:[]},skip:!t,fetchPolicy:"network-only"}),V=W?.getAdminWorkspaceChatThreads??[],oe=async(s,u)=>{if(!t)return;const S=d?.featureFlags?.find(x=>x.key===s)?.value;T(t,s,u),await P({variables:{workspaceId:t,featureFlag:s,value:u},onError:x=>{i(S)&&T(t,s,S),E({message:`Failed to update feature flag. ${x.message}`})}})},de=[{id:c.INFO,title:r._({id:"CE+M2e"}),Icon:ve},...I?[{id:c.BILLING,title:r._({id:"R+w/Va"}),Icon:ne}]:[],...p?.canImpersonate?[{id:c.MEMBERS,title:r._({id:"wlQNTg"}),Icon:re}]:[],...C?[{id:c.FEATURE_FLAGS,title:r._({id:"+ZqAYI"}),Icon:Ue}]:[],...d?.allowImpersonation?[{id:c.CHATS,title:r._({id:"8Q+lLG"}),Icon:we}]:[]],ce=d?.name||t||"";return U?e.jsx(Fe,{}):e.jsx(Le,{links:[{children:r._({id:"/IX/7x"}),href:O(G.AdminPanel)},{children:r._({id:"05jO4l"}),href:Oe},{children:ce}],children:e.jsxs(Re,{children:[e.jsx(Ne,{tabs:de,behaveAsLinks:!1,componentInstanceId:te}),h===c.INFO&&d&&e.jsx(He,{activeWorkspace:d,workspaceUpgradeStatus:m?.getUpgradeStatus?.find(s=>s?.workspaceId===t)}),h===c.BILLING&&I&&t&&e.jsx(na,{workspaceId:t}),h===c.MEMBERS&&d&&e.jsxs(k,{children:[e.jsx(b,{title:r._({id:"wlQNTg"}),description:r._({id:"wtxjAY"})}),e.jsx(M,{children:e.jsxs(Z,{children:[e.jsxs(_,{gridTemplateColumns:"1fr 2fr 100px",children:[e.jsx(A,{children:r._({id:"6YtxFj"})}),e.jsx(A,{children:r._({id:"O3oNi5"})}),e.jsx(A,{align:"right",children:r._({id:"7L01XJ"})})]}),d.users?.map(s=>{const u=s.id;return i(u)?e.jsxs(_,{gridTemplateColumns:"1fr 2fr 100px",to:O(G.AdminPanelUserDetail,{userId:u}),children:[e.jsxs(g,{color:R.font.color.primary,gap:R.spacing[2],overflow:"hidden",children:[e.jsx(De,{avatarUrl:s.avatarUrl,placeholder:`${s.firstName||""} ${s.lastName||""}`.trim()||s.email,placeholderColorSeed:s.id,size:"md",type:"rounded"}),e.jsx(Be,{text:`${s.firstName||""} ${s.lastName||""}`.trim()||"—"})]}),e.jsx(g,{children:s.email}),e.jsx(g,{align:"right",children:d.allowImpersonation&&i(p?.id)&&u!==p.id&&e.jsx($e,{Icon:We,variant:"secondary",size:"small",title:r._({id:"tSVr6t"}),onClick:S=>{S.preventDefault(),S.stopPropagation(),n(u,t)},disabled:$===u})})]},u):null})]})})]}),h===c.FEATURE_FLAGS&&d&&e.jsxs(k,{children:[e.jsx(b,{title:r._({id:"+ZqAYI"}),description:r._({id:"Dt05oz"})}),e.jsx(M,{children:e.jsxs(Z,{children:[e.jsxs(_,{gridAutoColumns:"1fr 100px",mobileGridAutoColumns:"1fr 80px",children:[e.jsx(A,{children:r._({id:"YXjpZx"})}),e.jsx(A,{align:"right",children:r._({id:"uAQUqI"})})]}),d.featureFlags?.map(s=>{const S=(f?.id===t?f?.featureFlags?.find(x=>x.key===s.key)?.value:void 0)??s.value;return e.jsxs(_,{gridAutoColumns:"1fr 100px",mobileGridAutoColumns:"1fr 80px",children:[e.jsx(g,{children:s.key}),e.jsx(g,{align:"right",children:i(s.key)&&e.jsx(Ke,{value:S,onChange:x=>oe(s.key,x)})})]},s.key)})]})})]}),h===c.CHATS&&e.jsxs(k,{children:[e.jsx(b,{title:r._({id:"jTS+KY"}),description:r._({id:"qiD/6r"})}),l?e.jsx(se,{}):V.length===0?e.jsx(Me,{rounded:!0,children:e.jsx(_,{gridTemplateColumns:"1fr",children:e.jsx(g,{color:R.font.color.tertiary,align:"center",children:r._({id:"NjIy4U"})})})}):e.jsxs(M,{children:[e.jsxs(_,{gridTemplateColumns:"1fr 120px 120px",children:[e.jsx(A,{children:r._({id:"MHrjPM"})}),e.jsx(A,{align:"right",children:r._({id:"t7TeQU"})}),e.jsx(A,{align:"right",children:r._({id:"+b7T3G"})})]}),V.map(s=>e.jsxs(_,{gridTemplateColumns:"1fr 120px 120px",to:O(G.AdminPanelWorkspaceChatThread,{workspaceId:t??"",threadId:s.id}),children:[e.jsx(g,{color:R.font.color.primary,children:s.title||r._({id:"wja8aL"})}),e.jsx(g,{align:"right",children:s.conversationSize}),e.jsx(g,{align:"right",children:new Date(s.updatedAt).toLocaleDateString()})]},s.id))]})]})]})})};export{ha as SettingsAdminWorkspaceDetail};
