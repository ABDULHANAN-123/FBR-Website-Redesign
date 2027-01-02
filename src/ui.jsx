import {useState,useEffect,Fragment} from 'react'
import {Link,NavLink,useNavigate,useLocation} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {nav,all} from './data'
import {p} from './i18n'
import {Search as Lens,Menu} from 'lucide-react'
import {Ico} from './icons'
import A11y from './A11y'
const terms={NTN:'National Tax Number',ATL:'Active Taxpayer List',IRIS:'FBR online filing portal',SRO:'Statutory Regulatory Order',SROs:'Statutory Regulatory Orders',CPR:'Computerized Payment Receipt',FED:'Federal Excise Duty',POS:'Point of Sale',AOP:'Association of Persons',AOPs:'Associations of Persons',DIRBS:'Device Identification, Registration and Blocking System',RTO:'Regional Tax Office'}
export const X=({k})=>{const {t}=useTranslation();return t(k).split(/\b(NTN|ATL|IRIS|SROs?|AOPs?|DIRBS|CPR|FED|POS|RTO)\b/).map((w,i)=>terms[w]?<abbr key={i} title={terms[w]}>{w}</abbr>:<Fragment key={i}>{w}</Fragment>)}
const ph=p('Search services, forms and guidance','خدمات، فارم اور رہنمائی تلاش کریں')
export function Search(){const {t}=useTranslation(),go=useNavigate(),[q,setQ]=useState('')
 return <form className="search" role="search" onSubmit={e=>{e.preventDefault();go('/search?q='+encodeURIComponent(q))}}>
  <input list="sug" aria-label={t(ph)} placeholder={t(ph)} value={q} onChange={e=>setQ(e.target.value)}/>
  <datalist id="sug">{all.map(i=><option key={i.id} value={t(i.title)}/>)}</datalist>
  <button className="btn" aria-label={t(p('Search','تلاش'))}><Lens size={20} aria-hidden="true"/></button></form>}
const brand=p('Federal Board of Revenue','فیڈرل بورڈ آف ریونیو'),gov=p('Government of Pakistan','حکومتِ پاکستان')
export function Layout({children}){const {t,i18n}=useTranslation(),{pathname}=useLocation(),[open,setOpen]=useState(false),ur=i18n.language==='ur'
 useEffect(()=>{document.documentElement.lang=i18n.language;document.documentElement.dir=ur?'rtl':'ltr'},[i18n.language])
 useEffect(()=>{setOpen(false);scrollTo(0,0)},[pathname])
 return <>
 <button className="skip" onClick={()=>document.getElementById('main').focus()}>{t(p('Skip to content','مواد پر جائیں'))}</button>
 <div className="top"><div className="wrap"><b>{t(p('GOVERNMENT OF PAKISTAN • REVENUE DIVISION','حکومتِ پاکستان • ریونیو ڈویژن'))}</b><span>{t(p('Federal tax services and information','وفاقی ٹیکس خدمات اور معلومات'))}</span></div></div>
 <header><div className="wrap head">
  <Link to="/" className="brand"><img src="./img/fbr-logo.png" alt="FBR" onError={e=>e.currentTarget.style.display='none'}/><span><b>{t(brand)}</b><small>{t(gov)}</small></span></Link>
  <Search/>
  <div className="lang">{[['en','English'],['ur','اردو']].map(([c,l],n)=><Fragment key={c}>{n>0&&<span>|</span>}<button lang={c} aria-pressed={i18n.language===c} onClick={()=>i18n.changeLanguage(c)}>{l}</button></Fragment>)}<A11y/></div></div></header>
 <nav><div className="wrap"><button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}><Menu size={20} aria-hidden="true"/> {t(p('Menu','مینو'))}</button>
  <div className={open?'links open':'links'} onMouseOver={e=>{const a=e.target.closest('a');if(a)Object.assign(e.currentTarget.lastChild.style,{left:a.offsetLeft+'px',width:a.offsetWidth+'px',opacity:1})}} onMouseLeave={e=>e.currentTarget.lastChild.style.opacity=0}>{nav.map(([to,l])=><NavLink key={to} to={to} end={to==='/'}><Ico k={to} size={18}/>{t(l)}</NavLink>)}<i className="pill" aria-hidden="true"/></div></div></nav>
 <main id="main" tabIndex="-1">{children}</main>
 <footer><div className="wrap cols desk"><div><h2>{t(brand)}</h2><p>{t(p('Government of Pakistan • Revenue Division','حکومتِ پاکستان • ریونیو ڈویژن'))}</p></div>
  <div><b>{t(p('Quick links','فوری روابط'))}</b><p className="row">{[['/income-tax','Income Tax'],['/sales-tax',p('Sales Tax','سیلز ٹیکس')],['/customs',p('Customs','کسٹمز')],['/online','Online Services']].map(([to,l])=><Link key={to} to={to}>{t(l)}</Link>)}</p></div>
  <small>{t(p('Verify tax rules, deadlines and eligibility with official FBR sources.','ٹیکس کے قواعد، آخری تاریخیں اور اہلیت سرکاری ایف بی آر ذرائع سے تصدیق کریں۔'))}</small>
  <small>{t(p('Accessibility','رسائی'))} • {t(p('Privacy','رازداری'))} • <Link to="/help">{t(p('Contact','رابطہ'))}</Link></small></div>
  <div className="wrap mob"><span>{t(brand)}</span> • <Link to="/help">{t('Help')}</Link> • <Link to="/help">{t('Contact')}</Link></div></footer></>}
