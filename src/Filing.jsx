import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {p} from './i18n'
const KEY='fbr-draft',empty={year:'',type:'',income:'',paid:'',step:0}
const load=()=>{try{return {...empty,...JSON.parse(localStorage.getItem(KEY))}}catch{return empty}}
const L={year:p('Tax year','ٹیکس سال'),type:p('Taxpayer type','ٹیکس دہندہ کی قسم'),income:p('Sample annual income (PKR)','نمونہ سالانہ آمدن (روپے)'),paid:p('Sample tax already paid (PKR)','نمونہ ادا شدہ ٹیکس (روپے)')}
const types=[p('Salaried individual','تنخواہ دار فرد'),p('Small trader','چھوٹا تاجر')]
export default function Filing(){const {t}=useTranslation(),[d,setD]=useState(load),[err,setErr]=useState({}),[saved,setSaved]=useState(''),[done,setDone]=useState(false)
 useEffect(()=>{if(done)return;try{localStorage.setItem(KEY,JSON.stringify(d));setSaved(new Date().toLocaleTimeString())}catch{setSaved('')}},[d,done])
 const bad=k=>!d[k]?p('This field is required.','یہ خانہ لازمی ہے۔'):(k==='income'||k==='paid')&&!/^\d+$/.test(d[k])?p('Enter digits only, for example 50000.','صرف ہندسے لکھیں، مثلاً 50000۔'):''
 const keys=[['year','type'],['income','paid']][d.step]||[]
 const next=e=>{e.preventDefault();const x=Object.fromEntries(keys.map(k=>[k,bad(k)]));setErr(x);if(Object.values(x).some(Boolean))return
  if(d.step<2)setD({...d,step:d.step+1});else{try{localStorage.removeItem(KEY)}catch{}setDone(true)}}
 const field=k=>{const a={id:k,value:d[k],'aria-invalid':!!err[k],'aria-describedby':k+'e',className:'field',onChange:e=>{setD({...d,[k]:e.target.value});setErr({...err,[k]:''})},onBlur:()=>setErr({...err,[k]:bad(k)})}
  const opts=k==='year'?['2026','2025']:k==='type'?types:null
  return <div key={k}><label htmlFor={k}>{t(L[k])}</label>{opts?<select {...a}><option value="">—</option>{opts.map(o=><option key={o} value={o}>{t(o)}</option>)}</select>:<input {...a} inputMode="numeric"/>}<p id={k+'e'} className="error" role="alert">{err[k]&&t(err[k])}</p></div>}
 if(done)return <div className="wrap page" role="status"><h1>{t(p('Guided filing complete','رہنمائی کے ساتھ فائلنگ مکمل'))}</h1><p>{t(p('Continue on IRIS to submit the return.','ریٹرن جمع کرانے کے لیے آئرس (IRIS) پر جاری رکھیں۔'))}</p><Link className="btn" to="/">{t('Home')}</Link></div>
 return <form className="wrap page filing" onSubmit={next} noValidate><h1>{t(p('Guided return filing','رہنمائی کے ساتھ ریٹرن فائلنگ'))}</h1>
  <p className="muted">{t(p('Prepare the information you need and review every step before submission.','جمع کرانے سے پہلے ضروری معلومات تیار کریں اور ہر مرحلہ دیکھیں۔'))}</p>
  <ol className="row steps">{[p('Details','کوائف'),p('Amounts','رقوم'),p('Review','جائزہ')].map((s,i)=><li key={s} aria-current={i===d.step?'step':undefined}>{i+1}. {t(s)}</li>)}</ol>
  {keys.map(field)}{d.step===2&&<dl>{Object.keys(L).map(k=><div key={k}><dt>{t(L[k])}</dt><dd>{t(d[k])}</dd></div>)}</dl>}
  <p className="green" role="status">{saved&&'✓ '+t(p('Draft saved on this device at','مسودہ اس ڈیوائس پر محفوظ ہوا'))+' '+saved}</p>
  {d.step>0&&<button type="button" className="btn alt" onClick={()=>setD({...d,step:d.step-1})}>{t(p('Back','واپس'))}</button>} <button className="btn">{t(d.step<2?p('Next','اگلا'):p('Complete review','جائزہ مکمل کریں'))}</button></form>}
