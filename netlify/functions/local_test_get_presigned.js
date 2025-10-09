// Local test runner for get-presigned.js
// This script mocks AWS.S3.getSignedUrlPromise and invokes the lambda handler directly.
// Run from the functions directory with: node local_test_get_presigned.js

process.env.AWS_REGION = process.env.AWS_REGION || 'us-east-1';
process.env.S3_BUCKET = process.env.S3_BUCKET || 'example-bucket';

// Monkey-patch aws-sdk S3 method before requiring the function
const AWS = require('aws-sdk');
if (!AWS.S3.prototype.getSignedUrlPromise || typeof AWS.S3.prototype.getSignedUrlPromise !== 'function') {
  AWS.S3.prototype.getSignedUrlPromise = async function(operation, params) {
    // return a deterministic fake URL for testing
    return `https://s3.mock/${params.Bucket}/${params.Key}`;
  };
}

const fn = require('./get-presigned.js');

(async () => {
  try {
    const event = { body: JSON.stringify({ name: 'test.txt', type: 'text/plain' }) };
    const res = await fn.handler(event);
    console.log('Handler response:');
    console.log(res);
    if (res && res.body) {
      try { console.log('Body JSON:', JSON.parse(res.body)); } catch(e){}
    }
  } catch (err) {
    console.error('Unhandled error when running handler:', err);
  }
})();
