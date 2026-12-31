import { createSign } from 'node:crypto';
const EMAIL = 'annapurna-enquiry@annapurna-farmer-leads.iam.gserviceaccount.com';
const SHEET = '1CBInxiV5Y65en3xx00eeAjG4M1s60FG3NdkVa7AF6RE';
const TEST_ID = '00000000-0000-4000-8000-000000000001';
const tokenUrl = 'https://oauth2.googleapis.com/token';
const base = 'https://sheets.googleapis.com/v4/spreadsheets/'+SHEET+'/values/';
const b64 = x => Buffer.from(JSON.stringify(x)).toString('base64url');
let cached;
async function token() {
  if(cached && cached.exp > Date.now()+60000) return cached.value;
  let a; try { a = JSON.parse(process.env.GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON || '{}'); } catch { throw Error('credential'); }
  if(!a || a.type !== 'service_account' || a.client_email !== EMAIL || !a.private_key) throw Error('credential');
  const now = Math.floor(Date.now()/1000);
  const unsigned = b64({alg:'RS256',typ:'JWT'})+'.'+b64({iss:EMAIL,scope:'https://www.googleapis.com/auth/spreadsheets',aud:tokenUrl,iat:now,exp:now+3600});
  let assertion; try { assertion = unsigned+'.'+createSign('RSA-SHA256').update(unsigned).end().sign(a.private_key,'base64url'); } catch { throw Error('credential'); }
  const response=await fetch(tokenUrl,{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion}),signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw Error('auth');
  const result=await response.json(); if(!result.access_token) throw Error('auth');
  cached={value:result.access_token,exp:Date.now()+1000*Number(result.expires_in||3600)}; return cached.value;
}
async function saveRow(p) {
  const authorization='Bearer '+await token();
  const opts={headers:{Authorization:authorization},signal:AbortSignal.timeout(12000)};
  // Only read lead IDs for duplicate detection, never return them to the browser.
  const check=await fetch(base+encodeURIComponent("'Website Enquiries'!A2:A"),opts);
  if(!check.ok){const error=await check.json().catch(()=>({}));const reason=(error.error?.details||[]).find(d=>d.reason)?.reason||error.error?.status||'UNKNOWN';throw Error('sheet_access_'+check.status+'_'+String(reason).replace(/[^A-Z_]/g,''));}
  const ids=(await check.json()).values||[];
  if(ids.some(r=>r[0]===p.id)) return;
  const c=p.measurementConsent, t=p.test;
  const row=[p.id,new Date(Date.now()+330*60000).toISOString().slice(0,19).replace('T',' ')+' IST',p.name,p.mobile,p.district,p.mandal,p.product,t?'Website TEST':(c?p.utm_source||'Website':'Website'),c?p.utm_campaign||'':'',c?p.utm_content||'':'',c?p.gclid||'':'',c?p.gbraid||'':'',c?p.wbraid||'':'',c?'Yes':'No',t?'TEST - do not call':(p.contactConsent?'New enquiry':'No callback consent - do not call'),'','','','','',t?'Automated dummy submission; not a lead':(p.contactConsent?'Callback consent: Yes':'Callback consent: No')];
  const result=await fetch(base+encodeURIComponent("'Website Enquiries'!A:U")+':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS',{...opts,method:'POST',headers:{...opts.headers,'Content-Type':'application/json'},body:JSON.stringify({values:[row]})});
  if(!result.ok) throw Error('append');
  if((await result.json()).updates?.updatedRows!==1) throw Error('append');
}
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({ok:false});
  const production=process.env.VERCEL_ENV==='production';
  const host=String(req.headers.host||'');
  if(req.headers.origin!=='https://'+host || !String(req.headers['content-type']||'').startsWith('application/json'))return res.status(403).json({ok:false});
  try {
    const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!b||JSON.stringify(b).length>5000||!(/^[a-f0-9-]{36}$/).test(b.id||'')||b.website)return res.status(400).json({ok:false});
    const test=b.test===true;
    if(production ? (test||process.env.ENQUIRY_LIVE!=='true'||!(/^(www\.)?annapurnaagroindustries\.com$/i).test(host)) : (!test||b.id!==TEST_ID))return res.status(403).json({ok:false});
    const trim=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
    const p={id:b.id,name:test?'TEST Website Enquiry':trim(b.name,100),mobile:test?'0000000000':trim(b.mobile,10),district:test?'TEST District':trim(b.district,80),mandal:test?'TEST Mandal':trim(b.mandal,80),product:test?'Sprayer':b.product,contactConsent:!test&&b.contactConsent===true,measurementConsent:!test&&b.measurementConsent===true,test};
    if(!p.name||!p.district||!p.mandal||!['Slasher','Shredder','Sprayer','Rotovator','Other'].includes(p.product)||(!test&&!/^[6-9]\d{9}$/.test(p.mobile)))return res.status(400).json({ok:false});
    if(p.measurementConsent)for(const k of ['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_content'])p[k]=trim(b[k],200);
    await saveRow(p);
    const label=process.env.ENQUIRY_CONVERSION_LABEL||'';
    return res.status(200).json({ok:true,id:p.id,...(production&&p.measurementConsent&&/^[A-Za-z0-9_-]+$/.test(label)?{conversionLabel:label}:{})});
  }catch(err){const stage=(['credential','auth','sheet_access','append'].includes(err?.message)||/^sheet_access_[0-9]{3}_[A-Z_]+$/.test(err?.message||''))?err.message:'connection';console.warn('farmer-enquiry save failed:',stage);return res.status(502).json({ok:false,...(!production?{stage}:{})});}
}
