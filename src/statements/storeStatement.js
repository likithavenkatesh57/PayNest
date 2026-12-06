// Service: Monthly statements archive (legal retention)
// Owning team: Platform + Compliance
const AWS = require('aws-sdk');

function getClient() {
  return new AWS.S3({ region: process.env.AWS_REGION || 'us-east-1' });
}

async function storeStatement(input) {
  const client = getClient();
  return client.putObject({ Bucket: 'statements', Key: input.statementId, Body: input.pdf, ServerSideEncryption: 'aws:kms' }).promise();
}

module.exports = { storeStatement };
