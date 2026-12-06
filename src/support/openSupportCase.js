// Service: Support cases created in Salesforce
// Owning team: Support Engineering
const axios = require('axios');

const API_VERSION = 'v29.0';

async function openSupportCase(record) {
  const base = `${process.env.SF_INSTANCE_URL || 'https://example.my.salesforce.com'}/services/data/${API_VERSION}`;
  const headers = { Authorization: `Bearer ${process.env.SF_ACCESS_TOKEN || 'token'}` };
  const found = await axios.get(`${base}/query`, { headers, params: { q: `SELECT Id FROM Account WHERE External_Id__c = '${record.externalId}'` } });
  return found.data.records.length ? found.data.records[0].Id : null;
}

module.exports = { openSupportCase };
