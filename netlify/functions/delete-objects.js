const AWS = require('aws-sdk');

// expects env vars: AWS_REGION, S3_BUCKET
const region = process.env.AWS_REGION;
const bucket = process.env.S3_BUCKET;
const s3 = new AWS.S3({ region });

exports.handler = async function(event){
  try{
    const body = JSON.parse(event.body || '{}');
    const { keys } = body; // expect array of keys
    if(!Array.isArray(keys) || keys.length === 0) return { statusCode: 400, body: 'No keys' };

    const objects = keys.map(k=>({ Key: k }));
    const params = { Bucket: bucket, Delete: { Objects: objects } };
    const res = await s3.deleteObjects(params).promise();
    return { statusCode: 200, body: JSON.stringify(res) };
  }catch(err){
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}
