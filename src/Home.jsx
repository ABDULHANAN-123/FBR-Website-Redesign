import {useEffect,useRef} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {p} from './i18n'
import {X} from './ui'
import * as D from './data'
import './home.css'
import {Ico,Pic} from './icons'
const T={
 l1:p('Tax services,','ٹیکس خدمات،'),l2:p('made easier','تلاش کرنا'),l3:p('to find.','اب آسان۔'),
 intro:p('Register, file a return, check your taxpayer status or get help. Clear guidance, one step at a time.','رجسٹر کریں، ریٹرن جمع کرائیں، حیثیت چیک کریں یا مدد لیں۔ واضح رہنمائی، قدم بہ قدم۔'),
 go:p('Explore tax services','ٹیکس خدمات دیکھیں'),scroll:p('SCROLL DOWN','نیچے دیکھیں'),
 s1:p('quick services','فوری خدمات'),s2:p('tax areas','ٹیکس کے شعبے'),s3:p('languages','زبانیں'),
 practice:p('Complete a guided return filing','رہنمائی کے ساتھ ریٹرن جمع کرائیں'),note:p('Follow each step with a clear checklist','ہر مرحلہ واضح چیک لسٹ کے ساتھ مکمل کریں'),
 say:p('Paying tax should not start with confusion. Find the right service, understand the steps, then act with confidence.','ٹیکس کی ادائیگی الجھن سے شروع نہیں ہونی چاہیے۔ درست خدمت تلاش کریں، مراحل سمجھیں، پھر اعتماد سے قدم اٹھائیں۔'),
 glance:p('Everything in one place','سب کچھ ایک جگہ'),todo:p('What would you like to do?','آپ کیا کرنا چاہتے ہیں؟')}
const Cards=({items})=><div className="tiles">{items.map((i,n)=><Link key={i.id} to={i.to} className="tile rise">{['income','sales','customs'].includes(i.id)&&<Pic id={i.id}/>}<Ico k={i.id} size={28}/><small>0{n+1}</small><h3><X k={i.title}/></h3><p><X k={i.desc}/></p><i className="arr">↗</i></Link>)}</div>
export default function Home(){const {t,i18n}=useTranslation(),root=useRef()
 useEffect(()=>{const r=root.current,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,words=r.querySelectorAll('.say span'),say=r.querySelector('.say')
  const fill=()=>{const b=say.getBoundingClientRect(),k=calm?1:Math.min(1,Math.max(0,(innerHeight*.85-b.top)/(innerHeight*.5)));words.forEach((w,n)=>w.style.opacity=.22+.78*Math.min(1,Math.max(0,(k*(words.length+3)-n)/3)))}
  const count=el=>{const end=+el.dataset.n;if(calm)return el.textContent=end;const t0=performance.now(),step=now=>{const k=Math.max(0,Math.min(1,(now-t0)/1400));el.textContent=Math.round(end*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target)}),{threshold:.15})
  r.querySelectorAll('.rise').forEach(el=>io.observe(el));fill();addEventListener('scroll',fill,{passive:true})
  return()=>{io.disconnect();removeEventListener('scroll',fill)}},[i18n.language])
 const stats=[[6,T.s1],[3,T.s2],[2,T.s3]]
 return <div ref={root}>
 <section className="oh"><div className="wrap oh-grid"><div>
   <h1>{[T.l1,T.l2,T.l3].map((l,n)=><span className="mask" key={l}><span style={{animationDelay:n*110+'ms'}}>{t(l)}</span></span>)}</h1>
   <p>{t(T.intro)}</p><Link className="ob" to="/taxes">{t(T.go)} <span className="arr">↗</span></Link></div>
  <div className="side"><img className="art" src="./img/hero.png" alt="Supreme Court of Pakistan, Islamabad"/><div className="stats rise">{stats.map(([n,l])=><div key={l}><b data-n={n}>{n}</b><span>{t(l)}</span></div>)}</div>
   <Link className="feature" to="/file"><span><b>{t(T.practice)}</b><small>{t(T.note)}</small><em/></span><i className="arr">↗</i></Link></div></div></section>
 <div className="bar"><div className="wrap"><b>{new Date().toLocaleDateString(i18n.language==='ur'?'ur-PK':'en-GB',{dateStyle:'long'})}</b><button onClick={()=>r_scroll(root)}>{t(T.scroll)} ↓</button><b>{t(p('Taxpayer Services','ٹیکس دہندگان کی خدمات'))}</b></div></div>
 <section className="dark"><p className="say wrap">{t(T.say).split(' ').map((w,n)=><span key={n}>{w} </span>)}</p>
  <div className="wrap"><div className="box rise"><h2>{t(T.glance)}</h2><Cards items={D.sections}/></div></div></section>
 <div className="wrap page"><div className="chips more">{[['/sros',p('SROs & Notifications','ایس آر اوز')],['/verify',p('Online Verifications','آن لائن تصدیق')],['/e-payments',p('e-Payments','ای ادائیگی')]].map(([to,l])=><Link key={to} to={to}>{t(l)} →</Link>)}</div><h2>{t(T.todo)}</h2><Cards items={D.tasks}/><div className="mob"><Cards items={D.more}/></div></div></div>}
const r_scroll=root=>root.current.querySelector('.dark').scrollIntoView({behavior:'smooth'})
