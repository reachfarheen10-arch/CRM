import{t as e}from"./lib-CuATppgP.js";var a=e`
  fragment ObjectMetadataFields on Object {
    id
    universalIdentifier
    nameSingular
    namePlural
    labelSingular
    labelPlural
    color
    description
    icon
    isRemote
    isActive
    isSystem
    isAuditLogged
    isUIEditable
    isUICreatable
    createdAt
    updatedAt
    labelIdentifierFieldMetadataId
    imageIdentifierFieldMetadataId
    applicationId
    shortcut
    isLabelSyncedWithName
    isSearchable
    openRecordIn
    duplicateCriteria
    disabledObjectPermissionActions
    searchFieldMetadataList {
      id
      fieldMetadataId
      tsVectorFieldMetadataId
      position
      createdAt
      updatedAt
    }
    indexMetadataList {
      id
      createdAt
      updatedAt
      name
      indexWhereClause
      indexType
      isUnique
      applicationId
      isSystemSideEffect
      indexFieldMetadataList {
        id
        fieldMetadataId
        subFieldName
        createdAt
        updatedAt
        order
      }
    }
    fieldsList {
      id
      universalIdentifier
      type
      name
      label
      description
      icon
      isActive
      isSystem
      isUIEditable
      isSystemSideEffect
      isNullable
      isUnique
      isSearchable
      createdAt
      updatedAt
      defaultValue
      options
      settings
      formula
      isLabelSyncedWithName
      morphId
      applicationId
      relation {
        type
        sourceObjectMetadata {
          id
          nameSingular
          namePlural
        }
        targetObjectMetadata {
          id
          nameSingular
          namePlural
        }
        sourceFieldMetadata {
          id
          name
        }
        targetFieldMetadata {
          id
          name
        }
      }
      morphRelations {
        type
        sourceObjectMetadata {
          id
          nameSingular
          namePlural
        }
        targetObjectMetadata {
          id
          nameSingular
          namePlural
        }
        sourceFieldMetadata {
          id
          name
        }
        targetFieldMetadata {
          id
          name
        }
      }
    }
  }
`,i=e`
  ${a}
  query ObjectMetadataItems {
    objects(paging: { first: 1000 }) {
      edges {
        node {
          ...ObjectMetadataFields
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`,d=e`
  query ObjectRecordCounts {
    objectRecordCounts {
      objectNamePlural
      totalCount
    }
  }
`,l=e`
  query MostlyEmptyFieldMetadataIds($objectMetadataId: UUID!) {
    mostlyEmptyFieldMetadataIds(objectMetadataId: $objectMetadataId)
  }
`;export{l as n,d as r,i as t};
