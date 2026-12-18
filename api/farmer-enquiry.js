// Server-only receiver. Never put the receiver secret in client code.
export default async function handler(req, res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).json({ok:false});
  const production = process.env.VERCEL_ENV === 'production';
  const host = String(req.headers.host || '');
  if (req.headers.origin !== 'https://' + host || !String(req.headers['content-type'] || '').startsWith('application/json')) return res.status(403).json({ok:false});
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!b || JSON.stringify(b).length > 5000 || !/^[a-f0-9-]{36}$/.test(b.id || '') || b.website || b.contactConsent !== true) return res.status(400).json({ok:false});
    const test = b.test === true;
    if (production ? (test || process.env.ENQUIRY_LIVE !== 'true' || !/^(www\.)?annapurnaagroindustries\.com$/i.test(host)) : (!test || process.env.ENQUIRY_TEST !== 'true')) return res.status(403).json({ok:false});
    const trim = (v,n) => typeof v === 'string' ? v.trim().slice(0,n) : '';
    const p = {id:b.id, name:test?'TEST Website Enquiry':trim(b.name,100), mobile:test?'0000000000':trim(b.mobile,10), district:test?'TEST District':trim(b.district,80), mandal:test?'TEST Mandal':trim(b.mandal,80), product:b.product, contactConsent:true, measurementConsent:!test && b.measurementConsent === true, test};
    if (!p.name || !p.district || !p.mandal || !['Slasher','Shredder','Sprayer','Other'].includes(p.product) || (!test && !/^[6-9]\d{9}$/.test(p.mobile))) return res.status(400).json({ok:false});
    if (p.measurementConsent) for (const k of ['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_content']) p[k]=trim(b[k],200);
    const endpoint=process.env.ENQUIRY_RECEIVER_URL, secret=process.env.ENQUIRY_RECEIVER_SECRET;
    if (!endpoint || !secret || !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) return res.status(503).json({ok:false});
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...p,secret}),redirect:'follow',signal:AbortSignal.timeout(15000)});
    if (!response.ok) return res.status(502).json({ok:false});
    const result=await response.json();
    if (result.ok !== true || result.id !== p.id) return res.status(502).json({ok:false});
    const label=process.env.ENQUIRY_CONVERSION_LABEL || '';
    return res.status(200).json({ok:true,id:p.id,...(production && p.measurementConsent && /^[A-Za-z0-9_-]+$/.test(label) ? {conversionLabel:label}: {})});
  } catch (_) { return res.status(502).json({ok:false}); }
}
