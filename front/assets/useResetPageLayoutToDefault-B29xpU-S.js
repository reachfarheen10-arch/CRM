import{o as u}from"./rolldown-runtime-CfSZB2vO.js";import{t as s}from"./react-DlfctsU9.js";import{u as l}from"./routedFlowStateScopeRegistry-BwFV9hyW.js";import{t as g}from"./isDefined-FM3yQ4TQ.js";import{n as y,t as p}from"./useMetadataErrorHandler-Bejbw7pP.js";import{o as f}from"./feedback-BbFLvKry-D-Zi1gFz.js";import{t as m}from"./CombinedGraphQLErrors-UqINZdyX.js";import{t as c}from"./dist-DWL0ern5.js";import{t as a}from"./lib-CuATppgP.js";import{t as T}from"./useMutation-CH0sFZUM.js";import{n as C}from"./objectMetadataItemSchema-RalaF3pr.js";import{t as A}from"./useInvalidateMetadataStore-DhbqH1LU.js";var M=u(s(),1),F=a`
  fragment PageLayoutWidgetFragment on PageLayoutWidget {
    id
    applicationId
    universalIdentifier
    isSystemSideEffect
    title
    type
    objectMetadataId
    createdAt
    updatedAt
    isActive
    deletedAt
    conditionalDisplay
    conditionalAvailabilityExpression
    conditionalAvailability
    gridPosition {
      column
      columnSpan
      row
      rowSpan
    }
    position {
      ... on PageLayoutWidgetGridPosition {
        layoutMode
        row
        column
        rowSpan
        columnSpan
      }
      ... on PageLayoutWidgetVerticalListPosition {
        layoutMode
        index
        heightBehavior
      }
      ... on PageLayoutWidgetCanvasPosition {
        layoutMode
      }
    }
    configuration {
      ... on BarChartConfiguration {
        configurationType
        aggregateFieldMetadataId
        aggregateOperation
        primaryAxisGroupByFieldMetadataId
        primaryAxisGroupBySubFieldName
        primaryAxisDateGranularity
        primaryAxisOrderBy
        primaryAxisManualSortOrder
        secondaryAxisGroupByFieldMetadataId
        secondaryAxisGroupBySubFieldName
        secondaryAxisGroupByDateGranularity
        secondaryAxisOrderBy
        secondaryAxisManualSortOrder
        omitNullValues
        axisNameDisplay
        displayDataLabel
        displayLegend
        numberFormat
        rangeMin
        rangeMax
        color
        description
        filter
        groupMode
        layout
        isCumulative
        splitMultiValueFields
        timezone
        firstDayOfTheWeek
      }
      ... on LineChartConfiguration {
        configurationType
        aggregateFieldMetadataId
        aggregateOperation
        primaryAxisGroupByFieldMetadataId
        primaryAxisGroupBySubFieldName
        primaryAxisDateGranularity
        primaryAxisOrderBy
        primaryAxisManualSortOrder
        secondaryAxisGroupByFieldMetadataId
        secondaryAxisGroupBySubFieldName
        secondaryAxisGroupByDateGranularity
        secondaryAxisOrderBy
        secondaryAxisManualSortOrder
        omitNullValues
        axisNameDisplay
        displayDataLabel
        displayLegend
        numberFormat
        rangeMin
        rangeMax
        color
        description
        filter
        isStacked
        isCumulative
        splitMultiValueFields
        timezone
        firstDayOfTheWeek
      }
      ... on PieChartConfiguration {
        configurationType
        groupByFieldMetadataId
        aggregateFieldMetadataId
        aggregateOperation
        groupBySubFieldName
        dateGranularity
        orderBy
        manualSortOrder
        displayDataLabel
        showCenterMetric
        displayLegend
        numberFormat
        hideEmptyCategory
        splitMultiValueFields
        color
        description
        filter
        timezone
        firstDayOfTheWeek
      }
      ... on AggregateChartConfiguration {
        configurationType
        aggregateFieldMetadataId
        aggregateOperation
        label
        displayDataLabel
        numberFormat
        description
        filter
        prefix
        suffix
        timezone
        firstDayOfTheWeek
        ratioAggregateConfig {
          fieldMetadataId
          optionValue
        }
      }
      ... on IframeConfiguration {
        configurationType
        url
      }
      ... on StandaloneRichTextConfiguration {
        configurationType
        body {
          blocknote
          markdown
          tiptap
        }
      }
      ... on CalendarConfiguration {
        configurationType
      }
      ... on EmailsConfiguration {
        configurationType
      }
      ... on EmailThreadConfiguration {
        configurationType
      }
      ... on CallRecordingSummaryConfiguration {
        configurationType
      }
      ... on CallRecordingTranscriptConfiguration {
        configurationType
      }
      ... on ChatThreadsConfiguration {
        configurationType
      }
      ... on ChatConfiguration {
        configurationType
      }
      ... on MessageCampaignBodyConfiguration {
        configurationType
      }
      ... on MessageCampaignDetailsConfiguration {
        configurationType
      }
      ... on FieldConfiguration {
        configurationType
        fieldDisplayMode
        fieldMetadataId
        viewId
        nestedRelationFieldMetadataId
        isUIEditable
      }
      ... on FieldRichTextConfiguration {
        configurationType
      }
      ... on FieldsConfiguration {
        configurationType
        viewId
        newFieldDefaultVisibility
        shouldAllowUserToSeeHiddenFields
      }
      ... on FormFieldConfiguration {
        configurationType
        fieldMetadataId
      }
      ... on FilesConfiguration {
        configurationType
      }
      ... on NotesConfiguration {
        configurationType
      }
      ... on TasksConfiguration {
        configurationType
      }
      ... on TimelineConfiguration {
        configurationType
      }
      ... on ViewConfiguration {
        configurationType
      }
      ... on RecordTableConfiguration {
        configurationType
        viewId
        recordLimit
        isUIEditable
      }
      ... on WorkflowConfiguration {
        configurationType
      }
      ... on WorkflowRunConfiguration {
        configurationType
      }
      ... on WorkflowVersionConfiguration {
        configurationType
      }
      ... on FrontComponentConfiguration {
        configurationType
        frontComponentId
        headerCommandMenuItemUniversalIdentifiers
      }
    }
    pageLayoutTabId
  }
`,b=a`
  ${F}
  fragment PageLayoutTabFragment on PageLayoutTab {
    id
    applicationId
    universalIdentifier
    isSystemSideEffect
    title
    icon
    position
    layoutMode
    conditionalAvailability
    widgets {
      ...PageLayoutWidgetFragment
    }
    pageLayoutId
    isActive
    createdAt
    updatedAt
  }
`,I=a`
  ${b}
  fragment PageLayoutFragment on PageLayout {
    id
    applicationId
    name
    objectMetadataId
    type
    universalIdentifier
    isSystemSideEffect
    isFirstTabPinned
    defaultTabToFocusOnMobileAndSidePanelId
    createdAt
    updatedAt
    tabs {
      ...PageLayoutTabFragment
    }
  }
`,L=a`
  ${I}
  mutation ResetPageLayoutToDefault($id: String!) {
    resetPageLayoutToDefault(id: $id) {
      ...PageLayoutFragment
    }
  }
`,N=()=>{const[e]=T(L),{handleMetadataError:o}=p(),{enqueueToast:t}=f(),{invalidateMetadataStore:r}=A(),n=l();return{resetPageLayoutToDefault:(0,M.useCallback)(async({pageLayoutId:i})=>{try{await e({variables:{id:i}}),g(i)&&n.set(C.atomFamily({instanceId:i}),!1),r()}catch(d){m.is(d)?o(d,{primaryMetadataName:"pageLayout",operationType:y.UPDATE}):t({status:"error",children:c._({id:"XyOToQ"})})}},[e,n,r,o,t])}};export{b as n,N as t};
