import workdayImg from './assets/providers/workday.png'
import greenhouseImg from './assets/providers/greenhouse.png'
import zohoImg from './assets/providers/zoho.png'
import hubspotImg from './assets/providers/hubspot.png'
import bamboohrImg from './assets/providers/bamboohr.png'
import marketoImg from './assets/providers/marketo.png'
import sfdcImg from './assets/providers/sfdc.png'
import msdynamicsImg from './assets/providers/msdynamics.png'
import outreachImg from './assets/providers/outreach.png'
import sapImg from './assets/providers/sap.png'
import oracleImg from './assets/providers/oracle.png'
import netsuiteImg from './assets/providers/netsuite.png'
import qboImg from './assets/providers/qbo.png'
import jiraImg from './assets/providers/jira.png'
import svcnowImg from './assets/providers/svcnow.png'
import zendeskImg from './assets/providers/zendesk.png'

export interface Provider {
    name: string,
    img: string,
    desc: string,
    groupName: string
}

export const PROVIDERS: Provider[] = [
    {
        name: "Workday",
        img: workdayImg,
        desc: "Integrate IDEA with",
        groupName: "HR"
    },
    {
        name: "Greenhouse",
        img: greenhouseImg,
        desc: "Integrate IDEA with",
        groupName: "HR"
    },
    {
        name: "Zoho",
        img: zohoImg,
        desc: "Integrate IDEA with",
        groupName: "HR"
    },
    {
        name: "Hubspot",
        img: hubspotImg,
        desc: "Integrate IDEA with",
        groupName: "HR"
    },
    {
        name: "Bamboo HR",
        img: bamboohrImg,
        desc: "Integrate IDEA with",
        groupName: "HR"
    },
    {
        name: "Marketo",
        img: marketoImg,
        desc: "Integrate IDEA with",
        groupName: "CRM/Marketing"
    },
    {
        name: "Hubspot",
        img: hubspotImg,
        desc: "Integrate IDEA with",
        groupName: "CRM/Marketing"
    },
    {
        name: "Salesforce",
        img: sfdcImg,
        desc: "Integrate IDEA with",
        groupName: "CRM/Marketing"
    },
    {
        name: "Microsoft Dynamics",
        img: msdynamicsImg,
        desc: "Integrate IDEA with",
        groupName: "CRM/Marketing"
    },
    {
        name: "Outreach",
        img: outreachImg,
        desc: "Integrate IDEA with",
        groupName: "CRM/Marketing"
    },
    {
        name: "SAP",
        img: sapImg,
        desc: "Integrate IDEA with",
        groupName: "Finance"
    },
    {
        name: "Netsuite",
        img: netsuiteImg,
        desc: "Integrate IDEA with",
        groupName: "Finance"
    },
    {
        name: "Oracle",
        img: oracleImg,
        desc: "Integrate IDEA with",
        groupName: "Finance"
    },
    {
        name: "Quickbooks",
        img: qboImg,
        desc: "Integrate IDEA with",
        groupName: "Finance"
    },
    {
        name: "Jira",
        img: jiraImg,
        desc: "Integrate IDEA with",
        groupName: "Project management"
    },
    {
        name: "ServiceNOW",
        img: svcnowImg,
        desc: "Integrate IDEA with",
        groupName: "Project management"
    },
    {
        name: "Zendesk",
        img: zendeskImg,
        desc: "Integrate IDEA with",
        groupName: "Project management"
    },
    {
        name: "Salesforce",
        img: sfdcImg,
        desc: "Integrate IDEA with",
        groupName: "Project management"
    }
]