import {useState,Fragment} from 'react'
import {Link,useParams,useSearchParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {p} from './i18n'
import {X,Search} from './ui'
import {Ico} from './icons'
import * as D from './data'
const Cards=({items,cta,num,tag,tags,cols='',kind=''})=>{const {t}=useTranslation();return <div className={'grid '+cols+' '+kind}>{items.map((i,n)=>{const g=tags?tags[n]:tag||i.cat;return <Link key={i.id} to={i.to} className={'card'+(i.id==='complaint'?' red':'')}>
 <Ico k={i.id} size={28}/>{num&&<span className="tag">0{n+1}</span>}{g&&<span className="tag">{t(g)}</span>}<h3><X k={i.title}/></h3><p><X k={i.desc}/></p><b>{cta&&t(cta)+' '}<span className="arr">→</span></b></Link>})}</div>}
const Note=({title,text})=>{const {t}=useTranslation();return <div className="note"><h3>{t(title)}</h3><p>{t(text)}</p></div>}
const Page=({no,last,title,intro,crumb=[],children})=>{const {t}=useTranslation();return <div className="wrap page">
 <p className="crumb">{[['/','Home'],...crumb].map(([to,l])=><span key={to}><Link to={to}>{t(l)}</Link> / </span>)}{t(last||title)}</p>
 <h1><X k={title}/></h1><p className="muted"><X k={intro}/></p>{children}</div>}
const H=({k,sub})=>{const {t}=useTranslation();return <><h2>{t(k)}</h2>{sub&&<p className="muted">{t(sub)}</p>}</>}
const open=p('Open','کھولیں'),view=p('View guidance','رہنمائی دیکھیں'),explore=p('Explore','دیکھیں'),service=p('SERVICE','خدمت')
const taxCrumb=[['/taxes','Taxes & Registration']]
export {default as Home} from './Home'
export const Taxes=()=><Page no="02" title="Taxes & Registration" intro={p('Choose a tax type to find registration guidance, filing instructions and related services.','رجسٹریشن، فائلنگ اور متعلقہ خدمات کے لیے ٹیکس کی قسم منتخب کریں۔')}>
 <H k={p('Choose your tax type','ٹیکس کی قسم منتخب کریں')}/><Cards tag={p('TAX CATEGORY','ٹیکس کی قسم')} items={D.sections.slice(0,2)} cta={p('View services','خدمات دیکھیں')} cols="one" kind="left"/>
 <H k={p('Common tasks','عام کام')}/><Cards items={D.tasks.slice(0,3)} cta={open} cols="three" kind="left tri"/>
 <H k={p('Related forms and answers','متعلقہ فارم اور جوابات')}/><Cards items={[{...D.tasks[4],title:p('Tax Forms and Downloads','ٹیکس فارم اور ڈاؤن لوڈ'),desc:p('Browse forms by tax type.','ٹیکس کی قسم کے مطابق فارم دیکھیں۔')},{...D.help[5],desc:p('Get answers to common registration questions.','رجسٹریشن کے عام سوالات کے جواب۔')}]} cta={p('Browse','دیکھیں')} kind="left"/></Page>
export function IncomeTax(){const {t}=useTranslation();return <Page no="03" title="Income Tax" crumb={taxCrumb} intro={p('Understand income tax and find the right service for each stage of your tax journey.','انکم ٹیکس سمجھیں اور ہر مرحلے کی درست خدمت تلاش کریں۔')}>
 <H k={p('New to income tax?','انکم ٹیکس میں نئے ہیں؟')} sub={p('A simple path for first-time taxpayers','پہلی بار ٹیکس دینے والوں کے لیے آسان راستہ')}/>
 <ol className="grid three">{[p('Understand the basics','بنیادی باتیں سمجھیں'),p('Register for an NTN','این ٹی این کے لیے رجسٹر ہوں'),p('Prepare and file a return','ریٹرن تیار کر کے جمع کرائیں')].map((k,i)=><li className="card step" key={k}><span className="tag">{t('STEP')} {i+1}</span><h3><X k={k}/></h3><b className="arr">→</b></li>)}</ol>
 <H k="Services and guidance"/><Cards items={D.income} cta={view} kind="left"/></Page>}
export function SalesTax(){const {t}=useTranslation();return <Page no="04" title="Sales Tax & Federal Excise" crumb={taxCrumb} last={p('Sales Tax & FED','سیلز ٹیکس اور FED')} intro={p('Find sales tax services, Federal Excise Duty (FED) guidance and Point of Sale (POS) information.','سیلز ٹیکس خدمات، FED رہنمائی اور POS معلومات۔')}>
 <H k="Services and guidance"/><Cards tag={service} items={D.sales} cta={explore} kind="left"/>
 <div className="cta"><div><h3>{t(p('Need help choosing the right service?','درست خدمت چننے میں مدد چاہیے؟'))}</h3><p>{t(p('Read the guidance first; use the official portal for transactions and sensitive details.','پہلے رہنمائی پڑھیں؛ لین دین اور حساس معلومات کے لیے سرکاری پورٹل استعمال کریں۔'))}</p></div><Link className="btn" to="/help">{t(p('Find help','مدد تلاش کریں'))}</Link></div></Page>}
export const Customs=()=><Page no="05" title="Customs & Trade" intro={p('Find customs guidance for registration, international trade, travel and vehicle imports.','رجسٹریشن، تجارت، سفر اور گاڑی کی درآمد کی کسٹمز رہنمائی۔')}>
 <H k={p('Customs services','کسٹمز خدمات')}/><Cards tag={p('CUSTOMS','کسٹمز')} items={D.customs.slice(0,3)} cta={explore} cols="one" kind="left blue"/><H k={p('Import, Export & Travel','درآمد، برآمد اور سفر')}/><Cards items={D.customs.slice(3)} cta={p('View details','تفصیل دیکھیں')} cols="three" kind="left tri green1"/></Page>
const leave=p('Continue to the official FBR service. Never share your password or verification code.','سرکاری ایف بی آر سروس پر جاری رکھیں۔ اپنا پاس ورڈ یا تصدیقی کوڈ کسی کو نہ دیں۔')
function Handoff({url,label}){const {t}=useTranslation(),[ask,setAsk]=useState(false);return ask?<div className="note" role="alert"><p>{t(leave)}</p><a className="btn" href={url} target="_blank" rel="noreferrer">{t(label)} ↗</a> <button className="btn alt" onClick={()=>setAsk(false)}>{t(p('Cancel','منسوخ'))}</button></div>:<button className="btn" onClick={()=>setAsk(true)}>{t(label)} ↗</button>}
export function Online(){const {t}=useTranslation();const ext=p('External portal','بیرونی پورٹل'),es=p('External service','بیرونی خدمت');return <Page no="06" title="Online Services" intro={p('Choose a service below. Read what it does before continuing to an official external portal.','خدمت منتخب کریں۔ سرکاری بیرونی پورٹل پر جانے سے پہلے تفصیل پڑھیں۔')}>
 <H k={p('Digital portals & verification','ڈیجیٹل پورٹل اور تصدیق')}/><div className="grid left">{D.portals.map((i,n)=><div className="card" key={i.title}><span className="tag">{t([ext,es,ext,es][n])}</span><h3><X k={i.title}/></h3><p>{t(i.desc)}</p><Handoff url={i.url} label={p('Continue','آگے بڑھیں')}/></div>)}</div>
 <H k={p('Payments & receipts','ادائیگی اور رسید')}/><Cards tags={[p('Payment guidance','ادائیگی رہنمائی'),p('Receipt guidance','رسید رہنمائی')]} items={D.payments} cta={p('Read guidance','رہنمائی پڑھیں')} kind="left"/>
 </Page>}
export const Help=()=><Page no="09" title={p('Help & Contact','مدد اور رابطہ')} intro={p('Choose the option that matches your situation. A routine tax question does not need a formal complaint.','اپنی صورتِ حال کے مطابق آپشن چنیں۔ عام سوال کے لیے باضابطہ شکایت ضروری نہیں۔')}>
 <H k={p('How can we help?','ہم کیسے مدد کریں؟')} sub={p('Choose the path that best matches your need','اپنی ضرورت کے مطابق راستہ چنیں')}/><Cards tags={[p('QUERY','سوال'),p('TRACK','ٹریک'),p('CONTACT','رابطہ'),p('LOCATION','مقام'),p('COMPLAINT','شکایت'),p('SELF-HELP','خود مدد')]} items={D.help} cta={open} kind="left green"/></Page>
export function Detail(){const {t}=useTranslation(),{id}=useParams(),i=D.all.find(x=>x.id===id)
 if(!i)return <Results/>
 const res=D.resources.some(x=>x.id===id)
 const steps=[[p('Check official requirements','سرکاری شرائط چیک کریں'),p('Confirm that this service applies to your task.','تصدیق کریں کہ یہ خدمت آپ کے کام کے لیے ہے۔')],[p('Prepare your information','معلومات تیار رکھیں'),p('Use the official checklist and keep required documents ready.','سرکاری چیک لسٹ استعمال کریں اور مطلوبہ دستاویزات تیار رکھیں۔')],[p('Continue to the official portal','سرکاری پورٹل پر جائیں'),p('Complete the transaction on the official FBR service.','لین دین سرکاری ایف بی آر سروس پر مکمل کریں۔')],[p('Review and save your reference','جائزہ لیں اور حوالہ نمبر محفوظ کریں'),p('Check for errors and save the submitted reference.','غلطیاں چیک کریں اور جمع شدہ حوالہ محفوظ کریں۔')]]
 const sec=D.income.includes(i)||D.sales.includes(i)||['ntn','return','atl','payment'].includes(id)
 return <Page no="07" title={id==='ntn'?p('NTN Registration','این ٹی این رجسٹریشن (NTN)'):i.title} intro={id==='ntn'?p('Learn how to register for a National Tax Number (NTN).','قومی ٹیکس نمبر کی رجسٹریشن کا طریقہ سیکھیں۔'):i.desc} crumb={res?[['/resources','Resources']]:sec?taxCrumb:[]}>
 <H k={p('Who can use this service?','یہ خدمت کون استعمال کر سکتا ہے؟')} sub={p('Review the current official eligibility guidance before continuing.','آگے بڑھنے سے پہلے موجودہ سرکاری اہلیت دیکھیں۔')}/>
 <H k={p('Before you start','شروع کرنے سے پہلے')}/><ol className="rows">{[p('Keep your identity or registration information ready (verify current requirements).','شناختی یا رجسٹریشن معلومات تیار رکھیں (موجودہ شرائط کی تصدیق کریں)۔'),p('Check supporting records or documents against official FBR guidance.','دستاویزات کو سرکاری ایف بی آر رہنمائی سے ملائیں۔'),p('Use the official portal for sensitive personal or financial information.','حساس ذاتی یا مالی معلومات صرف سرکاری پورٹل پر دیں۔')].map((k,n)=><li className="card" key={k}><span className="tag">{n+1}</span> {t(k)}</li>)}</ol>
 <H k={p('Step-by-step guidance','مرحلہ وار رہنمائی')}/><div className="grid">{steps.map(([a,b],n)=><div className="card" key={a}><span className="tag">{t('STEP')} {n+1}</span><h3>{t(a)}</h3><p>{t(b)}</p></div>)}</div>
 <div className="cta"><div><h3>{t(p('Ready for the next step?','اگلے مرحلے کے لیے تیار ہیں؟'))}</h3><p>{t(p('Continue on the official FBR service to complete this task.','یہ کام مکمل کرنے کے لیے سرکاری ایف بی آر سروس پر جاری رکھیں۔'))}</p></div>
 <div>{id==='return'&&<Link className="btn alt" to="/file">{t(p('Open guided filing flow','رہنمائی والے فائلنگ مراحل کھولیں'))}</Link>} {res?<Handoff url="https://www.fbr.gov.pk" label={p('Open official resource','سرکاری وسائل کھولیں')}/>:<Handoff url={['ntn','return'].includes(id)?'https://iris.fbr.gov.pk':'https://www.fbr.gov.pk'} label={p('Continue to official service','سرکاری سروس پر جائیں')}/>}</div></div></Page>}
const Chips=({list,c,set})=>{const {t}=useTranslation();return <div className="row chips">{list.map(k=><button key={k} aria-pressed={c===k} onClick={()=>set(k)}>{t(k)}</button>)}</div>}
const Count=({n})=>{const {t}=useTranslation();return <p role="status">{n} {t(p('results found','نتائج ملے'))}{!n&&' — '+t(p('Try a shorter word such as “tax” or “form”, or choose All.','مختصر لفظ آزمائیں یا “سب” منتخب کریں۔'))}</p>}
const match=(i,t,q)=>q.toLowerCase().split(/\s+/).every(w=>[i.title,i.desc,t(i.title),t(i.desc),i.id].join(' ').toLowerCase().includes(w))
export function Resources(){const {t}=useTranslation(),[text,setText]=useState(''),[q,setQ]=useState(''),[c,setC]=useState('All')
 const list=D.resources.filter(i=>(c==='All'||i.cat===c)&&match(i,t,q))
 return <Page no="08" title={p('Information & Resources','معلومات اور وسائل')} intro={p('Find forms, official publications and practical guidance. Check the document version and tax year before use.','فارم، سرکاری اشاعتیں اور رہنمائی۔ استعمال سے پہلے ورژن اور ٹیکس سال چیک کریں۔')}>
 <H k={p('Search the resource library','وسائل میں تلاش کریں')}/><form className="search wide" onSubmit={e=>{e.preventDefault();setQ(text)}}><input className="field" aria-label={t('Search')} placeholder={t(p('Search by resource title or keyword','عنوان یا لفظ سے تلاش کریں'))} value={text} onChange={e=>{setText(e.target.value);setQ(e.target.value)}}/><button className="btn">{t('Search')}</button></form>
 <Chips list={['All','Forms','Notifications','Legislation','Guides','Help']} c={c} set={setC}/><Count n={list.length}/><Cards items={list} cta={p('Select resource','منتخب کریں')}/></Page>}
export function Results(){const {t}=useTranslation(),[sp,setSp]=useSearchParams(),[c,setC]=useState('All'),q=sp.get('q')||''
 const kind=i=>i.cat==='Forms'?'Forms':i.cat==='Help'||D.help.includes(i)?'Help':i.cat?'Guides':'Services'
 const list=D.all.filter(i=>(c==='All'||kind(i)===c)&&match(i,t,q))
 return <Page no="10" title={p('Search results','تلاش کے نتائج')} intro={p('Search across services, forms, guides and help.','خدمات، فارم، رہنما اور مدد میں تلاش کریں۔')}>
 <form className="search wide" onSubmit={e=>e.preventDefault()}><input className="field" aria-label={t('Search')} placeholder={t(p('Search services, forms and guidance','خدمات، فارم اور رہنمائی تلاش کریں'))} value={q} onChange={e=>setSp({q:e.target.value},{replace:true})}/><button className="btn">{t('Search')}</button></form>
 <Chips list={['All','Services','Forms','Guides','Help']} c={c} set={setC}/><Count n={list.length}/><Cards items={list} cols="one" kind="result"/></Page>}
export function Flows(){const {t}=useTranslation(),h=p('Homepage','ہوم پیج')
 const f=[[p('Register for a tax number','ٹیکس نمبر رجسٹر کریں'),[[h,'/'],['Register for NTN','/service/ntn',p('NTN Registration','این ٹی این رجسٹریشن (NTN)')],[p('Registration guidance','رجسٹریشن رہنمائی'),'/service/ntn'],[p('Official IRIS portal ↗','سرکاری آئرس پورٹل ↗'),'/online']]],
 [p('Check active taxpayer status','فعال حیثیت چیک کریں'),[[h,'/'],['Check ATL Status','/service/atl'],[p('Verification guidance','تصدیق کی رہنمائی'),'/service/atl'],[p('Official verification service ↗','سرکاری تصدیقی خدمت ↗'),'/online']]],
 [p('File an income tax return','انکم ٹیکس ریٹرن جمع کرائیں'),[[h,'/'],['Income Tax','/income-tax'],[p('Return filing','ریٹرن فائلنگ'),'/service/return'],[p('Step-by-step instructions','مرحلہ وار ہدایات'),'/service/return'],[p('IRIS portal ↗','آئرس پورٹل ↗'),'/online']]],
 [p('Find and open a form','فارم تلاش کر کے کھولیں'),[[h,'/'],['Information & Resources','/resources'],['Forms','/resources'],[p('Select form','فارم منتخب کریں'),'/service/return-forms'],[p('Open official form','سرکاری فارم کھولیں'),'/service/return-forms']]],
 [p('Find the right support','درست مدد تلاش کریں'),[[h,'/'],[p('Help & Contact','مدد اور رابطہ'),'/help'],[p('Submit query / check status / complaint','سوال / حیثیت / شکایت'),'/help'],[p('Official support','سرکاری مدد'),'/service/contact']]]]
 return <Page no="12" title={p('User Flows','صارف کے مراحل')} intro={p('Common task journeys across tax, customs and support services.','ٹیکس، کسٹمز اور معاونت کی عمومی خدمات کے کاموں کے مراحل۔')}>
 {f.map(([title,nodes],n)=><div className="card flow" key={title}><h3><span className="tag">0{n+1}</span> {t(title)}</h3><div className="row">{nodes.map(([l,to,alt],k)=><Fragment key={k}>{k>0&&<span className="arr green">→</span>}<Link className="node" to={to}>{t(alt||l)}</Link></Fragment>)}</div></div>)}
 </Page>}
