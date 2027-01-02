import {IdCard,FileText,BadgeCheck,CreditCard,Download,MessageCircleQuestion,Banknote,Receipt,ReceiptText,Ship,Globe,BookOpen,LifeBuoy,House,Landmark,ChevronRight,Calculator,ClipboardCheck,MapPin,Phone,HelpCircle,Scale,Car,Plane,Smartphone,Building2,Search} from 'lucide-react'
const map={
 ntn:IdCard,return:FileText,atl:BadgeCheck,payment:CreditCard,forms:Download,query:MessageCircleQuestion,
 income:Banknote,sales:Receipt,customs:Ship,'/':House,'/taxes':Landmark,'/customs':Ship,'/online':Globe,'/resources':BookOpen,'/help':LifeBuoy,
 'income-basics':Calculator,'details':IdCard,'withholding':Scale,'income-pay':CreditCard,'refund':Banknote,'return-forms':FileText,
 'atl-income':BadgeCheck,'st-basics':Calculator,'st-reg':Building2,'st-return':FileText,'st-atl':BadgeCheck,'st-pay':CreditCard,'st-refund':Banknote,'fed':Receipt,'pos':Smartphone,
 'c-basics':ClipboardCheck,'c-reg':Building2,tariff:Search,trade:Ship,travel:Plane,vehicle:Car,
 track:Search,contact:Phone,rto:MapPin,complaint:MessageCircleQuestion,
 cpr:ReceiptText,'st-forms':Download,sro:FileText,acts:Scale,guides:BookOpen
}
export const Ico=({k,size=24})=>{const I=map[k]||ChevronRight;return <I className="ico" size={size} aria-hidden="true"/>}
export const photos={
 income:'./img/income.jpg',
 sales:'./img/sales.jpg',
 customs:'./img/customs.jpg'
}
const alts={
 income:'Currency and income tax',
 sales:'Historic Lahore street',
 customs:'Cargo ship at a port'
}
export const Pic=({id})=><img className="shot" src={photos[id]} alt={alts[id]||''} loading="eager" decoding="async"/>
