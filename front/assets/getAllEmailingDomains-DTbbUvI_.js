import{t}from"./lib-CuATppgP.js";var a=t`
  query GetEmailingDomains {
    getEmailingDomains {
      id
      domain
      status
      unsubscribeHostnameStatus
      verifiedAt
      verificationRecords {
        type
        key
        value
        priority
        status
      }
      createdAt
      updatedAt
    }
  }
`;export{a as t};
