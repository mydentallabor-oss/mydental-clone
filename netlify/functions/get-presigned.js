const AWS = require('aws-sdk');

// expects env vars: AWS_REGION, S3_BUCKET, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
const region = process.env.AWS_REGION;
const bucket = process.env.S3_BUCKET;

console.log('DEBUG ENV:', { AWS_REGION: region, S3_BUCKET: bucket });

if (!region || !bucket) {
  console.error('Missing required environment variables for get-presigned:', {
    AWS_REGION: !!region,
    S3_BUCKET: !!bucket
  });
}

const s3 = new AWS.S3({ region });

exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const { name, type } = body;
    if (!name || !type) return { statusCode: 400, body: 'Missing name or type' };

    if (!region || !bucket) {
      const msg = 'Server configuration error: AWS_REGION and S3_BUCKET must be set';
      console.error(msg, { region, bucket });
      return { statusCode: 500, body: JSON.stringify({ error: msg }) };
    }

    const key = `uploads/${Date.now()}-${name}`;
    const params = {
      Bucket: bucket,
      Key: key,
      Expires: 60 * 5 // 5 minutes
    };
    if (type) params.ContentType = type;
    // ACL may be omitted if the bucket policy prevents it
    // params.ACL = 'private';

    // DEV MOCK: if set, return a deterministic fake URL without calling AWS
    if (process.env.DEV_MOCK_PRESIGNED === 'true') {
      const fakeUrl = `https://s3.mock/${bucket}/${key}`;
      console.log('DEV_MOCK_PRESIGNED enabled, returning fake URL', { fakeUrl, key });
      return { statusCode: 200, body: JSON.stringify({ url: fakeUrl, key }) };
    }

    let url;
    try {
      url = await s3.getSignedUrlPromise('putObject', params);
    } catch (awsErr) {
      console.error('Failed to get presigned URL from S3', {
        error: awsErr && awsErr.message,
        code: awsErr && awsErr.code,
        params
      });
      return { statusCode: 502, body: JSON.stringify({ error: 'Could not generate presigned URL', details: awsErr && awsErr.message }) };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ url, key })
    };
  } catch (err) {
    console.error('Unhandled error in get-presigned:', err, { eventBody: event && event.body });
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
