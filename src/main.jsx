import {createRoot} from 'react-dom/client'
import {HashRouter,Routes,Route} from 'react-router-dom'
import './i18n'
import {Layout} from './ui'
import * as P from './pages'
import Filing from './Filing'
import './styles.css'
import {Sros,Verify,Pay,Tools} from './Extra'
const routes={'/':P.Home,'/taxes':P.Taxes,'/income-tax':P.IncomeTax,'/sales-tax':P.SalesTax,'/customs':P.Customs,'/online':P.Online,'/resources':P.Resources,'/help':P.Help,'/service/:id':P.Detail,'/search':P.Results,'/file':Filing,'/user-flows':P.Flows,'*':P.Home}
createRoot(document.getElementById('root')).render(<HashRouter><Layout><Tools/><Routes><Route path="/sros" element={<Sros/>}/><Route path="/verify" element={<Verify/>}/><Route path="/e-payments" element={<Pay/>}/>{Object.entries(routes).map(([path,C])=><Route key={path} path={path} element={<C/>}/>)}</Routes></Layout></HashRouter>)
