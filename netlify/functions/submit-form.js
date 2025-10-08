const sgMail = require('@sendgrid/mail');
const AWS = require('aws-sdk');

// expects env vars: SENDGRID_API_KEY, TO_EMAIL, S3_BUCKET, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const bucket = process.env.S3_BUCKET;
const region = process.env.AWS_REGION;
const s3 = new AWS.S3({ region });
const DDB_TABLE = process.env.DDB_TABLE;
const docClient = new AWS.DynamoDB.DocumentClient({ region });

exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, desc, files } = body;
    if(!email || !isValidEmail(email)) return { statusCode: 400, body: 'Invalid email' };

    // files: [{ name, key, size, uploadTimeMs }]
    const filesWithLinks = [];
    if(Array.isArray(files)){
      for(const f of files){
        try{
          const params = { Bucket: bucket, Key: f.key, Expires: 60*60 }; // 1 hour
          const url = await s3.getSignedUrlPromise('getObject', params);
          filesWithLinks.push(Object.assign({}, f, { url }));
        }catch(e){
          console.warn('Presigned GET failed for', f.key, e.message);
          filesWithLinks.push(Object.assign({}, f, { url: null }));
        }
      }
    }

    const filesHtml = (filesWithLinks||[]).map(f=>{
      const timeInfo = f.uploadTimeMs ? ` — yükleme: ${f.uploadTimeMs} ms` : '';
      const sizeInfo = f.size ? ` — boyut: ${Math.round(f.size/1024)} KB` : '';
      if(f.url) return `<li><a href="${f.url}" target="_blank" rel="noreferrer">${f.name}</a>${sizeInfo}${timeInfo}</li>`;
      return `<li>${f.name} (link oluşturulamadı)${sizeInfo}${timeInfo}</li>`;
    }).join('');

    const msg = {
      to: process.env.TO_EMAIL,
      from: process.env.TO_EMAIL,
      subject: `Yeni dosya gönderimi - ${name || 'İsimsiz'}`,
      html: `<p>İsim: ${name || '-'}<br/>E-posta: ${email}<br/>Açıklama: ${desc || '-'}<br/>Dosyalar:<ul>${filesHtml}</ul></p>`
    };

    await sgMail.send(msg);

    // DynamoDB'ye kayıt yaz (isteğe bağlı)
    if(DDB_TABLE){
      const item = {
        id: `submission#${Date.now()}#${Math.floor(Math.random()*10000)}`,
        name: name || null,
        email,
        desc: desc || null,
        files: filesWithLinks,
        createdAt: new Date().toISOString()
      };
      await docClient.put({ TableName: DDB_TABLE, Item: item }).promise();
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch(err){
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}

function isValidEmail(v){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
const sgMail = require('@sendgrid/mail');
const AWS = require('aws-sdk');

// expects env vars: SENDGRID_API_KEY, TO_EMAIL, S3_BUCKET, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const bucket = process.env.S3_BUCKET;
const region = process.env.AWS_REGION;
const s3 = new AWS.S3({ region });
const DDB_TABLE = process.env.DDB_TABLE;
const docClient = new AWS.DynamoDB.DocumentClient({ region });

exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, desc, files } = body;
    if(!email || !isValidEmail(email)) return { statusCode: 400, body: 'Invalid email' };

    // files: [{ name, key, size, uploadTimeMs }]
    const filesWithLinks = [];
    if(Array.isArray(files)){
      for(const f of files){
        try{
          const params = { Bucket: bucket, Key: f.key, Expires: 60*60 }; // 1 hour
          const url = await s3.getSignedUrlPromise('getObject', params);
          filesWithLinks.push(Object.assign({}, f, { url }));
        }catch(e){
          console.warn('Presigned GET failed for', f.key, e.message);
          filesWithLinks.push(Object.assign({}, f, { url: null }));
        }
      }
    }

    const filesHtml = (filesWithLinks||[]).map(f=>{
      const timeInfo = f.uploadTimeMs ? ` — yükleme: ${f.uploadTimeMs} ms` : '';
      const sizeInfo = f.size ? ` — boyut: ${Math.round(f.size/1024)} KB` : '';
      if(f.url) return `<li><a href="${f.url}" target="_blank" rel="noreferrer">${f.name}</a>${sizeInfo}${timeInfo}</li>`;
      return `<li>${f.name} (link oluşturulamadı)${sizeInfo}${timeInfo}</li>`;
    }).join('');

    const msg = {
      to: process.env.TO_EMAIL,
      from: process.env.TO_EMAIL,
      subject: `Yeni dosya gönderimi - ${name || 'İsimsiz'}`,
      html: `<p>İsim: ${name || '-'}<br/>E-posta: ${email}<br/>Açıklama: ${desc || '-'}<br/>Dosyalar:<ul>${filesHtml}</ul></p>`
    };

    await sgMail.send(msg);

    // DynamoDB'ye kayıt yaz (isteğe bağlı)
    if(DDB_TABLE){
      const item = {
        id: `submission#${Date.now()}#${Math.floor(Math.random()*10000)}`,
        name: name || null,
        email,
        desc: desc || null,
        files: filesWithLinks,
        createdAt: new Date().toISOString()
      };
      await docClient.put({ TableName: DDB_TABLE, Item: item }).promise();
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch(err){
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}

function isValidEmail(v){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
