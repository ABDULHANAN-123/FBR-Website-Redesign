import {useEffect,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Moon,Sun,ArrowUp,ExternalLink} from 'lucide-react'
import {p} from './i18n'

const W='https://www.fbr.gov.pk', I='https://iris.fbr.gov.pk'
const sros=[['2394(I)/2026','Amendment proposed in rule 73, Income Tax Rules 2002','16 Dec 2026'],['2340(I)/2026','Draft Income Tax Return for Tax Year 2027','1 Dec 2026'],['2276(I)/2026','Income Tax Rules: Faceless Appeals Rules','23 Nov 2026'],['288(I)/2026','Online Integration of Business','17 Feb 2026'],['89(I)/2026','Inland Revenue Reward Rules, 2021','20 Jan 2026'],['17(I)/2026','Amendments in rule 81B (ATL)','7 Jan 2026']]
const checks=['Active Taxpayer List (Income Tax)','Active Taxpayer List (Sales Tax)','Active Taxpayer List (AJK)','Taxpayer Profile Inquiry','Blacklisted Taxpayers (Sales Tax)','Exemption Certificate','Notices / Orders Verification','Computerized Payment Receipt (CPR)','POS Invoice Verification'].map(n=>[n,I])
const pays=['Income Tax','Sales Tax','Federal Excise','Sales Tax Withholding','Tax on Immovable Property','CVT on Motor Vehicle','CVT on Foreign Assets'].map(n=>[n,I])

function List({title,lead,rows,src}){const {t}=useTranslation(),[q,setQ]=useState('')
 const shown=rows.filter(r=>r.join(' ').toLowerCase().includes(q.toLowerCase()))
 return <div className="wrap page"><h1>{t(title)}</h1><p className="muted">{t(lead)}</p>
  <label>{t(p('Filter this list','فہرست میں تلاش'))}<input className="field" value={q} onChange={e=>setQ(e.target.value)}/></label>
  <p role="status">{shown.length} / {rows.length}</p>
  <ul className="rows">{shown.map(([a,b,c])=><li key={a}><div><b dir="ltr">{a}</b>{c&&<p dir="ltr">{b} · {c}</p>}</div><a href={c?W+'/ShowSROs?Department=Income+Tax':b} target="_blank" rel="noreferrer">{t(p('Official site','سرکاری سائٹ'))} <ExternalLink size={16}/></a></li>)}</ul>
  {!shown.length&&<p>{t(p('No match. Try a shorter word.','کوئی نتیجہ نہیں۔ مختصر لفظ آزمائیں۔'))}</p>}<small>{src}</small></div>}
export const Sros=()=><List title={p('SROs and Notifications','ایس آر اوز اور نوٹیفکیشنز')} lead={p('Selected Income Tax SROs. Check the official site for the latest.','منتخب انکم ٹیکس ایس آر اوز۔ تازہ ترین کے لیے سرکاری سائٹ دیکھیں۔')} rows={sros}/>
export const Verify=()=><List title={p('Online Verifications','آن لائن تصدیق')} lead={p('Find the check you need, then continue on the official IRIS portal.','مطلوبہ تصدیق چنیں اور سرکاری آئرس پورٹل پر جاری رکھیں۔')} rows={checks}/>
export const Pay=()=><List title={p('e-Payments','ای ادائیگی')} lead={p('Choose the tax type you want to pay. Payment happens on the official portal.','ٹیکس کی قسم چنیں۔ ادائیگی سرکاری پورٹل پر مکمل کریں۔')} rows={pays}/>

const load=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}}
export function Tools(){const {t}=useTranslation(),[dark,setDark]=useState(load('dark','0')==='1'),[up,setUp]=useState(false)
 useEffect(()=>{document.documentElement.classList.toggle('night',dark);try{localStorage.setItem('dark',+dark);}catch{}},[dark])
 useEffect(()=>{const f=()=>setUp(scrollY>600);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <div className="tools"><button onClick={()=>setDark(!dark)} aria-pressed={dark} aria-label={t(p('Dark mode','ڈارک موڈ'))}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
  {up&&<button onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label={t(p('Back to top','اوپر جائیں'))}><ArrowUp size={20}/></button>}</div>}
